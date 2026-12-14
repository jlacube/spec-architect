// C020-TC-024 (C020-TS-124, C020-REQ-107, C020-CON-05): the text check comes before every other refusal and before the workspace lookup,
// and after the usage errors; one test per Examples row (rows from the spec). Row 1: the CLI fixture as a git repository with an open
// marker in the spec of change 004 and a pre-commit hook that writes hook.txt outside it; `git rev-list --count HEAD` and the hash of
// .git/index before and after, and no hook.txt, show that no git process ran. Row 2: an empty folder. Row 3: the CLI fixture.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { git } from "../cap08/git-fixture.ts";
import { REQ } from "../cap08/gate-fixture.ts";
import { runBundled } from "../cli/helpers.ts";
import { cliFixture, examples, snapshot } from "./rows.ts";

/** The words of a call cell: `sdd` dropped, a single-quoted text kept as one argument. */
const words = (call: string): string[] => [...call.replace(/^sdd /, "").matchAll(/'([^']*)'|(\S+)/g)].map((m) => m[1] ?? m[2]!);

interface Folder {
  root: string;
  cleanup: () => void;
  /** What shows that no git process ran, read before and after the call. */
  git?: () => string;
}

const outside = mkdtempSync(join(tmpdir(), "sdd-c020-hook-"));
const HOOK_TXT = join(outside, "hook.txt");

const FOLDERS: [start: string, make: () => Folder][] = [
  [
    "the CLI fixture with an open",
    () => {
      const ws = cliFixture();
      appendFileSync(join(ws.root, ...REQ.split("/")), "\n[NEEDS CLARIFICATION: Q-x-01]\n");
      git(ws.root, "init", "-q");
      git(ws.root, "config", "user.name", "Test");
      git(ws.root, "config", "user.email", "test@example.invalid");
      git(ws.root, "add", "-A");
      git(ws.root, "commit", "-q", "-m", "fixture");
      writeFileSync(join(ws.root, ".git", "hooks", "pre-commit"), `#!/bin/sh\necho ran > "${HOOK_TXT.split("\\").join("/")}"\n`);
      const index = join(ws.root, ".git", "index");
      return { ...ws, git: () => `${git(ws.root, "rev-list", "--count", "HEAD")} ${createHash("sha256").update(readFileSync(index)).digest("hex")}` };
    },
  ],
  [
    'an empty folder without ".sdd/"',
    () => {
      const root = mkdtempSync(join(tmpdir(), "sdd-c020-empty-"));
      return { root, cleanup: () => rmSync(root, { recursive: true, force: true }) };
    },
  ],
  ["the CLI fixture", cliFixture],
];

const { header, rows } = examples("C020-TS-124");
rows.forEach((row, i) => {
  const at = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-124 row ${i + 1} — ${at("case")}`, () => {
    const make = FOLDERS.find(([start]) => at("folder").startsWith(start))?.[1];
    assert.ok(make, `no folder for the row "${at("folder")}"`);
    const f = make();
    try {
      const before = snapshot(f.root);
      const gitBefore = f.git?.();
      const r = runBundled(words(at("call")), { cwd: f.root });
      assert.equal(r.code, 2, r.stderr);
      assert.ok(r.stderr.startsWith(at("code")), r.stderr);
      assert.deepEqual(snapshot(f.root), before);
      if (f.git) assert.equal(f.git(), gitBefore);
      assert.equal(existsSync(HOOK_TXT), false, "the pre-commit hook ran");
    } finally {
      f.cleanup();
    }
  });
});

test.after(() => rmSync(outside, { recursive: true, force: true }));
