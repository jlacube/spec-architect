// C004-TC-053 (C004-TS-135, C004-AC-115.1, C004-REQ-115): the conductor agent of each generated host package marks the range it states as
// "measured on Claude Code"; one test per Examples row (rows from the spec). The Claude Code plugin states the range without the mark,
// and both name the README section that compares Architect with a plain session (C004-REQ-114, C004-REQ-121).
import { test } from "node:test";
import assert from "node:assert/strict";
import { flat } from "./author-texts.ts";
import { conductorTexts, examples } from "./conductor-texts.ts";

/** The README section that the range rule names (C004-T-027 step 1; C004-T-041 writes it with this heading). */
export const README_SECTION = "Architect compared with a plain session";

/** The conductor's rule on stating the range: its bullet that names `sdd estimate`. */
const rangeRule = (text: string): string => flat(text).split(/ (?=- )/).find((b) => /^- State the range that `sdd estimate` prints/.test(b)) ?? "";

const { header, rows } = examples("CAP-01-cost-and-token-efficiency", "C004-TS-135");
const col = header.indexOf("host");

rows.forEach((row, i) => {
  test(`C004-TS-135 row ${i + 1} — the ${row[col]} package marks the range as measured on Claude Code`, () => {
    const pkg = row[col] === "OpenCode" ? ("OpenCode package" as const) : row[col] === "Copilot" ? ("Copilot package" as const) : null;
    assert.ok(pkg, `unknown host ${row[col]}`);
    const rule = rangeRule(conductorTexts(pkg!)["sdd-conductor"]);
    assert.ok(rule, "no rule on stating the range");
    assert.match(rule, /measured on Claude Code/);
    assert.ok(rule.includes(README_SECTION), rule);
  });
});

test("C004-TS-135 — the Claude Code plugin states the range without the mark, naming the comparison section", () => {
  const rule = rangeRule(conductorTexts("Claude Code plugin")["sdd-conductor"]);
  assert.ok(rule, "no rule on stating the range");
  assert.doesNotMatch(rule, /measured on Claude Code/);
  assert.ok(rule.includes(README_SECTION), rule);
});
