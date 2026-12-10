// C004-TC for C004-TS-155 (C004-AC-111.1, C004-REQ-111): a change whose transcripts are gone gets no entries, so a later run can try again.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, baselineWorkspace } from "./baseline-fixture.ts";

test("C004-TS-155 — a baseline change whose transcripts are gone gets no entries", () => {
  const ws = baselineWorkspace({ turns: [{ time: at(16), prompt: "/architect:specify 002", requests: [[at(16, 10), 400]] }] });
  try {
    const r = ws.usage();
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /^WARN-CLI-004: /);
    assert.ok(r.stdout.includes(`no baseline entries for CHG-005: no request of it was found in the session transcripts`), r.stdout);
    assert.equal(ws.record(), null, "nothing is appended");
    assert.doesNotMatch(r.stdout, /^appended:/m);
  } finally {
    ws.cleanup();
  }
});
