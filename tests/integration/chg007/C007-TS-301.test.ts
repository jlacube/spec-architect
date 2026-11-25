// C007-TC-055 — verifies C007-TS-301 (C007-AC-301.1, C007-REQ-301): the table lines are moved unchanged into the strategy.
import { test } from "node:test";
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { changeFiles, COMMENT, exists, ROWS, runs, STRATEGY, tableLines, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-301 — table lines moved unchanged into the strategy", () => {
  withPlan(upgradePlan(), (ws) => {
    upgrade(ws);
    const lines = ws.read(STRATEGY).split("\n");
    const heading = lines.indexOf("### Checkpoints");
    const comment = lines.indexOf(COMMENT);
    const table = lines.indexOf(tableLines()[0]!);
    assert.ok(heading > 0 && comment > heading && table > comment, lines.join("\n"));
    assert.deepEqual(lines.slice(table, table + 6), tableLines());
    assert.equal(runs(ws.read(STRATEGY), tableLines()), 1);
    for (const row of ROWS) assert.deepEqual(changeFiles(ws).filter((p) => ws.read(p).includes(row)), [STRATEGY]);
    assert.equal(exists(ws, "20-plan/plan.md"), false);
  });
});
