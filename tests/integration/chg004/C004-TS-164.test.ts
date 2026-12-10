// C004-TC for C004-TS-164 (C004-AC-111.1, C004-REQ-111): a Revise row that nothing in the transcripts times: no entries, and the row is named.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, baselineWorkspace, REVISED, TURNS } from "./baseline-fixture.ts";

test("C004-TS-164 — a Gate log row without a time gives no baseline entries", () => {
  const ws = baselineWorkspace({ rows: REVISED, turns: [...TURNS, { time: at(14, 10), prompt: "go on with 005", requests: [[at(14, 30), 900]] }] });
  try {
    const r = ws.usage();
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /^WARN-CLI-004: /);
    assert.ok(r.stdout.includes(`no baseline entries for CHG-005: no time found for the Gate log row 2026-12-01 G2 (spec) Revise`), r.stdout);
    assert.equal(ws.record(), null, "nothing is appended");
    assert.doesNotMatch(r.stdout, /^appended:/m);
  } finally {
    ws.cleanup();
  }
});
