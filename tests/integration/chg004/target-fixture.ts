// Fixture of the target and quality scenarios (C004-TS-138 to C004-TS-143, C004-TS-152, row 2 of C004-TS-154): change
// folders with their profile, defects and Revise rows, a usage record whose entries carry the sums the scenarios give, and
// the change under test with 20-plan in review. The transcript folder exists and is empty unless the case removes it.
import { mkdirSync, mkdtempSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { transcriptFolder } from "../../../src/io/paths.ts";
import { findRepositoryRoot } from "../../../src/io/repo-root.ts";
import type { RevisionKind, UsageEntry } from "../../../src/usage/record.ts";
import { makeWorkspace, runBundled, type Result } from "../cli/helpers.ts";
import { changeMd } from "../workspace-fixtures.ts";
import { constitution, USAGE_TABLE } from "./fixture.ts";

export interface Sums {
  total: number;
  working_time: number;
  sdd_calls: number;
}

/** An entry of a change with the given sums; `time` is a day of November 2026 at 10:00. */
export function entry(change: string, phase: UsageEntry["phase"], event: UsageEntry["event"], kind: RevisionKind | null, s: Sums | null, day: number, baseline: boolean, opens: UsageEntry["opens"] = null): UsageEntry {
  const time = `2026-11-${String(day).padStart(2, "0")}T10:00:00+01:00`;
  const totals = s && { total: s.total, input: s.total, cache_creation: 0, cache_reads: 0, output: 0, working_time: s.working_time, sdd_calls: s.sdd_calls, requests: 1 };
  return { schema: 1, change, phase, event, time, kind, opens, baseline, host: "claude-code", window_opened: totals ? `2026-11-${String(day).padStart(2, "0")}T09:00:00+01:00` : null, totals, by_role: null, unassigned: null, unreadable: { files: 0, lines: 0 } };
}

/** Baseline entries of a change whose three approvals sum to `s`, the last one of 20-plan. */
export function baselineChange(change: string, s: Sums): UsageEntry[] {
  const part = (f: number): Sums => ({ total: Math.round(s.total * f), working_time: Math.round(s.working_time * f), sdd_calls: Math.round(s.sdd_calls * f) });
  const a = part(0.25);
  const b = part(0.35);
  const c = { total: s.total - a.total - b.total, working_time: s.working_time - a.working_time - b.working_time, sdd_calls: s.sdd_calls - a.sdd_calls - b.sdd_calls };
  return [entry(change, "00-ideation", "approval", "first pass", a, 2, true), entry(change, "10-spec", "approval", "first pass", b, 3, true), entry(change, "20-plan", "approval", "first pass", c, 4, true)];
}

/**
 * Live entries of the change under test that sum to `s`, `correction` of them in a correction window of 10-spec: the
 * approvals of 00-ideation and 10-spec (which opens the 20-plan window), a revise of 10-spec and its approval.
 */
export function liveChange(change: string, s: Sums, correction: Sums): UsageEntry[] {
  const first: Sums = { total: Math.round(s.total * 0.2), working_time: Math.round(s.working_time * 0.2), sdd_calls: Math.round(s.sdd_calls * 0.2) };
  const second: Sums = { total: s.total - correction.total - first.total, working_time: s.working_time - correction.working_time - first.working_time, sdd_calls: s.sdd_calls - correction.sdd_calls - first.sdd_calls };
  return [
    entry(change, "00-ideation", "approval", "first pass", first, 10, false),
    entry(change, "10-spec", "approval", "first pass", second, 11, false),
    entry(change, "10-spec", "revise", null, null, 12, false, "correction"),
    entry(change, "10-spec", "approval", "correction", correction, 13, false),
  ];
}

export interface Change {
  profile: "full" | "lite";
  /** Defect IDs of its `defects` list. */
  defects?: string[];
  /** The reasons of its Revise rows, each with its gate. */
  revises?: [gate: string, reason: string][];
}

function changeText(nnn: string, c: Change, underTest: boolean): string {
  const defects = (c.defects ?? []).map((id) => ({ id, ref: `C${nnn}-REQ-101`, summary: "s", reporter: "implementer", date: "2026-11-12", status: "closed" as const }));
  const phases = underTest
    ? { "00-ideation": { status: "approved" }, "10-spec": { status: "approved" }, "20-plan": { status: "in-review" } }
    : { "00-ideation": { status: "approved" }, "10-spec": { status: "approved" }, "20-plan": { status: "approved" } };
  const rows = (c.revises ?? []).map(([gate, reason]) => `| 2026-11-12 | ${gate} | **Revise** (revision) | "${reason}" | none | unavailable |\n`).join("");
  return changeMd({ nnn, profile: c.profile, phase: "20-plan", phases, defects }) + `\n## Gate log\n| Date | Gate | Decision | Words of approver | Waivers | Usage |\n|---|---|---|---|---|---|\n${rows}`;
}

export interface TargetWorkspace {
  root: string;
  transcripts: string;
  show: (nnn: string, phase: string) => Result;
  cleanup: () => void;
}

export function targetWorkspace(o: { changes: Record<string, Change>; underTest: string; entries: UsageEntry[]; reading?: "yes" | "no"; folder?: boolean }): TargetWorkspace {
  const files: Record<string, string> = { ".sdd/SDD.md": "# SDD workspace\n", ".sdd/_constitution/constitution.md": constitution({ usage: USAGE_TABLE(o.reading ?? "yes") }) };
  for (const [nnn, c] of Object.entries(o.changes)) {
    files[`.sdd/${nnn}-x/change.md`] = changeText(nnn, c, nnn === o.underTest);
    for (const phase of ["00-ideation", "10-spec", "20-plan"]) files[`.sdd/${nnn}-x/${phase}/.keep`] = "";
  }
  files[".sdd/usage.jsonl"] = o.entries.map((e) => JSON.stringify(e) + "\n").join("");
  const ws = makeWorkspace(files);
  const config = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-claude-config-")));
  const transcripts = transcriptFolder({ CLAUDE_CONFIG_DIR: config }, findRepositoryRoot(ws.root));
  if (o.folder !== false) mkdirSync(transcripts, { recursive: true });
  return {
    root: ws.root,
    transcripts,
    show: (nnn, phase) => runBundled(["gate", "show", nnn, phase], { cwd: ws.root, env: { CLAUDE_CONFIG_DIR: config } }),
    cleanup: () => {
      ws.cleanup();
      rmSync(config, { recursive: true, force: true });
    },
  };
}

/** The workspace of C004-TS-138: the full baseline change CHG-007 and the full change 008 under test. */
export const TS138 = {
  changes: { "007": { profile: "full" }, "008": { profile: "full" } } as Record<string, Change>,
  underTest: "008",
  entries: [...baselineChange("CHG-007", { total: 20_000_000, working_time: 36_000, sdd_calls: 560 }), ...liveChange("CHG-008", { total: 15_000_000, working_time: 30_000, sdd_calls: 250 }, { total: 1_000_000, working_time: 2_000, sdd_calls: 20 })],
};

/** The workspace of C004-TS-139: the lite baseline changes CHG-005 and CHG-006 and the lite change 009 under test. */
export const TS139 = {
  changes: { "005": { profile: "lite" }, "006": { profile: "lite" }, "009": { profile: "lite" } } as Record<string, Change>,
  underTest: "009",
  entries: [
    ...baselineChange("CHG-005", { total: 10_000_000, working_time: 7_200, sdd_calls: 400 }),
    ...baselineChange("CHG-006", { total: 12_000_000, working_time: 9_000, sdd_calls: 300 }),
    ...liveChange("CHG-009", { total: 9_000_000, working_time: 7_000, sdd_calls: 180 }, { total: 500_000, working_time: 500, sdd_calls: 10 }),
  ],
};

/** The workspace of C004-TS-141: CHG-005 and CHG-006 with 1 defect named by a Revise row each; 009 with the given defects and rows. */
export const ts141 = (defects: string[], revises: [string, string][]) => ({
  ...TS139,
  changes: {
    "005": { profile: "lite", defects: ["D-001"], revises: [["G2 (spec)", "fix D-001"]] },
    "006": { profile: "lite", defects: ["D-001"], revises: [["G3 (plan)", "D-001: wrong cap"]] },
    "009": { profile: "lite", defects, revises },
  } as Record<string, Change>,
});

/** The lines of a summary that name an NFR. */
export const naming = (out: string, ...nfrs: string[]): string[] => out.split("\n").filter((l) => nfrs.some((n) => l.includes(n)));
