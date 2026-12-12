// C004-TC for C004-TS-158 (C004-AC-104.1, C004-REQ-104): a failed append leaves the gate event standing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { chmodSync } from "node:fs";
import { join } from "node:path";
import { gateLog, phaseStatus } from "./change-fixture.ts";
import { gateWorkspace } from "./fixtures.ts";

test("C004-TS-158 — a failed append leaves the gate event standing", () => {
  const ws = gateWorkspace({ state: "spec-in-review", others: 2 });
  const file = join(ws.root, ".sdd", "usage.jsonl");
  try {
    const before = ws.record()!;
    assert.equal(before.toString("utf8").split("\n").filter(Boolean).length, 3);
    const rows = gateLog(ws).length;
    chmodSync(file, 0o444);
    const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "Approve", "--by", "p01");
    assert.equal(r.code, 0, r.stderr);
    // Warnings print on standard output (C001-IF-01).
    assert.match(r.stdout, /^WARN-CLI-003: `usage entry not recorded: could not write \.sdd\/usage\.jsonl \(.+\)`/m);
    assert.equal(phaseStatus(ws, "10-spec"), "approved");
    assert.equal(gateLog(ws).length, rows + 1);
    assert.equal(gateLog(ws).at(-1)![1], "G2 (spec)");
    assert.deepEqual(ws.record(), before);
  } finally {
    chmodSync(file, 0o666);
    ws.cleanup();
  }
});
