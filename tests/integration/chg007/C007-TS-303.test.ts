// C007-TC-057 — verifies C007-TS-303 (C007-AC-301.1, C007-REQ-301): a carried row that names no milestone gives none a demo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { addMilestones, bundleLint, STRATEGY, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-303 — carried row that names no milestone gives no milestone a demo", () => {
  withPlan(upgradePlan(), (ws) => {
    upgrade(ws);
    addMilestones(ws, "C001-T-002");
    const found = bundleLint(ws).filter((f) => f.code === "LINT-DEMO-001");
    assert.equal(found.length, 1, JSON.stringify(found));
    assert.ok(found[0]!.path.endsWith(STRATEGY));
    assert.equal(found[0]!.message, "C001-M-01 has no complete demo block and no complete demo exception: no row of the demo table names it");
  });
});
