// C018-TC-062 (C018-TS-130, C018-ADR-002): the walk of the gate commit in process. Names in code-point order (a folder that holds
// "\u{E000}/HEAD" and "\u{10000}/.git" is refused naming "\u{E000}/HEAD", which the default sort() puts second); a folder "HEAD" is entered
// and not refused; a junction ".git" is refused by its name and not entered. The folders are not git repositories, so a refusal other
// than "not a git repository" shows that the walk ran first and decided before any git call.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { commitPreconditions } from "../../../src/gate/commit.ts";
import { CliError } from "../../../src/cli/errors.ts";

function withChange(fn: (root: string, dir: string) => void): void {
  const top = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-commit-walk-")));
  const dir = join(top, ".sdd", "001-x");
  mkdirSync(dir, { recursive: true });
  try {
    fn(top, dir);
  } finally {
    rmSync(top, { recursive: true, force: true });
  }
}

/** The `<reason>` of the ERR-CLI-018 that commitPreconditions() throws. */
function reason(root: string, dir: string): string {
  try {
    commitPreconditions(root, dir);
  } catch (e) {
    assert.ok(e instanceof CliError, String(e));
    assert.equal(e.code, "ERR-CLI-018");
    return String(e.params["reason"]);
  }
  assert.fail("not refused");
}

test("names in code-point order: \\u{E000}/HEAD before \\u{10000}/.git", () => {
  assert.deepEqual(["\u{E000}", "\u{10000}"].sort(), ["\u{10000}", "\u{E000}"], "the default sort() orders by UTF-16 code units");
  withChange((root, dir) => {
    mkdirSync(join(dir, "\u{E000}"));
    writeFileSync(join(dir, "\u{E000}", "HEAD"), "x\n");
    mkdirSync(join(dir, "\u{10000}", ".git"), { recursive: true });
    assert.equal(reason(root, dir), "the change folder holds .sdd/001-x/\u{E000}/HEAD, with which git takes a folder for a repository; move it out of the change folder");
  });
});

// The placeholder <entry> shows a control character or white space other than a space by its code (spec, "Refusal texts"; review of
// C018-T-013, step 7): U+FEFF is default-ignorable, so "<U+FEFF>.git" counts as .git and is named as "U+FEFF.git".
test("the entry of row 19 is shown with U+FEFF coded", () => {
  withChange((root, dir) => {
    mkdirSync(join(dir, "﻿.git"));
    assert.equal(reason(root, dir), "the change folder holds .sdd/001-x/U+FEFF.git, with which git takes a folder for a repository; move it out of the change folder");
  });
});

test("a folder HEAD is entered and not refused", () => {
  withChange((root, dir) => {
    mkdirSync(join(dir, "HEAD"));
    writeFileSync(join(dir, "HEAD", "notes.md"), "x\n");
    assert.equal(reason(root, dir), "not a git repository");
    mkdirSync(join(dir, "HEAD", "deeper", ".git"), { recursive: true });
    assert.equal(reason(root, dir), "the change folder holds .sdd/001-x/HEAD/deeper/.git, with which git takes a folder for a repository; move it out of the change folder");
  });
});

test("a junction .git is refused by its name and not entered", () => {
  withChange((root, dir) => {
    const target = join(root, "target");
    mkdirSync(join(target, "HEAD"), { recursive: true });
    writeFileSync(join(target, "AAA-HEAD-file"), "x\n");
    symlinkSync(target, join(dir, ".git"), "junction");
    assert.equal(reason(root, dir), "the change folder holds .sdd/001-x/.git, with which git takes a folder for a repository; move it out of the change folder");
    // A junction under another name is not entered either: what lies behind it is not walked.
    const other = join(root, "other");
    mkdirSync(other);
    writeFileSync(join(other, "HEAD"), "x\n");
    rmSync(join(dir, ".git"));
    symlinkSync(other, join(dir, "lnk"), "junction");
    assert.equal(reason(root, dir), "not a git repository");
  });
});
