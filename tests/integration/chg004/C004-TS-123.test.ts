// C004-TC for C004-TS-123 (C004-AC-110.1, C004-REQ-110): a request after the last approval is unassigned.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario, sum } from "./fixtures.ts";

test("C004-TS-123 — a request after the last approval is unassigned", () => {
  const s = scenario();
  try {
    s.sessions([
      { time: at(12, 20), prompt: "look at 002", requests: [{ time: at(12, 21), input: 400 }] },
      { time: at(13, 30), prompt: "go on with 002", requests: [{ time: at(13, 31), input: 600 }] },
    ]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    s.at(at(12), ...approveArgs("002", "20-plan"));
    s.at(at(13), "change", "revise", "002", "10-spec", "--kind", "revision", "--reason", "D-001");
    s.at(at(14), ...approveArgs("002", "10-spec"));
    const all = s.entries();
    assert.equal(all.at(-1)!.totals!.total, 600);
    assert.equal(all.filter((x) => x.unassigned?.total === 400).length, 1);
    assert.equal(sum(all, "unassigned"), 400);
    assert.equal(sum(all, "totals"), 600);
  } finally {
    s.cleanup();
  }
});
