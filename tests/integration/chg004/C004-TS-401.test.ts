// C004-TC for C004-TS-401 (C004-AC-401.1, C004-REQ-401): `sdd id next` without a count records one ID, then prints it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { idWorkspace } from "./change-fixture.ts";

test("C004-TS-401 — id next persists first", () => {
  const ws = idWorkspace();
  try {
    const r = ws.next();
    assert.equal(r.code, 0, r.stderr);
    assert.equal(r.stdout, "C001-REQ-012\n");
    assert.equal(ws.allocated(), 12);
    assert.equal(ws.next().stdout, "C001-REQ-013\n");
  } finally {
    ws.cleanup();
  }
});
