// C021-TC-029 — verifies C021-TS-129 (C021-AC-106.1, C021-REQ-106): both changes show the overlap at both gates, and nothing else
// changes. Overlap fixture of C021-AC-106.1 (`overlap-gate-fixture.ts`) with C004-REQ-014 MODIFIED and C007-REQ-005 RENAMED, and its
// twin with the Delta of the other change's requirement ADDED; one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateOverlapFixture, overlapLines, type GateChange } from "./overlap-gate-fixture.ts";

const C004: Partial<GateChange> = { phase: "20-plan", phases: { "00-ideation": "approved", "10-spec": "approved", "20-plan": "in-review" }, reqs: [{ id: "C004-REQ-014", delta: "MODIFIED C002-REQ-044" }] };
const C007: Partial<GateChange> = { phase: "20-plan", phases: { "00-ideation": "approved", "10-spec": "approved", "20-plan": "in-review" }, reqs: [{ id: "C007-REQ-005", delta: "RENAMED C002-REQ-044" }] };
const added = (c: Partial<GateChange>): Partial<GateChange> => ({ ...c, reqs: c.reqs!.map((r) => ({ ...r, delta: "ADDED" })) });

const ROWS: [string, string, string][] = [
  ["004", "10-spec", "007"],
  ["004", "20-plan", "007"],
  ["007", "10-spec", "004"],
  ["007", "20-plan", "004"],
];

for (const [change, phase, other] of ROWS) {
  test(`C021-TS-129: sdd gate show ${change} ${phase} shows the overlap with change ${other}, and nothing else changes`, () => {
    const f = gateOverlapFixture(C004, C007);
    const twin = gateOverlapFixture(other === "007" ? C004 : added(C004), other === "007" ? added(C007) : C007);
    try {
      const before = f.snapshot();
      const r = f.sdd("gate", "show", change, phase);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const here = change === "004" ? ["C004-REQ-014", "MODIFIED"] : ["C007-REQ-005", "RENAMED"];
      const there = change === "004" ? ["C007-REQ-005", "RENAMED"] : ["C004-REQ-014", "MODIFIED"];
      assert.deepEqual(overlapLines(r.stdout), [`Overlap: C002-REQ-044 — ${here[0]} (${here[1]}) · CHG-${other} ${there[0]} (${there[1]})`], r.stdout);
      const t = twin.sdd("gate", "show", change, phase);
      assert.equal(t.code, 0, t.stdout + t.stderr);
      assert.deepEqual(
        r.stdout.split(/\r?\n/).filter((l) => !l.startsWith("Overlap:")),
        t.stdout.split(/\r?\n/),
        "every other line as in the workspace without the overlap, in order",
      );
      assert.deepEqual(f.snapshot(), before, "no file added, changed or removed");
    } finally {
      f.cleanup();
      twin.cleanup();
    }
  });
}
