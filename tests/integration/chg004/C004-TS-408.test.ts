// C004-TC for C004-TS-408 (C004-AC-402.1, C004-REQ-402): nothing changed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedSpecFixture, changes, mustRun } from "./change-fixture.ts";

test("C004-TS-408 — nothing changed", () => {
  const f = approvedSpecFixture();
  try {
    assert.deepEqual(changes(f, "approval").ids, { added: [], modified: [], removed: [] });
    assert.match(mustRun(f, "changes", "001", "--since", "approval", "--phase", "10-spec").stdout, /^10-spec since approval \d{4}-\d{2}-\d{2}: no change\n$/);
  } finally {
    f.cleanup();
  }
});
