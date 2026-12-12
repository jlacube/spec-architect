// C004-TC for C004-TS-142 (C004-AC-118.1, C004-REQ-118): what counts as a post-gate error (Q-quality-02).
import { test } from "node:test";
import assert from "node:assert/strict";
import { naming, targetWorkspace, ts141 } from "./target-fixture.ts";

const ROWS: [string, [string, string][], number][] = [
  ["no Revise row", [], 0],
  ['1 Revise row with the reason "P-01 sets the cap to 1.50 USD", naming no defect', [["G2 (spec)", "P-01 sets the cap to 1.50 USD"]], 0],
  ['2 Revise rows, of G2 and G3, that both name the defect "D-001"', [["G2 (spec)", "D-001"], ["G3 (plan)", "D-001 again"]], 1],
  ['2 Revise rows that name the defects "D-001" and "D-002"', [["G2 (spec)", "D-001"], ["G3 (plan)", "D-002"]], 2],
];

for (const [rows, revises, count] of ROWS) {
  test(`C004-TS-142 — what counts as a post-gate error: ${rows}`, () => {
    const ws = targetWorkspace(ts141(["D-001", "D-002"], revises));
    try {
      const r = ws.show("009", "20-plan");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const [quality] = naming(r.stdout, "C004-NFR-301");
      assert.ok(quality?.startsWith(`Quality (C004-NFR-301): post-gate errors ${count} · `), quality);
    } finally {
      ws.cleanup();
    }
  });
}
