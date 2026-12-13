// C018-TC-048, C018-TC-049 and C018-TC-061 (C018-T-003): the name and agent-folder module of C018-COMP-001
// (src/io/agent-folder.ts). C018-TS-148 and C018-TS-149 compare segments with names in three Node processes whose
// `process.platform` reports win32, linux and darwin (preload tests/unit/io/platform-preload.mjs): this file runs itself
// as the worker of each. The sweep of C018-ADR-001, item 3, runs the fold over every code point. The walk of the
// physical reading gives the reading of physicalPath() for the paths of the path-corpus fixture and for link rows like
// those of C018-TS-153 to C018-TS-155, and reports the first missing name and the first entry it cannot resolve.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { fold, inAgentFolder, NAMES, readings, sameName, walk, firstInAgentFolder } from "../../../src/io/agent-folder.ts";
import { normalisePath, physicalPath, realPath } from "../../../src/io/paths.ts";
import { buildFixture, loadCorpus } from "../../guards/fixture.ts";
import { repoRoot } from "../../helpers.ts";

const ZWSP = "\u200b";
const SHY = "\u00ad";

/** C018-TS-148 and C018-TS-149: segment, name, match. */
const ROWS: [string, string, boolean][] = [
  // C018-TS-148
  [".sdd", ".sdd", true],
  [".Sdd", ".sdd", true],
  [".SDD", ".sdd", true],
  [".CLAUDE", ".claude", true],
  ["Agent-Memory", "agent-memory", true],
  [".\u017fdd", ".sdd", true],
  [`.s${ZWSP}dd`, ".sdd", true],
  [`agent${SHY}-memory`, "agent-memory", true],
  [".sdd-notes", ".sdd", false],
  ["sdd", ".sdd", false],
  [".claude-x", ".claude", false],
  ["agent_memory", "agent-memory", false],
  // C018-TS-149
  [".git", ".git", true],
  [".Git", ".git", true],
  [".GIT", ".git", true],
  ["head", "HEAD", true],
  ["Head", "HEAD", true],
  [".GitAttributes", ".gitattributes", true],
  [".g\u0131t", ".git", true],
  [`.g${ZWSP}it`, ".git", true],
  [`HE${SHY}AD`, "HEAD", true],
  [".gitattribute\u017f", ".gitattributes", true],
  [".github", ".git", false],
  [".gitkeep", ".git", false],
  ["git", ".git", false],
  ["HEAD.md", "HEAD", false],
  ["notes-HEAD", "HEAD", false],
  [".gitattributes.md", ".gitattributes", false],
];

// Worker: compares every row in a process whose platform the preload set, and prints the results as JSON.
if (process.env["SDD_TEST_AGENT_FOLDER_WORKER"] === "1") {
  process.stdout.write(JSON.stringify({ platform: process.platform, results: ROWS.map(([segment, name]) => sameName(segment, name)) }));
  process.exit(0);
}

const PRELOAD = pathToFileURL(join(repoRoot(), "tests", "unit", "io", "platform-preload.mjs")).href;

for (const platform of ["win32", "linux", "darwin"]) {
  test(`C018-TS-148 and C018-TS-149 — the names compare alike in a process that reports ${platform}`, () => {
    const r = spawnSync(process.execPath, ["--import", PRELOAD, fileURLToPath(import.meta.url)], {
      env: { ...process.env, SDD_TEST_AGENT_FOLDER_WORKER: "1", SDD_TEST_PLATFORM: platform, NODE_TEST_CONTEXT: undefined },
      encoding: "utf8",
    });
    assert.equal(r.status, 0, r.stderr);
    const out = JSON.parse(r.stdout.slice(r.stdout.indexOf("{"), r.stdout.lastIndexOf("}") + 1)) as { platform: string; results: boolean[] };
    assert.equal(out.platform, platform);
    ROWS.forEach(([segment, name, match], i) => assert.equal(out.results[i], match, `${JSON.stringify(segment)} against ${name}`));
  });
}

test("the six names are constants of the module", () => {
  assert.deepEqual([...NAMES].sort(), [".claude", ".git", ".gitattributes", ".sdd", "HEAD", "agent-memory"]);
});

test("C018-ADR-001 item 3 — sweep: only the ASCII letters, U+0131 and U+017F fold to an ASCII letter; only . and - fold to . or -", () => {
  const letters: number[] = [];
  const marks: number[] = [];
  for (let cp = 0; cp <= 0x10ffff; cp++) {
    const f = fold(String.fromCodePoint(cp));
    if (/^[A-Za-z]$/.test(f)) letters.push(cp);
    if (f === "." || f === "-") marks.push(cp);
  }
  const ascii = [...Array(26).keys()].flatMap((i) => [0x41 + i, 0x61 + i]);
  assert.deepEqual(letters.sort((a, b) => a - b), [...ascii, 0x131, 0x17f].sort((a, b) => a - b));
  assert.deepEqual(marks, [0x2d, 0x2e]);
});

test("fold: by code point, default-ignorables dropped, one-code-point uppercase only, no normalisation", () => {
  assert.equal(fold("ab\u200bc\u00add"), "ABCD");
  assert.equal(fold("\u00df"), "\u00df"); // ß uppercases to two code points: kept
  assert.equal(fold("\u{10428}"), "\u{10400}"); // a code point outside the BMP folds as one
  assert.equal(fold("e\u0301"), "E\u0301"); // no normalisation
});

test("inAgentFolder: a segment .sdd, or agent-memory directly after .claude; the folder itself counts", () => {
  for (const p of ["C:/r/.sdd", "C:/r/.sdd/x.md", "/r/.SDD/x", "/r/.claude/agent-memory", "/r/.Claude/Agent-Memory/a/b", `/r/.s${ZWSP}dd`]) assert.equal(inAgentFolder(p), true, p);
  for (const p of ["C:/r/src", "/r/.sdd-notes/x", "/r/.claude/x/agent-memory", "/r/agent-memory", "/r/.claude", "C:/r/sdd"]) assert.equal(inAgentFolder(p), false, p);
});

/** Junctions (Windows) or directory links of the link rows, in a temporary folder outside the repository. */
function linkTree(): { base: string; repo: string; cleanup: () => void } {
  const base = normalisePath(realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-agent-folder-"))));
  const repo = `${base}/repo`;
  const top = `${base}/top`;
  for (const d of [`${repo}/src`, `${repo}/lib`, `${repo}/app/id`, `${top}/inside/deep`, `${top}/src`, `${top}/gone`, `${base}/other-repo`]) mkdirSync(d, { recursive: true });
  const link = (target: string, path: string) => symlinkSync(target, path, process.platform === "win32" ? "junction" : "dir");
  link(`${top}/inside`, `${repo}/link-out`);
  link(`${top}/inside/deep`, `${top}/inside/to-repo`);
  link(`${top}/gone`, `${repo}/link-gone`);
  rmSync(`${top}/gone`, { recursive: true });
  link(`${repo}/link-loop`, `${repo}/link-loop`);
  link(`${repo}/lib`, `${repo}/link-lib`);
  link(`${repo}/app/id`, `${repo}/link-id`);
  return { base, repo, cleanup: () => rmSync(base, { recursive: true, force: true }) };
}

test("C018-TC-061 — the walk gives the reading of physicalPath() for every path of the path-corpus fixture", () => {
  const corpus = loadCorpus();
  const fx = buildFixture(corpus.fixture);
  try {
    let compared = 0;
    for (const c of corpus.cases) {
      if (typeof c.path !== "string") continue;
      const path = fx.resolve(c.path);
      const cwd = c.cwd === undefined || c.cwd === null || c.cwd === "" ? fx.repo : fx.resolve(c.cwd);
      assert.equal(walk(path, cwd).path, physicalPath(path, cwd), `${c.id}: ${path} from ${cwd}`);
      compared++;
    }
    assert.ok(compared > 200, `${compared} paths compared`);
  } finally {
    fx.cleanup();
  }
});

test("C018-TC-061 — the walk of the link rows: the reading of physicalPath(), and the first missing name and unresolvable entry", () => {
  const t = linkTree();
  try {
    const rows: [string, { missing: string | null; unresolved: string | null }][] = [
      ["link-out/../src", { missing: null, unresolved: null }],
      ["link-out/../other-repo", { missing: `${t.base}/top/other-repo`, unresolved: null }],
      ["link-out/to-repo/../../src", { missing: null, unresolved: null }],
      ["link-gone/../src", { missing: null, unresolved: `${t.repo}/link-gone` }],
      ["link-loop/../src", { missing: null, unresolved: `${t.repo}/link-loop` }],
      ["missing/../src", { missing: `${t.repo}/missing`, unresolved: null }],
      ["link-lib/../src", { missing: null, unresolved: null }],
      ["link-id/..", { missing: null, unresolved: null }],
      ["missing/link-gone/x", { missing: `${t.repo}/missing`, unresolved: null }],
    ];
    for (const [word, reports] of rows) {
      const w = walk(word, t.repo);
      assert.equal(w.path, physicalPath(word, t.repo), word);
      assert.deepEqual({ missing: w.missing, unresolved: w.unresolved }, reports, word);
      assert.equal(w.first, reports.missing ?? reports.unresolved, `${word}: the first of the two`);
    }
    // Both met: `first` is the earlier along the walk, here the unresolvable junction before the missing name below it.
    const both = walk("link-gone/missing2/../../src", t.repo);
    assert.deepEqual([both.unresolved, both.missing, both.first], [`${t.repo}/link-gone`, `${t.repo}/link-gone/missing2`, `${t.repo}/link-gone`]);
    assert.equal(walk("link-out/../src", t.repo).path, `${t.base}/top/src`);
    assert.equal(walk("link-id/..", t.repo).path, `${t.repo}/app`);
    assert.equal(walk(`${t.repo}/link-out/../src`, "C:/elsewhere").path, `${t.base}/top/src`);
  } finally {
    t.cleanup();
  }
});

test("readings: lexical and real from each start, physical from the session folder after links; the first one in an agent folder", () => {
  const t = linkTree();
  try {
    mkdirSync(`${t.repo}/.sdd/001-x`, { recursive: true });
    symlinkSync(`${t.repo}/.sdd`, `${t.repo}/sdd-link`, process.platform === "win32" ? "junction" : "dir");
    symlinkSync(t.repo, `${t.base}/repo-link`, process.platform === "win32" ? "junction" : "dir");
    // One start: the session folder as given.
    const one = readings("src", `${t.base}/repo-link`, false);
    assert.deepEqual(one.lexical, [`${t.base}/repo-link/src`]);
    assert.deepEqual(one.real, [realPath(`${t.base}/repo-link/src`)]);
    assert.equal(one.physical.path, `${t.repo}/src`);
    // Two starts: the folder as given and after links.
    const two = readings("..", `${t.base}/repo-link`, true);
    assert.deepEqual(two.lexical, [t.base, t.base]);
    const sameStarts = readings("src", t.repo, true);
    assert.equal(sameStarts.lexical.length, 1, "where the session folder holds no link, the two starts are one");
    // The agent folder in one of the readings: as written, after links, physical.
    assert.equal(firstInAgentFolder(readings(".sdd/001-x", t.repo, false)), `${t.repo}/.sdd/001-x`);
    assert.equal(firstInAgentFolder(readings("sdd-link/001-x", t.repo, false)), `${t.repo}/.sdd/001-x`);
    assert.equal(firstInAgentFolder(readings("src", t.repo, false)), null);
    assert.equal(firstInAgentFolder(readings(".sdd", t.repo, false)), `${t.repo}/.sdd`, "the agent folder itself counts");
  } finally {
    t.cleanup();
  }
});
