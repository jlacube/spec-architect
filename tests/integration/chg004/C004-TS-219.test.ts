// C004-TC for C004-TS-219 (C004-AC-210.1, C004-REQ-210): a second check gives the same result.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture } from "./change-fixture.ts";

test("C004-TS-219 — second check gives the same result", () => {
  const f = approvedFixture();
  try {
    const first = f.sdd("check", "001");
    assert.equal(first.code, 0, first.stdout + first.stderr);
    const before = f.read("change.md");
    const second = f.sdd("check", "001");
    assert.equal(second.code, 0);
    assert.equal(second.stdout, first.stdout);
    assert.equal(f.read("change.md"), before);
  } finally {
    f.cleanup();
  }
});
