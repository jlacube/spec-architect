// C021-TC-039 — verifies C021-TS-207 (C021-AC-201.1, C021-REQ-201): an interrupted archive is completed, with the warning. Overlap
// fixture interrupted with the fault `archive-move-fail` (as in `../cap09/TC-1131-archive-resume.test.ts`): change.md says `archived`
// and the folder of change 004 still lies directly under `.sdd/`; a reference run of the same archive on the same day.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { overlapFixture, warnings } from "./overlap-fixture.ts";

/** `_living/` files only, with their content. */
const living = (m: Map<string, string>) => new Map([...m].filter(([k]) => k.startsWith("_living/")));

test("C021-TS-207: the re-run after an interrupted archive warns once and completes it", () => {
  const f = overlapFixture();
  const ref = overlapFixture();
  try {
    const first = f.sdd(["archive", "004"], { SDD_TEST_FAULT: "archive-move-fail" });
    assert.notEqual(first.code, 0, first.stdout + first.stderr);
    assert.match(readFileSync(join(f.root, ".sdd", "004-x", "change.md"), "utf8"), /^status: archived$/m);
    const r = f.sdd(["archive", "004"]);
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const w = warnings(r.stdout);
    assert.equal(w.length, 1, r.stdout);
    assert.match(w[0]!, /`C001-REQ-101`.*`C005-REQ-201` of `CHG-005`/);
    assert.ok(!existsSync(join(f.root, ".sdd", "004-x")), "no longer directly under .sdd/");
    assert.ok(existsSync(join(f.root, ".sdd", "_archive", "004-x")), "under .sdd/_archive/");
    const once = ref.sdd(["archive", "004"]);
    assert.equal(once.code, 0, once.stdout + once.stderr);
    assert.deepEqual(living(f.archived()), living(ref.archived()), "_living/ as after one uninterrupted run");
  } finally {
    f.cleanup();
    ref.cleanup();
  }
});
