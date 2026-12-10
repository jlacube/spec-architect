// C004-TC for C004-TS-126 (C004-AC-111.1, C004-REQ-111): the past approvals of a change give its baseline entries, timed by their gate commits.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, baselineWorkspace, brief } from "./baseline-fixture.ts";

test("C004-TS-126 — baseline entries from gate commits", () => {
  const ws = baselineWorkspace();
  try {
    const r = ws.usage();
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const entries = ws.entries();
    assert.deepEqual(entries.map(brief), [
      ["00-ideation", "approval", at(9), "first pass", 300],
      ["10-spec", "approval", at(11), "first pass", 500],
      ["20-plan", "approval", at(13), "first pass", 700],
    ]);
    for (const e of entries) assert.deepEqual([e.change, e.baseline, e.unassigned?.total], ["CHG-005", true, 0]);
    assert.match(r.stdout, /^Usage CHG-005 — usage reading on\n2026-12-01 09:00 00-ideation approval \(first pass\) baseline: total 300 · /);
    assert.match(r.stdout, /\nno open window\nunassigned since 2026-12-01 13:00: total 0 · .*\nunreadable: 0 files · 0 lines\nappended: 3 baseline entries\n$/);
  } finally {
    ws.cleanup();
  }
});
