// C001-REQ-1106, C001-REQ-1107 (C001-T-051): the bash guard decides every case of
// tests/guards/bash-corpus.json as expected, with the expected rule on each denial.
//
// Case format (C002-T-007; read the same way by the replay suite, C002-T-040; checked by
// tests/guards/corpus-format.test.ts, field lists in ./fixture.ts):
//   id, category, tool, agent, expect   as before; `rule` names the expected rule of a denial
//   command    the command line; `{sdd}` is the bundled CLI path, `{repo}` the fixture repository
//   cwd        absent: {repo}; null: no cwd in the hook input; a string: that folder (placeholders),
//              for cases whose working folder is not the fixture root
//   env        variables set while the case is decided (placeholders; null unsets), e.g. CLAUDE_PLUGIN_DATA
//   requires   host capability; the case is skipped here when the fixture lacks it (none is probed yet)
//   dialect    bash or powershell, must match the tool (PowerShell: powershell); absent: from the tool
//   stdin      raw hook input used unchanged
//   platforms  the case runs on these systems only (C013-IF-002)
//   form_only  the case is refused only because a shell runs the command; the second test below checks the mark
//   note       free text
// The fixture repository has .sdd and .git, so {repo} is its repository root, the folder src with the file src/a.ts
// (C018-TS-116: the path words of BG-076 and BG-441 exist), and the folder link {repo}/link-out to a folder outside it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { decideBash } from "../../src/hooks/guard-bash.ts";
import { parseHookInput } from "../../src/hooks/input.ts";
import { repoRoot } from "../helpers.ts";
import { type BashCase, loadBashCorpus, withEnv } from "./fixture.ts";

/** Resolves the `{sdd}` and `{repo}` placeholders of a shell case. */
export function bashResolver(repo: string): (s: string) => string {
  const sdd = join(repoRoot(), "plugins", "architect", "scripts", "sdd.mjs").split("\\").join("/");
  return (s: string) => s.split("{sdd}").join(sdd).split("{repo}").join(repo);
}

export function bashHookInput(c: BashCase, repo: string): string {
  if (c.stdin !== undefined) return c.stdin;
  const fill = bashResolver(repo);
  const doc: Record<string, unknown> = { session_id: "s", hook_event_name: "PreToolUse", tool_name: c.tool };
  if (c.cwd === undefined) doc["cwd"] = repo;
  else if (c.cwd !== null) doc["cwd"] = fill(c.cwd);
  if (c.agent !== null) doc["agent_type"] = c.agent;
  doc["tool_input"] = { command: typeof c.command === "string" ? fill(c.command) : c.command, description: "corpus" };
  return JSON.stringify(doc);
}

const HERE = process.platform === "win32" ? "win32" : "posix";
// A case with a session folder: its `cwd` is set and differs from `{repo}` (the row 7a of tests/replay/expect.ts; kept here, since
// tests/integration/contracts/claude-behaviour.test.ts copies tests/guards/ alone).
const sessionFolderCase = (c: BashCase) => typeof c.cwd === "string" && c.cwd !== "" && c.cwd !== "{repo}";
const runsHere = (c: BashCase) => c.platforms === undefined || c.platforms.includes(HERE);

/** Builds the fixture repository, runs `fn` in it, and removes it. */
function inRepository(fn: (repo: string) => void): void {
  // {repo} is <base>/repository-root, so a case can leave the root and come back by its name (C002-TS-527).
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-bash-"))).split("\\").join("/");
  const repo = `${base}/repository-root`;
  mkdirSync(join(repo, ".sdd"), { recursive: true });
  mkdirSync(join(repo, ".git"));
  mkdirSync(join(repo, "src"));
  writeFileSync(join(repo, "src", "a.ts"), "x\n");
  const linkType = process.platform === "win32" ? "junction" : "dir";
  // {repo}/link-out: a folder link from inside the root to a folder outside it (C002-TS-536).
  const outside = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-bash-out-")));
  symlinkSync(outside, join(repo, "link-out"), linkType);
  // {repo}-link: a folder link from outside the root to the root (C002-TS-527 "C:/repo-link").
  symlinkSync(repo, `${repo}-link`, linkType);
  try {
    fn(repo);
  } finally {
    rmSync(base, { recursive: true, force: true });
    rmSync(outside, { recursive: true, force: true });
  }
}

test("the bash guard corpus is decided 100% as expected, with the expected rule", (t) => {
  const capabilities = new Set<string>();
  inRepository((repo) => {
    const cases = loadBashCorpus();
    const wrong: string[] = [];
    const matrix = { "allow/allow": 0, "allow/deny": 0, "deny/allow": 0, "deny/deny": 0 };
    let run = 0;
    for (const c of cases) {
      if ((c.requires && !capabilities.has(c.requires)) || !runsHere(c)) continue;
      run++;
      const d = withEnv(c.env, bashResolver(repo), () => decideBash(parseHookInput(bashHookInput(c, repo))));
      const got = d.allow ? "allow" : "deny";
      matrix[`${c.expect}/${got}`]++;
      const rule = d.allow ? undefined : d.message.split(":")[0];
      if (got !== c.expect || rule !== c.rule) wrong.push(`${c.id} ${c.category} ${JSON.stringify(c.command)}: expected ${c.rule ?? c.expect}, got ${rule ?? got}`);
    }
    t.diagnostic(`cases run ${run} of ${cases.length}; expected/decided ${JSON.stringify(matrix)}`);
    assert.deepEqual(wrong, [], wrong.join("\n"));
    // C018-IF-001, "Contract texts that change" (C002-IF-009 §2.1, "Only commands that the server allows"): a case with a session
    // folder is decided a second time as the sdd MCP server decides it, from {repo} without a shell; it must be allowed so.
    const sessionCases = cases.filter((c) => runsHere(c) && sessionFolderCase(c));
    const notAllowed = sessionCases.filter((c) => !withEnv(c.env, bashResolver(repo), () => decideBash(parseHookInput(bashHookInput({ ...c, cwd: undefined }, repo)), { expands: false })).allow);
    t.diagnostic(`cases with a session folder: ${sessionCases.length}`);
    assert.deepEqual(notAllowed.map((c) => `${c.id} ${JSON.stringify(c.command)}: refused from {repo} without a shell`), []);
  });
});

// C013-IF-002: a caller that starts the words as read (the sdd MCP server) allows a marked case and refuses every other
// refused case, so a wrong or a missing mark fails here and not only in the replay.
test("each refused Bash or PowerShell case, decided again without a shell: allowed if it is marked form_only, else refused", (t) => {
  inRepository((repo) => {
    const refused = loadBashCorpus().filter((c) => c.expect === "deny" && (c.tool === "Bash" || c.tool === "PowerShell") && runsHere(c));
    const wrong = refused.filter((c) => withEnv(c.env, bashResolver(repo), () => decideBash(parseHookInput(bashHookInput(c, repo)), { expands: false })).allow !== (c.form_only === true));
    t.diagnostic(`refused cases: ${refused.length}, marked form_only: ${refused.filter((c) => c.form_only).length}`);
    assert.deepEqual(wrong.map((c) => `${c.id} ${JSON.stringify(c.command)}: ${c.form_only ? "marked, but refused without a shell" : "allowed without a shell, but not marked"}`), []);
  });
});

// C018-TC-040 (C018-TS-140; C013-TC-024, C013-TS-124, C013-NFR-001 (b)): the numbers of the cases that the corpus allowed at commit
// b72a877, less BG-360 and the ten serena-launch cases BG-381, BG-382, BG-384, BG-386, BG-387, BG-389, BG-391, BG-392, BG-404 and BG-414
// (C018-REQ-105; E-111), and the SHA-256 of their text (ID, tool, agent, command, cwd, env, stdin), both taken once from that commit.
// So no case can leave the list, change its command or turn into a refusal unseen.
const ALLOWED_AT_B72A877 = `
  001 002 003 004 005 010 015 016 017 018 019 020 021 022 023 024
  025 026 027 028 045 046 047 048 049 050 051 052 053 054 055 056
  057 058 059 060 061 062 063 064 065 066 068 070 072 074 076 077
  078 079 094 095 096 097 098 099 100 115 116 117 118 119 120 121
  122 123 124 125 126 127 128 129 154 155 156 157 158 159 167 168
  169 170 171 172 173 174 226 227 228 229 230 231 232 233 234 237
  238 239 240 242 257 258 259 260 261 262 263 264 268 269 270 278
  279 280 281 289 290 293 295 296 298 299 301 302 304 305 307 308
  310 311 313 314 316 317 319 320 322 323 325 326 328 329 331 332
  334 335 337 338 340 341 343 344 346 347 349 357 358 359 361 362
  363 364 371 372 374 376 377 379 393 394 402 403 432 433 434 435
  436 437 438 439 440 441 454 456 457 459
`.trim().split(/\s+/).map((n) => `BG-${n}`);
const ALLOWED_SHA256 = "4b191eb73a23c7444f6c5dc13323587e5a2d0a4a7225aa3cfbc50d8b2ce04067";

test("C018-TS-140 — the allowed cases of commit b72a877, less eleven, are unchanged and allowed", (t) => {
  const cases = loadBashCorpus();
  const kept = ALLOWED_AT_B72A877.map((id) => cases.find((c) => c.id === id));
  assert.equal(new Set(ALLOWED_AT_B72A877).size, 186);
  assert.deepEqual(ALLOWED_AT_B72A877.filter((_, i) => kept[i]?.expect !== "allow"), [], "each case is in the corpus and expects allow");
  const text = JSON.stringify(kept.map((c) => [c!.id, c!.tool, c!.agent, c!.command, c!.cwd, c!.env, c!.stdin]));
  assert.equal(createHash("sha256").update(text).digest("hex"), ALLOWED_SHA256, "the text of the cases is the one of commit b72a877");
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-bash-"))).split("\\").join("/");
  const repo = `${base}/repository-root`;
  mkdirSync(join(repo, ".sdd"), { recursive: true });
  mkdirSync(join(repo, ".git"));
  mkdirSync(join(repo, "src"));
  writeFileSync(join(repo, "src", "a.ts"), "x\n");
  try {
    const refused = kept.filter((c) => !withEnv(c!.env, bashResolver(repo), () => decideBash(parseHookInput(bashHookInput(c!, repo)), { caller: "claude-hook" })).allow);
    t.diagnostic(`allowed at b72a877, less eleven: ${kept.length}; no longer allowed: ${refused.length}`);
    assert.deepEqual(refused.map((c) => `${c!.id} ${JSON.stringify(c!.command)}`), []);
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("bash case IDs are unique and every denial names a rule", () => {
  const cases = loadBashCorpus();
  assert.equal(new Set(cases.map((c) => c.id)).size, cases.length);
  for (const c of cases) assert.equal(c.expect === "deny", c.rule !== undefined, c.id);
});
