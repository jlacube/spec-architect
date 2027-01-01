// C021-TC-026 — verifies C021-TS-126 (C021-AC-105.1, C021-REQ-105): a repeated Stop creates no usage record, whatever the usage reading is
// at the second command. Timed fixture "plan", stopped with usage reading off and no `.sdd/usage.jsonl`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { diff, NO_CHANGE, timedFixture } from "./correction-fixture.ts";

for (const reading of [false, true]) {
  test(`C021-TS-126: usage reading ${reading ? "on" : "off"} at the second Stop: already stopped, no .sdd/usage.jsonl`, () => {
    const f = timedFixture({ state: "plan", reading: false, record: "none" });
    try {
      const one = f.sdd("change", "stop", "001", "--reason", "out of budget");
      assert.equal(one.code, 0, one.stdout + one.stderr);
      assert.equal(f.record(), null);
      f.reading(reading);
      const before = f.snapshot();
      const r = f.sdd("change", "stop", "001", "--reason", "second reason");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.ok(r.stdout.split("\n").includes("already stopped: CHG-001, nothing recorded"), r.stdout);
      assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE);
      assert.equal(f.record(), null, ".sdd/usage.jsonl still does not exist");
    } finally {
      f.cleanup();
    }
  });
}
