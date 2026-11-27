// C004-T-002 (C004-TC-163, C004-ADR-006): the transcript backup script on a temporary source — destination inside the
// repository refused, free-space check, count check, cleanup of a partial archive, and a real archive whose listing holds
// the source's file count under "projects/<slug>/".
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { backup, insideAny, listCount, slugOf, transcriptFolder } from "../../../scripts/measure/backup-transcripts.mjs";

const script = resolve("scripts", "measure", "backup-transcripts.mjs");

function fixture() {
  const base = mkdtempSync(join(tmpdir(), "sdd-backup-"));
  const source = join(base, "config", "projects", "C--Repo-X");
  mkdirSync(join(source, "s1", "subagents"), { recursive: true });
  writeFileSync(join(source, "s1.jsonl"), '{"type":"user"}\n');
  writeFileSync(join(source, "s2.jsonl"), '{"type":"user"}\n');
  writeFileSync(join(source, "s1", "subagents", "agent-a.jsonl"), '{"type":"assistant"}\n');
  writeFileSync(join(source, "s1", "subagents", "agent-a.meta.json"), "{}\n");
  const repo = join(base, "repo");
  mkdirSync(repo);
  spawnSync("git", ["init", "-q"], { cwd: repo });
  return { base, source, repo, out: join(base, "backups"), done: () => rmSync(base, { recursive: true, force: true }) };
}

test("slugOf and transcriptFolder follow C004-IF-003 §2", () => {
  assert.equal(slugOf("C:\\Sandbox\\ClaudeCode\\Architect"), "C--Sandbox-ClaudeCode-Architect");
  assert.equal(slugOf("/home/a.b/my_repo"), "-home-a-b-my-repo");
  const abs = process.platform === "win32" ? "D:\\cfg" : "/cfg";
  assert.equal(transcriptFolder("/r", { CLAUDE_CONFIG_DIR: abs }, "/h"), join(abs, "projects", "-r"));
  assert.equal(transcriptFolder("/r", { CLAUDE_CONFIG_DIR: "rel" }, "/h"), join("/h", ".claude", "projects", "-r"));
  assert.equal(transcriptFolder("/r", {}, "/h"), join("/h", ".claude", "projects", "-r"));
});

test("insideAny: the repository itself and its sub-folders are inside, a sibling is not", () => {
  const f = fixture();
  try {
    assert.equal(insideAny(f.repo, [f.repo]), true);
    assert.equal(insideAny(join(f.repo, "a", "b"), [f.repo]), true);
    assert.equal(insideAny(join(f.repo, "..", "repo", "x"), [f.repo]), true);
    assert.equal(insideAny(join(f.base, "repo-backups"), [f.repo]), false);
    assert.equal(insideAny(f.out, [f.repo]), false);
  } finally {
    f.done();
  }
});

test("a destination inside a repository is refused with exit 1 and nothing is written", () => {
  const f = fixture();
  try {
    const dest = join(f.repo, "backups");
    const r = spawnSync(process.execPath, [script, "--projects", f.source, "--out", dest], { cwd: f.repo, encoding: "utf8" });
    assert.equal(r.status, 1, r.stderr);
    assert.match(r.stderr, /inside the repository/);
    assert.deepEqual(readdirSync(f.repo).filter((n) => n !== ".git"), []);
  } finally {
    f.done();
  }
});

test("a destination inside this repository is refused even from another working folder", () => {
  const f = fixture();
  try {
    assert.throws(() => backup({ out: resolve("docs", "x-backup"), projects: f.source, root: f.repo }), /inside the repository/);
  } finally {
    f.done();
  }
});

test("--out is required", () => {
  const r = spawnSync(process.execPath, [script], { encoding: "utf8" });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /--out <folder> is required/);
});

test("too little free space stops before writing", () => {
  const f = fixture();
  try {
    assert.throws(() => backup({ out: f.out, projects: f.source, root: f.repo, freeBytes: () => 1000 }), /not enough free space/);
    assert.deepEqual(readdirSync(f.out), []);
  } finally {
    f.done();
  }
});

test("a listing whose count differs from the source fails and removes the partial archive", () => {
  const f = fixture();
  try {
    assert.throws(() => backup({ out: f.out, projects: f.source, root: f.repo, list: () => 3 }), /lists 3 files, the source holds 4/);
    assert.deepEqual(readdirSync(f.out), []);
  } finally {
    f.done();
  }
});

test("the archive is dated, holds the source's file count under projects/<slug>/ and prints no transcript name", () => {
  const f = fixture();
  try {
    const r = spawnSync(process.execPath, [script, "--projects", f.source, "--out", f.out], { cwd: f.base, encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    const name = readdirSync(f.out)[0]!;
    assert.match(name, /^claude-transcripts-C--Repo-X-\d{8}-\d{6}\.zip$/);
    assert.match(r.stdout, /^archive: .+\nfiles: 4\nsize: \d+ bytes\n$/);
    assert.doesNotMatch(r.stdout, /s1\.jsonl|agent-a|subagents/);
    const archive = join(f.out, name);
    assert.equal(listCount(archive), 4);
    const list = process.platform === "win32"
      ? spawnSync(join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe"), ["-tf", archive], { encoding: "utf8" }).stdout
      : spawnSync("unzip", ["-Z1", archive], { encoding: "utf8" }).stdout;
    for (const e of list.split(/\r?\n/).filter(Boolean)) assert.match(e, /^projects\/C--Repo-X(\/|$)/, e);
    // a second run in the same second would not overwrite: names are unique per second, an existing one is refused
    assert.throws(() => backup({ out: f.out, projects: f.source, root: f.repo, now: dateOf(name) }), /nothing is overwritten/);
    assert.equal(readdirSync(f.out).length, 1);
  } finally {
    f.done();
  }
});

function dateOf(name: string) {
  const m = /(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})/.exec(name)!;
  const [, y, mo, d, h, mi, s] = m.map(Number) as [number, number, number, number, number, number, number];
  return new Date(y, mo - 1, d, h, mi, s);
}
