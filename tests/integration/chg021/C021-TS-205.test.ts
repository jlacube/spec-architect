// C021-TC-037 — verifies C021-TS-205 (C021-AC-201.1, C021-REQ-201): a refused archive stays refused, with the warning. Overlap
// fixture in which task C004-T-033, not the archive task, is `todo` (`overlap-fixture.ts`); one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { diff, NO_CHANGE, overlapFixture, warnings } from "./overlap-fixture.ts";

for (const command of [["archive", "004", "--dry-run"], ["archive", "004"]]) {
  test(`C021-TS-205: sdd ${command.join(" ")} with an unfinished task warns, then fails with ERR-CLI-009`, () => {
    const f = overlapFixture({ tasks: ["done", "todo"] });
    try {
      const before = f.snapshot();
      const r = f.sdd(command);
      const w = warnings(r.stdout);
      assert.equal(w.length, 1, r.stdout);
      assert.match(w[0]!, /`C001-REQ-101`.*`C005-REQ-201` of `CHG-005`/);
      assert.equal(r.code, 2, r.stdout + r.stderr);
      assert.match(r.stderr, /^ERR-CLI-009: .*C004-T-033/m, r.stderr);
      assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE, "every file is byte-identical");
    } finally {
      f.cleanup();
    }
  });
}
