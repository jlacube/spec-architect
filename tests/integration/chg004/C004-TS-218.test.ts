// C004-TC for C004-TS-218 (C004-AC-210.1, C004-REQ-210): an unknown change is refused before any step.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { approvedFixture } from "./change-fixture.ts";

test("C004-TS-218 — unknown change", () => {
  const f = approvedFixture();
  try {
    const sdd = join(f.root, ".sdd");
    const files = () =>
      (readdirSync(sdd, { recursive: true }) as string[])
        .map((p) => join(sdd, p))
        .filter((p) => statSync(p).isFile())
        .sort()
        .map((p) => [p, readFileSync(p, "utf8"), statSync(p).mtimeMs]);
    const before = files();
    const r = f.sdd("check", "999");
    assert.equal(r.code, 2);
    assert.match(r.stderr, /^ERR-CLI-002: .*999/);
    assert.equal(r.stdout, "");
    assert.deepEqual(files(), before);
  } finally {
    f.cleanup();
  }
});
