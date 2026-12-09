// C004-TC for C004-TS-104 (C004-AC-102.1, C004-REQ-102): without a constitution, usage reading is off.
import { test } from "node:test";
import assert from "node:assert/strict";
import { below, recordExists, runLogged, usageWorkspace } from "./fixture.ts";

test("C004-TS-104 — no constitution, no transcript read", () => {
  const ws = usageWorkspace({ constitution: null });
  try {
    const r = runLogged(ws, ["usage", "002"]);
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.equal(r.stdout, "Usage CHG-002 — usage reading off\nopen window: not measured (usage reading off)\n");
    assert.deepEqual(below(r.accessed, ws.config), [], "no file below the transcript folder opened");
    assert.equal(recordExists(ws), false);
  } finally {
    ws.cleanup();
  }
});
