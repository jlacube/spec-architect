// C004-TC for C004-TS-162 (C004-AC-107.1, C004-REQ-107): an ideation opened in another session during a turn does not
// move that turn.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-162 — an ideation opened in another session during a turn does not move that turn", () => {
  const s = scenario({ others: [{ nnn: "003", created: at(7, 30) }] });
  try {
    s.sessions(
      [
        { time: at(9, 10), prompt: "/architect:specify 002", requests: [{ time: at(9, 11), input: 1000 }] },
        { time: at(9, 20), prompt: "after this we take 003", requests: [{ time: at(9, 21), input: 200 }, { time: at(9, 30), input: 300 }] },
      ],
      [{ time: at(9, 25), prompt: "/architect:ideate 003", requests: [{ time: at(9, 26), input: 50 }] }],
    );
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(10), ...approveArgs("002", "10-spec"));
    const e = s.of("002").at(-1)!;
    assert.deepEqual([e.totals!.total, e.unassigned!.total], [1500, 0]);
  } finally {
    s.cleanup();
  }
});
