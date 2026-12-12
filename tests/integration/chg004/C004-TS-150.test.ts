// C004-TC for C004-TS-150 (C004-AC-105.1, C004-REQ-105): the closing entry splits its figures by role.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-150 — the closing entry splits its figures by role", () => {
  const s = scenario();
  try {
    s.sessions([
      {
        time: at(10, 5),
        prompt: "/architect:specify 002",
        requests: [{ time: at(10, 6), input: 400 }],
        dispatches: [
          { start: at(10, 8), agentType: "architect:sdd-spec-writer", requests: [{ time: at(10, 10), input: 1000 }, { time: at(10, 20), input: 500 }], calls: [[at(10, 15), "sdd lint 002 --phase 10-spec"]] },
          { start: at(10, 12), agentType: "general-purpose", requests: [{ time: at(10, 15), input: 300 }] },
        ],
      },
    ]);
    s.at(at(10), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    const e = s.of("002").at(-1)!;
    assert.deepEqual([e.totals!.total, e.totals!.requests], [2200, 4]);
    const roles = e.by_role!;
    assert.deepEqual(Object.keys(roles).sort(), ["main", "other", "sdd-spec-writer"]);
    assert.deepEqual([roles.main!.total, roles.main!.requests], [400, 1]);
    assert.deepEqual([roles["sdd-spec-writer"]!.total, roles["sdd-spec-writer"]!.requests, roles["sdd-spec-writer"]!.sdd_calls], [1500, 2, 1]);
    assert.deepEqual([roles.other!.total, roles.other!.requests], [300, 1]);
    for (const f of Object.values(roles)) assert.ok(!("working_time" in f), "by_role gives no working time");
  } finally {
    s.cleanup();
  }
});
