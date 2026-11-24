// Supporting tests of the reader of the demo table (C007-ADR-001; C007-IF-01 §2).
// C007-TC-102: plain tables of a full plan.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBlocks } from "../../../src/model/blocks.ts";
import { demoRows, demoTables, type DemoRow, type DemoTable } from "../../../src/lint/demo-table.ts";

const read = (lines: string[], profile: "lite" | "full" = "full"): DemoTable[] => demoTables({ lines, blocks: parseBlocks(lines, 1) }, profile, "002");

const HEADER = "| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |";
const SEP = "|---|---|---|---|---|---|---|";
const one = (cells: string): DemoRow => {
  const rows = demoRows(read([HEADER, SEP, cells]));
  assert.equal(rows.length, 1);
  return rows[0]!;
};
const absent = (r: DemoRow): string[] => [...r.absent];

test("C007-TC-102 — a demo table is found by its header, in any order and letter case, beside further columns", () => {
  const t = read([
    "# Strategy",
    "| Decision | Reason | Source |",
    "|---|---|---|",
    "| a | b | c |",
    "",
    "| ID | Name | Goal | Exit criterion | Tasks |",
    "|---|---|---|---|---|",
    "| C002-M-01 | One | g | e | C002-T-001 |",
    "",
    "| SCENARIOS | expected result | Owner | STEPS | after |",
    "|---|---|---|---|---|",
    "| C002-TS-101 | a file | Ana | `run` | C002-T-001 |",
    "",
    "| Milestone | WHY | reason |",
    "|---|---|---|",
    "| C002-M-01 | no host yet | external-dependency |",
    "",
    "| After | Milestone | Steps | Expected result |",
    "|---|---|---|---|",
    "| C002-T-001 | C002-M-01 | a | b |",
  ]);
  assert.deepEqual(t.map((x) => [x.headerLine, x.rows.map((r) => [r.line, r.complete, r.milestone])]), [
    [10, [[12, true, null]]],
    [14, [[16, true, "C002-M-01"]]],
  ]);
});

test("C007-TC-102 — absent parts in column order; a row of either kind needs its own parts only", () => {
  const demo = one("| C002-T-001 | C002-M-01 | run | a file | C002-TS-101 | — | — |");
  assert.deepEqual([demo.kind, demo.complete, demo.milestone, absent(demo)], ["demo", true, "C002-M-01", ["Reason", "Why"]]);
  const none = one("| | C002-M-01 | | | | | |");
  assert.deepEqual([none.kind, none.complete, absent(none)], ["demo", false, ["After", "Steps", "Expected result", "Scenarios", "Reason", "Why"]]);
  const exception = one("| | C002-M-01 | | | | foundation | No code yet. |");
  assert.deepEqual([exception.kind, exception.complete, exception.reason], ["exception", true, "foundation"]);
  const why = one("| C002-T-001 | C002-M-01 | run | ok | | foundation | |");
  assert.deepEqual([why.kind, why.complete, absent(why)], ["exception", false, ["Scenarios", "Why"]]);
});

test("C007-TC-102 — After holds a task ID, Scenarios a TS ID or a DoD ID, in full or short form", () => {
  for (const s of ["C002-TS-101", "TS-101", "C002-DOD-001", "DOD-001", "`C002-TS-101`"]) assert.ok(one(`| T-001 | M-01 | a | b | ${s} | | |`).complete, s);
  for (const s of ["C002-TC-001", "C002-REQ-101", "DoD", "all scenarios"]) assert.equal(absent(one(`| T-001 | M-01 | a | b | ${s} | | |`))[0], "Scenarios", s);
  assert.ok(one("| the last task | `M-01` | a | b | TS-101 | | |").absent.has("After"));
});

test("C007-TC-102 — the listed reasons and the empty dashes", () => {
  for (const r of ["foundation", "no-visible-effect", "external-dependency"]) assert.equal(one(`| | M-01 | | | | ${r} | s |`).reason, r);
  for (const r of ["cost", "release", "external dependency", "*foundation"]) {
    const row = one(`| | M-01 | | | | ${r} | s |`);
    assert.deepEqual([row.kind, row.reason, row.complete], ["exception", null, false], r);
  }
  for (const d of ["-", "–", "—"]) {
    assert.equal(one(`| T-001 | M-01 | a | b | TS-101 | ${d} | ${d} |`).kind, "demo", d);
    assert.ok(one(`| T-001 | M-01 | ${d} | b | TS-101 | | |`).absent.has("Steps"), d);
  }
  assert.equal(one("| T-001 | M-01 | -- | b | TS-101 | | |").absent.has("Steps"), false);
});

test("C007-TC-102 — an escaped pipe is text of its cell", () => {
  assert.equal(one("| T-001 | M-01 | `orders export \\| sort` | b | TS-101 | | |").parts.Steps, "`orders export | sort`");
});
