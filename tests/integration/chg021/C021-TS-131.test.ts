// C021-TC-031 — verifies C021-TS-131 (C021-AC-106.1, C021-REQ-106): several overlaps give one line per living requirement, citing
// requirement here and citing requirement there, in the order of C021-IF-002 §1. Overlap fixture of C021-AC-106.1 with a third active
// change 009 (`overlap-gate-fixture.ts`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateOverlapFixture, overlapLines } from "./overlap-gate-fixture.ts";

test("C021-TS-131: five overlap lines, one per row, each naming only the facts of its row", () => {
  const plan = { phase: "20-plan" as const, phases: { "00-ideation": "approved" as const, "10-spec": "approved" as const, "20-plan": "in-review" as const } };
  const f = gateOverlapFixture(
    {
      ...plan,
      reqs: [
        { id: "C004-REQ-014", delta: "MODIFIED C002-REQ-044" },
        { id: "C004-REQ-015", delta: "REMOVED C002-REQ-045" },
      ],
    },
    { reqs: [{ id: "C007-REQ-005", delta: "MODIFIED C002-REQ-044, C002-REQ-045" }] },
    [
      {
        nnn: "009",
        reqs: [
          { id: "C009-REQ-003", delta: "MODIFIED C002-REQ-044" },
          { id: "C009-REQ-004", delta: "RENAMED C002-REQ-045" },
          { id: "C009-REQ-005", delta: "MODIFIED C002-REQ-044" },
        ],
      },
    ],
  );
  try {
    const r = f.sdd("gate", "show", "004", "20-plan");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(
      overlapLines(r.stdout),
      [
        "Overlap: C002-REQ-044 — C004-REQ-014 (MODIFIED) · CHG-007 C007-REQ-005 (MODIFIED)",
        "Overlap: C002-REQ-044 — C004-REQ-014 (MODIFIED) · CHG-009 C009-REQ-003 (MODIFIED)",
        "Overlap: C002-REQ-044 — C004-REQ-014 (MODIFIED) · CHG-009 C009-REQ-005 (MODIFIED)",
        "Overlap: C002-REQ-045 — C004-REQ-015 (REMOVED) · CHG-007 C007-REQ-005 (MODIFIED)",
        "Overlap: C002-REQ-045 — C004-REQ-015 (REMOVED) · CHG-009 C009-REQ-004 (RENAMED)",
      ],
      r.stdout,
    );
  } finally {
    f.cleanup();
  }
});
