// C004-TC for C004-TS-156 (C004-AC-107.1, C004-REQ-107): a seeded change named in passing opens no ideation window.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-156 — a seeded change named in passing opens no ideation window", () => {
  const s = scenario({ others: [{ nnn: "003", created: at(7, 30) }] });
  try {
    s.sessions([
      { time: at(9, 10), prompt: "/architect:specify 002", requests: [{ time: at(9, 11), input: 1000 }] },
      { time: at(9, 20), prompt: "after this we take 003", requests: [{ time: at(9, 21), input: 200 }] },
      { time: at(9, 30), prompt: "go on", requests: [{ time: at(9, 31), input: 300 }] },
    ]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(10), ...approveArgs("002", "10-spec"));
    const e = s.of("002").at(-1)!;
    assert.deepEqual([e.totals!.total, e.unassigned!.total], [1500, 0]);
  } finally {
    s.cleanup();
  }
});
