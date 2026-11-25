// C007-TC-023 — verifies C007-TS-131 (C007-AC-115.1, C007-REQ-115): evidence written into an approved plan file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedHash, evidencePlan, hash, TRANSCRIPT } from "./archive-plan.ts";
import { STRATEGY, withPlan } from "./full-plan.ts";
import { ok, phaseStatus } from "./gate-plan.ts";

test("C007-TS-131 — evidence written into an approved plan file still makes the plan stale", () => {
  withPlan(evidencePlan("full"), (ws) => {
    assert.equal(hash(ws), approvedHash(ws));
    ws.write(STRATEGY, ws.read(STRATEGY) + "\n" + TRANSCRIPT);
    assert.notEqual(hash(ws), approvedHash(ws));
    ok(ws, "stale", "check", "002");
    assert.equal(phaseStatus(ws), "stale");
  });
});
