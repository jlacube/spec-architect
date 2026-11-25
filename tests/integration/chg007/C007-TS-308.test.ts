// C007-TC-063 — verifies C007-TS-308 (C007-AC-301.1, C007-REQ-301): the IDs named by the rows are preserved.
import { test } from "node:test";
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { traceIds, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-308 — IDs named by the rows preserved", () => {
  withPlan(upgradePlan(), (ws) => {
    const before = traceIds(ws);
    upgrade(ws);
    const ids = traceIds(ws);
    assert.deepEqual(ids, before);
    for (const id of ["C001-T-001", "C001-T-002", "C001-T-004", "C001-TS-101", "C001-TS-102"]) assert.ok(ids.includes(id), id);
    assert.ok(!ids.includes("C001-M-01"));
  });
});
