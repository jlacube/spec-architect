// Gate engine (C001-COMP-05): the summary of `sdd gate show` (C001-IF-13 §1, C001-REQ-801), the
// approval transaction of `sdd gate approve` (C001-REQ-805, 807, 808, 809, 720; refusals write
// nothing) and the non-approval decisions of `sdd gate record` (C001-REQ-812, 815).
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { CliError } from "../cli/errors.ts";
import { writeTextAtomic } from "../io/atomic.ts";
import { nativeExecutable } from "../io/paths.ts";
import { lintWorkspace } from "../lint/engine.ts";
import type { Finding, LintRule, Phase } from "../lint/types.ts";
import { splitFrontmatter } from "../model/frontmatter.ts";
import { planCoverage, specCoverage, type CoverageRow } from "../trace/matrix.ts";
import { buildTrace } from "../trace/model.ts";
import { markers, type Marker } from "../trace/open-items.ts";
import { appendGateLog, GATES, setPhase, setPhaseStatus, setTopLevel, waiversYaml, type Waiver } from "../workspace/change-md.ts";
import { isoDate } from "../workspace/change.ts";
import { criticFindings, type CriticFinding } from "./critic-parse.ts";
import { buildChangeGraph } from "../model/graph.ts";
import { gateLogRows } from "../usage/history.ts";
import { PHASES, phaseFiles, phaseHash, readApprovals, recordApproval } from "./hash.ts";
import { changedIds, impact, impactLines } from "./revise.ts";
import { appendUsageEntry, usageCell, usageForGateEvent, type GateEventInput } from "../usage/index.ts";
import { estimate, estimateLines, targetLines } from "../usage/estimate.ts";
import { usageReadingOn } from "../usage/setting.ts";
import { overlaps } from "../workspace/overlap.ts";

export interface GateContext {
  root: string;
  changeDir: string;
  phase: Phase;
  rules: readonly LintRule[];
  tool: string;
}

interface ChangeState {
  text: string;
  fm: Record<string, unknown>;
  phases: Record<string, Record<string, unknown>>;
}

function readChange(changeDir: string): ChangeState {
  const text = readFileSync(join(changeDir, "change.md"), "utf8");
  const fm = splitFrontmatter(text).data ?? {};
  return { text, fm, phases: (fm["phases"] ?? {}) as Record<string, Record<string, unknown>> };
}

const nnnOf = (changeDir: string) => basename(changeDir).slice(0, 3);
const phaseStatus = (s: ChangeState, phase: string) => String(s.phases[phase]?.["status"] ?? "not-started");

function lintPhase(ctx: GateContext): Finding[] {
  return lintWorkspace(ctx.root, { change: nnnOf(ctx.changeDir), phase: ctx.phase, cwd: ctx.root, rules: ctx.rules, tool: ctx.tool }).findings;
}

function coverageFor(changeDir: string, phase: string): CoverageRow[] {
  const t = buildTrace(changeDir);
  if (phase === "10-spec") return specCoverage(t);
  if (phase === "20-plan") return planCoverage(t).rows;
  return [];
}

function revisionImpact(ctx: GateContext): string[] {
  const i = impact(ctx.changeDir, ctx.phase);
  return i ? impactLines(i) : ["Impact since last approval: unknown (approvals.json has no per-ID hashes for this phase)"];
}

/**
 * The correction check (C004-REQ-303, C004-IF-005 §1) while a correction is open on the change: a phase is `in-revision`
 * and its last Revise row records the kind `correction` (a Revise row without a kind reads as `revision`). `pass` when
 * no phase has an ID added or removed since its last approval, else each added and removed ID with its phase.
 */
function correctionCheck(ctx: GateContext, s: ChangeState): string[] {
  const rows = gateLogRows(s.text);
  const open = PHASES.some((p) => phaseStatus(s, p) === "in-revision" && rows.filter((r) => r.phase === p && r.event === "revise").at(-1)?.opens === "correction");
  if (!open) return [];
  const approvals = readApprovals(ctx.changeDir);
  const graph = buildChangeGraph(ctx.changeDir);
  const added: string[] = [];
  const removed: string[] = [];
  for (const p of PHASES) {
    const ids = approvals[p]?.ids;
    if (!ids) continue;
    const c = changedIds(ctx.changeDir, p, ids, graph);
    added.push(...c.added.map((id) => `${id} (${p})`));
    removed.push(...c.removed.map((id) => `${id} (${p})`));
  }
  const parts = [...(added.length > 0 ? [`added ${added.join(", ")}`] : []), ...(removed.length > 0 ? [`removed ${removed.join(", ")}`] : [])];
  return [`Correction check: ${parts.join(" · ") || "pass"}`];
}

/**
 * The `Overlap` lines (C021-IF-002 §2; C021-REQ-106): at `10-spec` and `20-plan`, one per overlap of the gate side (§1), whatever the
 * usage reading. The rule gives none for a change that is not active.
 */
function overlapLines(ctx: GateContext): string[] {
  if (ctx.phase !== "10-spec" && ctx.phase !== "20-plan") return [];
  return overlaps(ctx.root, ctx.changeDir, "gate").map((o) => `Overlap: ${o.living} — ${o.requirement} (${o.tag}) · ${o.other} ${o.otherRequirement} (${o.otherTag})`);
}

/**
 * The usage lines of the summary (C004-IF-005 §1): with usage reading on, the lines of `sdd estimate` for the phase
 * (C004-REQ-313); at 20-plan, the target lines and the quality line under their conditions (C004-REQ-117, C004-REQ-118).
 */
function usageLines(ctx: GateContext, hook: Pick<UsageHook, "env" | "warnings"> | undefined): string[] {
  const env = hook?.env ?? process.env;
  const nnn = basename(ctx.changeDir).slice(0, 3);
  const lines: string[] = [];
  const warn = (ws: readonly CliError[]) => {
    for (const w of ws) if (hook && !hook.warnings.some((x) => x.message === w.message)) hook.warnings.push(w);
  };
  if (usageReadingOn(ctx.root)) {
    const r = estimate(ctx.root, ctx.changeDir, nnn, ctx.phase, null, env);
    lines.push(...estimateLines(r.estimate));
    warn(r.warnings);
  }
  if (ctx.phase === "20-plan") {
    const t = targetLines(ctx.root, ctx.changeDir, nnn, env);
    lines.push(...t.lines);
    warn(t.warnings);
  }
  return lines;
}

/** The C001-IF-13 §1 summary; `hook` gives the environment of the usage lines and collects their warnings. */
export function gateSummary(ctx: GateContext, hook?: Pick<UsageHook, "env" | "warnings">): string {
  const s = readChange(ctx.changeDir);
  const t = buildTrace(ctx.changeDir);
  const files = phaseFiles(join(ctx.changeDir, ctx.phase));
  const counts = new Map<string, number>();
  for (const n of t.doc.nodes) if (n.file.startsWith(`${ctx.phase}/`)) counts.set(n.type, (counts.get(n.type) ?? 0) + 1);
  const coverage = coverageFor(ctx.changeDir, ctx.phase);
  const findings = lintPhase(ctx);
  const sev = (x: string) => findings.filter((f) => f.severity === x).length;
  const critic = criticFindings(ctx.changeDir, ctx.phase).filter((f) => f.status === "open");
  const crit = (x: string) => {
    const list = critic.filter((f) => f.severity === x);
    return `${list.length} ${x}${list.length > 0 && x !== "minor" ? ` (${list.map((f) => f.id).join(", ")})` : ""}`;
  };
  const open = markers(t, ctx.phase);
  const clar = open.filter((m) => m.type === "NEEDS CLARIFICATION");
  const others = ["ASSUMPTION", "WAIVED"].map((k) => [k, open.filter((m) => m.type === k).length] as const).filter(([, n]) => n > 0);
  const markerText =
    open.length === 0
      ? "none"
      : [
          ...(clar.length > 0 ? [`${clar.length} [NEEDS CLARIFICATION] (${clar.map((m) => `${m.reference} at ${m.file.slice(ctx.phase.length + 1)}:${m.line}`).join(", ")})`] : []),
          ...others.map(([k, n]) => `${n} [${k}]`),
        ].join(" · ");
  const status = phaseStatus(s, ctx.phase);
  const approvedHash = s.phases[ctx.phase]?.["approved_hash"];
  const stale = status === "stale" || (status === "approved" && typeof approvedHash === "string" && phaseHash(ctx.changeDir, ctx.phase).hash !== approvedHash);
  const previous = typeof approvedHash === "string" ? `${String(s.phases[ctx.phase]?.["approved_at"] ?? "?")} (${approvedHash.slice(0, 15)}…)` : "none";
  return [
    `Gate ${GATES[ctx.phase]!.split(" ")[0]} — CHG-${nnnOf(ctx.changeDir)} ${JSON.stringify(String(s.fm["title"] ?? ""))} — phase ${ctx.phase} (status: ${status})`,
    `Files (${files.length}): ${files.join(", ") || "none"}`,
    `IDs: ${[...counts].sort(([a], [b]) => a.localeCompare(b)).map(([k, n]) => `${k} ${n}`).join(" · ") || "none"}`,
    `Coverage: ${coverage.map((c) => `${c.rule} ${c.covered}/${c.total}`).join(" · ") || "n/a"}`,
    `Lint: ${sev("error")} error · ${sev("warn")} warn · ${sev("info")} info`,
    `Critic: ${crit("blocker")} · ${crit("major")} · ${crit("minor")}`,
    `Open markers: ${markerText}`,
    `Stale: ${stale ? "yes" : "no"} · Previous approval: ${previous}`,
    "Proposed waivers: (none)",
    // A phase in revision or stale also shows what changed since its last approval (C001-REQ-813, C004-REQ-311).
    ...(status === "in-revision" || status === "stale" ? revisionImpact(ctx) : []),
    ...correctionCheck(ctx, s),
    ...overlapLines(ctx),
    ...usageLines(ctx, hook),
  ].join("\n");
}

export interface ApproveOptions {
  note: string;
  waive: string[];
  by?: string;
  usage?: string;
  today?: string;
  /** Usage reading of the gate event (C004-IF-001, Gate events); without it no entry is taken. */
  reading?: UsageHook;
}

/** What a gate event needs for its usage entry: the environment (`CLAUDE_CONFIG_DIR`) and where its warnings go. */
export interface UsageHook {
  env: Readonly<Record<string, string | undefined>>;
  /** WARN-CLI-002 and WARN-CLI-003, for the command to print. */
  warnings: CliError[];
  /** The time of the gate event; the current time when absent. */
  now?: number;
  /** The `SDD_DEBUG` event `usage.read` of the command (C004-ADR-002 item 5). */
  trace?: (event: string, data: Record<string, string | number | boolean | null>) => void;
}

/** Step 2 of a gate event, after its refusal checks: its usage entry, or null while usage reading is off. */
const takeUsage = (ctx: GateContext, hook: UsageHook | undefined, event: Omit<GateEventInput, "change">) => {
  if (!hook) return null;
  const u = usageForGateEvent(ctx.root, { change: basename(ctx.changeDir).slice(0, 3), ...event }, hook.env, hook.now);
  if (u) hook.warnings.push(...u.warnings);
  if (u?.read) hook.trace?.("usage.read", u.read);
  return u?.entry ?? null;
};

/** Step 4 of a gate event, after the writes of `approvals.json` and `change.md`: a failed append is WARN-CLI-003 only. */
const keepUsage = (ctx: GateContext, hook: UsageHook | undefined, entry: ReturnType<typeof takeUsage>) => {
  if (!hook || !entry) return;
  const w = appendUsageEntry(ctx.root, entry);
  if (w) hook.warnings.push(w);
};

/**
 * git user.name in `root`, or "unknown". `git` is the first native match on PATH, started by its absolute
 * path (C002-IF-007 §Executable lookup, C002-CON-17): a planted git executable in the repository is never started; no
 * native match gives "unknown", as a missing git does.
 */
export function gitUser(root: string): string {
  const git = nativeExecutable("git");
  if ("error" in git) return "unknown";
  try {
    return execFileSync(git.file, ["config", "user.name"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || "unknown";
  } catch {
    return "unknown";
  }
}

/** Checks the refusal conditions; throws the first refusal without writing anything. */
export function approvalBlockers(ctx: GateContext, waive: ReadonlySet<string>): void {
  const s = readChange(ctx.changeDir);
  const changeStatus = String(s.fm["status"] ?? "active");
  if (changeStatus === "stopped" || changeStatus === "archived") throw new CliError("ERR-CLI-014", { NNN: nnnOf(ctx.changeDir), "stopped|archived": changeStatus });
  const index = PHASES.indexOf(ctx.phase as (typeof PHASES)[number]);
  if (index > 0) {
    const predecessor = PHASES[index - 1]!;
    if (phaseStatus(s, predecessor) !== "approved") throw new CliError("ERR-CLI-015", { phase: ctx.phase, predecessor: `${predecessor} (${phaseStatus(s, predecessor)})` });
  }
  const lint = lintPhase(ctx).filter((f) => f.severity === "error" && !waive.has(f.code) && !(f.ids ?? []).some((id) => waive.has(id)));
  if (lint.length > 0) throw new CliError("ERR-CLI-010", { list: lint.map((f) => `${f.code}${f.ids?.length ? ` [${f.ids.join(", ")}]` : ""} at ${f.path}${f.line ? `:${f.line}` : ""}`).join("; ") });
  const open: Marker[] = markers(buildTrace(ctx.changeDir), ctx.phase).filter((m) => m.type === "NEEDS CLARIFICATION" && !waive.has(m.reference));
  if (open.length > 0) throw new CliError("ERR-CLI-011", { list: open.map((m) => `${m.reference} at ${m.file}:${m.line}`).join("; ") });
  const blockers: CriticFinding[] = criticFindings(ctx.changeDir, ctx.phase).filter((f) => f.severity === "blocker" && f.status === "open" && !waive.has(f.id));
  if (blockers.length > 0) throw new CliError("ERR-CLI-012", { list: blockers.map((f) => `${f.id} (${f.title})`).join("; ") });
}

export interface ApproveResult {
  hash: string;
  approvedBy: string;
  date: string;
  waivers: Waiver[];
}

/** `sdd gate approve`: refusal checks, then approvals.json, change.md (phase, waivers, Gate log). */
export function approve(ctx: GateContext, o: ApproveOptions): ApproveResult {
  const waive = new Set(o.waive);
  approvalBlockers(ctx, waive);
  const entry = takeUsage(ctx, o.reading, { phase: ctx.phase, event: "approval" });
  const date = o.today ?? isoDate();
  const approvedBy = o.by ?? gitUser(ctx.root);
  const record = recordApproval(ctx.changeDir, ctx.phase, date);
  const s = readChange(ctx.changeDir);
  const waivers: Waiver[] = o.waive.map((item) => ({ item, gate: ctx.phase, date, note: o.note }));
  let text = setPhase(s.text, ctx.phase, { status: "approved", approved_hash: record.hash, approved_at: date, approved_by: approvedBy });
  // After a revision moved the current phase back, re-approving a later phase moves it forward again.
  const current = PHASES.indexOf(String(s.fm["phase"] ?? "") as (typeof PHASES)[number]);
  if (PHASES.indexOf(ctx.phase as (typeof PHASES)[number]) > current) text = setTopLevel(text, "phase", ctx.phase);
  if (waivers.length > 0) {
    const existing = (Array.isArray(s.fm["waivers"]) ? s.fm["waivers"] : []) as Record<string, unknown>[];
    const kept: Waiver[] = existing.map((w) => ({ item: String(w["item"]), gate: String(w["gate"]), date: String(w["date"]), note: String(w["note"]) }));
    text = setTopLevel(text, "waivers", waiversYaml([...kept, ...waivers]));
  }
  text = appendGateLog(text, [
    date, GATES[ctx.phase]!, waivers.length > 0 ? "**Approved with waivers**" : "**Approved**", `"${o.note}"`,
    waivers.length > 0 ? waivers.map((w) => w.item).join(", ") : "none", usageCell(entry) ?? o.usage ?? "unavailable",
  ]);
  writeTextAtomic(join(ctx.changeDir, "change.md"), text);
  keepUsage(ctx, o.reading, entry);
  return { hash: record.hash, approvedBy, date, waivers };
}

/** The kind of a revise (C004-REQ-310): `correction` or `revision`, `revision` where none is given. */
export type ReviseKind = "correction" | "revision";
export const REVISE_KINDS: readonly ReviseKind[] = ["correction", "revision"];

/** What `record()` did: the event recorded with its phase, or nothing for a Stop of a stopped change (C021-IF-001, "Gate events"). */
export type RecordOutcome = { recorded: Phase } | { alreadyStopped: true };

/**
 * `sdd gate record --decision revise|stop`: revise puts the phase in revision, or keeps it there, and every later
 * approved phase to stale (C001-REQ-812, C004-REQ-310); stop sets the change to `stopped` with the reason and date
 * (C001-REQ-815). Both log a Gate log row with the note; a Revise row records its kind (C004-IF-005 §2).
 *
 * First the status check of C021-IF-001, "Gate events", step 3 (C021-CON-09), before the usage reading and before every
 * write: a revise of a stopped or archived change and a Stop of an archived one are ERR-CLI-014; a Stop of a stopped change
 * records nothing (C021-REQ-104, C021-REQ-105). A Stop takes the current phase of the change, the `phase` field of
 * `change.md` or `00-ideation` where it is absent, whichever phase `ctx` names (C021-REQ-102; C021-IF-002 §3, §4).
 */
export function record(ctx: GateContext, decision: "revise" | "stop", note: string, today?: string, kind: ReviseKind = "revision", reading?: UsageHook): RecordOutcome {
  const s = readChange(ctx.changeDir);
  const status = String(s.fm["status"] ?? "active");
  if (status === "archived" || (status === "stopped" && decision === "revise")) throw new CliError("ERR-CLI-014", { NNN: nnnOf(ctx.changeDir), "stopped|archived": status });
  if (status === "stopped") return { alreadyStopped: true };
  const phase = decision === "stop" ? (String(s.fm["phase"] ?? "00-ideation") as Phase) : ctx.phase;
  const entry = takeUsage(ctx, reading, decision === "revise" ? { phase, event: "revise", opens: kind } : { phase, event: "stop" });
  const date = today ?? isoDate();
  let text = s.text;
  if (decision === "revise") {
    text = setPhaseStatus(text, phase, "in-revision");
    // Work resumes in the revised phase: it becomes the change's current phase again.
    text = setTopLevel(text, "phase", phase);
    for (const p of PHASES.slice(PHASES.indexOf(phase as (typeof PHASES)[number]) + 1)) if (phaseStatus(s, p) === "approved") text = setPhaseStatus(text, p, "stale");
  } else {
    text = setTopLevel(text, "status", "stopped");
    text = setTopLevel(text, "stopped", `{ reason: ${JSON.stringify(note)}, date: ${date} }`);
  }
  text = appendGateLog(text, [date, GATES[phase]!, decision === "revise" ? `**Revise** (${kind})` : "**Stop**", `"${note}"`, "none", "unavailable"]);
  writeTextAtomic(join(ctx.changeDir, "change.md"), text);
  keepUsage(ctx, reading, entry);
  return { recorded: phase };
}

