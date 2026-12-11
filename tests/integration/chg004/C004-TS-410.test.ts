// C004-TC for C004-TS-410 (C004-AC-403.1, C004-REQ-403): the review baseline of a phase that was never approved.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changes, FIX_ROUND, fixRoundEdits, mustRun, specFixture } from "./change-fixture.ts";

test("C004-TS-410 — review baseline of a draft phase", () => {
  const f = specFixture();
  try {
    assert.match(mustRun(f, "review-baseline", "001", "10-spec").stdout, /^review baseline 10-spec: \d+ IDs at \d{4}-\d{2}-\d{2} \d{2}:\d{2}\n$/);
    fixRoundEdits(f);
    assert.deepEqual(changes(f, "review").ids, FIX_ROUND);
  } finally {
    f.cleanup();
  }
});
