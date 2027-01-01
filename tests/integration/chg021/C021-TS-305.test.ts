// C021-TC-044 — verifies C021-TS-305 (C021-AC-302.1, C021-REQ-302): no other option moves the pack. `--name` with `/` or `\`
// is refused with ERR-CLI-003 by the check of the front-end, which stays; a `--since` that is no commit with ERR-CLI-023. Exit
// code 2, no file written, <tmp>/outside empty. Contained fixture (test plan §2.1).
import { test } from "node:test";
import assert from "node:assert/strict";
import { containedFixture, diff } from "./contained-fixture.ts";

const ROWS: readonly { options: string[]; value: string; code: string }[] = [
  { options: ["--since", "HEAD", "--name", "../../../../../outside/pack"], value: "../../../../../outside/pack", code: "ERR-CLI-003" },
  { options: ["--since", "HEAD", "--name", "..\\..\\..\\..\\..\\outside\\pack"], value: "..\\..\\..\\..\\..\\outside\\pack", code: "ERR-CLI-003" },
  { options: ["--since", "../../../../../outside/pack"], value: "../../../../../outside/pack", code: "ERR-CLI-023" },
];

for (const row of ROWS) {
  test(`C021-TS-305: sdd pack 004 --phase 10-spec ${row.options.join(" ")} fails with ${row.code}, exit 2, no file written`, () => {
    const f = containedFixture();
    try {
      const before = f.snapshot();
      const r = f.sdd(["pack", "004", "--phase", "10-spec", ...row.options], { values: ["10-spec", row.value, ...(row.options.includes("HEAD") ? ["HEAD"] : [])] });
      assert.equal(r.code, 2, `exit ${r.code}\n${r.stdout}${r.stderr}`);
      assert.match(r.stderr, new RegExp(`^${row.code}: `), r.stderr);
      assert.equal(r.stdout, "");
      assert.deepEqual(diff(before, f.snapshot()), { added: [], removed: [], changed: [] }, "no file is written");
      assert.deepEqual(f.outsideFiles(), [], "<tmp>/outside is still empty");
    } finally {
      f.cleanup();
    }
  });
}
