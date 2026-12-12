// C004-TC for C004-TS-124 (C004-AC-110.1, C004-REQ-110): a request of a turn that names no change is unassigned.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-124 — a request of a turn that names no change is unassigned", () => {
  const s = scenario();
  try {
    s.sessions([
      { time: at(9, 5), prompt: "hello", requests: [{ time: at(9, 6), input: 50 }] },
      { time: at(9, 10), prompt: "/architect:specify 002", requests: [{ time: at(9, 11), input: 1000 }] },
    ]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(10), ...approveArgs("002", "10-spec"));
    const e = s.of("002").at(-1)!;
    assert.deepEqual([e.totals!.total, e.unassigned!.total], [1000, 50]);
  } finally {
    s.cleanup();
  }
});
