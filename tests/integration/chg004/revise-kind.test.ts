// `--kind` on `gate record` (C004-IF-001, C004-T-014): as on `change revise` for `--decision revise`, a phase in revision
// included; with `--decision stop` a usage error that writes nothing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, gateLog, mustRun, phaseStatus } from "./change-fixture.ts";

test("gate record --decision revise --kind correction, then again on the phase in revision", () => {
  const f = approvedFixture();
  try {
    mustRun(f, "gate", "record", "001", "10-spec", "--decision", "revise", "--note", "retention 45 days", "--kind", "correction");
    mustRun(f, "gate", "record", "001", "10-spec", "--decision", "revise", "--note", "check failed");
    assert.equal(phaseStatus(f, "10-spec"), "in-revision");
    assert.equal(phaseStatus(f, "20-plan"), "stale");
    assert.deepEqual(gateLog(f).slice(-2).map((r) => r[2]), ["**Revise** (correction)", "**Revise** (revision)"]);
  } finally {
    f.cleanup();
  }
});

test("gate record --decision stop --kind is a usage error; nothing is written", () => {
  const f = approvedFixture();
  try {
    const before = f.read("change.md");
    const r = f.sdd("gate", "record", "001", "10-spec", "--decision", "stop", "--note", "n", "--kind", "revision");
    assert.equal(r.code, 2, r.stdout);
    assert.match(r.stderr, /^ERR-CLI-003: .*--kind/);
    assert.equal(f.read("change.md"), before);
  } finally {
    f.cleanup();
  }
});
