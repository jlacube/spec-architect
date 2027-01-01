// C021-TC-022 — verifies C021-TS-122 (C021-AC-104.1, C021-REQ-104; C021-CON-09): the refusal comes before the usage reading. The change
// folder lies directly under `.sdd/`, usage reading is on and the transcript folder holds a session of the change; `SDD_DEBUG=1` shows
// whether the usage was read (event `usage.read`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, timedFixture } from "./correction-fixture.ts";

const ROWS = [
  { status: "stopped", args: ["change", "revise", "001", "10-spec", "--kind", "correction", "--reason"] },
  { status: "archived", args: ["change", "stop", "001", "--reason"] },
] as const;

for (const row of ROWS) {
  test(`C021-TS-122: sdd ${row.args.join(" ")} on a ${row.status} change is refused before the usage reading`, () => {
    const f = timedFixture({ state: "plan" });
    try {
      f.setField("status", row.status);
      const r = f.at(at(12, 15),[...row.args, "cap is 1.50 USD"], { SDD_DEBUG: "1" });
      assert.equal(r.code, 2, r.stdout + r.stderr);
      assert.match(r.stderr, /ERR-CLI-014/);
      assert.ok(!r.stderr.includes("usage.read"), `no usage.read event: ${r.stderr}`);
    } finally {
      f.cleanup();
    }
  });
}
