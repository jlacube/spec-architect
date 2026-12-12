// C004-TC for C004-TS-138 (C004-AC-117.1, C004-REQ-117): the target lines of a full change.
import { test } from "node:test";
import assert from "node:assert/strict";
import { naming, targetWorkspace, TS138 } from "./target-fixture.ts";

test("C004-TS-138 — target line of a full change", () => {
  const ws = targetWorkspace(TS138);
  try {
    const r = ws.show("008", "20-plan");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(naming(r.stdout, "C004-NFR-101", "C004-NFR-102", "C004-NFR-103"), [
      "Target total (C004-NFR-101): 15,000,000 · threshold 16,000,000 (80 % of 20,000,000, full: CHG-007) · within",
      "Target working time (C004-NFR-102): 8 h 20 min · threshold 9 h 00 min (90 % of 10 h 00 min, full: CHG-007) · within",
      "Target sdd calls (C004-NFR-103): 250 · threshold 280 (50 % of 560, full: CHG-007) · within",
    ]);
  } finally {
    ws.cleanup();
  }
});
