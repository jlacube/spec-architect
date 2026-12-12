// C004-TC for C004-TS-139 (C004-AC-117.1, C004-REQ-117): the target lines of a lite change use the mean of its baseline
// changes. Working times print as durations: 7,000 s is 1 h 56 min, 7,290 s is 2 h 01 min, 8,100 s is 2 h 15 min.
import { test } from "node:test";
import assert from "node:assert/strict";
import { naming, targetWorkspace, TS139 } from "./target-fixture.ts";

test("C004-TS-139 — target line of a lite change uses the mean of its baseline changes", () => {
  const ws = targetWorkspace(TS139);
  try {
    const r = ws.show("009", "20-plan");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(naming(r.stdout, "C004-NFR-101", "C004-NFR-102", "C004-NFR-103"), [
      "Target total (C004-NFR-101): 9,000,000 · threshold 8,800,000 (80 % of 11,000,000, lite: CHG-005, CHG-006) · above",
      "Target working time (C004-NFR-102): 1 h 56 min · threshold 2 h 01 min (90 % of 2 h 15 min, lite: CHG-005, CHG-006) · within",
      "Target sdd calls (C004-NFR-103): 180 · threshold 175 (50 % of 350, lite: CHG-005, CHG-006) · above",
    ]);
  } finally {
    ws.cleanup();
  }
});
