// C004-TC for C004-TS-420 (C004-AC-406.1, C004-REQ-406): a pack edited by hand makes no phase stale.
import { test } from "node:test";
import assert from "node:assert/strict";
import { appendFileSync } from "node:fs";
import { join } from "node:path";
import { approvedFixture, mustRun, pack } from "./change-fixture.ts";

test("C004-TS-420 — hand-edited pack", () => {
  const f = approvedFixture();
  try {
    const p = pack(f, "approval");
    appendFileSync(join(f.root, p.path), "edited by hand\n");
    const r = mustRun(f, "stale", "check", "001");
    assert.doesNotMatch(r.stdout, /stale/, r.stdout);
    assert.equal((r.stdout.match(/approved \(hash matches\)/g) ?? []).length, 3, r.stdout);
  } finally {
    f.cleanup();
  }
});
