// C021-TC-035 — verifies C021-TS-203 (C021-AC-201.1, C021-REQ-201): one warning for each overlap, in the order of C021-IF-002 §1
// (living requirement, other change, its citing requirement, the one here). Overlap fixture with a second requirement on each side and
// an active change 006 (`overlap-fixture.ts`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { overlapFixture, req, warnings } from "./overlap-fixture.ts";

test("C021-TS-203: three overlaps give exactly three WARN-CLI-007 warnings, in order", () => {
  const f = overlapFixture({
    reqs: [req("C004-REQ-101", "MODIFIED C001-REQ-101"), req("C004-REQ-102", "REMOVED C001-REQ-102")],
    c005: {
      reqs: [
        { id: "C005-REQ-201", delta: "MODIFIED C001-REQ-101" },
        { id: "C005-REQ-202", delta: "MODIFIED C001-REQ-102" },
      ],
    },
    others: [{ nnn: "006", reqs: [{ id: "C006-REQ-101", delta: "MODIFIED C001-REQ-101" }] }],
  });
  try {
    const r = f.sdd(["archive", "004", "--dry-run"]);
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const w = warnings(r.stdout);
    assert.equal(w.length, 3, r.stdout);
    const named = w.map((l) => [/^WARN-CLI-007: `(C\d{3}-REQ-\d+)`/.exec(l)?.[1], /and `(C\d{3}-REQ-\d+)` of `CHG-/.exec(l)?.[1]]);
    assert.deepEqual(named, [
      ["C001-REQ-101", "C005-REQ-201"],
      ["C001-REQ-101", "C006-REQ-101"],
      ["C001-REQ-102", "C005-REQ-202"],
    ]);
  } finally {
    f.cleanup();
  }
});
