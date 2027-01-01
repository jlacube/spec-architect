// C021-TC-003 — verifies C021-TS-103 (C021-AC-101.1, C021-REQ-101): the notice "above the top of the range" for a suspended window. The
// correction fixture with a closing entry of 20-plan, kind first pass, of one other full change (008, archived) whose total is the top of
// the range. One case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, correctionFixture, entryWith, figures } from "./correction-fixture.ts";

const ROWS = [
  { command: ["estimate"], top: 1_000_000, above: true },
  { command: ["gate", "show"], top: 1_000_000, above: true },
  { command: ["estimate"], top: 1_200_000, above: false },
] as const;

for (const row of ROWS) {
  test(`C021-TS-103: top ${row.top}, sdd ${row.command.join(" ")} 001 20-plan: the Measured line ${row.above ? "ends with" : "does not hold"} "above the top of the range"`, () => {
    const f = correctionFixture({ others: ["008"], entries: [entryWith("CHG-008", "20-plan", "approval", at(7), figures(row.top, 3_600), { kind: "first pass" })] });
    try {
      const r = f.sdd(...row.command, "001", "20-plan");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const measured = r.stdout.split("\n").filter((l) => l.startsWith("Measured"));
      assert.equal(measured.length, 1, r.stdout);
      assert.match(measured[0]!, /: total 1,200,000 · /);
      if (row.above) assert.ok(measured[0]!.endsWith("above the top of the range"), measured[0]);
      else assert.ok(!measured[0]!.includes("above the top of the range"), measured[0]);
    } finally {
      f.cleanup();
    }
  });
}
