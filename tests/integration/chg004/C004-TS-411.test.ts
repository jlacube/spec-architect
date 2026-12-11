// C004-TC for C004-TS-411 (C004-AC-403.1, C004-REQ-403): a new review baseline replaces the earlier one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changes, mustRun, reword, specFixture } from "./change-fixture.ts";

test("C004-TS-411 — a new review baseline replaces the earlier one", () => {
  const f = specFixture();
  try {
    mustRun(f, "review-baseline", "001", "10-spec");
    reword(f, "C001-REQ-101");
    mustRun(f, "review-baseline", "001", "10-spec");
    reword(f, "C001-REQ-102");
    assert.deepEqual(changes(f, "review").ids, { added: [], modified: ["C001-REQ-102"], removed: [] });
  } finally {
    f.cleanup();
  }
});
