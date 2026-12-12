// C004-TC for C004-TS-121 (C004-AC-109.1, C004-REQ-109): every request of a dispatch takes the time of its first record.
// The gate commits are made with usage reading off, so the record holds no entry of 002 before `sdd usage`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario, sum } from "./fixtures.ts";

test("C004-TS-121 — every request of a dispatch takes the time of its first record", () => {
  const s = scenario();
  try {
    s.reading(false);
    s.at(at(9), ...approveArgs("002", "00-ideation"), "--commit");
    s.at(at(11), ...approveArgs("002", "10-spec"), "--commit");
    s.reading(true);
    s.sessions([{ time: at(10, 50), prompt: "/architect:specify 002", dispatches: [{ start: at(10, 55), requests: [at(10, 55), at(11, 5), at(11, 20)].map((time) => ({ time, input: 1000 })) }] }]);
    assert.deepEqual(s.of("002"), []);
    s.at(at(12), "usage", "002");
    const entries = s.of("002");
    const g2 = entries.find((e) => e.phase === "10-spec" && e.event === "approval")!;
    assert.equal(g2.baseline, true);
    assert.equal(Date.parse(g2.time), at(11));
    assert.equal(g2.totals!.total, 3000);
    assert.equal(sum(entries, "totals") + sum(entries, "unassigned"), 3000);
  } finally {
    s.cleanup();
  }
});
