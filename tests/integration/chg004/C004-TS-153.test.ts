// C004-TC for C004-TS-153 (C004-AC-111.1, C004-REQ-111): a Revise decided at a gate with `sdd gate record` is timed by that main-session shell call.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, baselineWorkspace, brief, REVISED, TURNS } from "./baseline-fixture.ts";

test("C004-TS-153 — a Revise decided at a gate opens a baseline window", () => {
  const ws = baselineWorkspace({
    rows: REVISED,
    turns: [
      ...TURNS,
      { time: at(13, 59), prompt: "revise 005", calls: [[at(14), 'sdd gate record 005 10-spec --decision revise --note "D-001"']] },
      { time: at(14, 10), prompt: "go on with 005", requests: [[at(14, 30), 900]] },
    ],
  });
  try {
    const r = ws.usage();
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(ws.entries().slice(3).map(brief), [
      ["10-spec", "revise", at(14), null, null],
      ["10-spec", "approval", at(15), "revision", 900],
    ]);
  } finally {
    ws.cleanup();
  }
});
