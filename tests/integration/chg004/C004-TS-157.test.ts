// C004-TC for C004-TS-157 (C004-AC-104.1, C004-REQ-104): without a transcript folder the approval stands with null figures.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { gateLog, phaseStatus } from "./change-fixture.ts";
import { gateWorkspace } from "./fixtures.ts";

test("C004-TS-157 — no transcript folder: the approval stands with null figures", () => {
  const ws = gateWorkspace({ requests: null });
  try {
    assert.ok(!existsSync(ws.transcripts));
    const before = ws.entries().length;
    const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "Approve", "--by", "p01");
    assert.equal(r.code, 0, r.stderr);
    // Warnings print on standard output (C001-IF-01).
    const warning = r.stdout.split("\n").find((l) => l.startsWith("WARN-CLI-002: "));
    assert.ok(warning, r.stdout);
    assert.ok(warning.includes(ws.transcripts) || warning.includes(ws.transcripts.replace(/\\/g, "/")), warning);
    assert.equal(phaseStatus(ws, "10-spec"), "approved");
    assert.equal(gateLog(ws).at(-1)![5], "unavailable");
    const entries = ws.entries();
    assert.equal(entries.length, before + 1);
    const e = entries.at(-1)!;
    assert.deepEqual([e.change, e.event, e.phase, e.totals], ["CHG-001", "approval", "10-spec", null]);
  } finally {
    ws.cleanup();
  }
});
