// C004-TC for C004-TS-107 (C004-AC-104.1, C004-REQ-104): the first gate event creates the usage record.
import { test } from "node:test";
import assert from "node:assert/strict";
import { rmSync } from "node:fs";
import { join } from "node:path";
import { gateWorkspace } from "./fixtures.ts";

test("C004-TS-107 — the first gate event creates the usage record", () => {
  const ws = gateWorkspace();
  try {
    rmSync(join(ws.root, ".sdd", "usage.jsonl"));
    const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "Approve", "--by", "p01");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.equal(ws.record()!.toString("utf8").split("\n").filter(Boolean).length, 1);
    const [e] = ws.entries();
    assert.deepEqual([e!.change, e!.event, e!.phase], ["CHG-001", "approval", "10-spec"]);
  } finally {
    ws.cleanup();
  }
});
