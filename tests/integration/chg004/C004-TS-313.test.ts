// C004-TC for C004-TS-313 (C004-AC-309.1, C004-REQ-309): the second phase is re-approved with the same words.
import { test } from "node:test";
import assert from "node:assert/strict";
import { days45, gateLog, mustRun, openCorrection, phaseStatus } from "./change-fixture.ts";

test("C004-TS-313 — second phase re-approved with the same words", () => {
  const f = openCorrection();
  try {
    days45(f);
    mustRun(f, "gate", "approve", "001", "10-spec", "--note", "Approve: 45 days");
    const r = f.sdd("gate", "approve", "001", "20-plan", "--note", "Approve: 45 days");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.equal(phaseStatus(f, "20-plan"), "approved");
    assert.deepEqual(gateLog(f).slice(-2).map((row) => [row[1], row[3]]), [["G2 (spec)", '"Approve: 45 days"'], ["G3 (plan)", '"Approve: 45 days"']]);
  } finally {
    f.cleanup();
  }
});
