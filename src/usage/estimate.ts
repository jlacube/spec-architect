// Estimator (C004-COMP-007, C004-ADR-003 item 2): the range of a phase for a change's profile and revision kind from the
// usage record alone (C004-IF-003 §10; C004-REQ-112, C004-REQ-113), and, with usage reading on, the measured figures of
// the phase's open window, the only transcripts it reads (C004-REQ-116). It writes nothing.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { CliError } from "../cli/errors.ts";
import { splitFrontmatter } from "../model/frontmatter.ts";
import { gateLogRows } from "./history.ts";
import { formatDuration, formatTime, openWindowFigures } from "./index.ts";
import { readRecord, type RevisionKind, type UsageEntry, type UsagePhase } from "./record.ts";

/** The `--kind` values of `sdd estimate` (C004-IF-001) and the revision kind each stands for in the record. */
export const ESTIMATE_KINDS: Record<string, RevisionKind> = { "first-pass": "first pass", correction: "correction", revision: "revision" };

/** The baseline changes per profile (C004-IF-005 §1), constants beside the thresholds. */
export const BASELINE_CHANGES: Record<string, readonly string[]> = { full: ["CHG-007"], lite: ["CHG-005", "CHG-006"] };
/** Thresholds of C004-NFR-101 to C004-NFR-103, in percent of the profile baseline. */
export const THRESHOLDS = { total: 80, working_time: 90, sdd_calls: 50 } as const;

export type Pair = [number, number];
export interface Range {
  total: Pair;
  cache_reads: Pair;
  output: Pair;
  working_time: Pair;
}

export interface Measured {
  total: number;
  cache_reads: number;
  output: number;
  working_time: number;
  since: string;
}

export interface Estimate {
  phase: string;
  profile: string;
  kind: RevisionKind;
  changes: number;
  label: null | "few data" | "no recorded change";
  range: Range | null;
  /** The open window of the phase, measured; its figures null when no transcript could be read. */
  measured: (Omit<Measured, "since"> & { since: string }) | { since: string; total: null } | null;
  above_top: boolean;
}

/** The profile of every change of the workspace, archived ones included, by `CHG-<NNN>`. */
export function profiles(root: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const base of [join(root, ".sdd"), join(root, ".sdd", "_archive")]) {
    if (!existsSync(base)) continue;
    for (const d of readdirSync(base, { withFileTypes: true })) {
      if (!d.isDirectory() || !/^\d{3}-/.test(d.name)) continue;
      const file = join(base, d.name, "change.md");
      if (!existsSync(file)) continue;
      const profile = splitFrontmatter(readFileSync(file, "utf8")).data?.["profile"];
      if (typeof profile === "string") out.set(`CHG-${d.name.slice(0, 3)}`, profile);
    }
  }
  return out;
}

/**
 * The range of phase `phase` and kind `kind` over the other changes of profile `profile` (§10): per change the sum of its
 * entries with non-null totals and at least one request, then the lowest and highest sum of each measure.
 */
export function rangeOf(entries: readonly UsageEntry[], profileOf: ReadonlyMap<string, string>, self: string, profile: string, phase: string, kind: RevisionKind): { changes: number; range: Range | null } {
  const sums = new Map<string, Record<keyof Range, number>>();
  for (const e of entries) {
    if (e.change === self || profileOf.get(e.change) !== profile || e.phase !== phase || e.kind !== kind || !e.totals || e.totals.requests === 0) continue;
    const s = sums.get(e.change) ?? { total: 0, cache_reads: 0, output: 0, working_time: 0 };
    s.total += e.totals.total;
    s.cache_reads += e.totals.cache_reads;
    s.output += e.totals.output;
    s.working_time += e.totals.working_time;
    sums.set(e.change, s);
  }
  const all = [...sums.values()];
  if (all.length === 0) return { changes: 0, range: null };
  const pair = (k: keyof Range): Pair => [Math.min(...all.map((s) => s[k])), Math.max(...all.map((s) => s[k]))];
  return { changes: all.length, range: { total: pair("total"), cache_reads: pair("cache_reads"), output: pair("output"), working_time: pair("working_time") } };
}

/** The revision kind of the phase's open window: from the last Revise row of an `in-revision` phase, else first pass. */
export function openKind(changeMd: string, phase: string): RevisionKind {
  const fm = splitFrontmatter(changeMd).data ?? {};
  const status = ((fm["phases"] as Record<string, Record<string, unknown>> | undefined)?.[phase]?.["status"] ?? "") as string;
  if (status !== "in-revision") return "first pass";
  return gateLogRows(changeMd).filter((r) => r.phase === phase && r.event === "revise").at(-1)?.opens ?? "revision";
}

/** `sdd estimate <NNN> <phase> [--kind …]` (C004-IF-001). `kind` is a value of `ESTIMATE_KINDS`, or the open window's. */
export function estimate(root: string, changeDir: string, nnn: string, phase: UsagePhase, kind: RevisionKind | null, env: Readonly<Record<string, string | undefined>>): { estimate: Estimate; warnings: CliError[] } {
  const changeMd = readFileSync(join(changeDir, "change.md"), "utf8");
  const profile = String(splitFrontmatter(changeMd).data?.["profile"] ?? "full");
  const k = kind ?? openKind(changeMd, phase);
  const { changes, range } = rangeOf(readRecord(root).entries, profiles(root), `CHG-${nnn}`, profile, phase, k);
  const e: Estimate = { phase, profile, kind: k, changes, label: changes === 0 ? "no recorded change" : changes <= 2 ? "few data" : null, range, measured: null, above_top: false };
  const open = openWindowFigures(root, nnn, phase, env);
  if (open?.window && open.window.phase === phase) {
    const t = open.window.totals;
    e.measured = t ? { total: t.total, cache_reads: t.cache_reads, output: t.output, working_time: t.working_time, since: open.window.since } : { since: open.window.since, total: null };
    e.above_top = t !== null && range !== null && t.total > range.total[1];
  }
  return { estimate: e, warnings: open?.warnings ?? [] };
}

const group = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** The heading of the README section that compares Architect with a plain session (C004-TS-144, C004-REQ-121). */
export const README_COMPARISON = "Architect compared with a plain session";
/** The line of `sdd estimate` after the range line that names that section (C004-IF-001; Q-rangeshown-01, D-006). */
export const COMPARE_LINE = `Compare: README, section "${README_COMPARISON}"`;

/** The human lines of `sdd estimate` (C004-IF-001, Output `estimate`), which the gate summary also prints (C004-IF-005 §1). */
export function estimateLines(e: Estimate): string[] {
  const head = `Range ${e.phase} (${e.profile}, ${e.kind})`;
  const r = e.range;
  const lines = [
    r === null
      ? `${head}: no recorded change`
      : `${head}: total ${group(r.total[0])} – ${group(r.total[1])} · cache reads ${group(r.cache_reads[0])} – ${group(r.cache_reads[1])} · output ${group(r.output[0])} – ${group(r.output[1])} · working time ${formatDuration(r.working_time[0])} – ${formatDuration(r.working_time[1])} · ${e.changes} ${e.changes === 1 ? "change" : "changes"}${e.label === "few data" ? " · few data" : ""}`,
  ];
  lines.push(COMPARE_LINE);
  const m = e.measured;
  if (m) {
    const since = `Measured (open window since ${formatTime(m.since)})`;
    lines.push(m.total === null ? `${since}: not measured` : `${since}: total ${group(m.total)} · cache reads ${group(m.cache_reads)} · output ${group(m.output)} · working time ${formatDuration(m.working_time)}${e.above_top ? " · above the top of the range" : ""}`);
  }
  return lines;
}

/** The folder and profile of every change of the workspace, archived ones included, by `CHG-<NNN>`. */
function changeDirs(root: string): Map<string, { dir: string; profile: string }> {
  const out = new Map<string, { dir: string; profile: string }>();
  for (const base of [join(root, ".sdd", "_archive"), join(root, ".sdd")]) {
    if (!existsSync(base)) continue;
    for (const d of readdirSync(base, { withFileTypes: true })) {
      if (!d.isDirectory() || !/^\d{3}-/.test(d.name)) continue;
      const file = join(base, d.name, "change.md");
      if (!existsSync(file)) continue;
      out.set(`CHG-${d.name.slice(0, 3)}`, { dir: join(base, d.name), profile: String(splitFrontmatter(readFileSync(file, "utf8")).data?.["profile"] ?? "full") });
    }
  }
  return out;
}

type Sums = { total: number; working_time: number; sdd_calls: number };
const sumOf = (entries: readonly UsageEntry[]): Sums =>
  entries.reduce((s, e) => ({ total: s.total + (e.totals?.total ?? 0), working_time: s.working_time + (e.totals?.working_time ?? 0), sdd_calls: s.sdd_calls + (e.totals?.sdd_calls ?? 0) }), { total: 0, working_time: 0, sdd_calls: 0 });

/**
 * The baseline changes of a profile (C004-IF-005 §1): those that count — the record holds their entries, and those up to
 * and including their last `approval` entry of 20-plan are all baseline entries — each with the sum of those entries; and
 * the ones that do not count.
 */
export function baselineChanges(entries: readonly UsageEntry[], profile: string): { counting: { change: string; sums: Sums }[]; notRecorded: string[] } {
  const counting: { change: string; sums: Sums }[] = [];
  const notRecorded: string[] = [];
  for (const change of BASELINE_CHANGES[profile] ?? []) {
    const own = entries.filter((e) => e.change === change);
    const last = own.map((e) => e.phase === "20-plan" && e.event === "approval").lastIndexOf(true);
    const upTo = own.slice(0, last + 1);
    if (last < 0 || !upTo.every((e) => e.baseline)) notRecorded.push(change);
    else counting.push({ change, sums: sumOf(upTo) });
  }
  return { counting, notRecorded };
}

/** The changes behind a baseline line: `<profile>: <changes>`, a change that does not count added as `; <CHG> not recorded`. */
const behind = (profile: string, b: ReturnType<typeof baselineChanges>) => `${profile}: ${b.counting.map((c) => c.change).join(", ")}${b.notRecorded.map((c) => `; ${c} not recorded`).join("")}`;

/** A threshold, the exact product: an integer in groups, else with its decimals. */
const exact = (n: number) => (Number.isInteger(n) ? group(n) : `${group(Math.floor(n))}${String(n).slice(String(Math.floor(n)).length)}`);

/**
 * The distinct defect IDs of the `defects` list of a `change.md` that the text of at least one Revise row of its Gate log
 * names: the post-gate error count of C004-NFR-301 (Q-quality-02).
 */
export function postGateErrors(changeMd: string): number {
  const defects = ((splitFrontmatter(changeMd).data?.["defects"] ?? []) as Record<string, unknown>[]).map((d) => String(d["id"] ?? "")).filter((id) => id !== "");
  const lines = changeMd.split(/\r?\n/);
  const at = lines.findIndex((l) => /^##\s+Gate log\s*$/.test(l));
  const revise = at < 0 ? [] : lines.slice(at + 1).filter((l) => /^\|[^|]*\|[^|]*\|\s*\*\*Revise\*\*/.test(l));
  return defects.filter((id) => revise.some((row) => new RegExp(`(?<![\\w-])${id}(?![\\w-])`).test(row))).length;
}

/**
 * The target lines of C004-NFR-101 to C004-NFR-103 and the quality line of C004-NFR-301 for the summary of 20-plan
 * (C004-IF-005 §1): from the record and the `change.md` files only, but for the open window of 20-plan that the `Measured`
 * line shows. Targets need usage reading on; both need a baseline change of the profile that counts.
 */
export function targetLines(root: string, changeDir: string, nnn: string, env: Readonly<Record<string, string | undefined>>): { lines: string[]; warnings: CliError[] } {
  const changeMd = readFileSync(join(changeDir, "change.md"), "utf8");
  const profile = String(splitFrontmatter(changeMd).data?.["profile"] ?? "full");
  const entries = readRecord(root).entries;
  const b = baselineChanges(entries, profile);
  if (b.counting.length === 0) return { lines: [], warnings: [] };
  const lines: string[] = [];
  const warnings: CliError[] = [];
  // The open window of 20-plan, active or suspended by a correction of an earlier phase (C021-REQ-101).
  const open = openWindowFigures(root, nnn, "20-plan", env);
  if (open) {
    warnings.push(...open.warnings);
    const own = sumOf(entries.filter((e) => e.change === `CHG-${nnn}`));
    const window = open.window?.phase === "20-plan" ? open.window : null;
    const unmeasured = window !== null && window.totals === null;
    const value: Sums = { total: own.total + (window?.totals?.total ?? 0), working_time: own.working_time + (window?.totals?.working_time ?? 0), sdd_calls: own.sdd_calls + (window?.totals?.sdd_calls ?? 0) };
    const mean = (k: keyof Sums) => b.counting.reduce((n, c) => n + c.sums[k], 0) / b.counting.length;
    const line = (label: string, nfr: string, k: keyof Sums, show: (n: number) => string, showExact: (n: number) => string) => {
      const base = mean(k);
      const threshold = (base * THRESHOLDS[k]) / 100;
      return `${label} (${nfr}): ${show(value[k])} · threshold ${showExact(threshold)} (${THRESHOLDS[k]} % of ${showExact(base)}, ${behind(profile, b)})${unmeasured ? " · open window not measured" : ""} · ${value[k] <= threshold ? "within" : "above"}`;
    };
    const duration = (n: number) => formatDuration(n);
    lines.push(line("Target total", "C004-NFR-101", "total", group, exact), line("Target working time", "C004-NFR-102", "working_time", duration, duration), line("Target sdd calls", "C004-NFR-103", "sdd_calls", group, exact));
  }
  const dirs = changeDirs(root);
  const count = (change: string) => {
    const d = dirs.get(change);
    return d ? postGateErrors(readFileSync(join(d.dir, "change.md"), "utf8")) : 0;
  };
  const errors = postGateErrors(changeMd);
  const pass = Math.max(...b.counting.map((c) => count(c.change)));
  lines.push(`Quality (C004-NFR-301): post-gate errors ${errors} · pass line ${pass} (${behind(profile, b)}) · ${errors <= pass ? "within" : "above"}`);
  return { lines, warnings };
}

/** The `--json` document of `sdd estimate`; `working_time` in seconds. */
export function estimateJson(e: Estimate): Record<string, unknown> {
  return { phase: e.phase, profile: e.profile, kind: e.kind, changes: e.changes, label: e.label, range: e.range, measured: e.measured, above_top: e.above_top };
}
