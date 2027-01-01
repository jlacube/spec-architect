// C021-TC-036 — verifies C021-TS-204 (C021-AC-201.1, C021-REQ-201): no warning without an overlap. Overlap fixture, changed per
// Examples row (`overlap-fixture.ts`); one case per row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { overlapFixture, req, warnings, type OverlapOptions } from "./overlap-fixture.ts";

const ROWS: [string, OverlapOptions][] = [
  ['"C005-REQ-201" is MODIFIED "C001-REQ-103"', { c005: { reqs: [{ id: "C005-REQ-201", delta: "MODIFIED C001-REQ-103" }] } }],
  ['"C005-REQ-201" is ADDED and names "C001-REQ-101" in its Rationale only', { c005: { reqs: [{ id: "C005-REQ-201", delta: "ADDED", rationale: "builds on C001-REQ-101" }] } }],
  ['change 005 has the status "stopped"', { c005: { status: "stopped" } }],
  ['change 005 has the status "archived" and its folder is still outside ".sdd/_archive/"', { c005: { status: "archived" } }],
  ['"C004-REQ-101" is RENAMED "C001-REQ-101"', { reqs: [req("C004-REQ-101", "RENAMED C001-REQ-101")] }],
];

ROWS.forEach(([difference, options], i) => {
  test(`C021-TS-204 row ${i + 1}: ${difference}: no WARN-CLI-007`, () => {
    const f = overlapFixture(options);
    try {
      const r = f.sdd(["archive", "004", "--dry-run"]);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.deepEqual(warnings(r.stdout), [], r.stdout);
      assert.doesNotMatch(r.stdout + r.stderr, /WARN-CLI-007/);
    } finally {
      f.cleanup();
    }
  });
});
