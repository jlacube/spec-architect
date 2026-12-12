// C004-TC for C004-TS-330 (C004-AC-309.1, C004-REQ-309): a correction ordered at G3: the plan in review shows the
// correction check.
import { test } from "node:test";
import assert from "node:assert/strict";
import { correctionCheck, days45, mustRun, phaseStatus, planInReview, summary } from "./change-fixture.ts";

test("C004-TS-330 — correction ordered at G3: the plan in review shows the correction check", () => {
  const f = planInReview();
  try {
    mustRun(f, "change", "revise", "001", "10-spec", "--kind", "correction", "--reason", "retention 45 days");
    days45(f);
    assert.equal(correctionCheck(summary(f, "20-plan")), "Correction check: pass");
    assert.equal(phaseStatus(f, "10-spec"), "in-revision");
    assert.equal(phaseStatus(f, "20-plan"), "in-review");
  } finally {
    f.cleanup();
  }
});
