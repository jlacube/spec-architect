// Runs the facts of C013-NFR-002 (C013-T-001, spike S-09; record: docs/spikes/S-09-shell-words.md).
//
//   node docs/spikes/s09/run-facts.mjs             run every fact, write results/, print one line per result
//   node docs/spikes/s09/run-facts.mjs --part git  only one part (bash, powershell, git, zsh); results/ is not written
//   node docs/spikes/s09/run-facts.mjs --missing   only the facts that results/ does not hold yet, and add them there
//   node docs/spikes/s09/run-facts.mjs --tables    print the tables of the record from results/, start nothing
//
// Each command of facts.json is given to its shell as Claude Code gives it (record, section 1), in a scratch folder
// outside the repository: Bash gets it whole in an eval, PowerShell in an environment variable for Invoke-Expression.
// {P} in a command is the start of print-words.mjs, which only prints the words it gets. Nothing here comes from the
// arguments of this script, so no refused spelling has to be typed in a shell of a session.
//
// The scratch folder holds: the package print-words, installed with the npm of this Node.js into a prefix of its own (npm
// writes print-words.ps1 and print-words.cmd there, as it writes sdd.ps1 and sdd.cmd); one working folder per run
// with the same few files; two git repositories with a configuration of their own; the script s09-pager on the PATH, which
// only writes its words into a file of the scratch folder. The scratch folder is removed at the end.
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir, userInfo } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const { facts } = JSON.parse(readFileSync(join(here, "facts.json"), "utf8"));
const resultsDir = join(here, "results");
const arg = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : undefined);
const slash = (p) => p.split("\\").join("/");

const BASH = "C:/Program Files/Git/bin/bash.exe";
const GIT = "C:/Program Files/Git/cmd/git.exe";
const INVOKE = "$c = $env:S09_COMMAND; $env:S09_COMMAND = $null; Invoke-Expression -Command $c";
const SHELLS = {
  // bash.exe reads the command line that a Windows program gives it with \\ as one backslash and \" as a quote, so both are
  // escaped here, and the command reaches Bash as it stands. A fact with "plain" gets the start without this care.
  bash: {
    exe: BASH,
    args: (c, f) => (f.plain ? ["-c", c] : ["-c", '"' + ("eval '" + c.split("'").join("'\"'\"'") + "'").replace(/[\\"]/g, "\\$&") + '"']),
    start: '"' + BASH + "\" -c \"eval '<command>'\", with every \\ and \" escaped for bash.exe; a plain fact: -c <command>",
  },
  ps51: { exe: "C:/Windows/System32/WindowsPowerShell/v1.0/powershell.exe", name: "Windows PowerShell" },
  ps7: { exe: "C:/Program Files/PowerShell/7/pwsh.exe", name: "PowerShell" },
};
for (const key of ["ps51", "ps7"]) {
  SHELLS[key].args = (c, f) =>
    f.encoded ? ["-NoProfile", "-NonInteractive", "-EncodedCommand", Buffer.from(c, "utf16le").toString("base64")] : ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-Command", INVOKE];
  SHELLS[key].start = `"${SHELLS[key].exe}" -NoProfile -NonInteractive -ExecutionPolicy Bypass -Command "${INVOKE}"; a fact "as -EncodedCommand": -NoProfile -NonInteractive -EncodedCommand <command in base64>`;
}
const STARTS = { node: "node <path>", ps1: ".ps1 file", cmd: ".cmd file" };

/** JSON text of a value in ASCII: what does not show stands as \uXXXX. */
const ascii = (v) => JSON.stringify(v).replace(/[\u007F-\uFFFF]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0"));

if (process.argv.includes("--tables")) tables();
else await main();

async function main() {
  const part = arg("--part");
  const scratch = mkdtempSync(join(tmpdir(), "s09-"));
  let missing = 0;
  let done = 0;
  let count = 0;
  try {
    const env = setUp(scratch);
    const version = (exe, args) => spawnSync(exe, args, { encoding: "utf8", env }).stdout.trim();
    const versions = {
      bash: version(BASH, ["-c", 'echo "$BASH_VERSION"']),
      git: version(GIT, ["--version"]).replace("git version ", ""),
      ps51: version(SHELLS.ps51.exe, ["-NoProfile", "-NonInteractive", "-Command", "$PSVersionTable.PSVersion.ToString()"]),
      ps7: version(SHELLS.ps7.exe, ["-NoProfile", "-NonInteractive", "-Command", "$PSVersionTable.PSVersion.ToString()"]),
      node: process.versions.node,
    };
    const missingOnly = process.argv.includes("--missing");
    const stored = missingOnly ? readdirSync(resultsDir).map((n) => JSON.parse(readFileSync(join(resultsDir, n), "utf8"))) : [];
    const known = new Set(stored.flatMap((s) => s.results.map((r) => r.fact)));
    const selected = facts.filter((f) => (part === undefined || f.part === part) && !known.has(f.id));
    count = selected.length;
    const jobs = [];
    for (const f of selected) {
      if (f.part === "bash") jobs.push({ f, shell: "bash", start: "node" });
      if (f.part === "powershell") for (const shell of ["ps51", "ps7"]) for (const start of f.starts) jobs.push({ f, shell, start });
    }
    let n = 0;
    const worker = async () => {
      while (n < jobs.length) {
        const k = n++;
        jobs[k].result = await runWords(scratch, env, jobs[k], k);
      }
    };
    await Promise.all(Array.from({ length: Math.max(2, availableParallelism() - 1) }, worker));
    const gitJobs = selected.filter((f) => f.part === "git").map((f) => ({ f, shell: "git", start: "bash" }));
    for (const j of gitJobs) j.result = runGit(scratch, env, j.f);
    const docJobs = selected.filter((f) => f.part === "zsh").map((f) => ({ f, shell: "zsh", start: "not started", result: { documented: f.answer, source: f.source, read_on: f.read_on } }));

    const all = [...jobs, ...gitJobs, ...docJobs];
    const label = { bash: `bash ${versions.bash}`, ps51: `Windows PowerShell ${versions.ps51}`, ps7: `PowerShell ${versions.ps7}`, git: `git ${versions.git}`, zsh: "zsh (documentation)" };
    for (const j of all) {
      done++;
      if (!hasResult(j)) missing++;
      console.log(`${j.f.id} | ${label[j.shell]} | ${STARTS[j.start] ?? j.start} | ${j.f.command === undefined ? j.f.question : ascii(j.f.command)} | ${hasResult(j) ? short(j.result) : `NO RESULT: ${short(j.result)}`}`);
    }
    for (const f of selected)
      if (!all.some((j) => j.f === f)) {
        missing++;
        console.log(`${f.id} | no shell | - | - | NO RESULT`);
      }
    if (part === undefined) {
      if (!missingOnly) rmSync(resultsDir, { recursive: true, force: true });
      mkdirSync(resultsDir, { recursive: true });
      const files = { bash: `bash-${versions.bash.replace(/[^\d.].*$/, "")}`, ps51: `windows-powershell-${versions.ps51}`, ps7: `powershell-${versions.ps7}`, git: `git-${versions.git}`, zsh: "zsh-documentation" };
      for (const [shell, file] of Object.entries(files)) {
        const of = all.filter((j) => j.shell === shell);
        if (missingOnly && of.length === 0) continue;
        const head = { shell: label[shell], start_line: SHELLS[shell]?.start ?? (shell === "git" ? `"${BASH}" -c <command>, in the scratch repository` : "not started"), ...(shell === "zsh" ? {} : { node: versions.node }) };
        const before = stored.find((s) => s.head.shell === head.shell);
        if (missingOnly && before === undefined) throw new Error(`results/ holds no file of ${head.shell}; run every fact again`);
        const rows = [...(before?.results ?? []), ...of.map((j) => ({ fact: j.f.id, start: STARTS[j.start] ?? j.start, typed: j.f.command ?? j.f.question, ...j.result }))].map((r) => "    " + ascii(r));
        writeFileSync(join(resultsDir, `${file}.json`), `{\n  "head": ${ascii(head)},\n  "results": [\n${rows.join(",\n")}\n  ]\n}\n`);
      }
    }
  } finally {
    rmSync(scratch, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
  console.log(`${done} results of ${count} facts`);
  console.log(`${missing} facts without a result`);
  process.exitCode = missing === 0 ? 0 : 1;
}

/** Scratch folder: package and start files, files to find, pager, two repositories. Returns the environment of every run. */
function setUp(scratch) {
  const at = (...p) => join(scratch, ...p);
  for (const d of ["pkg", "prefix", "files/src", "home", "run", "bin"]) mkdirSync(at(d), { recursive: true });
  cpSync(join(here, "print-words.mjs"), at("pkg/print-words.mjs"));
  writeFileSync(at("pkg/package.json"), JSON.stringify({ name: "print-words", version: "1.0.0", type: "module", bin: { "print-words": "print-words.mjs" } }));
  for (const f of ["001", "002", "a.ts", "src/a.ts", "src/b.ts"]) writeFileSync(at("files", f), "createIntent\n");
  writeFileSync(at("bin/s09-pager"), `#!/usr/bin/env bash\nprintf '%s\\n' "$@" > "$PAGER_RAN"\n`);
  writeFileSync(at("gitconfig"), "[user]\n\tname = S-09\n\temail = s09@example.invalid\n[init]\n\tdefaultBranch = main\n");
  const env = {};
  for (const [k, v] of Object.entries(process.env)) if (!/^(claude|anthropic|sdd|git|npm|node)_/i.test(k) && !/^(msys|bash_env|env|node_options|x|ref)$/i.test(k)) env[k] = v;
  const pathKey = Object.keys(env).find((k) => k.toLowerCase() === "path") ?? "PATH";
  env[pathKey] = `${dirname(process.execPath)};${at("bin")};${env[pathKey]}`;
  Object.assign(env, {
    HOME: at("home"),
    CLAUDE_PLUGIN_ROOT: "C:/fx/plugin",
    CLAUDE_PLUGIN_DATA: "C:/fx/data",
    GIT_CONFIG_GLOBAL: at("gitconfig"),
    GIT_CONFIG_NOSYSTEM: "1",
    PAGER_RAN: at("ran.txt"),
  });
  const npm = join(dirname(process.execPath), "node_modules/npm/bin/npm-cli.js");
  const run = (exe, args, cwd) => {
    const r = spawnSync(exe, args, { cwd, env, encoding: "utf8" });
    if (r.status !== 0) throw new Error(`${exe} ${args.join(" ")}: ${r.stderr || r.error}`);
  };
  run(process.execPath, [npm, "install", "--global", "--prefix", at("prefix"), "--offline", "--no-audit", "--no-fund", at("pkg")], scratch);
  for (const f of ["print-words.ps1", "print-words.cmd"]) if (!existsSync(at("prefix", f))) throw new Error(`npm wrote no ${f}`);
  for (const [repo, empty] of [["two", false], ["empty", true]]) {
    run(GIT, ["init", "-q", at(repo)], scratch);
    if (!empty) {
      mkdirSync(at(repo, "src"));
      writeFileSync(at(repo, "src/a.ts"), "createIntent\n");
      run(GIT, ["add", "."], at(repo));
    }
    run(GIT, ["config", "diff.external", "s09-pager"], at(repo));
    run(GIT, ["commit", "-q", "--allow-empty", "-m", "one"], at(repo));
    // The empty repository holds an untracked file with the searched word, as the fixture of the OpenCode replay does.
    writeFileSync(at(repo, empty ? "untracked.ts" : "src/a.ts"), "createIntent\nsecond\n");
    if (!empty) run(GIT, ["commit", "-q", "-am", "two"], at(repo));
  }
  return env;
}

/** Takes the scratch folder and the home folder of the user out of a text. */
function scrubber(scratch, env) {
  return (s) => {
    let t = s;
    for (const [from, to] of [[scratch, "<scratch>"], [env.USERPROFILE, "<home>"]]) {
      const msys = `/${from[0].toLowerCase()}${slash(from).slice(2)}`;
      for (const p of [from, slash(from), from.split("\\").join("\\\\"), msys]) t = t.split(p).join(to);
    }
    t = t.split("/tmp/" + scratch.split("\\").pop()).join("<scratch>");
    return t.split(/(\s+)/).map((w) => (w.includes(userInfo().username + "/") || w.includes(userInfo().username + "\\") ? "<path>" : w)).join("");
  };
}

/** Files below `dir`, relative, sorted. */
function list(dir, prefix = "") {
  return readdirSync(dir)
    .sort()
    .flatMap((n) => (statSync(join(dir, n)).isDirectory() ? list(join(dir, n), `${prefix}${n}/`) : [`${prefix}${n}`]));
}

/** Gives one command to its shell; returns the lines of words that print-words.mjs received, or why there are none. */
function runWords(scratch, env, { f, shell, start }, k) {
  const script = slash(join(scratch, "pkg/print-words.mjs"));
  const program = { node: `node ${script}`, ps1: slash(join(scratch, "prefix/print-words.ps1")), cmd: slash(join(scratch, "prefix/print-words.cmd")) }[start];
  const cwd = join(scratch, "run", String(k));
  cpSync(join(scratch, "files"), cwd, { recursive: true });
  const command = f.command.split("{P}").join(program);
  const scrub = scrubber(scratch, env);
  return new Promise((resolve) => {
    let child;
    try {
      child = spawn(SHELLS[shell].exe, SHELLS[shell].args(command, f), { cwd, env: { ...env, ...f.env, ...(shell === "bash" || f.encoded ? {} : { S09_COMMAND: command }) }, ...(shell === "bash" && !f.plain ? { argv0: `"${BASH}"`, windowsVerbatimArguments: true } : {}), stdio: ["ignore", "pipe", "pipe"], windowsHide: true });
    } catch (e) {
      resolve({ cannot_be_given: `neither a command line nor an environment variable can hold the character (${e.code})` });
      return;
    }
    const out = [];
    const err = [];
    child.stdout.on("data", (b) => out.push(b));
    child.stderr.on("data", (b) => err.push(b));
    const timer = setTimeout(() => child.kill(), 120_000);
    child.on("close", (code) => {
      clearTimeout(timer);
      const text = Buffer.concat(out).toString("utf8");
      const received = [];
      for (const line of text.split("\n")) if (line.startsWith("[")) received.push(JSON.parse(line).map(scrub));
      const result = { received: f.volatile === true ? received.map((ws) => ws.map((w) => w.replace(/<home>.*$/, "<path>").replace(/\d{2,}/g, "<number>"))) : received, exit: code };
      const before = new Set(list(join(scratch, "files")));
      const made = list(cwd).filter((n) => !before.has(n));
      if (made.length > 0) result.files_made = Object.fromEntries(made.map((n) => [n, scrub(readFileSync(join(cwd, n), "utf8")).trim()]));
      if (received.length === 0 || (code !== 0 && err.length > 0)) result.error = scrub(Buffer.concat(err).toString("latin1").replace(/\x1b\[[\d;]*m/g, "")).replace(/[^\x20-\x7E]+/g, " ").replace(/#< CLIXML.*/, "").trim().slice(0, 160);
      rmSync(cwd, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      resolve(result);
    });
  });
}

/** Gives one git command to Git Bash in a scratch repository; the result is whether the pager ran and which file appeared. */
function runGit(scratch, env, f) {
  const repo = join(scratch, f.repo);
  const ran = env.PAGER_RAN;
  rmSync(ran, { force: true });
  const before = new Set(list(repo).filter((n) => !n.startsWith(".git/")));
  // user_config: once more with the configuration of the user, whose content is not recorded.
  const own = { ...env, HOME: process.env.HOME ?? env.USERPROFILE };
  delete own.GIT_CONFIG_GLOBAL;
  delete own.GIT_CONFIG_NOSYSTEM;
  const r = spawnSync(BASH, ["-c", f.command], { cwd: repo, env: f.user_config ? own : env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 120_000 });
  const made = list(repo).filter((n) => !n.startsWith(".git/") && !before.has(n));
  for (const n of made) rmSync(join(repo, n));
  const result = { file_written: made.length > 0 ? made.join(" ") : "none", program_ran: existsSync(ran), exit: r.status };
  if (r.status !== 0) result.error = scrubber(scratch, env)(r.stderr.split("\n")[0]).slice(0, 120);
  return result;
}

/**
 * A shell or a git that did not start, or was stopped, gives no result. A run without words counts only where facts.json says
 * that the shell starts no program for this command (no_words: true, or the start files for which it is so).
 */
function hasResult({ f, start, result: r }) {
  if (r === undefined) return false;
  if (r.cannot_be_given !== undefined || r.documented !== undefined) return true;
  if (r.exit === null) return false;
  if (r.program_ran !== undefined) return true;
  return r.received.length > 0 || r.files_made !== undefined || f.no_words === true || (Array.isArray(f.no_words) && f.no_words.includes(start));
}

function short(r) {
  if (r === undefined) return "NO RESULT";
  if (r.cannot_be_given !== undefined) return `cannot be given: ${r.cannot_be_given}`;
  if (r.documented !== undefined) return `${r.documented} (${r.source})`;
  if (r.program_ran !== undefined) return `file written: ${r.file_written}; program ran: ${r.program_ran ? "yes" : "no"}; exit ${r.exit}${r.error ? ` (${r.error})` : ""}`;
  const words = r.received.length === 0 ? `no words (exit ${r.exit}: ${r.error ?? ""})` : r.received.map(ascii).join(" then ");
  return words + (r.files_made ? `; files made: ${ascii(r.files_made)}` : "");
}

/** True when the program started once and got exactly the words that the guard reads. */
function asRead(f, r) {
  return r.cannot_be_given === undefined && r.files_made === undefined && r.received.length === 1 && JSON.stringify(r.received[0]) === JSON.stringify(f.read);
}

/** The letter of "What a result of the record leads to" (plan.md of CHG-013) for the results of one fact. */
function letter(f, rs) {
  if (f.part === "git" || f.part === "zsh") return "F";
  if (rs.some((r) => r.cannot_be_given !== undefined)) return "A";
  const same = rs.every((r) => asRead(f, r));
  if (f.kind === "row") return same ? "B" : "A";
  if (f.kind === "zsh-row") return "F";
  if (f.kind === "exception" || f.kind === "refused-today") return "A";
  if (same) return "A";
  if (f.kind === "plain") return "–";
  if (f.kind === "path") return "E"; // the "/" stands at the start of the word or behind a "="; a "/" further inside is kind inner-path
  return f.kind === "unlisted" ? "C" : "D";
}

/** The tables of the record, from facts.json and results/. */
function tables() {
  const byFact = new Map();
  for (const file of readdirSync(resultsDir)) {
    const { head, results } = JSON.parse(readFileSync(join(resultsDir, file), "utf8"));
    for (const r of results) byFact.set(r.fact, [...(byFact.get(r.fact) ?? []), { ...r, shell: head.shell }]);
  }
  const cell = (s) => (s.includes("`") ? `\`\` ${s} \`\`` : `\`${s}\``).split("|").join("\\|");
  const show = (f, r) => (r.cannot_be_given !== undefined ? "cannot be given" : asRead(f, r) ? "=" : cell(short({ ...r, error: undefined }).replace(/ \(exit (\d+): \)$/, ", exit $1")));
  const read = (f) => (f.read === null ? "refused today" : cell(ascii(f.read)));
  const out = [];
  const count = {};
  const section = (title, part, header, row) => {
    out.push("", `### ${title}`, "");
    let group = "";
    for (const f of facts.filter((x) => x.part === part)) {
      if (f.group !== group) {
        group = f.group;
        out.push("", `**${group}**`, "", header, header.replace(/[^|]+/g, "---"));
      }
      const l = letter(f, byFact.get(f.id));
      (count[l] ??= []).push(f.id);
      out.push(row(f, byFact.get(f.id), l));
    }
  };
  const item = (f) => f.item.split("|").join("\\|");
  const withEnv = (f) => (f.env ? ` with ${cell(ascii(f.env))}` : "");
  section("Bash", "bash", "| Fact | Belongs to | Typed | Words as read | Received | |", (f, [r], l) => `| ${f.id} | ${item(f)} | ${cell(ascii(f.command).slice(1, -1))}${withEnv(f)} | ${read(f)} | ${show(f, r)} | ${l} |`);
  const HEAD = "| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |";
  section("PowerShell", "powershell", HEAD, (f, rs, l) => {
    const of = (shell, start) => rs.find((r) => r.shell.startsWith(shell) && r.start === STARTS[start]);
    const cells = ["Windows", "PowerShell"].flatMap((s) => ["node", "ps1", "cmd"].map((st) => (of(s, st) ? show(f, of(s, st)) : "–")));
    return `| ${f.id} | ${item(f)} | ${cell(ascii(f.command).slice(1, -1))}${f.encoded ? " (as -EncodedCommand)" : ""}${withEnv(f)} | ${read(f)} | ${cells.join(" | ")} | ${l} |`;
  });
  section("git", "git", "| Fact | Belongs to | Typed | Repository | File written | Program ran | Exit | |", (f, [r], l) => `| ${f.id} | ${item(f)} | ${cell(f.command)} | ${f.repo}${f.user_config ? ", configuration of the user" : ""} | ${r.file_written} | ${r.program_ran ? "**yes**" : "no"} | ${r.exit}${r.error ? ` (${r.error.split("|").join("\\|")})` : ""} | ${l} |`);
  section("zsh", "zsh", "| Fact | Belongs to | Question | Answer of the documentation | Address, read on | |", (f, [r], l) => `| ${f.id} | ${item(f)} | ${f.question} | ${f.answer.split("|").join("\\|")} | ${f.source}, ${f.read_on} | ${l} |`);
  out.push("", "### Letters", "", "| Letter | Facts | Which |", "|---|---|---|");
  for (const l of Object.keys(count).sort()) out.push(`| ${l} | ${count[l].length} | ${"BCDE".includes(l) ? count[l].join(", ") : "all others"} |`);
  console.log(out.join("\n").replace(/\n{3,}/g, "\n\n"));
}
