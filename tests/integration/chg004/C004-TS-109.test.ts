// C004-TC for C004-TS-109 (C004-AC-105.1, C004-REQ-105): the closing entry sums the tokens of its window by type.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-109 — the closing entry sums the tokens of its window by type", () => {
  const s = scenario();
  try {
    s.sessions([
      {
        time: at(10, 5),
        prompt: "/architect:specify 002",
        requests: [
          { time: at(10, 6), input: 100, cacheCreation: 20, cacheReads: 500, output: 30 },
          { time: at(10, 30), input: 200, cacheCreation: 0, cacheReads: 1000, output: 50 },
        ],
        dispatches: [{ start: at(10, 8), requests: [{ time: at(10, 10), input: 1000, cacheCreation: 300, cacheReads: 4000, output: 200 }] }],
      },
    ]);
    s.at(at(10), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    const t = s.of("002").at(-1)!.totals!;
    assert.deepEqual([t.input, t.cache_creation, t.cache_reads, t.output, t.total], [1300, 320, 5500, 280, 1900]);
  } finally {
    s.cleanup();
  }
});
