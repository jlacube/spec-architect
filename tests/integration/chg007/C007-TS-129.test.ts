// C007-TC-020 — verifies C007-TS-129 (C007-AC-115.1, C007-REQ-115): evidence of the same demo recorded again.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedHash, evidencePlan, hash, record, TRANSCRIPT } from "./archive-plan.ts";
import { withPlan } from "./full-plan.ts";
import { ok, phaseStatus } from "./gate-plan.ts";

const FILE = "docs/demos/002-csv-export/C002-T-003/transcript.txt";

test("C007-TS-129 — evidence of the same demo recorded again", () => {
  withPlan(evidencePlan("full"), (ws) => {
    record(ws, FILE, TRANSCRIPT);
    assert.equal(hash(ws), approvedHash(ws));
    record(ws, FILE, TRANSCRIPT.split("1 row").join("2 rows"));
    assert.equal(hash(ws), approvedHash(ws));
    ok(ws, "stale", "check", "002");
    assert.equal(phaseStatus(ws), "approved");
  });
});
