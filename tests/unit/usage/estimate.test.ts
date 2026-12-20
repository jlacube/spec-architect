// C004-T-017 (C004-REQ-112, C004-REQ-113; C004-IF-003 §10): the range of a phase, by tables — the filters, the sum of two
// windows, the lowest and highest per measure, and the labels; and the revision kind of the open window.
import { test } from "node:test";
import assert from "node:assert/strict";
import { COMPARE_LINE, estimateLines, openKind, rangeOf } from "../../../src/usage/estimate.ts";
import type { RevisionKind, UsageEntry } from "../../../src/usage/record.ts";

const entry = (change: string, phase: UsageEntry["phase"], kind: RevisionKind | null, total: number | null, extra: { cache_reads?: number; output?: number; working_time?: number; requests?: number } = {}): UsageEntry => ({
  schema: 1,
  change,
  phase,
  event: "approval",
  time: "2026-11-20T10:00:00+01:00",
  kind,
  opens: null,
  baseline: false,
  host: "claude-code",
  window_opened: null,
  totals: total === null ? null : { total, input: total, cache_creation: 0, cache_reads: extra.cache_reads ?? 0, output: extra.output ?? 0, working_time: extra.working_time ?? 0, sdd_calls: 0, requests: extra.requests ?? 1 },
  by_role: null,
  unassigned: null,
  unreadable: { files: 0, lines: 0 },
});

const PROFILES = new Map([
  ["CHG-005", "full"],
  ["CHG-006", "full"],
  ["CHG-007", "full"],
  ["CHG-008", "full"],
  ["CHG-009", "lite"],
]);

test("rangeOf: only other changes of the profile, with the phase and kind, non-null totals and a request", () => {
  const entries = [
    entry("CHG-005", "10-spec", "first pass", 100),
    entry("CHG-008", "10-spec", "first pass", 999), // the change itself
    entry("CHG-009", "10-spec", "first pass", 999), // another profile
    entry("CHG-006", "20-plan", "first pass", 999), // another phase
    entry("CHG-006", "10-spec", "correction", 999), // another kind
    entry("CHG-007", "10-spec", "first pass", null), // no totals
    entry("CHG-007", "10-spec", "first pass", 0, { requests: 0 }), // no request
    entry("CHG-011", "10-spec", "first pass", 999), // no change.md
  ];
  assert.deepEqual(rangeOf(entries, PROFILES, "CHG-008", "full", "10-spec", "first pass"), { changes: 1, range: { total: [100, 100], cache_reads: [0, 0], output: [0, 0], working_time: [0, 0] } });
});

test("rangeOf: two windows of one change sum; each measure takes its own lowest and highest", () => {
  const entries = [
    entry("CHG-005", "10-spec", "revision", 400, { cache_reads: 10, output: 5, working_time: 60 }),
    entry("CHG-005", "10-spec", "revision", 600, { cache_reads: 10, output: 5, working_time: 60 }),
    entry("CHG-006", "10-spec", "revision", 900, { cache_reads: 50, output: 1, working_time: 30 }),
  ];
  assert.deepEqual(rangeOf(entries, PROFILES, "CHG-008", "full", "10-spec", "revision"), { changes: 2, range: { total: [900, 1000], cache_reads: [20, 50], output: [1, 10], working_time: [30, 120] } });
});

test("rangeOf: no entry, no range", () => {
  assert.deepEqual(rangeOf([], PROFILES, "CHG-008", "full", "10-spec", "first pass"), { changes: 0, range: null });
});

test("estimateLines: labels by the number of changes, and the measured line above the top", () => {
  const base = { phase: "10-spec", profile: "full", kind: "first pass" as const, measured: null, above_top: false };
  const range = { total: [1000, 2000] as [number, number], cache_reads: [0, 0] as [number, number], output: [0, 0] as [number, number], working_time: [3600, 7260] as [number, number] };
  assert.deepEqual(estimateLines({ ...base, changes: 0, label: "no recorded change", range: null })[0], "Range 10-spec (full, first pass): no recorded change");
  assert.match(estimateLines({ ...base, changes: 1, label: "few data", range })[0]!, / · working time 1 h 00 min – 2 h 01 min · 1 change · few data$/);
  assert.match(estimateLines({ ...base, changes: 3, label: null, range })[0]!, / · 3 changes$/);
  const measured = { total: 2500, cache_reads: 1, output: 2, working_time: 90, since: "2026-11-20T09:00:00+01:00" };
  assert.match(estimateLines({ ...base, changes: 3, label: null, range, measured, above_top: true })[2]!, /^Measured \(open window since 2026-11-20 \d{2}:00\): total 2,500 · cache reads 1 · output 2 · working time 1 min · above the top of the range$/);
  assert.match(estimateLines({ ...base, changes: 3, label: null, range, measured: { since: measured.since, total: null }, above_top: false })[2]!, /: not measured$/);
});

test("estimateLines: the Compare line always follows the range line, before the measured line (C004-REQ-121, D-006)", () => {
  const base = { phase: "10-spec", profile: "full", kind: "first pass" as const, measured: null, above_top: false };
  const range = { total: [1000, 2000] as [number, number], cache_reads: [0, 0] as [number, number], output: [0, 0] as [number, number], working_time: [3600, 7260] as [number, number] };
  const compare = 'Compare: README, section "Architect compared with a plain session"';
  assert.equal(COMPARE_LINE, compare);
  assert.deepEqual(estimateLines({ ...base, changes: 0, label: "no recorded change", range: null }), ["Range 10-spec (full, first pass): no recorded change", compare]);
  assert.deepEqual(estimateLines({ ...base, changes: 1, label: "few data", range })[1], compare);
  assert.equal(estimateLines({ ...base, changes: 3, label: null, range }).length, 2);
  const measured = { total: 2500, cache_reads: 1, output: 2, working_time: 90, since: "2026-11-20T09:00:00+01:00" };
  const withMeasured = estimateLines({ ...base, changes: 3, label: null, range, measured, above_top: true });
  assert.equal(withMeasured.length, 3);
  assert.equal(withMeasured[1], compare);
  assert.match(withMeasured[2]!, /^Measured /);
});

test("openKind: the kind of the last Revise row of a phase in revision, else first pass", () => {
  const md = (status: string, rows: string[]) =>
    `---\nid: CHG-008\nphases:\n  10-spec: { status: ${status} }\n---\n# CHG-008\n\n## Gate log\n| Date | Gate | Decision | Words of approver | Waivers | Usage |\n|---|---|---|---|---|---|\n${rows.map((d) => `| 2026-11-20 | G2 (spec) | ${d} | "r" | none | unavailable |\n`).join("")}`;
  assert.equal(openKind(md("approved", []), "10-spec"), "first pass");
  assert.equal(openKind(md("in-revision", ["**Revise** (correction)"]), "10-spec"), "correction");
  assert.equal(openKind(md("in-revision", ["**Revise** (correction)", "**Revise** (revision)"]), "10-spec"), "revision");
  assert.equal(openKind(md("in-revision", ["**Revise**"]), "10-spec"), "revision");
});
