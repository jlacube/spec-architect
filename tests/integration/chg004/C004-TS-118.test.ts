// C004-TC for C004-TS-118 (C004-AC-108.1, C004-REQ-108): a dispatch that runs into the next turn stays with its own turn.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-118 — a dispatch that runs into the next turn stays with its own turn", () => {
  const s = scenario({ others: [{ nnn: "003", created: at(7, 30), ideation: "in-review" }] });
  try {
    s.sessions([
      {
        time: at(9, 10),
        prompt: "/architect:specify 002",
        requests: [{ time: at(9, 11), input: 500 }],
        dispatches: [{ start: at(9, 11), requests: [at(9, 12), at(9, 25), at(9, 40)].map((time) => ({ time, input: 1000 })) }],
      },
      { time: at(9, 30), prompt: "/architect:ideate 003", requests: [{ time: at(9, 31), input: 200 }] },
    ]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(10), ...approveArgs("002", "10-spec"));
    assert.equal(s.of("002").at(-1)!.totals!.total, 3500);
  } finally {
    s.cleanup();
  }
});
