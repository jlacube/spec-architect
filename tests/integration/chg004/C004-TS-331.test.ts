// C004-TC for C004-TS-331 (C004-AC-309.1, C004-REQ-309): a correction ordered at G3 ends with one gate that approves both
// phases.
import { test } from "node:test";
import assert from "node:assert/strict";
import { days45, gateLog, mustRun, phaseStatus, planInReview } from "./change-fixture.ts";

test("C004-TS-331 — a correction ordered at G3 ends with one gate that approves both phases", () => {
  const f = planInReview();
  try {
    mustRun(f, "change", "revise", "001", "10-spec", "--kind", "correction", "--reason", "retention 45 days");
    days45(f);
    mustRun(f, "gate", "approve", "001", "10-spec", "--note", "Approve: 45 days");
    const r = f.sdd("gate", "approve", "001", "20-plan", "--note", "Approve: 45 days");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.equal(phaseStatus(f, "10-spec"), "approved");
    assert.equal(phaseStatus(f, "20-plan"), "approved");
    const log = gateLog(f);
    const revise = log.map((row) => row[2]!.startsWith("**Revise**")).lastIndexOf(true);
    const after = log.slice(revise + 1);
    assert.deepEqual(after.map((row) => [row[1], row[3]]), [["G2 (spec)", '"Approve: 45 days"'], ["G3 (plan)", '"Approve: 45 days"']]);
  } finally {
    f.cleanup();
  }
});
