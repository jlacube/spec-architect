// C021-TC-023 — verifies C021-TS-123 (C021-AC-104.1, C021-REQ-104): the earlier refusals keep their place before the status check — a
// marked text (ERR-CLI-037) and an unknown kind (ERR-CLI-003) — and no file of the workspace changes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { diff, NO_CHANGE, timedFixture } from "./correction-fixture.ts";

const ROWS = [
  { name: "marked reason of a revise", status: "stopped", args: ["change", "revise", "001", "10-spec", "--reason", "[sdd-scheduled] Revise the spec"], code: "ERR-CLI-037" },
  { name: "marked note of a Stop", status: "archived", args: ["gate", "record", "001", "20-plan", "--decision", "stop", "--note", "[sdd-scheduled] Stop"], code: "ERR-CLI-037" },
  { name: "unknown kind of a revise", status: "stopped", args: ["change", "revise", "001", "10-spec", "--kind", "fix", "--reason", "cap is 1.50 USD"], code: "ERR-CLI-003" },
] as const;

for (const row of ROWS) {
  test(`C021-TS-123: ${row.name} on a ${row.status} change: ${row.code}, no file written`, () => {
    const f = timedFixture({ state: "plan" });
    try {
      f.setField("status", row.status);
      const before = f.snapshot();
      const r = f.sdd(...row.args);
      assert.equal(r.code, 2, r.stdout + r.stderr);
      assert.match(r.stderr, new RegExp(`^${row.code}: `), r.stderr);
      assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE);
    } finally {
      f.cleanup();
    }
  });
}
