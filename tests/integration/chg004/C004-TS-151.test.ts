// C004-TC for C004-TS-151 (C004-AC-111.1, C004-REQ-111): a change with entries is never recomputed: a second run lists them and appends nothing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { baselineWorkspace } from "./baseline-fixture.ts";

test("C004-TS-151 — a second run appends nothing and names the entries of the change", () => {
  const ws = baselineWorkspace();
  try {
    assert.equal(ws.usage().code, 0);
    const before = ws.record();
    assert.equal(ws.entries().length, 3);
    const r = ws.usage();
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(ws.record(), before, "byte for byte as before");
    for (const time of ["09:00 00-ideation", "11:00 10-spec", "13:00 20-plan"]) assert.equal(r.stdout.split("\n").filter((l) => l.startsWith(`2026-12-01 ${time} approval (first pass) baseline: `)).length, 1, r.stdout);
    assert.doesNotMatch(r.stdout, /^appended:/m);
  } finally {
    ws.cleanup();
  }
});
