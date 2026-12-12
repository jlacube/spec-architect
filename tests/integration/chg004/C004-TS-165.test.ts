// C004-TC for C004-TS-165 (C004-AC-107.1, C004-REQ-107): an entry written between the "/architect:new" and
// "/architect:ideate" prompts leaves each request in one entry.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, scenario, sum } from "./fixtures.ts";

test('C004-TS-165 — an entry written between the "/architect:new" and "/architect:ideate" prompts leaves each request in one entry', () => {
  const s = scenario({ others: [{ nnn: "003", created: at(9, 22), ideation: "in-review" }] });
  try {
    s.sessions(
      [
        { time: at(9, 10), prompt: "/architect:specify 002", requests: [{ time: at(9, 11), input: 1000 }] },
        { time: at(9, 20), prompt: "/architect:new export to CSV", requests: [{ time: at(9, 21), input: 200 }] },
        { time: at(9, 30), prompt: "/architect:ideate 003", requests: [{ time: at(9, 31), input: 300 }] },
      ],
      [{ time: at(9, 24), prompt: "Approve", calls: [[at(9, 25), "sdd gate approve 002 10-spec --note Approve --by p01"]] }],
    );
    s.at(at(9), ...approveArgs("002", "00-ideation"));
    s.at(at(9, 25), ...approveArgs("002", "10-spec"));
    s.at(at(11), ...approveArgs("003", "00-ideation"));
    const spec = s.of("002").find((e) => e.phase === "10-spec")!;
    assert.deepEqual([spec.totals!.total, spec.unassigned!.total], [1200, 0]);
    const e = s.entries().at(-1)!;
    assert.deepEqual([e.change, e.phase, e.kind, e.window_opened && Date.parse(e.window_opened), e.totals!.total], ["CHG-003", "00-ideation", "first pass", at(9, 30), 300]);
    // 1000 and 200 in the entry of 10-spec, 300 in the entry of 00-ideation of 003; in no unassigned figures.
    assert.equal(sum(s.entries(), "totals"), 1500);
    assert.equal(sum(s.entries(), "unassigned"), 0);
  } finally {
    s.cleanup();
  }
});
