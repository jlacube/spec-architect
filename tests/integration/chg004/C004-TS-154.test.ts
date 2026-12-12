// C004-TC for C004-TS-154 (C004-AC-116.1, C004-REQ-116): ranges and thresholds read the usage record only. Row 1:
// `estimate` (C004-T-017); row 2: the thresholds of `gate show` (C004-T-018). The transcript folder does not exist.
import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateWorkspace, TS128 } from "./estimate-fixture.ts";
import { naming, targetWorkspace, TS138 } from "./target-fixture.ts";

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

test("C004-TS-154 — thresholds read the usage record only: sdd gate show 008 20-plan without a transcript folder", () => {
  const ws = targetWorkspace({ ...TS138, folder: false });
  try {
    const r = ws.show("008", "20-plan");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const lines = naming(r.stdout, "C004-NFR-101", "C004-NFR-102", "C004-NFR-103");
    assert.equal(lines.length, 3);
    // 16,000,000, 32,400 s (9 h 00 min) and 280; the open window of 20-plan could not be measured.
    for (const [i, t] of ["threshold 16,000,000 (", "threshold 9 h 00 min (", "threshold 280 ("].entries()) assert.ok(lines[i]!.includes(t) && lines[i]!.includes("open window not measured"), lines[i]);
  } finally {
    ws.cleanup();
  }
});
