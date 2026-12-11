// C004-TC for C004-TS-414 (C004-AC-404.1, C004-REQ-404): a baseline shaped like a git option never reaches git.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { commitAll, sddFiles, specFixture } from "./change-fixture.ts";

for (const args of [["--since", "--output=x.txt"], ["--since=--output=x.txt"]]) {
  test(`C004-TS-414 — baseline text shaped like a git option: ${args.join(" ")}`, () => {
    const f = specFixture();
    try {
      commitAll(f);
      const before = sddFiles(f);
      const r = f.sdd("changes", "001", "--phase", "10-spec", ...args);
      assert.equal(r.code, 2, r.stdout);
      assert.match(r.stderr, /^ERR-CLI-003: .*--since.*--output=x\.txt.*\n$/);
      for (const dir of [f.root, f.dir]) assert.ok(!existsSync(join(dir, "x.txt")));
      assert.deepEqual(sddFiles(f), before);
    } finally {
      f.cleanup();
    }
  });
}
