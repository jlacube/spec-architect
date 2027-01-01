// C021-TC-032 — verifies C021-TS-132 (C021-AC-106.1, C021-REQ-106): the phase state and the profile of either change do not matter.
// Overlap fixture of C021-AC-106.1 (`overlap-gate-fixture.ts`), both requirements MODIFIED C002-REQ-044; one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateOverlapFixture, overlapLines, type GateChange } from "./overlap-gate-fixture.ts";

const LINE = "Overlap: C002-REQ-044 — C004-REQ-014 (MODIFIED) · CHG-007 C007-REQ-005 (MODIFIED)";

const ROWS: [string, Partial<GateChange>, string, Partial<GateChange>][] = [
  ['full, "10-spec" in review', { phases: { "10-spec": "in-review" } }, 'full, "10-spec" a draft', { phases: { "10-spec": "draft" } }],
  ['full, "10-spec" a draft', { phases: { "10-spec": "draft" } }, 'full, "10-spec" approved and "20-plan" a draft', { phase: "20-plan", phases: { "10-spec": "approved", "20-plan": "draft" } }],
  ['full, "10-spec" approved', { phase: "20-plan", phases: { "10-spec": "approved", "20-plan": "draft" } }, 'full, "10-spec" in revision and "20-plan" stale', { phases: { "10-spec": "in-revision", "20-plan": "stale" } }],
  ['full, "10-spec" in review', { phases: { "10-spec": "in-review" } }, "full, all three phases approved", { phase: "20-plan", phases: { "10-spec": "approved", "20-plan": "approved" } }],
  ['full, "10-spec" in review', { phases: { "10-spec": "in-review" } }, 'lite, its requirement in "10-spec/spec.md"', { profile: "lite" }],
  ['lite, its requirement in "10-spec/spec.md"', { profile: "lite" }, 'full, "10-spec" in review', { phases: { "10-spec": "in-review" } }],
];

ROWS.forEach(([thisName, c004, otherName, c007], i) => {
  test(`C021-TS-132 row ${i + 1}: 004 ${thisName}, 007 ${otherName}`, () => {
    const f = gateOverlapFixture(c004, c007);
    try {
      const r = f.sdd("gate", "show", "004", "10-spec");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.deepEqual(overlapLines(r.stdout), [LINE], r.stdout);
    } finally {
      f.cleanup();
    }
  });
});
