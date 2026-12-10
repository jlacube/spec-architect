// C004-TC for C004-TS-127 (C004-AC-111.1, C004-REQ-111): a /architect:revise prompt times a Revise row, whose window holds the work up to the re-approval.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, baselineWorkspace, brief, REVISED, TURNS } from "./baseline-fixture.ts";

test("C004-TS-127 — a revise command in the transcripts opens a baseline window", () => {
  const ws = baselineWorkspace({ rows: REVISED, turns: [...TURNS, { time: at(14), prompt: "/architect:revise 005 10-spec" }, { time: at(14, 10), prompt: "go on with 005", requests: [[at(14, 30), 900]] }] });
  try {
    const r = ws.usage();
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(ws.entries().slice(3).map(brief), [
      ["10-spec", "revise", at(14), null, null],
      ["10-spec", "approval", at(15), "revision", 900],
    ]);
    assert.match(r.stdout, /^2026-12-01 14:00 10-spec revise: opens revision$/m);
  } finally {
    ws.cleanup();
  }
});
