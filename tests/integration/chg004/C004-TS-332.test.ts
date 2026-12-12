// C004-TC for C004-TS-332 (C004-AC-302.1, C004-REQ-302, C004-REQ-310): the switch from an open correction to the full
// revision path. Its status and Gate log steps (C004-T-014); the step of its usage entry comes with C004-T-015, since gate
// events append usage entries only from there.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, gateLog, mustRun, phaseStatus } from "./change-fixture.ts";

test("C004-TS-332 — switch from the correction path to the full revision path: status and Gate log", () => {
  const f = approvedFixture();
  try {
    // The open correction of CAP-03-gates/acceptance.md.
    mustRun(f, "change", "revise", "001", "10-spec", "--kind", "correction", "--reason", "retention 45 days");
    const before = gateLog(f).length;
    const r = f.sdd("change", "revise", "001", "10-spec", "--kind", "revision", "--reason", "check failed: C001-TS-103 added");
    assert.equal(r.code, 0, r.stderr);
    assert.equal(phaseStatus(f, "10-spec"), "in-revision");
    assert.equal(phaseStatus(f, "20-plan"), "stale");
    const rows = gateLog(f);
    assert.equal(rows.length, before + 1);
    assert.deepEqual(rows.at(-1)!.slice(1, 4), ["G2 (spec)", "**Revise** (revision)", '"check failed: C001-TS-103 added"']);
  } finally {
    f.cleanup();
  }
});
