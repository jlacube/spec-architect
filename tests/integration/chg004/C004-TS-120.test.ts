// C004-TC for C004-TS-120 (C004-AC-109.1, C004-REQ-109): a request counts in the window of its time.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-120 — a request counts in the window of its time", () => {
  const s = scenario();
  try {
    s.sessions([
      { time: at(10, 25), prompt: "/architect:specify 002", requests: [{ time: at(10, 30), input: 500 }] },
      { time: at(11, 25), prompt: "/architect:plan 002", requests: [{ time: at(11, 30), input: 700 }] },
    ]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    s.at(at(12), ...approveArgs("002", "20-plan"));
    assert.equal(s.of("002").at(-1)!.totals!.total, 700);
  } finally {
    s.cleanup();
  }
});
