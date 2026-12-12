// C004-TC for C004-TS-314 (C004-AC-309.1, C004-REQ-309): approving the later phase first is refused.
import { test } from "node:test";
import assert from "node:assert/strict";
import { days45, gateLog, openCorrection, phaseStatus } from "./change-fixture.ts";

test("C004-TS-314 — later phase first is refused", () => {
  const f = openCorrection();
  try {
    days45(f);
    const rows = gateLog(f).length;
    const r = f.sdd("gate", "approve", "001", "20-plan", "--note", "Approve: 45 days");
    assert.notEqual(r.code, 0);
    assert.match(r.stdout + r.stderr, /10-spec/);
    assert.match(r.stdout + r.stderr, /not approved|in-revision/);
    assert.equal(phaseStatus(f, "20-plan"), "stale");
    assert.equal(gateLog(f).length, rows);
  } finally {
    f.cleanup();
  }
});
