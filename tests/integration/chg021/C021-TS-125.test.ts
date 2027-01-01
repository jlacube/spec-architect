// C021-TC-025 / C021-TC-057 — verifies C021-TS-125 (C021-AC-105.1, C021-REQ-105, C021-REQ-102; C021-CON-03): a second Stop says that the
// change is already stopped, writes no file and ends with exit code 0; the first Stop stays as it is. Timed fixture "plan", usage reading
// on; the first command runs on 2026-12-01, the second on 2026-12-02 through `SDD_TEST_NOW`. Rows 1 and 2 are the shipped Stop procedure.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, diff, NO_CHANGE, timedFixture } from "./correction-fixture.ts";

const RECORD_10 = ["gate", "record", "001", "10-spec", "--decision", "stop", "--note"];
const RECORD_20 = ["gate", "record", "001", "20-plan", "--decision", "stop", "--note"];
const STOP = ["change", "stop", "001", "--reason"];
const ROWS: readonly [string[], string[]][] = [
  [RECORD_10, STOP],
  [RECORD_20, STOP],
  [RECORD_20, RECORD_10],
  [STOP, RECORD_20],
  [STOP, STOP],
];

for (const [i, [first, second]] of ROWS.entries()) {
  test(`C021-TS-125 row ${i + 1}: sdd ${second.join(" ")} after sdd ${first.join(" ")} leaves the first Stop as it is`, () => {
    const f = timedFixture({ state: "plan" });
    try {
      const one = f.at(at(12, 15), [...first, "out of budget"]);
      assert.equal(one.code, 0, one.stdout + one.stderr);
      const before = f.snapshot();
      const r = f.at(at(12, 15, 2), [...second, "second reason"]);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.ok(r.stdout.split("\n").includes("already stopped: CHG-001, nothing recorded"), r.stdout);
      assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE, "no file of the workspace is added, changed or removed");
      const text = f.read("change.md");
      assert.match(text, /^status: stopped$/m);
      assert.match(text, /^stopped: \{ reason: "out of budget", date: 2026-12-01 \}$/m);
      const stops = f.gateLog().filter((row) => row[2] === "**Stop**");
      assert.equal(stops.length, 1, "exactly one Stop row");
      assert.equal(stops[0]![1], "G3 (plan)");
      assert.ok(stops[0]![3]!.includes("out of budget"));
      const mine = f.entries().filter((e) => e.change === "CHG-001" && e.event === "stop");
      assert.equal(mine.length, 1, "exactly one stop entry of change 001");
      assert.equal(mine[0]!.phase, "20-plan");
    } finally {
      f.cleanup();
    }
  });
}
