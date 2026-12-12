// C004-TC for C004-TS-160 (C004-AC-109.1, C004-REQ-109): a correction ordered at G3 suspends the plan window.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario } from "./fixtures.ts";

test("C004-TS-160 — a correction ordered at G3 suspends the plan window", () => {
  const s = scenario();
  try {
    s.sessions([
      { time: at(12, 25), prompt: "/architect:plan 002", requests: [{ time: at(12, 30), input: 500 }] },
      { time: at(13, 15), prompt: "go on with 002", requests: [{ time: at(13, 20), input: 900 }] },
      { time: at(13, 45), prompt: "/architect:plan 002", requests: [{ time: at(13, 50), input: 300 }] },
    ]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    s.at(at(13), "change", "revise", "002", "10-spec", "--kind", "correction", "--reason", "cap is 1.50 USD");
    s.at(at(13, 40), ...approveArgs("002", "10-spec"));
    const spec = s.of("002").at(-1)!;
    assert.deepEqual([spec.phase, spec.kind, spec.totals!.total], ["10-spec", "correction", 900]);
    s.at(at(14), ...approveArgs("002", "20-plan"));
    const all = s.of("002");
    const e = all.at(-1)!;
    assert.deepEqual([e.phase, e.kind, e.totals!.total], ["20-plan", "first pass", 800]);
    assert.equal(all.filter((x) => x.totals?.total === 900).length, 1);
  } finally {
    s.cleanup();
  }
});
