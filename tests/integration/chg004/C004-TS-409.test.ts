// C004-TC for C004-TS-409 (C004-AC-402.1, C004-REQ-402): `sdd changes` writes nothing and gives the same output again.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedSpecFixture, fixRoundEdits, mustRun, sddFiles } from "./change-fixture.ts";

test("C004-TS-409 — read-only and repeatable", () => {
  const f = approvedSpecFixture();
  try {
    fixRoundEdits(f);
    const before = sddFiles(f);
    const run = () => mustRun(f, "changes", "001", "--since", "approval", "--phase", "10-spec").stdout;
    const first = run();
    assert.equal(run(), first);
    assert.deepEqual(sddFiles(f), before);
  } finally {
    f.cleanup();
  }
});
