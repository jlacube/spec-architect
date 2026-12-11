// C004-TC for C004-TS-407 (C004-AC-402.1, C004-REQ-402): linked IDs reach into another phase.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, changes, reword } from "./change-fixture.ts";

test("C004-TS-407 — linked IDs in another phase", () => {
  const f = approvedFixture();
  try {
    reword(f, "C001-REQ-101");
    const linked = changes(f, "approval").linked("C001-REQ-101");
    assert.ok(linked.includes("C001-T-001"), linked.join(", "));
    assert.ok(!linked.includes("C001-T-002"), linked.join(", "));
  } finally {
    f.cleanup();
  }
});
