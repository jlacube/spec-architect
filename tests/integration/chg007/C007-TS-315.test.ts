// C007-TC-071 — verifies C007-TS-315 (C007-AC-302.1, C007-REQ-302): the upgrade gives no way around the demo of a milestone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { addMilestones, bundleLint, filesWithDemoTable, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-315 — upgrade gives no way around the demo of a milestone", () => {
  withPlan(upgradePlan({ form: "none" }), (ws) => {
    const before = bundleLint(ws).filter((f) => f.code === "LINT-DEMO-001");
    assert.deepEqual(before.map((f) => f.message), ["No complete checkpoint row: the Strategy section holds no checkpoint table"]);
    upgrade(ws);
    addMilestones(ws, "C001-T-002", "C001-T-004");
    assert.deepEqual(filesWithDemoTable(ws), []);
    const found = bundleLint(ws).filter((f) => f.code === "LINT-DEMO-001");
    assert.deepEqual(found.map((f) => [f.severity, f.ids]), [["error", ["C001-M-01"]], ["error", ["C001-M-02"]]]);
  });
});
