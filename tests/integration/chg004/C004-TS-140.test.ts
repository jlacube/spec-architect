// C004-TC for C004-TS-140 (C004-AC-117.1, C004-REQ-117): no target line outside its conditions.
import { test } from "node:test";
import assert from "node:assert/strict";
import { baselineChange, naming, targetWorkspace, TS138 } from "./target-fixture.ts";

const ROWS = [
  { condition: "usage reading is off", given: { ...TS138, reading: "no" as const }, phase: "20-plan" },
  {
    condition: '".sdd/usage.jsonl" holds baseline entries of lite changes only',
    given: { ...TS138, changes: { ...TS138.changes, "005": { profile: "lite" as const } }, entries: [...baselineChange("CHG-005", { total: 1, working_time: 1, sdd_calls: 1 }), ...TS138.entries.filter((e) => e.change !== "CHG-007")] },
    phase: "20-plan",
  },
  { condition: "nothing (the summary of 10-spec)", given: TS138, phase: "10-spec" },
];

for (const { condition, given, phase } of ROWS) {
  test(`C004-TS-140 — no target line outside its conditions: ${condition}`, () => {
    const ws = targetWorkspace(given);
    try {
      const r = ws.show("008", phase);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.deepEqual(naming(r.stdout, "C004-NFR-101", "C004-NFR-102", "C004-NFR-103"), []);
    } finally {
      ws.cleanup();
    }
  });
}
