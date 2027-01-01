// C021-TC-043 — verifies C021-TS-304 (C021-AC-302.1, C021-REQ-302): a pack is written in `packs/` of the named change and
// nowhere else: exactly two new files under <tmp> (`packs/.gitignore` and the pack), every other file byte-identical.
// Contained fixture without a `packs` folder (test plan §2.1).
import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { CHANGE_004, CHANGE_005, containedFixture, diff } from "./contained-fixture.ts";

const PACKS = `work/repo/.sdd/${CHANGE_004}/packs`;

const ROWS: readonly { name: string; option: string[]; inFolder: string | null; pack: (file: string) => boolean }[] = [
  { name: "default label, run in the repository", option: [], inFolder: null, pack: (f) => /^10-spec-commit-\d{8}-\d{6}\.md$/.test(f) },
  { name: "--name fix-round-2, run in the repository", option: ["--name", "fix-round-2"], inFolder: null, pack: (f) => f === "fix-round-2.md" },
  { name: "--name fix-round-2, run inside change 005", option: ["--name", "fix-round-2"], inFolder: `.sdd/${CHANGE_005}`, pack: (f) => f === "fix-round-2.md" },
];

for (const row of ROWS) {
  test(`C021-TS-304 (${row.name}): the pack and packs/.gitignore are the only new files; all others are byte-identical`, () => {
    const f = containedFixture();
    try {
      const before = f.snapshot();
      const names = row.option.length ? [row.option[1]!] : [];
      const cwd = row.inFolder === null ? f.repo : join(f.repo, ...row.inFolder.split("/"));
      const r = f.sdd(["pack", "004", "--phase", "10-spec", "--since", "HEAD", ...row.option], { values: ["10-spec", "HEAD", ...names], cwd });
      assert.equal(r.code, 0, `exit ${r.code}\n${r.stdout}${r.stderr}`);
      const d = diff(before, f.snapshot());
      assert.deepEqual(d.removed, []);
      assert.deepEqual(d.changed, [], "every file that was there before is byte-identical");
      assert.equal(d.added.length, 2, `two new files: ${d.added.join(", ")}`);
      assert.ok(d.added.includes(`${PACKS}/.gitignore`), d.added.join(", "));
      const pack = d.added.find((p) => p !== `${PACKS}/.gitignore`)!;
      assert.ok(pack.startsWith(`${PACKS}/`) && !pack.slice(PACKS.length + 1).includes("/"), `the pack lies directly in packs/: ${pack}`);
      assert.ok(row.pack(pack.slice(PACKS.length + 1)), `pack name: ${pack}`);
      assert.deepEqual(f.outsideFiles(), []);
    } finally {
      f.cleanup();
    }
  });
}
