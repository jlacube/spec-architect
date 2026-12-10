// C004-TC for C004-TS-403 (C004-AC-401.1, C004-REQ-401): a batch skips a tombstoned number.
import { test } from "node:test";
import assert from "node:assert/strict";
import { idWorkspace } from "./change-fixture.ts";

test("C004-TS-403 — batch skips a tombstoned number", () => {
  const ws = idWorkspace(["C001-REQ-013"]);
  try {
    const r = ws.next("--count", "3");
    assert.equal(r.code, 0, r.stderr);
    assert.equal(r.stdout, "C001-REQ-012\nC001-REQ-014\nC001-REQ-015\n");
  } finally {
    ws.cleanup();
  }
});
