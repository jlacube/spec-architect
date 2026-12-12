// C004-TC for C004-TS-154 (C004-AC-116.1, C004-REQ-116): ranges and thresholds read the usage record only. Row 1
// (`estimate`, C004-T-017); row 2 (the thresholds of `gate show`) comes with C004-T-018.
import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateWorkspace, TS128 } from "./estimate-fixture.ts";

test("C004-TS-154 — ranges read the usage record only: sdd estimate 008 10-spec without a transcript folder", () => {
  const ws = estimateWorkspace({ ...TS128, reading: "yes" });
  try {
    const r = ws.estimate("008", "10-spec");
    assert.equal(r.code, 0, r.stderr);
    assert.match(r.stdout, /^Range 10-spec \(full, first pass\): total 9,000,000 – 12,000,000 · .* · 3 changes$/m);
  } finally {
    ws.cleanup();
  }
});
