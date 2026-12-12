// C004-TC for C004-TS-119 (C004-AC-108.1, C004-REQ-108): parallel dispatches of one turn all count with that turn.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-119 — parallel dispatches of one turn all count with that turn", () => {
  const s = scenario();
  try {
    // Three dispatches started at 09:11 whose records overlap, each with requests of 700 in total.
    const dispatch = (k: number) => ({ start: at(9, 11), requests: [{ time: at(9, 12 + k), input: 300 }, { time: at(9, 20 + k), input: 400 }] });
    s.sessions([{ time: at(9, 10), prompt: "/architect:specify 002", dispatches: [0, 1, 2].map(dispatch) }]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(10), ...approveArgs("002", "10-spec"));
    assert.equal(s.of("002").at(-1)!.totals!.total, 2100);
  } finally {
    s.cleanup();
  }
});
