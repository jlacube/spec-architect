// C007-TC-106 — supporting test of the outline helper (C007-ADR-004 item 2), on made-up Examples.
import { test } from "node:test";
import assert from "node:assert/strict";
import { acceptanceText, differences, examplesOf, scenarioLines } from "./outline.ts";

const TEXT = [
  "# Acceptance",
  "```gherkin",
  "Scenario Outline: C009-TS-101 — made up",
  '  Given <a>',
  "  Then <b>",
  "  Examples:",
  "    | a              | b |",
  "    | x \\| y, `z`   | 1 |",
  '    | "quoted"       |   |',
  "```",
  "```gherkin",
  "Scenario: C009-TS-1010 — another",
  "  Given nothing",
  "```",
].join("\n");

test("C007-TC-106 — the Examples of a scenario, an escaped pipe and an empty cell included", () => {
  assert.deepEqual(examplesOf(TEXT, "C009-TS-101"), { header: ["a", "b"], rows: [["x | y, `z`", "1"], ['"quoted"', ""]] });
  assert.equal(scenarioLines(TEXT, "C009-TS-1010").length, 2);
  assert.throws(() => examplesOf(TEXT, "C009-TS-1010"), /has no Examples/);
  assert.throws(() => examplesOf(TEXT, "C009-TS-102"), /not found/);
});

test("C007-TC-106 — a missing row, an added row, an altered cell and another order are differences", () => {
  const { rows } = examplesOf(TEXT, "C009-TS-101");
  assert.deepEqual(differences(rows, [["x | y, `z`", "1"], ['"quoted"', ""]]), []);
  assert.deepEqual(differences(rows, rows.slice(0, 1)), ['row 2 of the spec is missing: "quoted" | ']);
  assert.deepEqual(differences(rows, [...rows, ["a", "b"]]), ["row 3 is not in the spec: a | b"]);
  assert.deepEqual(differences(rows, [["x | y, z", "1"], rows[1]!]), ['row 1, cell 1: spec "x | y, `z`", test "x | y, z"']);
  assert.equal(differences(rows, [rows[1]!, rows[0]!]).length, 4);
  assert.equal(differences(rows, [rows[0]!, ['"quoted"']]).length, 1);
});

test("C007-TC-106 — the acceptance file of each capability is found", () => {
  for (const ts of ["C007-TS-143", "C007-TS-201", "C007-TS-301"]) assert.ok(scenarioLines(acceptanceText(ts), ts).length > 2, ts);
  assert.throws(() => acceptanceText("C007-TS-901"), /no acceptance file/);
});
