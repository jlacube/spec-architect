// C004-TC for C004-TS-117 (C004-AC-107.1, C004-REQ-107): the change of a turn, by its prompt.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

const ROWS: [string, number][] = [
  ["go on", 1200],
  ["/architect:ideate 003", 1000],
  ["continue CHG-003", 1000],
  ["look at C003-REQ-101 again", 1000],
  ["compare 002 with 003", 1200],
];

for (const [prompt, total] of ROWS) {
  test(`C004-TS-117 — the change of a turn: "${prompt}"`, () => {
    const s = scenario({ others: [{ nnn: "003", created: at(7, 30), ideation: "in-review" }] });
    try {
      s.sessions(
        [
          { time: at(9, 10), prompt: "/architect:specify 002", requests: [{ time: at(9, 11), input: 1000 }] },
          { time: at(9, 20), prompt, requests: [{ time: at(9, 21), input: 200 }] },
        ],
        // The 00-ideation window of 003, opened at 08:00 in another main session.
        [{ time: at(8), prompt: "/architect:ideate 003" }],
      );
      s.at(at(9), ...approveArgs("002", "00-ideation"));
      s.at(at(10), ...approveArgs("002", "10-spec"));
      assert.equal(s.of("002").at(-1)!.totals!.total, total);
    } finally {
      s.cleanup();
    }
  });
}
