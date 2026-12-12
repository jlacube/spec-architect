// C004-TC for C004-TS-329 (C004-AC-313.1, C004-NFR-201): no transcript content in the gate summary.
import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { gateWorkspace, MIN } from "./fixtures.ts";

const MARK = "MARK-7Q2";

test("C004-TS-329 — no transcript content in the gate summary", () => {
  const ws = gateWorkspace({
    more: (folder, opened) => {
      const t = (m: number) => new Date(opened + m * MIN).toISOString();
      const usage = { input_tokens: 300, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 10 };
      const lines = [
        { type: "user", timestamp: t(2), sessionId: "s2", message: { role: "user", content: `/architect:specify 001 ${MARK}` } },
        { type: "assistant", timestamp: t(3), sessionId: "s2", message: { id: "m1", role: "assistant", content: [{ type: "tool_use", id: "tu1", name: "Bash", input: { command: `echo ${MARK}` } }], usage } },
        { type: "user", timestamp: t(4), sessionId: "s2", message: { role: "user", content: [{ type: "tool_result", tool_use_id: "tu1", content: `out ${MARK}` }] } },
        { type: "assistant", timestamp: t(5), sessionId: "s2", message: { id: "m2", role: "assistant", content: [{ type: "text", text: `text ${MARK}` }], usage } },
      ];
      writeFileSync(join(folder, "s2.jsonl"), lines.map((l) => JSON.stringify(l) + "\n").join(""));
    },
  });
  try {
    const r = ws.sdd("gate", "show", "001", "10-spec");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /^Measured /m);
    assert.ok(!(r.stdout + r.stderr).includes(MARK), r.stdout);
  } finally {
    ws.cleanup();
  }
});
