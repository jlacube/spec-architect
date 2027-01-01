// Command table of C001-IF-01. Usage strings are copied from the interface. Commands without `run`
// are refused with ERR-CLI-003 until their task implements them.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { isInside, normalisePath, relativePath } from "../io/paths.ts";
import { RULES } from "../lint/rules/index.ts";
import { lintWorkspace, type LintOptions } from "../lint/engine.ts";
import { PHASES, type LintRule, type Phase } from "../lint/types.ts";
import { buildChangeGraph } from "../model/graph.ts";
import { TOOL } from "../version.ts";
import { initRoot, initWorkspace } from "../workspace/init.ts";
import { nextId, type NextOptions, tombstoneId } from "../workspace/ledger.ts";
import { createChange, isoDate, KINDS, PROFILES, type Kind } from "../workspace/change.ts";
import { upgradeToFull } from "../workspace/upgrade.ts";
import { splitFrontmatter } from "../model/frontmatter.ts";
import { applyArchive } from "../archive/apply.ts";
import { formatOp, planArchive } from "../archive/plan.ts";
import { decideBash } from "../hooks/guard-bash.ts";
import { decidePath } from "../hooks/guard-path.ts";
import { decideSchedule, scheduleDeny } from "../hooks/guard-schedule.ts";
import { leadingMark } from "../hooks/schedule-marks.ts";
import { parseHookInput } from "../hooks/input.ts";
import { postWriteFeedback } from "../hooks/post-write.ts";
import { changeLine } from "../hooks/session-start.ts";
import { HOOK_ROWS, HOSTS_SESSION, traceActiveChanges } from "./hook-cmds.ts";
import { installCopilot } from "./install-copilot.ts";
import { findWorkspace } from "../workspace/find.ts";
import { overlaps, type Overlap } from "../workspace/overlap.ts";
import { writeSerenaConfig } from "../workspace/serena-config.ts";
import { readOnlyModeFile, serenaLaunch, type LaunchOptions } from "../workspace/serena-launch.ts";
import { userDataDir } from "../workspace/user-data.ts";
import type { Profile } from "../workspace/templates.ts";
import { listChanges, rebuildRegistry, registryDrift, renderStatusBlock, writeStatus } from "../workspace/status.ts";
import { parseId } from "../model/ids.ts";
import { percent } from "../trace/matrix.ts";
import { trace } from "../trace/write.ts";
import { commitApproval, commitPreconditions } from "../gate/commit.ts";
import { GATES } from "../workspace/change-md.ts";
import { phaseHash } from "../gate/hash.ts";
import { defaultLabel, LABEL, namedIds, writePack } from "../gate/pack.ts";
import { isoTime } from "../usage/entry.ts";
import { ESTIMATE_KINDS, estimate, estimateJson, estimateLines } from "../usage/estimate.ts";
import { recordReviewBaseline } from "../gate/review-baseline.ts";
import { changesJson, changesLines, changesSince } from "../gate/revise.ts";
import { approvalBlockers, approve, gateSummary, gitUser, record, REVISE_KINDS, type ApproveOptions, type GateContext, type ReviseKind, type UsageHook } from "../gate/gate.ts";
import { setTask, type TaskSetOptions } from "../tracking/task.ts";
import { addDefect, closeDefect, reopenDefect } from "../tracking/defect.ts";
import { staleCheck, type PhaseCheck } from "../gate/stale.ts";
import { checkExit, checkJson, checkLines, runCheck, traceFails } from "./check.ts";
import { CliError, usage } from "./errors.ts";
import { formatHostVersions, HOSTS, hostVersions, hostVersionsJson, type Host } from "./host-version.ts";
import { formatFinding, type Output } from "./output.ts";
import { templateList, templateShow } from "./template-cmd.ts";
import { WRITING_COMMANDS, type WriteWhen } from "./writing-commands.ts";
import { usageJson, usageLines, usageReport } from "../usage/index.ts";

export interface OptionSpec {
  type: "string" | "boolean";
  multiple?: boolean;
  required?: boolean;
}

export interface Positional {
  name: string;
  optional?: boolean;
}

export interface CommandContext {
  name: string;
  out: Output;
  /** Directory the command runs from (`--cwd` or the process directory). */
  cwd: string;
  /** Repository root containing `.sdd/` (commands with `workspace: true`). */
  root: string;
  args: Record<string, string | undefined>;
  /** Environment of the invocation (process.env, or the stub of an in-process test). */
  env: Readonly<Record<string, string | undefined>>;
  values: Record<string, string | boolean | string[] | undefined>;
  rules: readonly LintRule[];
  /** Standard input (hook commands). */
  stdin: () => string;
  /** Arguments after `--` (commands with `rest`). */
  rest: string[];
}

export interface CommandSpec {
  name: string;
  usage: string;
  summary: string;
  positionals: Positional[];
  options: Record<string, OptionSpec>;
  /** True when the command needs an existing workspace (ERR-CLI-001 otherwise). */
  workspace: boolean;
  /** Arguments that pass validation, used by the SDD_DEBUG test of every command. */
  sampleArgs: string[];
  /** True when arguments after `--` are passed through to the command. */
  rest?: boolean;
  /** When the command writes files, from the single table of writing-commands.ts; null: never. */
  writes: WriteWhen | null;
  run?: (ctx: CommandContext) => number;
  /**
   * Hook commands that must not end with a usage or internal error (`hook guard` denies with exit 2,
   * `hook subagent-stop` exits 0): turns any error of the invocation, option parsing included, into
   * the command's own output and exit code.
   */
  onFault?: (e: unknown, out: Output) => number;
}

const S: OptionSpec = { type: "string" };
const R: OptionSpec = { type: "string", required: true };
const B: OptionSpec = { type: "boolean" };
const P = (name: string, optional = false): Positional => (optional ? { name, optional } : { name });

function changeFolders(root: string): string[] {
  const sdd = join(root, ".sdd");
  return readdirSync(sdd)
    .filter((n) => /^\d{3}-/.test(n) && statSync(join(sdd, n)).isDirectory())
    .sort();
}

function lint(ctx: CommandContext): number {
  const { out, root, values } = ctx;
  const options: LintOptions = { cwd: ctx.cwd, rules: ctx.rules, tool: TOOL, phase: (values["phase"] as Phase | undefined) ?? null, trace: (e, d) => out.trace(e, d) };
  if (ctx.args["NNN"] !== undefined) options.change = ctx.args["NNN"];
  if (values["file"] !== undefined) options.file = values["file"] as string;
  const report = lintWorkspace(root, options);
  if (values["json"]) out.json(report);
  else {
    for (const f of report.findings) out.line(formatFinding(f));
    if (!values["quiet"]) {
      const s = report.summary;
      out.line(`lint: ${s.error} error${s.error === 1 ? "" : "s"}, ${s.warn} warning${s.warn === 1 ? "" : "s"}, ${s.info} info`);
    }
  }
  return report.summary.error > 0 ? 1 : 0;
}

/**
 * `SDD_TEST_NOW=<ISO 8601 time>` replaces the time of a gate event: the time of its usage entry and the date of its Gate log
 * row (tests only, as `SDD_TEST_TODAY` for `archive`; not a user-facing setting). Undefined when unset or not a time.
 */
function testNow(ctx: CommandContext): number | undefined {
  const t = Date.parse(ctx.env["SDD_TEST_NOW"] ?? "");
  return Number.isFinite(t) ? t : undefined;
}

/** The date of a gate event: the day of `SDD_TEST_NOW` when set, else today (undefined). */
const testToday = (ctx: CommandContext): string | undefined => {
  const now = testNow(ctx);
  return now === undefined ? undefined : isoDate(new Date(now));
};

/** The usage reading of a gate event (C004-IF-001, Gate events): the environment, its time, and the warnings to print. */
const usageHook = (ctx: CommandContext): UsageHook => {
  const hook: UsageHook = { env: ctx.env, warnings: [], trace: (event, data) => ctx.out.trace(event, data) };
  const now = testNow(ctx);
  if (now !== undefined) hook.now = now;
  return hook;
};

/** Prints the warnings of a gate event's usage entry (WARN-CLI-002, WARN-CLI-003); the event stands, exit 0. */
const warnUsage = (ctx: CommandContext, hook: UsageHook): void => {
  for (const w of hook.warnings) ctx.out.warn(w);
};

function gateContext(ctx: CommandContext): GateContext {
  const phase = ctx.args["phase"] as Phase;
  return { root: ctx.root, changeDir: resolveChange(ctx, ctx.args["NNN"]), phase, rules: ctx.rules, tool: TOOL };
}

/** `sdd gate show <NNN> <phase>` (C001-REQ-801). */
function gateShow(ctx: CommandContext): number {
  const hook = usageHook(ctx);
  ctx.out.line(gateSummary(gateContext(ctx), hook));
  warnUsage(ctx, hook);
  return 0;
}

/**
 * `sdd gate approve <NNN> <phase> --note … [--waive …]… [--by …] [--usage …]` (C001-REQ-805 … 809,
 * 720). The refusal conditions are checked first, so a refused approval needs no note and writes
 * nothing; registry.json and SDD.md are refreshed after a successful approval.
 */
function gateApprove(ctx: CommandContext): number {
  const g = gateContext(ctx);
  const waive = (ctx.values["waive"] as string[] | undefined) ?? [];
  const commit = ctx.values["commit"] === true;
  // C001-REQ-817: git preconditions before anything is recorded.
  if (commit) commitPreconditions(ctx.root, g.changeDir);
  approvalBlockers(g, new Set(waive));
  const note = ctx.values["note"] as string | undefined;
  if (note === undefined || note.trim() === "") throw usage(ctx.name, "--note is required");
  const o: ApproveOptions = { note, waive };
  if (ctx.values["by"] !== undefined) o.by = ctx.values["by"] as string;
  if (ctx.values["usage"] !== undefined) o.usage = ctx.values["usage"] as string;
  o.reading = usageHook(ctx);
  const today = testToday(ctx);
  if (today !== undefined) o.today = today;
  const r = approve(g, o);
  const sdd = join(ctx.root, ".sdd");
  if (existsSync(join(sdd, "registry.json"))) writeStatus(sdd);
  ctx.out.line(`approved: CHG-${ctx.args["NNN"]} ${g.phase} ${r.hash} by ${r.approvedBy} on ${r.date}`);
  for (const w of r.waivers) ctx.out.line(`waived: ${w.item}`);
  if (commit) {
    // C001-REQ-816: only the change folder and the status files.
    const sha = commitApproval(ctx.root, g.changeDir, `CHG-${ctx.args["NNN"]}: ${GATES[g.phase]} approved by ${r.approvedBy}`);
    ctx.out.line(`committed: ${sha}`);
  }
  warnUsage(ctx, o.reading);
  return 0;
}

/** The `--kind` of `change revise` and `gate record` (C004-IF-001): `correction` or `revision`, default `revision`. */
function kindOf(ctx: CommandContext): ReviseKind {
  const kind = (ctx.values["kind"] as string | undefined) ?? "revision";
  if (!(REVISE_KINDS as readonly string[]).includes(kind)) throw usage(ctx.name, `--kind must be correction or revision: ${kind}`);
  return kind as ReviseKind;
}

/**
 * `sdd change revise <NNN> <phase> --reason … [--kind …]` (C001-REQ-812, C004-REQ-310): the phase goes in-revision, or
 * stays there, every later approved phase stale, and the Gate log records the reason and the kind (same transition as
 * `gate record --decision revise`).
 */
function changeRevise(ctx: CommandContext): number {
  const hook = usageHook(ctx);
  // A revise records or is refused (ERR-CLI-014): never "already stopped".
  const outcome = record(gateContext(ctx), "revise", ctx.values["reason"] as string, testToday(ctx), kindOf(ctx), hook) as { recorded: Phase };
  refreshRegistry(ctx);
  ctx.out.line(`revised: CHG-${ctx.args["NNN"]} ${outcome.recorded} in-revision`);
  warnUsage(ctx, hook);
  return 0;
}

/** The line of a repeated Stop, from `change stop` or `gate record` (C021-IF-001, "Output"). */
const alreadyStopped = (ctx: CommandContext) => `already stopped: CHG-${ctx.args["NNN"]}, nothing recorded`;

/**
 * `sdd change stop <NNN> --reason …` (C001-REQ-815): the change is stopped with the reason and date, under its current phase,
 * which `record()` reads (C021-REQ-102). A stopped change records nothing and nothing is rebuilt (C021-REQ-105).
 */
function changeStop(ctx: CommandContext): number {
  const changeDir = resolveChange(ctx, ctx.args["NNN"]);
  const hook = usageHook(ctx);
  // The phase of the context is not used by a Stop: it takes the current phase of the change.
  const outcome = record({ root: ctx.root, changeDir, phase: "00-ideation", rules: ctx.rules, tool: TOOL }, "stop", ctx.values["reason"] as string, testToday(ctx), "revision", hook);
  if ("alreadyStopped" in outcome) {
    ctx.out.line(alreadyStopped(ctx));
    return 0;
  }
  refreshRegistry(ctx);
  ctx.out.line(`stopped: CHG-${ctx.args["NNN"]}`);
  warnUsage(ctx, hook);
  return 0;
}

/**
 * `sdd gate record <NNN> <phase> --decision revise|stop --note …` (C001-REQ-812, 815). Prints the phase recorded, which for a
 * Stop is the current phase of the change (C021-REQ-102); a Stop of a stopped change records nothing (C021-REQ-105).
 */
function gateRecord(ctx: CommandContext): number {
  const decision = ctx.values["decision"] as string;
  if (decision !== "revise" && decision !== "stop") throw usage(ctx.name, `--decision must be revise or stop: ${decision}`);
  if (decision === "stop" && ctx.values["kind"] !== undefined) throw usage(ctx.name, `--kind is for --decision revise only: ${ctx.values["kind"] as string}`);
  const hook = usageHook(ctx);
  const outcome = record(gateContext(ctx), decision, ctx.values["note"] as string, testToday(ctx), kindOf(ctx), hook);
  if ("alreadyStopped" in outcome) {
    ctx.out.line(alreadyStopped(ctx));
    return 0;
  }
  const sdd = join(ctx.root, ".sdd");
  if (existsSync(join(sdd, "registry.json"))) writeStatus(sdd);
  ctx.out.line(`recorded: CHG-${ctx.args["NNN"]} ${outcome.recorded} ${decision}`);
  warnUsage(ctx, hook);
  return 0;
}

/**
 * The change folder owning a full ID (`C004-…`), by the lookup of C005-IF-001; null when the ID carries
 * no change number. `defect add` keeps the 0.1.0 lookup among `.sdd/<NNN>-*` only: its own check gives
 * ERR-CLI-008 for an ID of an archived change (C001-REQ-908).
 */
function changeOfId(ctx: CommandContext, id: string): string | null {
  const nnn = /^C(\d{3})-/.exec(id)?.[1];
  if (nnn === undefined) return null;
  if (ctx.name === "defect add") {
    const folder = changeFolders(ctx.root).find((f) => f.startsWith(`${nnn}-`));
    return folder ? join(ctx.root, ".sdd", folder) : null;
  }
  return lookupChange(ctx, nnn);
}

/**
 * Whether this invocation writes, from `WRITING_COMMANDS` only (C005-CON-01): `always`; `with-write` and
 * `--write` given; `unless-dry-run` and no `--dry-run`.
 */
function isWriting(ctx: CommandContext): boolean {
  const when = COMMANDS.find((c) => c.name === ctx.name)?.writes ?? null;
  if (when === "always") return true;
  if (when === "with-write") return ctx.values["write"] === true;
  if (when === "unless-dry-run") return ctx.values["dry-run"] !== true;
  return false;
}

/**
 * Change lookup of C005-IF-001 for a change named by number: L1 the one folder `.sdd/<NNN>-*`; L2 a
 * read-only invocation, the one folder `.sdd/_archive/<NNN>-*`; L3 a writing invocation on such a folder,
 * ERR-CLI-014 before anything is written; L4 otherwise ERR-CLI-002.
 */
function lookupChange(ctx: CommandContext, nnn: string): string {
  const active = changeFolders(ctx.root).filter((f) => f.startsWith(nnn + "-"));
  if (active.length === 1) return join(ctx.root, ".sdd", active[0]!);
  if (active.length > 1) throw new CliError("ERR-CLI-002", { NNN: nnn });
  const archived = archivedFolders(ctx.root).filter((f) => f.startsWith(nnn + "-"));
  if (archived.length !== 1) throw new CliError("ERR-CLI-002", { NNN: nnn });
  // `usage` takes an active or archived change (C004-IF-001): it writes only .sdd/usage.jsonl, nothing of the change.
  if (isWriting(ctx) && ctx.name !== "usage") throw new CliError("ERR-CLI-014", { NNN: nnn, "stopped|archived": "archived" });
  return join(ctx.root, ".sdd", "_archive", archived[0]!);
}

/** Change folders under `.sdd/_archive/`. */
function archivedFolders(root: string): string[] {
  const dir = join(root, ".sdd", "_archive");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((n) => /^\d{3}-/.test(n) && statSync(join(dir, n)).isDirectory())
    .sort();
}

function refreshRegistry(ctx: CommandContext): void {
  const sdd = join(ctx.root, ".sdd");
  if (existsSync(join(sdd, "registry.json"))) writeStatus(sdd);
}

/** `sdd task set <T-ID> --status <s> [--commit] [--note] [--reason]` (C001-REQ-901 … 904, 922). */
function taskSet(ctx: CommandContext): number {
  const raw = ctx.args["T-ID"]!;
  const dir = /^C\d{3}-/.test(raw) ? changeOfId(ctx, raw) : resolveChange(ctx, undefined);
  if (!dir) throw new CliError("ERR-CLI-002", { NNN: raw.slice(1, 4) });
  const id = /^C\d{3}-/.test(raw) ? raw : `C${basename(dir).slice(0, 3)}-${raw}`;
  const o: TaskSetOptions = { status: ctx.values["status"] as string };
  for (const k of ["commit", "note", "reason"] as const) if (ctx.values[k] !== undefined) o[k] = ctx.values[k] as string;
  const r = setTask(dir, id, o);
  refreshRegistry(ctx);
  ctx.out.line(`${r.id}: ${r.from} → ${r.to}`);
  if (r.unfinished.length > 0) ctx.out.warn(new CliError("WARN-CLI-001", { T: r.id, deps: r.unfinished.join(", ") }));
  return 0;
}

/** `sdd defect add --ref <ID> --summary "<t>" [--by <name>]` (C001-REQ-907, 908). */
function defectAdd(ctx: CommandContext): number {
  const ref = ctx.values["ref"] as string;
  const dir = changeOfId(ctx, ref);
  const status = dir ? String(splitFrontmatter(readFileSync(join(dir, "change.md"), "utf8")).data?.["status"] ?? "active") : "";
  if (!dir || status === "archived" || !buildChangeGraph(dir).byId.has(ref)) throw new CliError("ERR-CLI-008", { ID: ref });
  const d = addDefect(dir, ref, ctx.values["summary"] as string, (ctx.values["by"] as string | undefined) ?? gitUser(ctx.root));
  refreshRegistry(ctx);
  ctx.out.line(`${d.id}: open on ${ref} (CHG-${basename(dir).slice(0, 3)})`);
  return 0;
}

/** `sdd defect close <D-id> --change <NNN> --resolution "<t>"` (C001-REQ-910). */
function defectClose(ctx: CommandContext): number {
  const d = closeDefect(resolveChange(ctx, ctx.values["change"] as string), ctx.args["D-id"]!, ctx.values["resolution"] as string);
  refreshRegistry(ctx);
  ctx.out.line(`${d.id}: closed`);
  return 0;
}

/** `sdd defect reopen <D-id> --change <NNN>` (C001-REQ-923). */
function defectReopen(ctx: CommandContext): number {
  const d = reopenDefect(resolveChange(ctx, ctx.values["change"] as string), ctx.args["D-id"]!);
  refreshRegistry(ctx);
  ctx.out.line(`${d.id}: open (reopened)`);
  return 0;
}

/** `sdd hash <NNN> <phase>` (C001-REQ-806): prints the phase's approval hash. */
function hashCmd(ctx: CommandContext): number {
  const dir = resolveChange(ctx, ctx.args["NNN"]);
  const phase = ctx.args["phase"]!;
  const r = phaseHash(dir, phase);
  if (ctx.values["json"]) ctx.out.json({ change: `CHG-${ctx.args["NNN"]}`, phase, hash: r.hash, files: r.files });
  else ctx.out.line(r.hash);
  return 0;
}

/**
 * `sdd stale check [<NNN>]` (C001-REQ-810): recomputes the approved phases of the named change, or of
 * every non-archived change, and marks stale phases in change.md (then refreshes registry.json and
 * the SDD.md block when the workspace has them).
 */
function staleCmd(ctx: CommandContext): number {
  const sdd = join(ctx.root, ".sdd");
  const dirs = ctx.args["NNN"] !== undefined ? [resolveChange(ctx, ctx.args["NNN"])] : changeFolders(ctx.root).map((f) => join(sdd, f));
  const results: { change: string; phases: PhaseCheck[] }[] = [];
  for (const dir of dirs) {
    const fm = splitFrontmatter(readFileSync(join(dir, "change.md"), "utf8")).data ?? {};
    if (fm["status"] === "archived") continue;
    results.push({ change: String(fm["id"] ?? dir), phases: staleCheck(dir, true) });
  }
  const changed = results.some((r) => r.phases.some((p) => p.stale));
  if (changed && existsSync(join(sdd, "registry.json"))) writeStatus(sdd);
  if (ctx.values["json"]) ctx.out.json({ changes: results });
  else
    for (const r of results)
      for (const p of r.phases)
        if (p.status === "approved")
          ctx.out.line(`${r.change} ${p.phase}: ${p.stale ? `stale (${p.stale})` : p.approvedHash === null ? "approved (no approved_hash)" : "approved (hash matches)"}`);
  return 0;
}

/**
 * `sdd trace <NNN> [--write] [--json]` (C001-REQ-706 … 709, 716). Prints the coverage of TR-01 …
 * TR-08 (and the TR-11 verdict once the plan has started) and the open markers, or the trace graph
 * with --json. Exits 1 when a coverage rule has gaps or the task DAG is broken.
 */
function traceCmd(ctx: CommandContext): number {
  const { out, values } = ctx;
  if (values["active"]) return traceActive(ctx);
  if (ctx.args["NNN"] === undefined) throw usage(ctx.name, "missing argument <NNN> (or --active)");
  const root = findWorkspace(ctx.cwd);
  if (root === null) throw new CliError("ERR-CLI-001");
  ctx = { ...ctx, root };
  const dir = resolveChange(ctx, ctx.args["NNN"]);
  const r = trace(dir, { write: values["write"] === true });
  out.trace("trace", { nodes: r.document.nodes.length, edges: r.document.edges.length, written: r.written.length });
  if (values["json"]) out.json(r.document);
  else {
    for (const c of r.coverage) out.line(`${c.rule} ${c.label}: ${percent(c.covered, c.total)}${c.gaps.length > 0 ? ` — missing ${c.gaps.slice(0, 10).join(", ")}${c.gaps.length > 10 ? ", …" : ""}` : ""}`);
    if (r.dagOk !== null) out.line(`TR-11 Task DAG acyclic, dependencies resolve: ${r.dagOk ? "yes" : "no"}`);
    out.line(`open items: ${r.markers.length}`);
    for (const w of r.written) out.line(`written: ${w}`);
  }
  return traceFails(r) ? 1 : 0;
}

/**
 * `sdd trace --active [--write]` (SubagentStop hook, C001-IF-07 §2): traces every active change (not
 * archived, not stopped). Always exits 0 and prints nothing with --quiet: exit 2 would keep the
 * subagent from stopping. Outside a workspace it does nothing.
 */
function traceActive(ctx: CommandContext): number {
  traceActiveChanges(ctx, ctx.cwd, ctx.values["write"] === true);
  return 0;
}

/** `sdd check <NNN> [--json]` (C004-REQ-210): lint, trace write, stale check and status write in one run; exit 1 on an error of the first two. */
function checkCmd(ctx: CommandContext): number {
  const dir = resolveChange(ctx, ctx.args["NNN"]);
  const r = runCheck(ctx.root, dir, { cwd: ctx.cwd, rules: ctx.rules, tool: TOOL, change: ctx.args["NNN"]!, trace: (e, d) => ctx.out.trace(e, d) }, (step, data) => ctx.out.trace("check.step", { step, ...data }));
  if (ctx.values["json"]) ctx.out.json(checkJson(r));
  else for (const l of checkLines(r)) ctx.out.line(l);
  return checkExit(r);
}

/** The `--since` value (C004-IF-001): one that starts with `-` never reaches git (C004-CON-10). */
function sinceOf(ctx: CommandContext): string {
  const since = ctx.values["since"] as string;
  if (since === "" || since.startsWith("-")) throw usage(ctx.name, `--since must be approval, review or a commit: ${since}`);
  return since;
}

/** `sdd changes <NNN> --since approval|review|<commit> [--phase <phase>] [--json]` (C004-REQ-402). Read-only. */
function changesCmd(ctx: CommandContext): number {
  const since = sinceOf(ctx);
  const phase = ctx.values["phase"] as string | undefined;
  const phases = changesSince(resolveChange(ctx, ctx.args["NNN"]), since, phase);
  if (ctx.values["json"]) ctx.out.json(changesJson(`CHG-${ctx.args["NNN"]}`, since, phases));
  else for (const l of changesLines(since, phases)) ctx.out.line(l);
  return 0;
}

/**
 * `sdd pack <NNN> --phase <phase> --since approval|review|<commit> [--ids <ID>[,<ID>…]] [--name <label>]` (C004-REQ-405):
 * writes the input pack of the phase and prints its repository-relative path.
 */
function packCmd(ctx: CommandContext): number {
  const since = sinceOf(ctx);
  const dir = resolveChange(ctx, ctx.args["NNN"]);
  const phase = ctx.values["phase"] as string;
  const name = ctx.values["name"] as string | undefined;
  if (name !== undefined && !LABEL.test(name)) throw usage(ctx.name, `--name must match [a-z0-9-]{1,40}: ${name}`);
  const list = ctx.values["ids"] as string | undefined;
  const named = list === undefined ? { ids: [] } : namedIds(buildChangeGraph(dir), list.split(","));
  if ("bad" in named) throw usage(ctx.name, `--ids entry is not an ID that change ${ctx.args["NNN"]} defines: ${named.bad}`);
  const now = new Date();
  const r = writePack(dir, phase, since, named.ids, name ?? defaultLabel(phase, since, now), now);
  ctx.out.trace("pack.write", { bytes: r.bytes, changed: r.changed, named: r.named, linked: r.linked, removed: r.removed, findings: r.findings });
  ctx.out.line(relativePath(ctx.root, r.path));
  return 0;
}

/** `sdd estimate <NNN> <phase> [--kind first-pass|correction|revision] [--json]` (C004-REQ-112, C004-REQ-116). Read-only. */
function estimateCmd(ctx: CommandContext): number {
  const dir = resolveChange(ctx, ctx.args["NNN"]);
  // `<phase>` was checked with every positional (checkPositional).
  const phase = ctx.args["phase"]!;
  const given = ctx.values["kind"] as string | undefined;
  if (given !== undefined && ESTIMATE_KINDS[given] === undefined) throw usage(ctx.name, `--kind must be first-pass, correction or revision: ${given}`);
  const r = estimate(ctx.root, dir, ctx.args["NNN"]!, phase as (typeof PHASES)[number], given === undefined ? null : ESTIMATE_KINDS[given]!, ctx.env);
  // With --json, standard output holds the one document (C001-REQ-703): warnings go to standard error.
  for (const w of r.warnings) ctx.values["json"] ? ctx.out.error(w) : ctx.out.warn(w);
  if (ctx.values["json"]) ctx.out.json(estimateJson(r.estimate));
  else for (const l of estimateLines(r.estimate)) ctx.out.line(l);
  return 0;
}

/** `sdd review-baseline <NNN> <phase>` (C004-REQ-403). */
function reviewBaselineCmd(ctx: CommandContext): number {
  const dir = resolveChange(ctx, ctx.args["NNN"]);
  const phase = ctx.args["phase"]!;
  if (splitFrontmatter(readFileSync(join(dir, "change.md"), "utf8")).data?.["status"] === "stopped") throw new CliError("ERR-CLI-014", { NNN: ctx.args["NNN"]!, "stopped|archived": "stopped" });
  if (!existsSync(join(dir, phase))) throw usage(ctx.name, `the change has no phase folder ${phase}`);
  const r = recordReviewBaseline(dir, phase);
  ctx.out.line(`review baseline ${phase}: ${Object.keys(r.ids).length} IDs at ${r.recorded_at.slice(0, 16).replace("T", " ")}`);
  return 0;
}

/**
 * The change a command acts on: `--change NNN`, else the change folder containing the current
 * directory, else the only change of the workspace.
 */
export function resolveChange(ctx: CommandContext, nnn: string | undefined): string {
  const folders = changeFolders(ctx.root);
  if (nnn !== undefined) {
    if (!/^\d{3}$/.test(nnn)) throw usage(ctx.name, `--change must have three digits: ${nnn}`);
    return lookupChange(ctx, nnn);
  }
  const inside = folders.find((f) => isInside(join(ctx.root, ".sdd", f), ctx.cwd));
  if (inside) return join(ctx.root, ".sdd", inside);
  if (folders.length === 1) return join(ctx.root, ".sdd", folders[0]!);
  throw usage(ctx.name, "several changes exist; pass --change <NNN>");
}

function status(ctx: CommandContext): number {
  const sdd = join(ctx.root, ".sdd");
  if (ctx.values["write"]) {
    const r = writeStatus(sdd);
    ctx.out.trace("status.write", { adopted: r.adopted, registry: r.registryWritten, sddMd: r.sddMdWritten, changes: r.registry.changes.length });
    if (ctx.values["json"]) {
      ctx.out.json(r.registry);
      return 0;
    }
    if (r.adopted) ctx.out.line("adopted: bootstrap workspace (SDD.md generator set)");
    ctx.out.line(r.registryWritten ? "written: registry.json" : "unchanged: registry.json");
    ctx.out.line(r.sddMdWritten ? "written: SDD.md status block" : "unchanged: SDD.md status block");
    return 0;
  }
  const registry = rebuildRegistry(sdd);
  if (ctx.values["json"]) ctx.out.json(registry);
  else if (ctx.values["brief"]) {
    for (const c of registry.changes.filter((x) => x.status !== "archived")) ctx.out.line(changeLine(c));
  } else ctx.out.line(renderStatusBlock(registry));
  return 0;
}

function changeNew(ctx: CommandContext): number {
  const profile = (ctx.values["profile"] as Profile | undefined) ?? "full";
  const kind = (ctx.values["kind"] as Kind | undefined) ?? "greenfield";
  const c = createChange(join(ctx.root, ".sdd"), ctx.args["title"]!, { profile, kind });
  ctx.out.trace("change.new", { id: c.id, folder: c.folder, profile, kind });
  ctx.out.line(`${c.id} .sdd/${c.folder}`);
  return 0;
}

function changeProfile(ctx: CommandContext): number {
  const dir = resolveChange(ctx, ctx.args["NNN"]);
  const target = ctx.args["profile"] as Profile;
  const current = splitFrontmatter(readFileSync(join(dir, "change.md"), "utf8")).data?.["profile"];
  if (current === target) {
    ctx.out.line(`CHG-${ctx.args["NNN"]} is already ${target}`);
    return 0;
  }
  if (target === "lite") throw new CliError("ERR-CLI-007");
  const written = upgradeToFull(dir, { sddDir: join(ctx.root, ".sdd") });
  for (const f of written) ctx.out.line(`written: ${f}`);
  ctx.out.line(`CHG-${ctx.args["NNN"]} upgraded to full`);
  return 0;
}

function idNext(ctx: CommandContext): number {
  const dir = resolveChange(ctx, ctx.values["change"] as string | undefined);
  const opts: NextOptions = {};
  if (ctx.values["block"] !== undefined) opts.block = ctx.values["block"] as string;
  const count = ctx.values["count"] as string | undefined;
  if (count !== undefined) {
    if (!/^\d{1,3}$/.test(count) || Number(count) < 1 || Number(count) > 100) throw usage(ctx.name, `--count must be an integer from 1 to 100: ${count}`);
    opts.count = Number(count);
  }
  const { ids } = nextId(dir, ctx.args["TYPE"]!, opts);
  ctx.out.trace("id.next", { id: ids[0], count: ids.length });
  for (const id of ids) ctx.out.line(id);
  return 0;
}

function idTombstone(ctx: CommandContext): number {
  const id = ctx.args["ID"]!;
  const parts = parseId(id);
  if (!parts) throw usage(ctx.name, `<ID> must be a full ID such as C004-REQ-007: ${id}`);
  const dir = resolveChange(ctx, parts.change);
  tombstoneId(dir, id, ctx.values["reason"] as string);
  ctx.out.line(`tombstoned: ${id}`);
  return 0;
}

function init(ctx: CommandContext): number {
  const root = initRoot(ctx.cwd);
  ctx.out.trace("init", { root });
  const r = initWorkspace(root, { force: ctx.values["force"] === true });
  const where = join(root, ".sdd");
  ctx.out.line(r.existed ? `workspace exists: ${where}` : `created workspace: ${where}`);
  for (const c of r.created) ctx.out.line(`created: ${c}`);
  for (const c of r.rewritten) ctx.out.line(`rewritten: ${c}`);
  return 0;
}

/**
 * The data folder of the Serena commands: the positional folder as given (resolved against the working
 * directory, as before CHG-002), or with `--user-data` the per-user folder of C002-IF-007, ERR-CLI-020
 * before anything is written or started (C002-REQ-515, C002-REQ-516).
 */
function serenaDataDir(ctx: CommandContext): { dir: string; userData: boolean } {
  const given = ctx.args["plugin-data-dir"];
  const userData = ctx.values["user-data"] === true;
  if (given !== undefined && userData) throw usage(ctx.name, "pass <plugin-data-dir> or --user-data, not both");
  if (given === undefined && !userData) throw usage(ctx.name, "missing argument <plugin-data-dir> (or --user-data)");
  return userData ? { dir: userDataDir(ctx.cwd, ctx.env), userData } : { dir: resolve(ctx.cwd, given!), userData };
}

/** `sdd serena-config <plugin-data-dir> | --user-data` (C001-REQ-1013, C002-REQ-515): Serena's config in the data folder. */
function serenaConfig(ctx: CommandContext): number {
  const r = writeSerenaConfig(serenaDataDir(ctx).dir);
  ctx.out.line(`${r.outcome}: ${r.path}`);
  return 0;
}

/** PreToolUse hook: exit 0 allows the write, exit 2 denies it with the reason on stderr (C001-IF-07 §2). */
function guardPath(ctx: CommandContext): number {
  const d = decidePath(parseHookInput(ctx.stdin()));
  if (d.allow) return 0;
  ctx.out.errorLine(d.message);
  return 2;
}

/** PreToolUse hook on Bash and PowerShell: exit 0 allows, exit 2 denies with the reason on stderr (C001-IF-07 §2). */
function guardBash(ctx: CommandContext): number {
  const d = decideBash(parseHookInput(ctx.stdin()), { caller: "claude-hook" });
  if (d.allow) return 0;
  ctx.out.errorLine(d.message);
  return 2;
}

/**
 * PreToolUse hook on CronCreate (C020-IF-004): exit 0 allows, exit 2 denies with the GUARD-SCHEDULE-001 line on stderr. Reads no file
 * and starts no program.
 */
function guardSchedule(ctx: CommandContext): number {
  const d = decideSchedule(parseHookInput(ctx.stdin()));
  if (d.allow) return 0;
  ctx.out.errorLine(d.message);
  return 2;
}

/**
 * A fault inside `sdd guard-schedule`, from its option parsing on, denies (C020-IF-004, "Fault"; C020-CON-03): exit 2, never the
 * ERR-CLI-016 of exit 3, which refuses nothing.
 */
function guardScheduleFault(e: unknown, out: Output): number {
  const d = scheduleDeny("tool call", "(unknown prompt)", `internal error: ${e instanceof Error ? e.message : String(e)}`);
  if (!d.allow) out.errorLine(d.message);
  return 2;
}

/**
 * `sdd now [--json]` (C020-IF-005, C020-REQ-104): the time of the call cut to the whole second, local with its offset (`isoTime()`,
 * the form of `recorded_at`) and UTC. `SDD_TEST_NOW` replaces the time (tests only). No workspace, no file read or written.
 */
function now(ctx: CommandContext): number {
  const t = Math.floor((testNow(ctx) ?? Date.now()) / 1000) * 1000;
  const local = isoTime(t);
  const utc = new Date(t).toISOString().replace(/\.\d{3}Z$/, "Z");
  if (ctx.values["json"]) ctx.out.json({ local, utc });
  else {
    ctx.out.line(`local ${local}`);
    ctx.out.line(`utc ${utc}`);
  }
  return 0;
}

/**
 * `sdd archive <NNN> [--dry-run]` (C001-REQ-913 … 921, 924): plan in memory, print every operation, then
 * apply. `SDD_TEST_TODAY=<YYYY-MM-DD>` replaces today's date (tests only; not a user-facing setting).
 */
/**
 * WARN-CLI-007 for one overlap of the archive side (C021 `errors.md` §1): `<effect>` and `<action>` by the tag of the archived change
 * (MODIFIED: replaced, REMOVED: removed) and, for a replacement, the tag of the other change.
 */
function overlapWarning(o: Overlap): CliError {
  const replaced = o.tag === "MODIFIED";
  const action = !replaced
    ? `cite ${o.living} in ${o.otherRequirement} no more`
    : o.otherTag === "MODIFIED"
      ? `cite the new requirement ${o.requirement} in ${o.otherRequirement} and carry over its content`
      : o.otherTag === "REMOVED"
        ? `cite the new requirement ${o.requirement} in ${o.otherRequirement} only if it is to be removed too`
        : `cite the new requirement ${o.requirement} in ${o.otherRequirement}`;
  return new CliError("WARN-CLI-007", { living: o.living, effect: replaced ? "replaced" : "removed", citing: o.otherRequirement, NNN: o.other.replace(/^CHG-/, ""), tag: o.otherTag, action });
}

function archiveCmd(ctx: CommandContext): number {
  const dir = resolveChange(ctx, ctx.args["NNN"]);
  // C021-REQ-201: one WARN-CLI-007 per overlap, before the operations and before a refusal with ERR-CLI-009. The rule gives none for a
  // stopped change nor for one under `.sdd/_archive/` (which, without --dry-run, resolveChange() refuses already), so their ERR-CLI-014
  // stands alone (C021-IF-002 §1).
  for (const o of overlaps(ctx.root, dir, "archive")) ctx.out.warn(overlapWarning(o));
  const today = ctx.env["SDD_TEST_TODAY"];
  const plan = planArchive(ctx.root, dir, today !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(today) ? today : isoDate());
  const dry = ctx.values["dry-run"] === true;
  ctx.out.line(`archive ${plan.change}${dry ? " (dry run)" : ""}: ${plan.ops.length} operation(s)`);
  for (const o of plan.ops) ctx.out.line(formatOp(o));
  if (dry) return 0;
  applyArchive(ctx.root, plan);
  ctx.out.line(`archived: ${plan.change} → .sdd/_archive/${basename(dir)}`);
  return 0;
}

/** PostToolUse hook on Write|Edit: quick-lint feedback for .sdd/ files as additionalContext. Always exit 0. */
function hookPostWrite(ctx: CommandContext): number {
  const doc = postWriteFeedback(parseHookInput(ctx.stdin()), ctx.rules, TOOL);
  if (doc !== null) ctx.out.line(doc);
  return 0;
}

/**
 * `sdd serena-launch (<plugin-data-dir> | --user-data) [--read-only] -- <args>` (C001-REQ-1013,
 * C002-IF-007): config first, then Serena; stdout stays Serena's. `--user-data` also sets SERENA_HOME
 * to `<data>/serena` for the child; `--read-only` adds the shipped read-only mode file.
 */
function serenaLaunchCmd(ctx: CommandContext): number {
  const { dir, userData } = serenaDataDir(ctx);
  const options: LaunchOptions = {};
  if (userData) options.env = { ...ctx.env, SERENA_HOME: `${dir}/serena` };
  if (ctx.values["read-only"] === true) options.modeFile = readOnlyModeFile();
  ctx.out.trace("serena-launch", { data: dir, serenaHome: options.env?.["SERENA_HOME"], mode: options.modeFile });
  const r = serenaLaunch(dir, ctx.rest, options);
  if (r.error) ctx.out.errorLine(r.error);
  return r.code;
}

/** `sdd host-version opencode|vscode|vscode-insiders [--json]` (C002-IF-007): exit 1 when the host is missing. */
function hostVersionCmd(ctx: CommandContext): number {
  const r = hostVersions(ctx.args["host"] as Host, ctx.cwd);
  ctx.out.trace("host-version", { host: r.host, missing: r.missing });
  if (ctx.values["json"]) ctx.out.json(hostVersionsJson(r));
  else for (const l of formatHostVersions(r)) ctx.out.line(l);
  return r.missing ? 1 : 0;
}

/** `sdd usage <NNN> [--json]` (C004-IF-001, C004-REQ-102): the change's usage entries, the baseline ones appended first when it has none; reading off opens no transcript. */
function usageCmd(ctx: CommandContext): number {
  resolveChange(ctx, ctx.args["NNN"]);
  const r = usageReport(ctx.root, `CHG-${ctx.args["NNN"]}`, ctx.env);
  if (r.read) ctx.out.trace("usage.read", r.read);
  ctx.out.trace("usage", { change: r.change, reading: r.reading, entries: r.entries.length, skipped: r.skipped, appended: r.appended });
  // With --json, standard output holds the one document (C001-REQ-703): warnings go to standard error.
  for (const w of r.warnings) ctx.values["json"] ? ctx.out.error(w) : ctx.out.warn(w);
  if (ctx.values["json"]) ctx.out.json(usageJson(r));
  else for (const l of usageLines(r)) ctx.out.line(l);
  return 0;
}

function version(ctx: CommandContext): number {
  ctx.out.line(TOOL);
  return 0;
}

const ROWS: readonly Omit<CommandSpec, "writes">[] = [
  { name: "init", usage: "[--force]", summary: "Create or complete .sdd/", positionals: [], options: { force: B }, workspace: false, sampleArgs: [], run: init },
  { name: "change new", usage: '"<title>" [--profile lite|full] [--kind greenfield|brownfield|mixed]', summary: "Create a change folder", positionals: [P("title")], options: { profile: S, kind: S }, workspace: true, sampleArgs: ["A title"], run: changeNew },
  { name: "change profile", usage: "<NNN> full", summary: "Upgrade lite → full", positionals: [P("NNN"), P("profile")], options: {}, workspace: true, sampleArgs: ["004", "full"], run: changeProfile },
  { name: "change revise", usage: '<NNN> <phase> --reason "<text>" [--kind correction|revision]', summary: "Phase → in-revision; downstream → stale", positionals: [P("NNN"), P("phase")], options: { reason: R, kind: S }, workspace: true, sampleArgs: ["004", "10-spec", "--reason", "r"], run: changeRevise },
  { name: "change stop", usage: '<NNN> --reason "<text>"', summary: "Change → stopped", positionals: [P("NNN")], options: { reason: R }, workspace: true, sampleArgs: ["004", "--reason", "r"], run: changeStop },
  { name: "id next", usage: "<TYPE> [--change NNN] [--block <capability>] [--count <n>]", summary: "Allocate and print the next ID, or the next n", positionals: [P("TYPE")], options: { change: S, block: S, count: S }, workspace: true, sampleArgs: ["REQ", "--change", "004"], run: idNext },
  { name: "id tombstone", usage: '<ID> --reason "<text>"', summary: "Retire an ID", positionals: [P("ID")], options: { reason: R }, workspace: true, sampleArgs: ["C004-REQ-012", "--reason", "r"], run: idTombstone },
  { name: "status", usage: "[--write] [--brief] [--json]", summary: "Print status; --write rebuilds registry and SDD.md block", positionals: [], options: { write: B, brief: B }, workspace: true, sampleArgs: [], run: status },
  { name: "lint", usage: "[<NNN>] [--phase <phase>] [--json] [--quick --file <path>]", summary: "Run lint rules", positionals: [P("NNN", true)], options: { phase: S, quick: B, file: S }, workspace: true, sampleArgs: [], run: lint },
  { name: "trace", usage: "<NNN> [--write] [--json]", summary: "Build the trace graph; write matrix, open items, trace.json", positionals: [P("NNN", true)], options: { write: B, active: B }, workspace: false, sampleArgs: ["004"], run: traceCmd },
  { name: "check", usage: "<NNN> [--json]", summary: "Lint, trace --write, stale check and status --write in one run", positionals: [P("NNN")], options: {}, workspace: true, sampleArgs: ["004"], run: checkCmd },
  { name: "changes", usage: "<NNN> --since approval|review|<commit> [--phase <phase>] [--json]", summary: "IDs changed since a baseline, with their linked IDs", positionals: [P("NNN")], options: { since: R, phase: S }, workspace: true, sampleArgs: ["004", "--since", "approval"], run: changesCmd },
  { name: "estimate", usage: "<NNN> <phase> [--kind first-pass|correction|revision] [--json]", summary: "Range of a phase from the usage record, and the measured open window", positionals: [P("NNN"), P("phase")], options: { kind: S }, workspace: true, sampleArgs: ["004", "10-spec"], run: estimateCmd },
  { name: "pack", usage: "<NNN> --phase <phase> --since approval|review|<commit> [--ids <ID>[,<ID>…]] [--name <label>]", summary: "Write the input pack of a phase since a baseline", positionals: [P("NNN")], options: { phase: R, since: R, ids: S, name: S }, workspace: true, sampleArgs: ["004", "--phase", "10-spec", "--since", "approval"], run: packCmd },
  { name: "review-baseline", usage: "<NNN> <phase>", summary: "Store the per-ID hashes of a phase as its review baseline", positionals: [P("NNN"), P("phase")], options: {}, workspace: true, sampleArgs: ["004", "10-spec"], run: reviewBaselineCmd },
  { name: "gate show", usage: "<NNN> <phase>", summary: "Print the gate summary", positionals: [P("NNN"), P("phase")], options: {}, workspace: true, sampleArgs: ["004", "10-spec"], run: gateShow },
  { name: "gate approve", usage: '<NNN> <phase> --note "<text>" [--waive <item>]… [--by <name>] [--usage "<text>"] [--commit]', summary: "Approve a phase", positionals: [P("NNN"), P("phase")], options: { note: S, waive: { type: "string", multiple: true }, by: S, usage: S, commit: B }, workspace: true, sampleArgs: ["004", "10-spec", "--note", "n"], run: gateApprove },
  { name: "gate record", usage: '<NNN> <phase> --decision revise|stop --note "<text>" [--kind correction|revision]', summary: "Log a non-approval decision", positionals: [P("NNN"), P("phase")], options: { decision: R, note: R, kind: S }, workspace: true, sampleArgs: ["004", "10-spec", "--decision", "revise", "--note", "n"], run: gateRecord },
  { name: "stale check", usage: "[<NNN>]", summary: "Recompute hashes; mark stale", positionals: [P("NNN", true)], options: {}, workspace: true, sampleArgs: [], run: staleCmd },
  { name: "hash", usage: "<NNN> <phase>", summary: "Print the phase hash", positionals: [P("NNN"), P("phase")], options: {}, workspace: true, sampleArgs: ["004", "10-spec"], run: hashCmd },
  { name: "task set", usage: '<T-ID> --status <s> [--commit <sha>] [--note "<t>"] [--reason "<t>"]', summary: "Update a task", positionals: [P("T-ID")], options: { status: R, commit: S, note: S, reason: S }, workspace: true, sampleArgs: ["C004-T-001", "--status", "done"], run: taskSet },
  { name: "defect add", usage: '--ref <ID> --summary "<t>" [--by <name>]', summary: "Open a spec defect", positionals: [], options: { ref: R, summary: R, by: S }, workspace: true, sampleArgs: ["--ref", "C004-REQ-012", "--summary", "s"], run: defectAdd },
  { name: "defect close", usage: '<D-id> --change <NNN> --resolution "<t>"', summary: "Close a defect", positionals: [P("D-id")], options: { change: R, resolution: R }, workspace: true, sampleArgs: ["D-001", "--change", "004", "--resolution", "r"], run: defectClose },
  { name: "defect reopen", usage: "<D-id> --change <NNN>", summary: "Reopen a defect", positionals: [P("D-id")], options: { change: R }, workspace: true, sampleArgs: ["D-001", "--change", "004"], run: defectReopen },
  { name: "archive", usage: "<NNN> [--dry-run]", summary: "Merge into _living/, move to _archive/", positionals: [P("NNN")], options: { "dry-run": B }, workspace: true, sampleArgs: ["004", "--dry-run"], run: archiveCmd },
  { name: "guard-path", usage: "hook JSON on stdin", summary: "Allow/deny a write (hook)", positionals: [], options: {}, workspace: false, sampleArgs: [], run: guardPath },
  { name: "guard-bash", usage: "hook JSON on stdin", summary: "Allow/deny a shell command (hook)", positionals: [], options: {}, workspace: false, sampleArgs: [], run: guardBash },
  { name: "guard-schedule", usage: "hook JSON on stdin", summary: "Allow/deny a scheduled prompt (hook)", positionals: [], options: {}, workspace: false, sampleArgs: [], run: guardSchedule, onFault: guardScheduleFault },
  ...HOOK_ROWS,
  { name: "hook post-write", usage: "hook JSON on stdin", summary: "Quick lint of a written .sdd/ file", positionals: [], options: {}, workspace: false, sampleArgs: [], run: hookPostWrite },
  { name: "serena-launch", usage: "(<plugin-data-dir> | --user-data) [--read-only] -- <serena arguments>", summary: "Write Serena's config if missing, then run Serena", positionals: [P("plugin-data-dir", true)], options: { "user-data": B, "read-only": B }, workspace: false, sampleArgs: ["data", "--", "--version"], rest: true, run: serenaLaunchCmd },
  { name: "serena-config", usage: "<plugin-data-dir> | --user-data", summary: "Write Serena's config in the plugin data folder", positionals: [P("plugin-data-dir", true)], options: { "user-data": B }, workspace: false, sampleArgs: ["data"], run: serenaConfig },
  { name: "extract-features", usage: "<NNN>", summary: "Write .feature files from gherkin blocks", positionals: [P("NNN")], options: {}, workspace: true, sampleArgs: ["004"] },
  { name: "host-version", usage: "opencode|vscode|vscode-insiders [--json]", summary: "Print the host's versions (and, for VS Code, Copilot Chat and the hooks state)", positionals: [P("host")], options: {}, workspace: false, sampleArgs: ["--help"], run: hostVersionCmd },
  { name: "template show", usage: "<profile>/<path>", summary: "Print a template: the repository override, else the shipped one", positionals: [P("template")], options: {}, workspace: false, sampleArgs: ["full/10-spec/70-dod.md"], run: templateShow },
  { name: "template list", usage: "<profile>", summary: "List the template paths of a profile", positionals: [P("profile-name")], options: {}, workspace: false, sampleArgs: ["lite"], run: templateList },
  // `install` takes the target `copilot` only; `sdd install <other>` is ERR-CLI-003 (unknown command, C002-IF-007).
  // The sample package does not exist under the test's working folder: a refusal (ERR-CLI-022) that writes nothing.
  { name: "install copilot", usage: "[--package <dir>]", summary: "Install the Copilot target package into this repository (P-03's terminal only)", positionals: [], options: { package: S }, workspace: false, sampleArgs: ["--package", "fx-pkg-cp"], run: installCopilot },
  { name: "usage", usage: "<NNN> [--json]", summary: "Print the usage entries of a change (baseline entries when usage reading is on)", positionals: [P("NNN")], options: {}, workspace: true, sampleArgs: ["004"], run: usageCmd },
  { name: "version", usage: "—", summary: "Print architect-plugin@<semver>", positionals: [], options: {}, workspace: false, sampleArgs: [], run: version },
  { name: "now", usage: "[--json]", summary: "Print the local time and UTC", positionals: [], options: {}, workspace: false, sampleArgs: [], run: now },
];

/** The command table; each row's `writes` comes from WRITING_COMMANDS (C002-IF-008 §1.2), no second list. */
export const COMMANDS: readonly CommandSpec[] = ROWS.map((r) => ({ ...r, writes: WRITING_COMMANDS.find((w) => w.name === r.name)?.when ?? null }));

/** Validates a positional by its name: `<NNN>` is three digits, `<phase>` one of PHASES. */
export function checkPositional(command: string, name: string, value: string): void {
  if (name === "NNN" && !/^\d{3}$/.test(value)) throw usage(command, `<NNN> must have three digits: ${value}`);
  if (name === "phase" && !(PHASES as readonly string[]).includes(value)) throw usage(command, `<phase> must be one of ${PHASES.join(", ")}: ${value}`);
  if (name === "host" && !(HOSTS as readonly string[]).includes(value)) throw usage(command, `<host> must be one of ${HOSTS.join(", ")}: ${value}`);
  if (name === "profile" && !(PROFILES as readonly string[]).includes(value)) throw usage(command, `<profile> must be one of ${PROFILES.join(", ")}: ${value}`);
}

/** Command-specific option checks that parseArgs cannot express. */
export function checkOptions(spec: CommandSpec, values: CommandContext["values"]): void {
  if (spec.name === "change new") {
    const profile = values["profile"];
    if (profile !== undefined && !(PROFILES as readonly string[]).includes(profile as string)) throw usage(spec.name, `--profile must be one of ${PROFILES.join(", ")}`);
    const kind = values["kind"];
    if (kind !== undefined && !(KINDS as readonly string[]).includes(kind as string)) throw usage(spec.name, `--kind must be one of ${KINDS.join(", ")}`);
  }
  if (spec.name === "hook session-start") {
    const host = values["host"];
    if (host !== undefined && !(HOSTS_SESSION as readonly string[]).includes(host as string)) throw usage(spec.name, `--host must be one of ${HOSTS_SESSION.join(", ")}`);
  }
  // One check of every `--phase` option (C021-IF-001, "Phase values"; C021-CON-07): the value as given, one of the three phases,
  // before the workspace, the change and a baseline are looked up. The empty value is no phase.
  if ("phase" in spec.options) {
    const phase = values["phase"];
    if (phase !== undefined && !(PHASES as readonly string[]).includes(phase as string)) throw usage(spec.name, `--phase must be one of ${PHASES.join(", ")}: ${String(phase)}`);
  }
  if (spec.name === "lint" && values["quick"] && values["file"] === undefined) throw usage(spec.name, "--quick requires --file");
  // The text check of C020-IF-005 (C020-REQ-107): a note or reason that starts, after its leading invisible characters, with the prefix
  // of a scheduled prompt or a known host marker is refused before the workspace lookup and anything read or written (C020-CON-05).
  if (MARKED_TEXT_COMMANDS.includes(spec.name)) {
    for (const option of MARKED_TEXT_OPTIONS) {
      const text = values[option];
      const marker = typeof text === "string" ? leadingMark(text) : null;
      if (marker !== null) throw new CliError("ERR-CLI-037", { option: `--${option}`, marker });
    }
  }
}

/** The commands whose texts the check of C020-IF-005 reads, and their options that hold a text (`--waive-note` once CHG-010 adds it). */
const MARKED_TEXT_COMMANDS: readonly string[] = ["gate approve", "gate record", "change revise", "change stop"];
const MARKED_TEXT_OPTIONS: readonly string[] = ["note", "reason", "waive-note"];

export { RULES };
