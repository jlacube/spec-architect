// C021-TC-001 / C021-TC-055 — verifies C021-TS-101 (C021-AC-101.1, C021-REQ-101): while 10-spec is corrected, `estimate` and `gate show`
// of 20-plan print the figures of its suspended window. Correction fixture (`correction-fixture.ts`); one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { correctionFixture, diff, NO_CHANGE } from "./correction-fixture.ts";

const MEASURED_20 = "Measured (open window since 2026-12-01 09:00): total 1,200,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 10 min";

for (const command of [["estimate"], ["gate", "show"]]) {
  test(`C021-TS-101: sdd ${command.join(" ")} 001 20-plan prints the figures of the suspended window`, () => {
    const f = correctionFixture();
    try {
      const before = f.snapshot();
      const r = f.sdd(...command, "001", "20-plan");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const measured = r.stdout.split("\n").filter((l) => l.startsWith("Measured"));
      assert.deepEqual(measured, [MEASURED_20], r.stdout);
      assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE, "no file of the workspace is added, changed or removed");
    } finally {
      f.cleanup();
    }
  });
}
