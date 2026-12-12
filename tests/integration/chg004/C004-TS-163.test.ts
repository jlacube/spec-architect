// C004-TC for C004-TS-163 (C004-AC-107.1, C004-REQ-107): the requests of a "/architect:new" turn keep the previous turn's
// change.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test('C004-TS-163 — the requests of a "/architect:new" turn keep the previous turn\'s change', () => {
  const s = scenario({ others: [{ nnn: "003", created: at(9, 22) }] });
  try {
    s.sessions([
      { time: at(9, 10), prompt: "/architect:specify 002", requests: [{ time: at(9, 11), input: 1000 }] },
      { time: at(9, 20), prompt: "/architect:new export to CSV", requests: [{ time: at(9, 21), input: 200 }] },
      { time: at(9, 30), prompt: "/architect:ideate 003", requests: [{ time: at(9, 31), input: 300 }] },
    ]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(10), ...approveArgs("002", "10-spec"));
    const e = s.of("002").at(-1)!;
    assert.deepEqual([e.totals!.total, e.unassigned!.total], [1200, 0]);
  } finally {
    s.cleanup();
  }
});
