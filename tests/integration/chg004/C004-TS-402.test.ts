// C004-TC for C004-TS-402 (C004-AC-401.1, C004-REQ-401): a batch of n IDs, each Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { idWorkspace } from "./change-fixture.ts";

const EXAMPLES = [
  { n: 3, lines: ["C001-REQ-012", "C001-REQ-013", "C001-REQ-014"], next: "C001-REQ-015" },
  { n: 1, lines: ["C001-REQ-012"], next: "C001-REQ-013" },
];

for (const { n, lines, next } of EXAMPLES) {
  test(`C004-TS-402 — batch of n IDs: --count ${n}`, () => {
    const ws = idWorkspace();
    try {
      const r = ws.next("--count", String(n));
      assert.equal(r.code, 0, r.stderr);
      assert.equal(r.stdout, lines.join("\n") + "\n");
      assert.equal(ws.allocated(), 11 + n);
      assert.equal(ws.next().stdout, next + "\n");
    } finally {
      ws.cleanup();
    }
  });
}
