// C004-TC for C004-TS-167 (C004-AC-107.1, C004-REQ-107): a "/architect:revise" turn without a number after G3 takes the
// change of its revise call.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario, sum } from "./fixtures.ts";

test('C004-TS-167 — a "/architect:revise" turn without a number after G3 takes the change of its revise call', () => {
  const s = scenario({ others: [{ nnn: "003", created: at(8) }] });
  try {
    s.sessions([
      {
        time: at(13),
        prompt: '/architect:revise spec --reason "cap is 1.50 USD"',
        requests: [{ time: at(13, 1), input: 100 }],
        calls: [[at(13, 2), 'sdd change revise 002 10-spec --kind correction --reason "cap is 1.50 USD"']],
        dispatches: [{ start: at(13, 5), requests: [{ time: at(13, 6), input: 900 }] }],
      },
      { time: at(13, 29), prompt: "Approve", requests: [{ time: at(13, 30), input: 40 }], calls: [[at(13, 31), "sdd gate approve 002 10-spec --note Approve --by p01"]] },
    ]);
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(11), ...approveArgs("002", "10-spec"));
    s.at(at(12), ...approveArgs("002", "20-plan"));
    s.at(at(13, 2), "change", "revise", "002", "10-spec", "--kind", "correction", "--reason", "cap is 1.50 USD");
    s.at(at(13, 31), ...approveArgs("002", "10-spec"));
    const all = s.entries();
    const e = all.at(-1)!;
    assert.deepEqual([e.phase, e.kind, e.totals!.total], ["10-spec", "correction", 940]);
    assert.equal(all.filter((x) => x.unassigned?.total === 100).length, 1);
    assert.equal(sum(all, "unassigned"), 100);
    assert.equal(sum(all, "totals"), 940);
  } finally {
    s.cleanup();
  }
});
