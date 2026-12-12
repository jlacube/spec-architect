// C004-TC for C004-TS-332 (C004-AC-302.1, C004-REQ-302, C004-REQ-310): the switch from an open correction to the full
// revision path: the status and Gate log steps (C004-T-014) and the usage entry (C004-T-015).
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateLog, phaseStatus } from "./change-fixture.ts";
import { gateWorkspace, MIN } from "./fixtures.ts";

test("C004-TS-332 — switch from the correction path to the full revision path", () => {
  // The open correction with the transcript fixture and requests of 300,000 tokens after the revise command.
  const ws = gateWorkspace({ state: "correction", requests: (o) => [11, 21, 31].map((m) => ({ time: o + m * MIN, input: 100_000 })) });
  try {
    const rows = gateLog(ws).length;
    const entries = ws.entries().length;
    const r = ws.sdd("change", "revise", "001", "10-spec", "--kind", "revision", "--reason", "check failed: C001-TS-103 added");
    assert.equal(r.code, 0, r.stderr);
    assert.equal(phaseStatus(ws, "10-spec"), "in-revision");
    assert.equal(phaseStatus(ws, "20-plan"), "stale");
    const log = gateLog(ws);
    assert.equal(log.length, rows + 1);
    assert.deepEqual(log.at(-1)!.slice(1, 4), ["G2 (spec)", "**Revise** (revision)", '"check failed: C001-TS-103 added"']);
    const all = ws.entries();
    assert.equal(all.length, entries + 1);
    const e = all.at(-1)!;
    assert.deepEqual([e.event, e.phase, e.kind, e.opens, e.totals?.total], ["revise", "10-spec", "correction", "revision", 300_000]);
  } finally {
    ws.cleanup();
  }
});
