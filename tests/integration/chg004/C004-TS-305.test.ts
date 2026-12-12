// C004-TC for C004-TS-305 (C004-AC-303.1, C004-REQ-303): the correction check in the gate summary of a stale phase.
import { test } from "node:test";
import assert from "node:assert/strict";
import { correctionCheck, openCorrection, summary } from "./change-fixture.ts";

test("C004-TS-305 — correction check in the gate summary of a stale phase", () => {
  const f = openCorrection();
  try {
    f.edit("10-spec/20-capabilities/CAP-01-export/acceptance.md", "#### C001-AC-102.1", "```gherkin\nScenario: C001-TS-103 — another\n  Given a\n  When b\n  Then d\n```\n\n#### C001-AC-102.1");
    const lines = summary(f, "20-plan");
    assert.match(lines[0]!, /\(status: stale\)$/);
    assert.ok(correctionCheck(lines)?.includes("added C001-TS-103 (10-spec)"), correctionCheck(lines));
  } finally {
    f.cleanup();
  }
});
