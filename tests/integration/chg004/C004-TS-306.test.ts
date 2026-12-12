// C004-TC for C004-TS-306 (C004-AC-303.1, C004-REQ-303): no correction check outside an open correction.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, type ChangeFixture, correctionCheck, mustRun, summary } from "./change-fixture.ts";

const revise = (f: ChangeFixture, kind: string, reason: string) => mustRun(f, "change", "revise", "001", "10-spec", "--kind", kind, "--reason", reason);

const ROWS: [string, (f: ChangeFixture) => void][] = [
  ['after "sdd change revise 001 10-spec --kind revision"', (f) => revise(f, "revision", "new export format")],
  [
    'after a correction of "10-spec" whose gate approved "10-spec" and "20-plan"',
    (f) => {
      revise(f, "correction", "retention 45 days");
      for (const phase of ["10-spec", "20-plan"]) mustRun(f, "gate", "approve", "001", phase, "--note", "Approve", "--by", "p01");
    },
  ],
  [
    "after the open correction was switched by a revise of kind revision",
    (f) => {
      revise(f, "correction", "retention 45 days");
      revise(f, "revision", "check failed");
    },
  ],
];

for (const [state, apply] of ROWS) {
  test(`C004-TS-306 — no correction check outside an open correction: ${state}`, () => {
    const f = approvedFixture();
    try {
      apply(f);
      f.edit("10-spec/20-capabilities/CAP-01-export/acceptance.md", "#### C001-AC-102.1", "```gherkin\nScenario: C001-TS-103 — another\n  Given a\n  When b\n  Then d\n```\n\n#### C001-AC-102.1");
      assert.equal(correctionCheck(summary(f, "10-spec")), undefined);
    } finally {
      f.cleanup();
    }
  });
}
