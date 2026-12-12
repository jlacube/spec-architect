// C004-TC for C004-TS-106 (C004-AC-104.1, C004-REQ-104): each gate event appends one entry and leaves the earlier lines as
// they were. Change 001 of fixtures.ts stands for change 002.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateWorkspace } from "./fixtures.ts";

const ROWS: { command: string[]; event: string; phase: string }[] = [
  { command: ["gate", "approve", "001", "20-plan", "--note", "Approve", "--by", "p01"], event: "approval", phase: "20-plan" },
  { command: ["change", "revise", "001", "10-spec", "--kind", "correction", "--reason", "cap is 1.50 USD"], event: "revise", phase: "10-spec" },
  { command: ["change", "stop", "001", "--reason", "superseded by 003"], event: "stop", phase: "20-plan" },
];

for (const { command, event, phase } of ROWS) {
  test(`C004-TS-106 — sdd ${command.slice(0, 2).join(" ")} appends one ${event} entry of ${phase}`, () => {
    const ws = gateWorkspace({ state: "plan-in-review", others: 1 });
    try {
      const before = ws.record()!.toString("utf8");
      assert.equal(before.split("\n").filter(Boolean).length, 3);
      const r = ws.sdd(...command);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const after = ws.record()!.toString("utf8");
      assert.ok(after.startsWith(before), "the first 3 lines are byte for byte as before");
      const entries = ws.entries();
      assert.equal(entries.length, 4);
      assert.deepEqual([entries[3]!.change, entries[3]!.event, entries[3]!.phase], ["CHG-001", event, phase]);
    } finally {
      ws.cleanup();
    }
  });
}
