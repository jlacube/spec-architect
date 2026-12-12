// C004-TC for C004-TS-315 (C004-AC-310.1, C004-REQ-310): `change revise` records the revision kind in the Gate log.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, gateLog, mustRun, phaseStatus } from "./change-fixture.ts";

for (const kind of ["correction", "revision"]) {
  test(`C004-TS-315 — revise with a kind: ${kind}`, () => {
    const f = approvedFixture();
    try {
      const before = gateLog(f).length;
      mustRun(f, "change", "revise", "001", "10-spec", "--kind", kind, "--reason", "defect D-001");
      assert.equal(phaseStatus(f, "10-spec"), "in-revision");
      assert.equal(phaseStatus(f, "20-plan"), "stale");
      const rows = gateLog(f);
      assert.equal(rows.length, before + 1);
      assert.deepEqual(rows.at(-1)!.slice(1), ["G2 (spec)", `**Revise** (${kind})`, '"defect D-001"', "none", "unavailable"]);
    } finally {
      f.cleanup();
    }
  });
}
