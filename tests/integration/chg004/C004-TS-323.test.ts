// C004-TC for C004-TS-323 (C004-AC-312.1, C004-REQ-312): the Usage cell of the approvals in a correction gate.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateLog, mustRun } from "./change-fixture.ts";
import { gateWorkspace, MIN } from "./fixtures.ts";

/** Requests of 300,000 tokens after the revise command: three of 100,000, ten minutes apart, after the prompt. */
const requests = (opened: number) => [11, 21, 31].map((m) => ({ time: opened + m * MIN, input: 100_000 }));

const ROWS: { state: string; phase: string; before: string[][]; cell: string }[] = [
  { state: "no phase approved since then", phase: "10-spec", before: [], cell: "total 300,000 · cache reads 0 · output 0 · working time 30 min" },
  { state: '"10-spec" approved again', phase: "20-plan", before: [["gate", "approve", "001", "10-spec", "--note", "Approve: 45 days"]], cell: "unavailable" },
];

for (const { state, phase, before, cell } of ROWS) {
  test(`C004-TS-323 — Usage cell of the approvals in a correction gate: ${state}`, () => {
    const ws = gateWorkspace({ state: "correction", requests });
    try {
      ws.edit("10-spec/20-capabilities/CAP-01-export/requirements.md", "keep an export file 30 days", "keep an export file 45 days");
      ws.edit("20-plan/50-tasks/T-001-retention.md", "Keep the export file 30 days.", "Keep the export file 45 days.");
      for (const args of before) mustRun(ws, ...args);
      const r = ws.sdd("gate", "approve", "001", phase, "--note", "Approve: 45 days");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.equal(gateLog(ws).at(-1)![5], cell);
    } finally {
      ws.cleanup();
    }
  });
}
