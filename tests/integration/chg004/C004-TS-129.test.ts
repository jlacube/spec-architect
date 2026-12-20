// C004-TC for C004-TS-129 (C004-AC-112.1, C004-REQ-112): other kinds, profiles and phases stay out of the range.
import { test } from "node:test";
import assert from "node:assert/strict";
import { closing, estimateWorkspace, TS128 } from "./estimate-fixture.ts";

test("C004-TS-129 — other kinds, profiles and phases stay out of the range", () => {
  const ws = estimateWorkspace({
    entries: [
      ...TS128.entries,
      closing("CHG-006", "10-spec", "correction", { total: 50_000_000 }),
      closing("CHG-009", "10-spec", "first pass", { total: 1_000_000 }),
      closing("CHG-007", "20-plan", "first pass", { total: 30_000_000 }),
    ],
    profiles: { ...TS128.profiles, "CHG-009": "lite" },
  });
  try {
    const r = ws.estimate("008", "10-spec");
    assert.equal(r.code, 0, r.stderr);
    assert.match(r.stdout, /: total 9,000,000 – 12,000,000 · /);
    assert.match(r.stdout, / · 3 changes\nCompare: README, section "Architect compared with a plain session"\n$/);
  } finally {
    ws.cleanup();
  }
});
