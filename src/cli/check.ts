// `sdd check <NNN>` (C004-REQ-210, C004-IF-001 row `check`): the lint of the change, the trace write, the stale check and
// the status write, in this order and each as its own command would, with one output. Every step runs whatever an earlier
// one reports; an internal error stops the run at its step, which ERR-CLI-016 names.
import { join } from "node:path";
import { phaseHash } from "../gate/hash.ts";
import { staleCheck } from "../gate/stale.ts";
import { AtomicWriteError } from "../io/atomic.ts";
import { lintWorkspace, type LintOptions, type LintReport } from "../lint/engine.ts";
import { trace, type TraceResult } from "../trace/write.ts";
import { writeStatus } from "../workspace/status.ts";
import { CliError } from "./errors.ts";
import { formatFinding } from "./output.ts";

export interface StalePhase {
  phase: string;
  reason: "hash changed" | "earlier phase stale";
}

export interface CheckResult {
  lint: LintReport;
  trace: TraceResult;
  /** The phases that are stale after the stale check, whether it or an earlier run marked them. */
  stale: StalePhase[];
}

/** True when the trace of a change reports an error: a coverage gap or a broken task DAG (exit 1 of `trace`, C001-IF-01). */
export const traceFails = (r: TraceResult): boolean => r.coverage.some((c) => c.gaps.length > 0) || r.dagOk === false;

/** Runs the stale check of a change and lists its stale phases. */
function staleStep(dir: string): StalePhase[] {
  return staleCheck(dir, true).flatMap((p): StalePhase[] => {
    if (p.stale) return [{ phase: p.phase, reason: p.stale }];
    if (p.status !== "stale") return [];
    // Marked by an earlier run: the same reason as then.
    return [{ phase: p.phase, reason: p.approvedHash !== null && phaseHash(dir, p.phase).hash !== p.approvedHash ? "hash changed" : "earlier phase stale" }];
  });
}

/** The four steps on the change folder `dir`; `onStep` is called after each with its name and result. */
export function runCheck(root: string, dir: string, lintOptions: LintOptions, onStep: (step: string, data: Record<string, number>) => void): CheckResult {
  const step = <T>(name: string, run: () => T, data: (r: T) => Record<string, number>): T => {
    const started = Date.now();
    let r: T;
    try {
      r = run();
    } catch (e) {
      if (e instanceof CliError || e instanceof AtomicWriteError) throw e;
      throw new CliError("ERR-CLI-016", { detail: `${name} step: ${e instanceof Error ? e.message : String(e)}` });
    }
    onStep(name, { ...data(r), ms: Date.now() - started });
    return r;
  };
  const lint = step("lint", () => lintWorkspace(root, lintOptions), (r) => ({ errors: r.summary.error }));
  const traced = step("trace", () => trace(dir, { write: true }), (r) => ({ written: r.written.length }));
  const stale = step("stale", () => staleStep(dir), (r) => ({ stale: r.length }));
  step("status", () => writeStatus(join(root, ".sdd")), (r) => ({ changes: r.registry.changes.length }));
  return { lint, trace: traced, stale };
}

const errorsOf = (r: CheckResult) => r.lint.findings.filter((f) => f.severity === "error");

/** Exit code: 1 when the lint step or the trace step reported an error. */
export const checkExit = (r: CheckResult): number => (r.lint.summary.error > 0 || traceFails(r.trace) ? 1 : 0);

/** The human lines (C004-IF-001, Output `check`). */
export function checkLines(r: CheckResult): string[] {
  const s = r.lint.summary;
  return [
    `Lint: ${s.error} error · ${s.warn} warn · ${s.info} info`,
    ...errorsOf(r).map(formatFinding),
    `Coverage: ${r.trace.coverage.map((c) => `${c.rule} ${c.covered}/${c.total}`).join(" · ")}`,
    `Stale: ${r.stale.length === 0 ? "none" : r.stale.map((p) => `${p.phase} (${p.reason})`).join(" · ")}`,
  ];
}

/** The `--json` document. */
export function checkJson(r: CheckResult): Record<string, unknown> {
  const { error, warn, info } = r.lint.summary;
  return { lint: { error, warn, info, errors: errorsOf(r) }, coverage: r.trace.coverage.map((c) => ({ rule: c.rule, covered: c.covered, total: c.total })), stale: r.stale };
}
