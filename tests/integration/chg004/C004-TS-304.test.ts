// C004-TC for C004-TS-304 (C004-AC-303.1, C004-REQ-303): the correction check lists added and removed IDs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { type ChangeFixture, correctionCheck, openCorrection, REQUIREMENTS, summary } from "./change-fixture.ts";

const addScenario = (f: ChangeFixture) =>
  f.edit("10-spec/20-capabilities/CAP-01-export/acceptance.md", "#### C001-AC-102.1", "```gherkin\nScenario: C001-TS-103 — another\n  Given a\n  When b\n  Then d\n```\n\n#### C001-AC-102.1");

const removeReq102 = (f: ChangeFixture) => {
  const text = f.read(REQUIREMENTS);
  f.edit(REQUIREMENTS, text.slice(text.indexOf("### C001-REQ-102")), "");
};

/** A task file C001-T-003, a copy of C001-T-002 under its own ID. */
const addTask = (f: ChangeFixture) =>
  writeFileSync(join(f.dir, "20-plan", "50-tasks", "T-003-extra.md"), f.read("20-plan/50-tasks/T-002-name.md").split("C001-T-002").join("C001-T-003").split("Task 002").join("Task 003"));

const ROWS: [string, (f: ChangeFixture) => void, string][] = [
  ['"C001-TS-103" added under "C001-AC-101.1"', addScenario, "added C001-TS-103 (10-spec)"],
  ['the heading block of "C001-REQ-102" removed', removeReq102, "removed C001-REQ-102 (10-spec)"],
  ['"C001-T-003" added in the stale phase "20-plan"', addTask, "added C001-T-003 (20-plan)"],
];

for (const [edit, apply, listed] of ROWS) {
  test(`C004-TS-304 — correction check lists added and removed IDs: ${edit}`, () => {
    const f = openCorrection();
    try {
      apply(f);
      const check = correctionCheck(summary(f, "10-spec"));
      assert.ok(check, "a correction check is printed");
      assert.ok(check.includes(listed), check);
      assert.notEqual(check, "Correction check: pass");
    } finally {
      f.cleanup();
    }
  });
}
