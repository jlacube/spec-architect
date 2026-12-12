// C018-TC-030 (C018-TS-130, C018-AC-107.1, C018-REQ-107): `sdd gate approve --commit` is refused while the change folder holds an entry
// ".git" of any kind or a file or link "HEAD", at any depth (row 19), or a folder it cannot read (row 20), before any git call and any
// write: the files under .sdd/, `git status` and the number of commits stay, and the pre-commit hook does not run. One test per row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { g2, icacls, phaseStatus, state, type G2 } from "./fixtures.ts";
import { examples, refusalRow } from "./rows.ts";

const { header, rows } = examples("C018-TS-130");
const LOCKED = "a folder that the user cannot read";

/** Makes the entry of a row at `where` in the change folder. */
function make(fx: G2, entry: string, where: string): void {
  const p = join(fx.dir, ...where.split("/"));
  mkdirSync(dirname(p), { recursive: true });
  if (entry === 'a folder ".git" that holds a file "config"') {
    mkdirSync(p);
    writeFileSync(join(p, "config"), "[core]\n");
  } else if (entry === 'a folder ".git"' || entry === LOCKED) mkdirSync(p);
  else if (entry === 'a file ".git" that holds "gitdir: {outside}/fx-git"') writeFileSync(p, `gitdir: ${join(fx.outside, "fx-git").split("\\").join("/")}\n`);
  else if (entry === 'a junction or symbolic link ".git" to "{outside}"') symlinkSync(fx.outside, p, "junction");
  else if (entry === 'a file "HEAD"' || entry === 'a file "HEAD" five folders deep') writeFileSync(p, "ref: refs/heads/main\n");
  else if (entry === 'a symbolic link "HEAD" to the file "notes.md"') {
    writeFileSync(join(dirname(p), "notes.md"), "notes\n");
    // A file symbolic link: Developer Mode on or an elevated process (spec, Fixtures, "Host capabilities"); no skip.
    symlinkSync("notes.md", p, "file");
  } else throw new Error(`no fixture for the entry ${entry}`);
}

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-130 row ${i + 1} — ${cell("entry")} at ${cell("where")}: row ${cell("row")}`, () => {
    const fx = g2();
    const locked = join(fx.dir, ...cell("where").split("/"));
    const user = `${process.env["USERDOMAIN"]}\\${process.env["USERNAME"]}`;
    let unlock = () => {};
    try {
      make(fx, cell("entry"), cell("where"));
      const before = state(fx.root);
      if (cell("entry") === LOCKED) {
        // A deny entry for the user who runs the test, removed before the state is read again, and in `finally` when the row fails.
        icacls(locked, "/deny", `${user}:(RD)`);
        unlock = () => icacls(locked, "/remove:d", user);
      }
      const r = runBundled(["gate", "approve", "001", "10-spec", "--note", "Approve", "--commit"], { cwd: fx.root });
      unlock();
      unlock = () => {};
      const { code, reason } = refusalRow(Number(cell("row")));
      assert.equal(code, "ERR-CLI-018");
      assert.equal(r.code, 2, r.stdout + r.stderr);
      const want = reason.replace("<entry>", `.sdd/001-x/${cell("where")}`);
      assert.equal(r.stderr.split("\n")[0], `ERR-CLI-018: Cannot commit the approval: \`${want}\`. Fix: Run inside a git repository with nothing else staged, or approve without \`--commit\``);
      assert.notEqual(phaseStatus(fx.dir, "10-spec"), "approved");
      assert.deepEqual(state(fx.root), before, "the files under .sdd/, git status and the number of commits are as before the run");
      assert.equal(existsSync(join(fx.outside, "hook.txt")), false, "the pre-commit hook did not run");
    } finally {
      unlock();
      fx.cleanup();
    }
  });
});
