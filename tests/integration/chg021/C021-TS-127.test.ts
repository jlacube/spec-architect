// C021-TC-027 — verifies C021-TS-127 (C021-AC-105.1, C021-REQ-105; C020-REQ-107): a marked text is refused on a stopped change too,
// with ERR-CLI-037 before the change is read, and no file of the workspace changes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { diff, NO_CHANGE, timedFixture } from "./correction-fixture.ts";

const ROWS = [["change", "stop", "001", "--reason"], ["gate", "record", "001", "20-plan", "--decision", "stop", "--note"]] as const;

for (const args of ROWS) {
  test(`C021-TS-127: sdd ${args.join(" ")} "[sdd-scheduled] Stop the change" on a stopped change: ERR-CLI-037`, () => {
    const f = timedFixture({ state: "plan" });
    try {
      f.setField("status", "stopped");
      f.setField("stopped", '{ reason: "out of budget", date: 2026-12-01 }');
      const before = f.snapshot();
      const r = f.sdd(...args, "[sdd-scheduled] Stop the change");
      assert.equal(r.code, 2, r.stdout + r.stderr);
      assert.match(r.stderr, /^ERR-CLI-037: /, r.stderr);
      assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE);
    } finally {
      f.cleanup();
    }
  });
}
