// C004-TC for C004-TS-108 (C004-AC-104.1, C004-REQ-104): a refused approval appends nothing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateWorkspace } from "./fixtures.ts";

test("C004-TS-108 — a refused approval appends nothing", () => {
  const ws = gateWorkspace({ state: "plan-in-review", others: 1 });
  try {
    // One lint error in 20-plan: the task implements a requirement that no phase defines.
    ws.edit("20-plan/50-tasks/T-002-name.md", "implements: [C001-REQ-102]", "implements: [C001-REQ-102, C001-REQ-199]");
    const lint = ws.sdd("lint", "001", "--phase", "20-plan");
    const error = /^error (\S+) /m.exec(lint.stdout)?.[1];
    assert.ok(error, `lint reports an error: ${lint.stdout}`);
    assert.match(lint.stdout, /^lint: 1 error,/m);
    const before = ws.record();
    const r = ws.sdd("gate", "approve", "001", "20-plan", "--note", "Approve", "--by", "p01");
    assert.notEqual(r.code, 0);
    assert.match(r.stdout + r.stderr, new RegExp(error));
    assert.deepEqual(ws.record(), before);
  } finally {
    ws.cleanup();
  }
});
