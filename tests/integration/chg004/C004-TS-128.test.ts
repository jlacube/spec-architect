// C004-TC for C004-TS-128 (C004-AC-112.1, C004-REQ-112): the range of a phase from three changes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateWorkspace, TS128 } from "./estimate-fixture.ts";

test("C004-TS-128 — range of a phase from three changes", () => {
  const ws = estimateWorkspace(TS128);
  try {
    const r = ws.estimate("008", "10-spec");
    assert.equal(r.code, 0, r.stderr);
    assert.equal(r.stdout, "Range 10-spec (full, first pass): total 9,000,000 – 12,000,000 · cache reads 80,000,000 – 120,000,000 · output 300,000 – 450,000 · working time 2 h 00 min – 3 h 00 min · 3 changes\nCompare: README, section \"Architect compared with a plain session\"\n");
    const j = JSON.parse(ws.estimate("008", "10-spec", "--json").stdout);
    assert.deepEqual(j.range, { total: [9_000_000, 12_000_000], cache_reads: [80_000_000, 120_000_000], output: [300_000, 450_000], working_time: [7_200, 10_800] });
    assert.equal(j.changes, 3);
  } finally {
    ws.cleanup();
  }
});
