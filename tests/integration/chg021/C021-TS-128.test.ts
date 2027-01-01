// C021-TC-028 — verifies C021-TS-128 (C021-AC-106.1, C021-REQ-106): <own> here and <other> in the other change give one overlap line
// in `sdd gate show 004 10-spec`. Overlap fixture of C021-AC-106.1 (`overlap-gate-fixture.ts`); one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateOverlapFixture, overlapLines } from "./overlap-gate-fixture.ts";

const ROWS: [string, string][] = [
  ["MODIFIED", "MODIFIED"],
  ["MODIFIED", "REMOVED"],
  ["MODIFIED", "RENAMED"],
  ["REMOVED", "MODIFIED"],
  ["REMOVED", "REMOVED"],
  ["REMOVED", "RENAMED"],
  ["RENAMED", "MODIFIED"],
  ["RENAMED", "REMOVED"],
];

ROWS.forEach(([own, other], i) => {
  test(`C021-TS-128 row ${i + 1}: ${own} here and ${other} in change 007 give one overlap line`, () => {
    const f = gateOverlapFixture({ reqs: [{ id: "C004-REQ-014", delta: `${own} C002-REQ-044` }] }, { reqs: [{ id: "C007-REQ-005", delta: `${other} C002-REQ-044` }] });
    try {
      const r = f.sdd("gate", "show", "004", "10-spec");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.deepEqual(overlapLines(r.stdout), [`Overlap: C002-REQ-044 — C004-REQ-014 (${own}) · CHG-007 C007-REQ-005 (${other})`], r.stdout);
    } finally {
      f.cleanup();
    }
  });
});
