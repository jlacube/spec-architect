// C004-TC for C004-TS-141 (C004-AC-118.1, C004-REQ-118): the quality line of a lite change.
import { test } from "node:test";
import assert from "node:assert/strict";
import { naming, targetWorkspace, ts141 } from "./target-fixture.ts";

test("C004-TS-141 — quality line of a lite change", () => {
  const ws = targetWorkspace(ts141(["D-001"], [["G2 (spec)", "defect D-001"]]));
  try {
    const r = ws.show("009", "20-plan");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(naming(r.stdout, "C004-NFR-301"), ["Quality (C004-NFR-301): post-gate errors 1 · pass line 1 (lite: CHG-005, CHG-006) · within"]);
  } finally {
    ws.cleanup();
  }
});
