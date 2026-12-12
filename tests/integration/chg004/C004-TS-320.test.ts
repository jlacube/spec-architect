// C004-TC for C004-TS-320 (C004-AC-311.1, C004-REQ-311): the changed IDs and the linked IDs of each phase in the gate
// summary, for a phase in revision and for a stale one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, fixRoundEdits, mustRun, summary } from "./change-fixture.ts";

const ROWS: { phase: string; impact: string; linked: string[] }[] = [
  { phase: "10-spec", impact: "Impact since last approval: modified C001-AC-101.1, C001-REQ-101 · added C001-TS-103 · removed C001-REQ-102", linked: ["C001-T-001", "C001-DOD-001", "C001-T-002", "C001-DOD-002"] },
  { phase: "20-plan", impact: "Impact since last approval: modified C001-T-001", linked: ["C001-REQ-101", "C001-TS-101"] },
];

for (const { phase, impact, linked } of ROWS) {
  test(`C004-TS-320 — changed IDs and linked IDs per phase in the gate summary: ${phase}`, () => {
    const f = approvedFixture();
    try {
      mustRun(f, "change", "revise", "001", "10-spec", "--kind", "revision", "--reason", "fix round");
      fixRoundEdits(f);
      f.edit("20-plan/50-tasks/T-001-retention.md", "Keep the export file 30 days.", "Keep the export file for 30 days.");
      const lines = summary(f, phase);
      assert.ok(lines.includes(impact), lines.join("\n"));
      const downstream = lines.find((l) => l.startsWith("Downstream: "));
      assert.ok(downstream, lines.join("\n"));
      const ids = downstream.slice("Downstream: ".length).split(", ");
      for (const id of linked) assert.ok(ids.includes(id), `${id} in ${downstream}`);
    } finally {
      f.cleanup();
    }
  });
}
