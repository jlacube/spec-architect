// C004-TC for C004-TS-116 (C004-AC-106.1, C004-REQ-106): readable transcripts give zero counts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { gateWorkspace, MIN, session } from "./fixtures.ts";

test("C004-TS-116 — readable transcripts give zero counts", () => {
  const ws = gateWorkspace({
    more: (folder, opened) => writeFileSync(join(folder, "s2.jsonl"), session("s2", { time: opened + 2 * MIN, text: "/architect:specify 001" }, [{ time: opened + 5 * MIN, input: 300 }])),
  });
  try {
    const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "Approve", "--by", "p01");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(ws.entries().at(-1)!.unreadable, { files: 0, lines: 0 });
  } finally {
    ws.cleanup();
  }
});
