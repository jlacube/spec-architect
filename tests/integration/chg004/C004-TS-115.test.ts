// C004-TC for C004-TS-115 (C004-AC-106.1, C004-REQ-106): a transcript that cannot be opened is counted.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { gateWorkspace, MIN } from "./fixtures.ts";

test("C004-TS-115 — a transcript that cannot be opened is counted", () => {
  const ws = gateWorkspace({ requests: (o) => [10, 11, 12].map((m) => ({ time: o + m * MIN, input: 500 })), more: (folder) => mkdirSync(join(folder, "s2.jsonl")) });
  try {
    const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "Approve", "--by", "p01");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const e = ws.entries().at(-1)!;
    assert.deepEqual(e.unreadable, { files: 1, lines: 0 });
    assert.equal(e.totals?.total, 1500);
  } finally {
    ws.cleanup();
  }
});
