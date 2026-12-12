// C004-TC for C004-TS-324 (C004-AC-312.1, C004-REQ-312): a usage text with a pipe and a line break stays in its cell.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateLog } from "./change-fixture.ts";
import { gateWorkspace } from "./fixtures.ts";

test("C004-TS-324 — usage text with a pipe and a line break", () => {
  const ws = gateWorkspace({ usage: "no" });
  try {
    const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "ok", "--usage", "a | b\nc");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const row = gateLog(ws).at(-1)!;
    assert.equal(row[5], "a \\| b c");
    assert.equal(row.length, 6);
  } finally {
    ws.cleanup();
  }
});
