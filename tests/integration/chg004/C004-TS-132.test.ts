// C004-TC for C004-TS-132 (C004-AC-113.1, C004-REQ-113): three changes need no label.
import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateWorkspace, TS128 } from "./estimate-fixture.ts";

test("C004-TS-132 — three changes need no label", () => {
  const ws = estimateWorkspace(TS128);
  try {
    const r = ws.estimate("008", "10-spec");
    assert.equal(r.code, 0, r.stderr);
    assert.ok(!r.stdout.includes("few data") && !r.stdout.includes("no recorded change"), r.stdout);
  } finally {
    ws.cleanup();
  }
});
