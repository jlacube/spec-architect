// C007-TC-059 — verifies C007-TS-304 (C007-AC-301.1, C007-REQ-301): an upgraded strategy without a milestone raises no finding.
import { test } from "node:test";
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { bundleLint, COMMENT, runs, STRATEGY, tableLines, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-304 — upgraded strategy without a milestone raises no finding for its carried rows", () => {
  withPlan(upgradePlan(), (ws) => {
    upgrade(ws);
    assert.equal(runs(ws.read(STRATEGY), tableLines()), 1);
    const codes = ["LINT-DEMO-001", "LINT-PLAN-001", "TR-12", "TR-13"];
    assert.deepEqual(bundleLint(ws).filter((f) => codes.includes(f.code) && f.path.endsWith(STRATEGY)), []);
    assert.ok(ws.read(STRATEGY).split("\n").includes(COMMENT));
  });
});
