// C004-TC for C004-TS-325 (C004-AC-312.1, C004-REQ-312): a refused approval writes nothing, with usage reading on.
import { test } from "node:test";
import assert from "node:assert/strict";
import { requirement } from "./change-fixture.ts";
import { gateWorkspace } from "./fixtures.ts";

test("C004-TS-325 — refused approval writes nothing", () => {
  const ws = gateWorkspace();
  try {
    const file = "10-spec/20-capabilities/CAP-01-export/requirements.md";
    ws.edit(file, "### C001-REQ-102 — Name", requirement("C001-REQ-103", "Format", "write an export file as CSV", "C001-US-101", null) + "\n### C001-REQ-102 — Name");
    const changeMd = ws.read("change.md");
    const record = ws.record();
    const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "ok");
    assert.notEqual(r.code, 0);
    assert.match(r.stderr, /C001-REQ-103/);
    assert.match(r.stderr, /lint/i);
    assert.equal(ws.read("change.md"), changeMd);
    assert.deepEqual(ws.record(), record);
  } finally {
    ws.cleanup();
  }
});
