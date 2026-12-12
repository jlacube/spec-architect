// C004-TC for C004-TS-317 (C004-AC-310.1, C004-REQ-310): a revise sets only downstream approved phases stale.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, approvedSpecFixture, type ChangeFixture, mustRun, phaseStatus } from "./change-fixture.ts";

const EXAMPLES: { plan: string; phase: string; setup: () => ChangeFixture; other: [string, string] }[] = [
  {
    plan: "draft",
    phase: "10-spec",
    setup: () => {
      const f = approvedSpecFixture();
      f.edit("change.md", "  20-plan: { status: not-started", "  20-plan: { status: draft");
      return f;
    },
    other: ["20-plan", "draft"],
  },
  { plan: "approved", phase: "20-plan", setup: approvedFixture, other: ["10-spec", "approved"] },
];

for (const { plan, phase, setup, other } of EXAMPLES) {
  test(`C004-TS-317 — only downstream approved phases become stale: 20-plan ${plan}, revise ${phase}`, () => {
    const f = setup();
    try {
      assert.equal(phaseStatus(f, "20-plan"), plan);
      mustRun(f, "change", "revise", "001", phase, "--kind", "revision", "--reason", "defect D-002");
      assert.equal(phaseStatus(f, phase), "in-revision");
      assert.equal(phaseStatus(f, other[0]), other[1]);
    } finally {
      f.cleanup();
    }
  });
}
