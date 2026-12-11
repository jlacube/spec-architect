// C004-TC for C004-TS-412 (C004-AC-403.1, C004-REQ-403): a review baseline leaves the approval baseline alone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedSpecFixture, changes, mustRun, reword } from "./change-fixture.ts";

test("C004-TS-412 — review baseline leaves the approval baseline alone", () => {
  const f = approvedSpecFixture();
  try {
    reword(f, "C001-REQ-101");
    const approvals = f.read("approvals.json");
    mustRun(f, "review-baseline", "001", "10-spec");
    assert.deepEqual(changes(f, "approval").ids, { added: [], modified: ["C001-REQ-101"], removed: [] });
    assert.equal(f.read("approvals.json"), approvals);
  } finally {
    f.cleanup();
  }
});
