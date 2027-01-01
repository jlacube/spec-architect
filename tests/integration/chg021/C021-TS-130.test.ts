// C021-TC-030 — verifies C021-TS-130 (C021-AC-106.1, C021-REQ-106): no overlap line. Overlap fixture of C021-AC-106.1
// (`overlap-gate-fixture.ts`), both requirements MODIFIED C002-REQ-044, changed per Examples row; one case per row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateOverlapFixture, overlapLines, type GateChange } from "./overlap-gate-fixture.ts";

const PLAN: Partial<GateChange> = { phase: "20-plan", phases: { "00-ideation": "approved", "10-spec": "approved", "20-plan": "in-review" } };

const ROWS: [string, Partial<GateChange>, Partial<GateChange> | null, string][] = [
  ["both only rename", { reqs: [{ id: "C004-REQ-014", delta: "RENAMED C002-REQ-044" }] }, { reqs: [{ id: "C007-REQ-005", delta: "RENAMED C002-REQ-044" }] }, "10-spec"],
  ["another living requirement", {}, { reqs: [{ id: "C007-REQ-005", delta: "MODIFIED C002-REQ-045" }] }, "10-spec"],
  ["named outside the Delta", {}, { reqs: [{ id: "C007-REQ-005", delta: "ADDED", rationale: "replaces nothing; see MODIFIED C002-REQ-044" }] }, "10-spec"],
  ["the other change is stopped", {}, { status: "stopped" }, "10-spec"],
  ["the other archive is interrupted", PLAN, { status: "archived" }, "20-plan"],
  ["the other change is archived", {}, { status: "archived", archivedFolder: true }, "10-spec"],
  ["the other change has no spec yet", {}, { phase: "00-ideation", phases: { "00-ideation": "draft", "10-spec": "not-started" }, noSpec: true }, "10-spec"],
  ["no other change", PLAN, null, "20-plan"],
  ["this change is stopped", { status: "stopped" }, {}, "10-spec"],
  ["the archive is interrupted", { ...PLAN, status: "archived" }, {}, "20-plan"],
  ["the gate of the ideation", {}, {}, "00-ideation"],
];

for (const [name, c004, c007, phase] of ROWS) {
  test(`C021-TS-130: no overlap line: ${name} (sdd gate show 004 ${phase})`, () => {
    const f = gateOverlapFixture(c004, c007);
    try {
      const r = f.sdd("gate", "show", "004", phase);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.deepEqual(overlapLines(r.stdout), [], r.stdout);
      assert.doesNotMatch(r.stdout, /CHG-007|C007-REQ-005/, r.stdout);
    } finally {
      f.cleanup();
    }
  });
}
