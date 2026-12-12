// C004-TC for C004-TS-112 (C004-AC-105.1, C004-REQ-105): only the specialists' shell calls that name sdd are counted.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-112 — only the specialists' shell calls that name sdd are counted", () => {
  const s = scenario();
  try {
    s.sessions([
      {
        time: at(10, 5),
        prompt: "/architect:specify 002",
        requests: [{ time: at(10, 6), input: 100 }],
        calls: [[at(10, 7), "sdd gate show 002 10-spec"]],
        dispatches: [
          {
            start: at(10, 8),
            requests: [{ time: at(10, 12), input: 100 }],
            calls: [
              [at(10, 9), 'node "C:/p/scripts/sdd.mjs" lint 002 --phase 10-spec'],
              [at(10, 10), "sdd id next REQ --change 002 --count 4"],
              [at(10, 11), "git status"],
            ],
          },
        ],
      },
    ]);
    s.at(at(10), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    assert.equal(s.of("002").at(-1)!.totals!.sdd_calls, 2);
  } finally {
    s.cleanup();
  }
});
