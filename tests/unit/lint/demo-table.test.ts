// Supporting tests of the reader of the demo table (C007-ADR-001; C007-IF-01 §2).
// C007-TC-102: plain tables of a full plan. C007-TC-103: comments, fences, global items, wrappers.
// C007-TC-104: the section Strategy of a lite plan.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBlocks } from "../../../src/model/blocks.ts";
import { demoRows, demoTables, globalItems, strategySection, type DemoRow, type DemoTable } from "../../../src/lint/demo-table.ts";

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

const ROW = "| C002-T-001 | C002-M-01 | a | b | C002-TS-101 | | |";
const OTHER = "| C002-T-002 | C002-M-02 | a | b | C002-TS-102 | | |";
const lines = (...l: string[]): number[] => demoRows(read(l)).map((r) => r.line);

test("C007-TC-103 — a comment is left out and does not end the run; the line numbers are those of the file", () => {
  assert.deepEqual(lines(HEADER, SEP, `<!-- ${ROW} -->`, OTHER), [4]);
  assert.deepEqual(lines(HEADER, SEP, "<!--", "", ROW, "-->", OTHER), [7]);
  assert.deepEqual(lines(HEADER, "<!-- a -->", SEP, ROW), [4]);
  assert.deepEqual(lines("---", HEADER, "---", "<!-- x", "-->", HEADER, SEP, ROW), [8]);
  assert.deepEqual(lines(HEADER, SEP, ROW, "", OTHER), [3]);
  assert.deepEqual(lines(HEADER, SEP, ROW, "text", OTHER), [3]);
});

test("C007-TC-103 — a comment in a cell leaves the cell empty, text around comments stays", () => {
  const r = one("| C002-T-001 | C002-M-01 | <!-- steps --> | b <!-- x --> c<!-- y --> | C002-TS-101 | | |");
  assert.deepEqual([r.parts.Steps, r.parts["Expected result"]], ["", "b  c"]);
  assert.deepEqual(lines(HEADER, SEP, `<!-- a --> ${ROW}`), [3]);
});

test("C007-TC-103 — a fence and a comment do not open inside each other", () => {
  assert.deepEqual(lines("<!--", "```", "-->", HEADER, SEP, ROW), [6]);
  assert.deepEqual(lines("```", "<!--", "```", HEADER, SEP, ROW, "-->"), [6]);
  assert.deepEqual(lines("```markdown", HEADER, SEP, ROW, "```"), []);
  assert.deepEqual(lines(HEADER, SEP, ROW, "~~~", OTHER, "~~~", OTHER), [3]);
  assert.deepEqual(lines("<!-- a -->```", HEADER, SEP, ROW, "<!--", "```", HEADER, SEP, ROW), [9]);
});

test("C007-TC-103 — a comment that is never closed is text", () => {
  assert.deepEqual(lines("<!-- open", HEADER, SEP, ROW), [4]);
  assert.deepEqual(lines("<!-- open", HEADER, SEP, ROW, "-->", OTHER), []);
});

test("C007-TC-103 — the bounds of a global item", () => {
  const present = (s: string): boolean => !one(`| T-001 | M-01 | a | b | ${s} | | |`).absent.has("Scenarios");
  for (const s of ["DOD-G-02", "`DOD-G-02`", "DOD-G-123", "see DOD-G-02.", "(DOD-G-02)", "DOD-001, DOD-G-02"]) assert.ok(present(s), s);
  for (const s of ["DOD-G-2", "C002-DOD-G-02", "dod-g-02", "xDOD-G-02", "DOD-G-02x", "DOD-G-02-1", "DOD-G-02.1", "§DOD-G-02", "_DOD-G-02"]) assert.ok(!present(s), s);
  assert.ok(one("| DOD-G-02 | M-01 | a | b | TS-101 | | |").absent.has("After"));
  assert.deepEqual(globalItems("DOD-G-02, `DOD-G-06`, C002-DOD-G-07"), ["DOD-G-02", "DOD-G-06"]);
});

test("C007-TC-103 — the wrappers of Reason", () => {
  for (const r of ["Foundation", "`foundation`", "**foundation**", "_FOUNDATION_", "` foundation `", "***`foundation`***"]) assert.equal(one(`| | M-01 | | | | ${r} | s |`).reason, "foundation", r);
  for (const r of ["*foundation", "foundation*", "*foundation_", '"foundation"', "foundation.", "*"]) assert.equal(one(`| | M-01 | | | | ${r} | s |`).reason, null, r);
});

const lite = (...l: string[]): number[] => demoRows(read(l, "lite")).map((r) => r.line);

test("C007-TC-104 — a lite plan is read from its heading Strategy to the next heading of level 1 or 2", () => {
  assert.deepEqual(lite("# Plan", "## Strategy", "### Checkpoints", HEADER, SEP, ROW, "### More", HEADER, SEP, OTHER, "## Tasks", HEADER, SEP, ROW), [6, 10]);
  assert.deepEqual(lite("## Strategy", "# Other", HEADER, SEP, ROW), []);
  assert.deepEqual(lite(HEADER, SEP, ROW, "", "## Strategy", "text"), []);
  for (const h of ["## Strategy and approach", "## strategy", "### Strategy", "# Strategy", "## 1. Strategy"]) assert.deepEqual(lite(h, HEADER, SEP, ROW), [], h);
  assert.deepEqual(lite("## Strategy ##", "<!--", ROW, "-->", HEADER, SEP, ROW), [7]);
});

test("C007-TC-104 — the place of the section and of two demo tables", () => {
  const l = ["## Strategy", HEADER, SEP, "", HEADER, SEP, ROW, "## Tasks"];
  assert.deepEqual(strategySection({ lines: l, blocks: parseBlocks(l, 1) }), { line: 1, end: 7 });
  assert.deepEqual(read(l, "lite").map((t) => [t.headerLine, t.rows.length]), [[2, 0], [5, 1]]);
  assert.equal(strategySection({ lines: ["text"], blocks: parseBlocks(["text"], 1) }), null);
});

test("C007-TC-102 — the cells as written and the header come with the rows", () => {
  const t = read(["| Milestone | Reason | WHY | Owner |", "|---|---|---|---|", "| C002-M-01, C002-M-02 | — | s | Ana |"]);
  assert.deepEqual(t[0]!.header, ["milestone", "reason", "why", "owner"]);
  assert.deepEqual([...t[0]!.rows[0]!.cells], [["milestone", "C002-M-01, C002-M-02"], ["reason", "—"], ["why", "s"], ["owner", "Ana"]]);
  assert.equal(t[0]!.rows[0]!.milestone, "C002-M-01");
});

test("C007-TC-102 — an escaped pipe is text of its cell", () => {
  assert.equal(one("| T-001 | M-01 | `orders export \\| sort` | b | TS-101 | | |").parts.Steps, "`orders export | sort`");
});
