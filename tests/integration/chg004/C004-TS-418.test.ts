// C004-TC for C004-TS-418 (C004-AC-406.1, C004-REQ-406): a pack written after the approval makes no phase stale.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, mustRun, pack } from "./change-fixture.ts";

test("C004-TS-418 — pack after the approval", () => {
  const f = approvedFixture();
  try {
    pack(f, "approval");
    const r = mustRun(f, "stale", "check", "001");
    assert.doesNotMatch(r.stdout, /stale/, r.stdout);
    for (const phase of ["10-spec", "20-plan"]) {
      assert.match(r.stdout, new RegExp(`${phase}: approved \\(hash matches\\)`));
      assert.match(f.read("change.md"), new RegExp(`  ${phase}: \\{ status: approved`));
    }
  } finally {
    f.cleanup();
  }
});
