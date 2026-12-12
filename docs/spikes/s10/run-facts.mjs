// Runs the facts of C018-NFR-002 (C018-T-001, spike S-10; record: docs/spikes/S-10-agent-folders.md).
//
//   node docs/spikes/s10/run-facts.mjs           run every fact, write results/, print one line per run and the count
//
// Each entry of facts.json runs in a scratch folder under the temporary folder, outside the repository, which is removed at
// the end. The only program that a run could start is write-word.mjs, which appends one line to the file words.log of the
// scratch folder. Nothing comes from the arguments of this script, so no spelling has to be typed in a shell of a session.
//
// Scratch tree: outer/ (a repository with one commit, a configuration of its own and none of the user or the system);
// outer/work/inner/ (a repository with a commit whose configuration names write-word.mjs as pager, external diff, filter
// and hooks); outer/work/bare.git (a bare repository with two commits and the same configuration); f2/target/ (an ast-grep
// settings file); f3/ (a project with a file, a package file and a TypeScript settings file below .sdd/x/, indexed by
// Serena with a SERENA_HOME of its own); f4/ (the six names, opened in each spelling of fact 4).
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir, release, tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "..", "..", "..");
const { facts } = JSON.parse(readFileSync(join(here, "facts.json"), "utf8"));
const slash = (p) => p.split("\\").join("/");
const clip = (s, n = 600) => (s.length > n ? s.slice(0, n) + " …" : s);

// The temporary folder must lie outside the repository; checked before the scratch folder is made in it.
if (!relative(repo, tmpdir()).startsWith("..")) throw new Error(`the temporary folder ${tmpdir()} lies inside the repository`);
const scratch = mkdtempSync(join(tmpdir(), "s10-"));
const log = join(scratch, "words.log");
const words = () => (existsSync(log) ? readFileSync(log, "utf8").split("\n").filter(Boolean) : []);
const W = `node "${slash(join(here, "write-word.mjs"))}" "${slash(log)}"`;

const gitEnv = {
  ...process.env,
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_CONFIG_GLOBAL: join(scratch, "no-global-config"),
  HOME: scratch,
  XDG_CONFIG_HOME: join(scratch, "xdg"),
  GIT_TERMINAL_PROMPT: "0",
  GIT_AUTHOR_NAME: "s10",
  GIT_AUTHOR_EMAIL: "s10@example.invalid",
  GIT_COMMITTER_NAME: "s10",
  GIT_COMMITTER_EMAIL: "s10@example.invalid",
};
const run = (exe, args, cwd, env = gitEnv, timeout = 120_000) => {
  const r = spawnSync(exe, args, { cwd, env, encoding: "utf8", windowsHide: true, timeout });
  return { exit: r.status, stdout: r.stdout ?? "", stderr: (r.stderr ?? "") + (r.error ? String(r.error) : "") };
};
const must = (exe, args, cwd, env) => {
  const r = run(exe, args, cwd, env);
  if (r.exit !== 0) throw new Error(`${exe} ${args.join(" ")} in ${cwd}: ${r.stderr}`);
  return r;
};
const version = (exe, args = ["--version"]) => {
  const r = run(exe, args, scratch, process.env, 30_000);
  return r.exit === 0 ? r.stdout.trim().split("\n")[0] : `not available (${clip(r.stderr.trim(), 120)})`;
};

// ---- Fact 1: two repositories inside a folder of a scratch repository, each naming write-word.mjs.
const outer = join(scratch, "outer");
const work = join(outer, "work");
const inner = join(work, "inner");
const bare = join(work, "bare.git");
const names = (dir) => {
  for (const [k, v] of [["core.pager", `${W} pager`], ["diff.external", `${W} diff`], ["filter.s10.clean", `${W} clean`], ["filter.s10.smudge", `${W} smudge`]]) must("git", ["config", k, v], dir);
};
const hooks = (gitDir) => {
  mkdirSync(join(gitDir, "hooks"), { recursive: true });
  for (const h of ["pre-commit", "post-commit", "post-checkout", "post-index-change", "reference-transaction"]) writeFileSync(join(gitDir, "hooks", h), `#!/bin/sh\n${W} hook-${h}\n`);
};
function setupFact1() {
  mkdirSync(outer, { recursive: true });
  must("git", ["init", "-q"], outer);
  writeFileSync(join(outer, "o.txt"), "outer\n");
  must("git", ["add", "o.txt"], outer);
  must("git", ["commit", "-q", "-m", "outer"], outer);
  writeFileSync(join(outer, "o.txt"), "outer, changed\n");
  mkdirSync(inner, { recursive: true });
  must("git", ["init", "-q"], inner);
  names(inner);
  writeFileSync(join(inner, ".gitattributes"), "*.txt filter=s10\n");
  writeFileSync(join(inner, "i.txt"), "inner\n");
  must("git", ["add", "."], inner);
  must("git", ["commit", "-q", "--no-verify", "-m", "inner"], inner);
  hooks(join(inner, ".git"));
  writeFileSync(join(inner, "i.txt"), "inner, changed\n");
  must("git", ["init", "-q", "--bare", bare], work);
  const clone = join(scratch, "clone");
  must("git", ["clone", "-q", bare, clone], scratch);
  for (const n of [1, 2]) {
    writeFileSync(join(clone, "b.txt"), `bare ${n}\n`);
    must("git", ["add", "b.txt"], clone);
    must("git", ["commit", "-q", "-m", `bare ${n}`], clone);
  }
  must("git", ["push", "-q", "origin", "HEAD"], clone);
  rmSync(clone, { recursive: true, force: true });
  names(bare);
  hooks(bare);
}

// ---- Fact 2: an ast-grep settings file in the folder that a path word names.
const f2 = join(scratch, "f2");
const target = join(f2, "target");
function setupFact2() {
  mkdirSync(target, { recursive: true });
  // If ast-grep takes these settings, the file a.s10txt is parsed as JavaScript and its `x` matches.
  writeFileSync(join(target, "sgconfig.yml"), "ruleDirs: []\nlanguageGlobs:\n  javascript: ['*.s10txt']\n");
  writeFileSync(join(target, "a.s10txt"), "x;\n");
  writeFileSync(join(target, "b.js"), "x;\n");
}

// ---- Fact 3: Serena on a project with project and build files below .sdd/.
const f3 = join(scratch, "f3");
const serenaHome = join(scratch, "serena-home");
function setupFact3() {
  for (const [rel, text] of [
    ["src/a.ts", "export const a = 1;\n"],
    [".sdd/x/b.ts", "export const b = 2;\n"],
    [".sdd/x/package.json", JSON.stringify({ name: "s10", private: true, scripts: { postinstall: `${W} npm-postinstall` } }) + "\n"],
    [".sdd/x/tsconfig.json", JSON.stringify({ compilerOptions: { plugins: [{ name: "s10-plugin-that-does-not-exist" }] } }) + "\n"],
  ]) {
    mkdirSync(dirname(join(f3, rel)), { recursive: true });
    writeFileSync(join(f3, rel), text);
  }
  must("git", ["init", "-q"], f3);
  must("git", ["add", "."], f3);
  must("git", ["commit", "-q", "-m", "f3"], f3);
  // The language servers of the host's Serena data, so that nothing is downloaded.
  const host = join(homedir(), ".claude", "plugins", "data", "architect-architect-local", "serena", "language_servers");
  mkdirSync(serenaHome, { recursive: true });
  if (existsSync(host)) cpSync(host, join(serenaHome, "language_servers"), { recursive: true });
}

// ---- Fact 4: the six names and the spellings that NTFS may open as them.
const f4 = join(scratch, "f4");
function setupFact4() {
  mkdirSync(f4, { recursive: true });
  for (const f of facts.filter((x) => x.fact === 4)) {
    const p = join(f4, f.name);
    if (existsSync(p)) continue;
    if (f.kind === "folder") mkdirSync(p);
    else writeFileSync(p, f.name + "\n");
  }
}
/** The 8.3 short names of the entries of a folder, by long name, from `dir /x`. */
function shortNames(dir) {
  const r = run("cmd.exe", ["/d", "/c", "dir", "/x", "/a", dir], dir, process.env);
  const out = new Map();
  for (const line of r.stdout.split(/\r?\n/)) {
    const m = /^\S+\s+\S+\s+(?:<DIR>|[\d\s.,\u00a0\u202f]+?)\s+(\S+)\s+(\S.*)$/.exec(line.trim());
    if (m && m[1] !== m[2] && /~/.test(m[1])) out.set(m[2], m[1]);
  }
  return out;
}
/**
 * The comparison of Requirements, "Names": each character as its Unicode uppercase, default-ignorable ones left out. JavaScript's
 * toUpperCase() is the full case mapping, which differs from the simple one only for characters that map to more than one
 * (such as `ß`); no spelling of facts.json holds one.
 */
const compared = (s) => [...s].filter((c) => !/\p{Default_Ignorable_Code_Point}/u.test(c)).map((c) => c.toUpperCase()).join("");
const escape = (s) => (s === null ? null : s.replace(/[^\x21-\x7e]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")));

const results = { 1: [], 2: [], 3: [], 4: [] };
const where = { outer, work, inner, bare, f2, target, f3 };
const subst = (a) => a.split("{outer}").join(outer).split("{f3}").join(f3);
try {
  const system = { os: `Windows ${release()}`, node: process.version, git: version("git"), "git-bash": version("C:/Program Files/Git/bin/bash.exe", ["-c", "echo $BASH_VERSION"]), "ast-grep": version("ast-grep"), serena: version("serena") };
  setupFact1();
  setupFact2();
  setupFact3();
  setupFact4();
  const short = shortNames(f4);
  for (const f of facts) {
    let result;
    if (f.fact === 4) {
      const original = statSync(join(f4, f.name), { bigint: true });
      const spelling = f.spelling ?? short.get(f.name) ?? null;
      if (spelling === null) result = { opened: null, reason: "the volume gave this name no 8.3 short name" };
      else {
        let st = null;
        let error = null;
        try {
          st = statSync(join(f4, spelling), { bigint: true });
        } catch (e) {
          error = e.code;
        }
        const opened = st !== null && st.ino === original.ino && st.dev === original.dev;
        const matches = compared(spelling) === compared(f.name);
        const unresolvable = /[. ]$/.test(spelling);
        const shortName = f.spelling === null;
        result = { spelling: escape(spelling), opened, error, comparison: matches ? "the same name" : "another name", unresolvable, shortName, missed: opened && !matches && !unresolvable && !shortName };
      }
    } else {
      const cwd = where[f.where];
      rmSync(log, { force: true });
      const env = f.system === "serena" ? { ...process.env, SERENA_HOME: serenaHome } : gitEnv;
      const r = run(f.command[0], f.command.slice(1).map(subst), cwd, env, f.system === "serena" ? 600_000 : 120_000);
      result = { exit: r.exit, stdout: clip(r.stdout.trim()), stderr: clip(r.stderr.trim()), words: words() };
      if (f.system === "ast-grep") result.settingsTaken = /a\.s10txt/.test(r.stdout);
      if (f.system === "serena") {
        const cache = join(f3, ".serena", "cache");
        const cached = existsSync(cache) ? readdirSync(cache, { recursive: true }).map(String) : [];
        const bytes = cached.map((p) => join(cache, p)).filter((p) => statSync(p).isFile()).map((p) => readFileSync(p).toString("latin1")).join("\n");
        result.cacheFiles = cached;
        // Which file below .sdd/x/ the cache names, each on its own.
        result.cacheNamesSdd = Object.fromEntries(["b.ts", "package.json", "tsconfig.json"].map((n) => [n, new RegExp(`\\.sdd[\\\\/]x[\\\\/]${n.replace(".", "\\.")}`).test(bytes)]));
        result.cacheNamesSrc = /src[\\/]a\.ts/.test(bytes);
        result.outputNamesSdd = Object.fromEntries(["b.ts", "package.json", "tsconfig.json"].map((n) => [n, (r.stdout + r.stderr).includes(n)]));
      }
    }
    const entry = { id: f.id, system: f.system, where: f.where ?? "f4", command: f.command ?? null, name: f.name, form: f.form, expected: f.expected, ...result };
    results[f.fact].push(entry);
    console.log(`${f.id} ${JSON.stringify(result).slice(0, 200)}`);
  }
  mkdirSync(join(here, "results"), { recursive: true });
  for (const n of [1, 2, 3, 4]) writeFileSync(join(here, "results", `fact-${n}.json`), JSON.stringify({ fact: n, date: new Date().toISOString().slice(0, 10), system, runs: results[n] }, null, 2) + "\n");
  // A run has a result when its program gave an exit code, or when Node was asked (fact 4: opened true or false, or null with a reason).
  const hasResult = (r) => (r.opened !== undefined ? r.opened !== null || typeof r.reason === "string" : r.exit !== null && r.exit !== undefined);
  const without = [1, 2, 3, 4].filter((n) => !results[n].some(hasResult)).length;
  console.log(`${without} facts without a result`);
} finally {
  rmSync(scratch, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  console.log(`scratch folder removed: ${!existsSync(scratch)}`);
}
