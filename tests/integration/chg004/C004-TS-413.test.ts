// C004-TC for C004-TS-413 (C004-AC-404.1, C004-REQ-404): a missing baseline is refused with an error that names it; rows 1 to 3
// for `sdd changes` (C004-T-012), rows 4 to 6 for `sdd pack` (C004-T-013).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { commitAll, specFixture } from "./change-fixture.ts";

const EXAMPLES = [
  { verb: ["changes"], since: "approval", message: "no baseline approval for 10-spec: the phase has no approval" },
  { verb: ["changes"], since: "0123abc", message: "no baseline 0123abc for 10-spec: 0123abc is not a commit of this repository" },
  { verb: ["changes"], since: "review", message: "no baseline review for 10-spec: no review baseline is recorded for the phase" },
  { verb: ["pack"], since: "approval", message: "no baseline approval for 10-spec: the phase has no approval" },
  { verb: ["pack"], since: "0123abc", message: "no baseline 0123abc for 10-spec: 0123abc is not a commit of this repository" },
  { verb: ["pack"], since: "review", message: "no baseline review for 10-spec: no review baseline is recorded for the phase" },
];

for (const { verb, since, message } of EXAMPLES) {
  test(`C004-TS-413 — missing baseline: ${verb[0]} against ${since}`, () => {
    const f = specFixture();
    try {
      commitAll(f);
      const r = f.sdd(...verb, "001", "--since", since, "--phase", "10-spec");
      assert.equal(r.code, 2, r.stdout);
      assert.ok(r.stderr.startsWith(`ERR-CLI-023: \`${message}\`. Fix: `), r.stderr);
      assert.equal(r.stdout, "");
      assert.ok(!existsSync(join(f.dir, "packs")));
    } finally {
      f.cleanup();
    }
  });
}
