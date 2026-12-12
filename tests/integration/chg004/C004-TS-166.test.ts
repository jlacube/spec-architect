// C004-TC for C004-TS-166 (C004-AC-107.1, C004-REQ-107): a phase command without a number counts for the change that the
// command takes. The G1 approval of 002 is a gate commit made with usage reading off, so 002 has no entry.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approveArgs, at, type OtherChange, scenario } from "./fixtures.ts";

const ROWS: { others: string; changes: OtherChange[]; opened: boolean }[] = [
  { others: "no other change in the workspace", changes: [], opened: true },
  { others: 'change 001, created at 08:00 with "00-ideation" not started', changes: [{ nnn: "001", created: at(8) }], opened: false },
  { others: 'change 004, created at 10:00 with "00-ideation" not started', changes: [{ nnn: "004", created: at(10) }], opened: true },
];

for (const { others, changes, opened } of ROWS) {
  test(`C004-TS-166 — a phase command without a number counts for the change it takes: ${others}`, () => {
    const s = scenario({ others: [{ nnn: "003", created: at(9, 22), ideation: "in-review" }, ...changes] });
    try {
      s.reading(false);
      s.at(at(9), ...approveArgs("002", "00-ideation"), "--commit");
      s.reading(true);
      s.sessions([
        { time: at(9, 10), prompt: "/architect:specify 002", requests: [{ time: at(9, 11), input: 1000 }] },
        { time: at(9, 20), prompt: "/architect:new export to CSV", requests: [{ time: at(9, 21), input: 200 }] },
        { time: at(9, 30), prompt: "/architect:ideate", requests: [{ time: at(9, 31), input: 300 }] },
        { time: at(9, 40), prompt: "go on", requests: [{ time: at(9, 41), input: 400 }] },
      ]);
      assert.deepEqual(s.of("002"), []);
      s.at(at(11), ...approveArgs("003", "00-ideation"));
      const e = s.entries().at(-1)!;
      assert.deepEqual([e.change, e.phase], ["CHG-003", "00-ideation"]);
      if (opened) assert.deepEqual([e.kind, e.window_opened && Date.parse(e.window_opened), e.totals?.total], ["first pass", at(9, 30), 700]);
      else assert.deepEqual([e.kind, e.window_opened, e.totals], [null, null, null]);
    } finally {
      s.cleanup();
    }
  });
}
