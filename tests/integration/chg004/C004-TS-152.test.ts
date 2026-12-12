// C004-TC for C004-TS-152 (C004-AC-117.1, C004-REQ-117, C004-REQ-118): one more baseline change leaves the target and
// quality lines unchanged.
import { test } from "node:test";
import assert from "node:assert/strict";
import { baselineChange, naming, targetWorkspace, TS138, TS139 } from "./target-fixture.ts";

const ROWS = [
  { workspace: TS138, profile: "full" as const, extra: "CHG-001", change: "008", thresholds: ["16,000,000", "9 h 00 min", "280"], pinned: ["CHG-007"] },
  { workspace: TS139, profile: "lite" as const, extra: "CHG-011", change: "009", thresholds: ["8,800,000", "2 h 01 min", "175"], pinned: ["CHG-005", "CHG-006"] },
];

for (const { workspace, profile, extra, change, thresholds, pinned } of ROWS) {
  test(`C004-TS-152 — one more baseline change leaves the target and quality lines unchanged: ${extra}`, () => {
    const nnn = extra.slice(4);
    const ws = targetWorkspace({
      ...workspace,
      changes: { ...workspace.changes, [nnn]: { profile, defects: ["D-001", "D-002", "D-003"], revises: [["G2 (spec)", "D-001"], ["G2 (spec)", "D-002"], ["G3 (plan)", "D-003"]] } },
      entries: [...workspace.entries, ...baselineChange(extra, { total: 40_000_000, working_time: 72_000, sdd_calls: 900 })],
    });
    try {
      const r = ws.show(change, "20-plan");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const targets = naming(r.stdout, "C004-NFR-101", "C004-NFR-102", "C004-NFR-103");
      assert.equal(targets.length, 3);
      targets.forEach((line, i) => {
        assert.ok(line.includes(` · threshold ${thresholds[i]} (`), line);
        for (const c of pinned) assert.ok(line.includes(c), line);
        assert.ok(!line.includes(extra), line);
      });
      const [quality] = naming(r.stdout, "C004-NFR-301");
      assert.ok(quality, r.stdout);
      for (const c of pinned) assert.ok(quality.includes(c), quality);
      assert.ok(!quality.includes(extra), quality);
      assert.match(quality, / · pass line 0 /);
    } finally {
      ws.cleanup();
    }
  });
}
