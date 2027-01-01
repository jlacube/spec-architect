// C021-TC-079 — C021-TS-204, C021-IF-002 §1 (status of this change on the archive side): in the overlap fixture, which gives the
// warning while change 004 is active, `sdd archive` of a stopped change 004, with and without `--dry-run`, and `--dry-run` on change 004
// under `.sdd/_archive/`, print ERR-CLI-014 with exit code 2, no WARN-CLI-007, and change no file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { diff, NO_CHANGE, overlapFixture } from "./overlap-fixture.ts";

function setStatus(root: string, folder: string, status: string): void {
  const p = join(root, ".sdd", folder, "change.md");
  const text = readFileSync(p, "utf8");
  const next = text.replace(/^status: active$/m, `status: ${status}`);
  assert.notEqual(next, text);
  writeFileSync(p, next);
}

const CASES: [string, string[], (root: string) => void][] = [
  ["004 stopped, --dry-run", ["archive", "004", "--dry-run"], (root) => setStatus(root, "004-x", "stopped")],
  ["004 stopped", ["archive", "004"], (root) => setStatus(root, "004-x", "stopped")],
  [
    "004 archived under .sdd/_archive/, --dry-run",
    ["archive", "004", "--dry-run"],
    (root) => {
      setStatus(root, "004-x", "archived");
      mkdirSync(join(root, ".sdd", "_archive"), { recursive: true });
      renameSync(join(root, ".sdd", "004-x"), join(root, ".sdd", "_archive", "004-x"));
    },
  ],
];

for (const [name, args, prepare] of CASES) {
  test(`C021-TC-079: ${name}: ERR-CLI-014, no WARN-CLI-007, no file changed`, () => {
    const f = overlapFixture();
    try {
      prepare(f.root);
      const before = f.snapshot();
      const r = f.sdd(args);
      assert.equal(r.code, 2, r.stdout + r.stderr);
      assert.match(r.stderr, /^ERR-CLI-014: /m, r.stderr);
      assert.doesNotMatch(r.stdout + r.stderr, /WARN-CLI-007/);
      assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE);
    } finally {
      f.cleanup();
    }
  });
}
