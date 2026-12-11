// C004-TC for C004-TS-419 (C004-AC-406.1, C004-REQ-406): a pack present at the approval and deleted later makes no phase stale.
import { test } from "node:test";
import assert from "node:assert/strict";
import { rmSync } from "node:fs";
import { join } from "node:path";
import { mustRun, pack, packFiles, specFixture } from "./change-fixture.ts";

test("C004-TS-419 — pack present at the approval", () => {
  const f = specFixture();
  try {
    f.edit("change.md", "  10-spec: { status: draft", "  10-spec: { status: in-review");
    mustRun(f, "review-baseline", "001", "10-spec");
    const p = pack(f, "review");
    mustRun(f, "gate", "approve", "001", "10-spec", "--note", "ok", "--by", "p01");
    rmSync(join(f.root, p.path));
    assert.deepEqual(packFiles(f), []);
    const r = mustRun(f, "stale", "check", "001");
    assert.doesNotMatch(r.stdout, /stale/, r.stdout);
    assert.match(r.stdout, /10-spec: approved \(hash matches\)/);
    assert.match(f.read("change.md"), /  10-spec: \{ status: approved/);
  } finally {
    f.cleanup();
  }
});
