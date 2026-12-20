// C004-TC for C004-TS-326 (C004-AC-313.1, C004-REQ-313): the measured figures and the range in the gate summary.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fullBaselines } from "./estimate-fixture.ts";
import { FIXTURE_CELL, gateWorkspace } from "./fixtures.ts";

test("C004-TS-326 — measured figures and range", () => {
  const ws = gateWorkspace();
  try {
    fullBaselines(ws.root);
    const show = ws.sdd("gate", "show", "001", "10-spec");
    assert.equal(show.code, 0, show.stdout + show.stderr);
    const estimate = ws.sdd("estimate", "001", "10-spec");
    assert.equal(estimate.code, 0, estimate.stdout + estimate.stderr);
    // The range line, the Compare line (C004-REQ-121, D-006), then the measured line.
    const [range, compare, measured] = estimate.stdout.trimEnd().split("\n");
    assert.match(range!, /^Range 10-spec \(full, first pass\): total 900,000 – 2,000,000 · .* · 3 changes$/);
    assert.equal(compare, 'Compare: README, section "Architect compared with a plain session"');
    assert.match(measured!, /^Measured \(open window since .*\): total 1,200,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 10 min$/);
    assert.ok(FIXTURE_CELL.startsWith("total 1,200,000"));
    const lines = show.stdout.split("\n");
    const at = lines.indexOf(range!);
    assert.ok(at > 0, show.stdout);
    assert.equal(lines[at + 1], compare);
    assert.equal(lines[at + 2], measured);
  } finally {
    ws.cleanup();
  }
});
