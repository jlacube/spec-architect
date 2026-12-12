// C004-TC for C004-TS-110 (C004-AC-105.1, C004-REQ-105): a request recorded twice counts once.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-110 — a request recorded twice counts once", () => {
  const s = scenario();
  try {
    const twice = { input: 100, cacheCreation: 20, cacheReads: 500, output: 30, id: "msg_twice" };
    s.sessions([{ time: at(10, 5), prompt: "/architect:specify 002", requests: [{ time: at(10, 6), ...twice }, { time: at(10, 7), ...twice }] }]);
    s.at(at(10), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    const t = s.of("002").at(-1)!.totals!;
    assert.deepEqual([t.total, t.cache_reads, t.requests], [150, 500, 1]);
  } finally {
    s.cleanup();
  }
});
