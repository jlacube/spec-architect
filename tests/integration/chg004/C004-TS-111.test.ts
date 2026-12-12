// C004-TC for C004-TS-111 (C004-AC-105.1, C004-REQ-105): working time leaves out the waiting for P-01. Each turn holds a
// request, so that it belongs to the window; the gate turn runs to the gate's time.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-111 — working time leaves out the waiting for P-01", () => {
  const s = scenario();
  try {
    s.sessions([
      { time: at(9, 58), prompt: "Approve", calls: [[at(10), "sdd gate approve 002 00-ideation --note Approve --by p01"]] },
      { time: at(10, 5), prompt: "/architect:specify 002", requests: [{ time: at(10, 6), input: 100 }], records: [at(10, 20)] },
      { time: at(10, 40), prompt: "go on", requests: [{ time: at(10, 41), input: 100 }], records: [at(10, 50)] },
      { time: at(10, 58), prompt: "Approve", requests: [{ time: at(10, 59), input: 100 }], calls: [[at(11), "sdd gate approve 002 10-spec --note Approve --by p01"]] },
    ]);
    s.at(at(10), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    // 10:05 to 10:20, 10:40 to 10:50 and 10:58 to 11:00: 27 minutes.
    assert.equal(s.of("002").at(-1)!.totals!.working_time, 1620);
  } finally {
    s.cleanup();
  }
});
