// C021-TC-033 — verifies C021-TS-201 (C021-AC-201.1, C021-REQ-201): the warning leaves the archive as it is. Overlap fixture and
// control fixture (`overlap-fixture.ts`), SDD_TEST_TODAY the same in both; one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { diff, NO_CHANGE, overlapFixture, warnings, withoutWarnings } from "./overlap-fixture.ts";

test("C021-TS-201 row 1: sdd archive 004 --dry-run warns once in the overlap fixture, changes no file, and lists the same operations", () => {
  const over = overlapFixture();
  const ctrl = overlapFixture({ control: true });
  try {
    const before = [over.snapshot(), ctrl.snapshot()];
    const a = over.sdd(["archive", "004", "--dry-run"]);
    const b = ctrl.sdd(["archive", "004", "--dry-run"]);
    assert.equal(a.code, 0, a.stdout + a.stderr);
    assert.equal(b.code, 0, b.stdout + b.stderr);
    assert.equal(warnings(a.stdout).length, 1, a.stdout);
    assert.equal(warnings(b.stdout).length, 0, b.stdout);
    assert.equal(withoutWarnings(a.stdout), b.stdout, "the same operations in the same order");
    assert.deepEqual(diff(before[0]!, over.snapshot()), NO_CHANGE);
    assert.deepEqual(diff(before[1]!, ctrl.snapshot()), NO_CHANGE);
  } finally {
    over.cleanup();
    ctrl.cleanup();
  }
});

test("C021-TS-201 row 2: sdd archive 004 warns once in the overlap fixture and archives as the control fixture does", () => {
  const over = overlapFixture();
  const ctrl = overlapFixture({ control: true });
  try {
    const a = over.sdd(["archive", "004"]);
    const b = ctrl.sdd(["archive", "004"]);
    assert.equal(a.code, 0, a.stdout + a.stderr);
    assert.equal(b.code, 0, b.stdout + b.stderr);
    assert.equal(warnings(a.stdout).length, 1, a.stdout);
    assert.equal(warnings(b.stdout).length, 0, b.stdout);
    assert.equal(withoutWarnings(a.stdout), b.stdout, "the same operations in the same order");
    assert.deepEqual(over.archived(), ctrl.archived(), "_living/ and _archive/004-* are the same in both workspaces");
    assert.ok([...over.archived().keys()].some((k) => k.startsWith("_archive/004-")), "change 004 was archived");
  } finally {
    over.cleanup();
    ctrl.cleanup();
  }
});
