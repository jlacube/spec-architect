// C004-TC for C004-TS-318 (C004-AC-310.1, C004-REQ-310): an unknown kind is refused; without --kind the kind is revision.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, gateLog, mustRun, phaseStatus } from "./change-fixture.ts";

test("C004-TS-318 — kind option: unknown kind refused", () => {
  const f = approvedFixture();
  try {
    const before = f.read("change.md");
    const r = f.sdd("change", "revise", "001", "10-spec", "--kind", "fix", "--reason", "defect D-001");
    assert.equal(r.code, 2, r.stdout);
    assert.match(r.stderr, /^ERR-CLI-003: .*--kind.*\bfix\b/);
    assert.equal(r.stdout, "");
    assert.equal(f.read("change.md"), before);
  } finally {
    f.cleanup();
  }
});

test("C004-TS-318 — kind option: missing kind, revision", () => {
  const f = approvedFixture();
  try {
    const before = gateLog(f).length;
    mustRun(f, "change", "revise", "001", "10-spec", "--reason", "defect D-001");
    assert.equal(phaseStatus(f, "10-spec"), "in-revision");
    const rows = gateLog(f);
    assert.equal(rows.length, before + 1);
    assert.equal(rows.at(-1)![2], "**Revise** (revision)");
  } finally {
    f.cleanup();
  }
});
