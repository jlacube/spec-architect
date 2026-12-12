// C004-TC for C004-TS-125 (C004-AC-110.1, C004-REQ-110): every request is counted exactly once. 9 requests before 12:00
// total 5000: 4400 in the windows of 00-ideation (1000), 10-spec (2000) and 20-plan (1400), and 600 in two main sessions
// whose only turn names no change.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario, sum } from "./fixtures.ts";

test("C004-TS-125 — every request is counted exactly once", () => {
  const s = scenario();
  try {
    s.sessions(
      [
        { time: at(8), prompt: "/architect:ideate 002", requests: [{ time: at(8, 10), input: 500 }, { time: at(8, 20), input: 500 }] },
        { time: at(9, 10), prompt: "/architect:specify 002", requests: [{ time: at(9, 15), input: 700 }, { time: at(9, 40), input: 700 }, { time: at(10), input: 600 }] },
        { time: at(11, 10), prompt: "/architect:plan 002", requests: [{ time: at(11, 15), input: 700 }, { time: at(11, 40), input: 700 }] },
      ],
      [{ time: at(8, 30), prompt: "hello", requests: [{ time: at(8, 31), input: 300 }] }],
      [{ time: at(11, 30), prompt: "what is the time", requests: [{ time: at(11, 31), input: 300 }] }],
    );
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    assert.equal(s.of("002").length, 2);
    s.at(at(12), ...approveArgs("002", "20-plan"));
    const all = s.of("002");
    assert.equal(all.length, 3);
    assert.equal(sum(all, "totals") + sum(all, "unassigned"), 5000);
    assert.equal(sum(all, "unassigned"), 600);
  } finally {
    s.cleanup();
  }
});
