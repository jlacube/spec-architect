// C007-TC-066 — verifies C007-TS-311 (C007-AC-301.1, C007-REQ-301): a second run carries nothing twice.
import { test } from "node:test";
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { runs, STRATEGY, tableLines, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-311 — second run carries nothing twice", () => {
  withPlan(upgradePlan(), (ws) => {
    upgrade(ws);
    const before = ws.read(STRATEGY);
    assert.equal(runs(before, tableLines()), 1);
    const out = upgrade(ws);
    assert.match(out, /CHG-001.*already full/);
    assert.equal(ws.read(STRATEGY), before);
  });
});
