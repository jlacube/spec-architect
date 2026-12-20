// C004-TC for C004-TS-131 (C004-AC-113.1, C004-REQ-113): the label of a thin range.
import { test } from "node:test";
import assert from "node:assert/strict";
import { closing, estimateWorkspace } from "./estimate-fixture.ts";

for (const [count, label] of [[0, "no recorded change"], [1, "few data"], [2, "few data"]] as const) {
  test(`C004-TS-131 — label of a thin range: ${count} changes`, () => {
    const changes = ["CHG-005", "CHG-006"].slice(0, count);
    const ws = estimateWorkspace({ entries: changes.map((c, i) => closing(c, "10-spec", "first pass", { total: 1_000_000 * (i + 1) })), profiles: Object.fromEntries(changes.map((c) => [c, "full"])) });
    try {
      const r = ws.estimate("008", "10-spec");
      assert.equal(r.code, 0, r.stderr);
      assert.ok(r.stdout.includes(label), r.stdout);
      if (count === 0) assert.equal(r.stdout, "Range 10-spec (full, first pass): no recorded change\nCompare: README, section \"Architect compared with a plain session\"\n");
      else assert.match(r.stdout, new RegExp(` · ${count} ${count === 1 ? "change" : "changes"} · few data\\nCompare: README, section "Architect compared with a plain session"\\n$`));
    } finally {
      ws.cleanup();
    }
  });
}
