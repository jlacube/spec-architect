// `sdd guard-bash` (C001-IF-07 §2–3, C001-REQ-1106, C001-REQ-1107): the PreToolUse hook on Bash and
// PowerShell. An Architect agent (`agent_type` = `architect:sdd-*`) may run only the allowlisted read
// commands of C001-IF-07 §3; every other caller is allowed at once.
//
// The command is split by a quote-aware tokeniser. Outside single quotes, command substitution (`$(`,
// backticks) is denied; outside any quotes, `;`, `&`, `||`, `>`, `<`, parentheses, braces (PowerShell)
// and line breaks are denied (GUARD-BASH-002). `|` splits segments: the first must match an entry, the
// others must be pipe-only entries (head, tail, wc, sort, uniq). PowerShell allows only the sdd CLI
// (`sdd …` or `node <path>/sdd.mjs …`, C002-REQ-503) and the version probes, without pipes. A writing
// sdd subcommand (src/cli/writing-commands.ts) takes `--cwd` only inside the repository root
// (C002-REQ-521, C002-IF-008 §1.2); `install` is denied in every form (C002-REQ-325). `serena-config` and `serena-launch` take only `--user-data` or a
// data folder outside the repository root (C002-REQ-517, C002-IF-008 §1.1). When in doubt the guard
// denies (fail closed).
//
// The words judged must be the words that run (CHG-013). So a command that a shell of the host runs is also
// denied when the shell would rewrite one of its words (Bash and zsh: C013-REQ-102; PowerShell and the start file of
// the CLI: C013-REQ-103), or when Git Bash could change a path at a place where the guard judges one
// (C013-REQ-104); the reason says how to type it. What the shells do is recorded in
// docs/spikes/S-09-shell-words.md. Order of the checks: C013-IF-001.
//
// Environment: `decideBash` is not a pure function of its hook input. For the literal
// `${CLAUDE_PLUGIN_DATA}` of a Serena command (Bash dialect) it reads the variable CLAUDE_PLUGIN_DATA of
// its own process (unset or empty: denied), and it reads the file system (repository root, real paths).
// A caller that runs the command without a shell (the sdd MCP server's run_command) passes
// `{ expands: false }`: the program then gets the words as read. The CLI would get the literal text, so the
// literal is denied like any other unresolvable folder, and no word is denied for what a shell would do.
import { findWorkspace } from "../workspace/find.ts";
import { WRITING_COMMANDS, type WritingCommand } from "../cli/writing-commands.ts";
import { firstInAgentFolder, inLinkedAgentFolder, readings, starts } from "../io/agent-folder.ts";
import { existsSync } from "node:fs";
import { ambiguousWindowsPath, IS_WINDOWS, isCommand, isInside, normalisePath, realPath } from "../io/paths.ts";
import { findRepositoryRoot } from "../io/repo-root.ts";
import { isArchitectAgent, type HookInput } from "./input.ts";

export const RULE_ALLOWLIST = "GUARD-BASH-001";
export const RULE_COMPOUND = "GUARD-BASH-002";
// The deny summary: the text of C018-IF-001, "Summary after "Allowed:"" (C002-IF-008 §1 as CHG-018 changes it). The parenthesis of
// the sdd CLI entry holds the deny rows (install, serena-launch), the serena-config rule and the --cwd rules (C018-REQ-101); the ripwire
// and ast-grep parts name their path words (C018-REQ-103); the last part the session folder (C018-REQ-102).
const ALLOWED =
  "sdd … or node <path>/sdd.mjs … (not install or serena-launch; serena-config only with --user-data or a data folder outside the repository; no --cwd in .sdd/ or .claude/agent-memory/, and for a writing subcommand only one inside the repository), ripwire read verbs or the bounded default map on an existing file or folder of the repository outside .sdd/ and .claude/agent-memory/, ast-grep run --pattern on paths outside .sdd/ and .claude/agent-memory/, git log|show|diff|blame|ls-files|rev-parse|status|grep, version probes (node -v, node --version, git --version, claude --version, serena --version, ast-grep --version, uv --version); head -n N, tail -n N, wc -l, sort, uniq only after |; in a session folder in .sdd/ or .claude/agent-memory/ only node <path>/sdd.mjs … as the first command";

export type BashDecision = { allow: true } | { allow: false; message: string };
export type Dialect = "bash" | "powershell";

/** The dialect `decideBash` applies to a tool call: PowerShell syntax for `PowerShell`, Bash otherwise. */
export function dialectOf(toolName: string): Dialect {
  return toolName === "PowerShell" ? "powershell" : "bash";
}

/** The hook tool name whose dialect is `dialect` (the inverse of `dialectOf`, C002-IF-002 §5.2 step 2). */
export function toolOfDialect(dialect: Dialect): "Bash" | "PowerShell" {
  return dialect === "powershell" ? "PowerShell" : "Bash";
}

/** Words of each pipe segment, or the reason the command is compound/unsafe. */
export function tokenise(cmd: string, dialect: Dialect): { segments: { words: string[]; raw: string[] }[] } | { error: string } {
  const segments: { words: string[]; raw: string[] }[] = [];
  let words: string[] = [];
  let raw: string[] = [];
  let word: string | null = null;
  let rawWord = "";
  const push = () => {
    if (word !== null) {
      words.push(word);
      raw.push(rawWord);
    }
    word = null;
    rawWord = "";
  };
  const add = (s: string, r = s) => {
    word = (word ?? "") + s;
    rawWord += r;
  };
  let i = 0;
  while (i < cmd.length) {
    const c = cmd[i]!;
    const next = cmd[i + 1];
    if (c === "'") {
      const end = cmd.indexOf("'", i + 1);
      if (end < 0) return { error: "unterminated quote" };
      add(cmd.slice(i + 1, end), cmd.slice(i, end + 1));
      i = end + 1;
      // PowerShell writes a single quote inside single quotes as ''.
      if (dialect === "powershell" && cmd[i] === "'") add("'", "");
      continue;
    }
    if (c === '"') {
      let j = i + 1;
      let s = "";
      for (;;) {
        if (j >= cmd.length) return { error: "unterminated quote" };
        const d = cmd[j]!;
        if (d === '"') break;
        if (d === "`") return { error: "command substitution (backtick)" };
        if (d === "$" && cmd[j + 1] === "(") return { error: "command substitution ($()" };
        if (dialect === "bash" && d === "\\" && j + 1 < cmd.length && '"\\$`'.includes(cmd[j + 1]!)) {
          s += cmd[j + 1];
          j += 2;
          continue;
        }
        s += d;
        j++;
      }
      add(s, cmd.slice(i, j + 1));
      i = j + 1;
      continue;
    }
    if (c === "`") return { error: "command substitution (backtick)" };
    if (c === "$" && next === "(") return { error: "command substitution ($()" };
    if (c === "\\" && dialect === "bash") {
      if (next === undefined || next === "\n" || next === "\r") return { error: "line continuation" };
      add(next, c + next);
      i += 2;
      continue;
    }
    if (c === ";") return { error: "chained command (;)" };
    if (c === "&") return { error: next === "&" ? "chained command (&&)" : "background or call operator (&)" };
    if (c === ">") return { error: "output redirection (>)" };
    if (c === "<") return { error: "input redirection (<)" };
    if (c === "\n" || c === "\r") return { error: "line break" };
    if (c === "(" || c === ")") return { error: "subshell or subexpression" };
    if (dialect === "powershell" && (c === "{" || c === "}" || (c === "@" && next === "("))) return { error: "script block or subexpression" };
    if (c === "|") {
      if (next === "|") return { error: "chained command (||)" };
      if (dialect === "powershell") return { error: "pipe in PowerShell" };
      push();
      if (words.length === 0) return { error: "empty pipe segment" };
      segments.push({ words, raw });
      words = [];
      raw = [];
      i++;
      continue;
    }
    if (c === " " || c === "\t") {
      push();
      i++;
      continue;
    }
    add(c);
    i++;
  }
  push();
  if (words.length === 0) return { error: segments.length > 0 ? "empty pipe segment" : "empty command" };
  segments.push({ words, raw });
  return { segments };
}

const exe = isCommand;
const num = (s: string | undefined) => s !== undefined && /^\d+$/.test(s);

/**
 * The script word of `node <path>/sdd.mjs …`, or null. An option of node is no script (C013-REQ-108): node
 * would load the file that `--import=<path>/sdd.mjs` names. The one test for this word: the allowlist entry and the
 * check of the paths that Git Bash changes both use it, so they cannot come to differ.
 */
function scriptWord(words: string[]): string | null {
  const script = exe(words[0], "node") ? words[1] : undefined;
  return script !== undefined && !script.startsWith("-") && script.split(/[\\/]/).pop() === "sdd.mjs" ? script : null;
}

// The plugin's own spelling (agent bodies): Claude Code sets the variable; agents cannot.
const PLUGIN_SCRIPT_LITERAL = /^(\$\{CLAUDE_PLUGIN_ROOT\}\/scripts\/sdd\.mjs|"\$\{CLAUDE_PLUGIN_ROOT\}\/scripts\/sdd\.mjs")$/;

/**
 * `node <path>/sdd.mjs …`; the script must not lie in a folder where agents can write (C013-REQ-109), tested through C018-COMP-001
 * from each start (C018-IF-001, "Starts", "Script word"): every reading of the word in no agent folder, and the reading after links
 * from each start not in the folder that a linked `.sdd` or `.claude/agent-memory` of the workspace found from that start leads to.
 * `literal`: the plugin's own spelling counts; a PowerShell that runs the command reads another variable there (C013-IF-001, step 3).
 */
function sddCli(words: string[], raw: string[], cwd: string, literal: boolean, twoStarts: boolean): boolean {
  const script = scriptWord(words);
  if (script === null) return false;
  if (literal && PLUGIN_SCRIPT_LITERAL.test(raw[1]!)) return true;
  if (/[$*?[\]]/.test(raw[1]!)) return false;
  const r = readings(script, cwd, twoStarts);
  if (firstInAgentFolder(r) !== null) return false;
  return !starts(cwd, twoStarts).some((start, i) => inLinkedAgentFolder(r.real[i]!, findWorkspace(start) ?? start));
}

/**
 * C018-REQ-102 (C018-IF-001, "Starts", "Workspace root"): the workspace root of the `node` form, found by findWorkspace() once per start,
 * from the reading as written of each `--cwd` before the first `--`, else from the start itself, lies in no agent folder; a start from
 * which no workspace is found refuses.
 */
function workspaceRootsOutside(words: string[], cwd: string, twoStarts: boolean): boolean {
  const folders = cwdWords(subcommandArgs(words));
  return starts(cwd, twoStarts).every((start) =>
    (folders.length > 0 ? folders : [start]).every((folder) => {
      if (folder === null) return false;
      const root = findWorkspace(normalisePath(folder, { cwd: start }));
      return root !== null && firstInAgentFolder(readings(root, root, false)) === null;
    }),
  );
}

/** A path for a reason: each control character and each white space other than a space shown by its code (C018 "Refusal texts"). */
function coded(path: string): string {
  return [...path].map((c) => (c !== " " && (SPACE.test(c) || CONTROL.test(c)) ? "U+" + c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0") : c)).join("");
}

/** `sdd …` with `sdd` as the whole first word (C002-REQ-503): the sdd that PATH resolves, as for git. */
function bareSdd(words: string[]): boolean {
  return words[0] === "sdd";
}

/** The sdd CLI entry in either form (C002-IF-008 §1). */
function sddEntry(words: string[], raw: string[], cwd: string, literal: boolean, twoStarts: boolean): boolean {
  return bareSdd(words) || sddCli(words, raw, cwd, literal, twoStarts);
}

/** The words after the CLI prefix (`sdd`, or `node <path>/sdd.mjs`) of an sdd CLI entry. */
function cliArgs(words: string[]): string[] {
  return bareSdd(words) ? words.slice(1) : words.slice(2);
}

// Groups whose second word names the subcommand, as the CLI's own lookup (src/cli/run.ts findCommand).
const WRITING_GROUP_NAMES = new Set(WRITING_COMMANDS.filter((w) => w.name.includes(" ")).map((w) => w.name.split(" ")[0]!));

/**
 * The row of the writing-command table that `args` (the words after the CLI prefix, up to the first
 * `--`) runs, or null (C002-IF-008 §1.2 "Writing command"). The CLI takes its subcommand from the first
 * word, with the second for a group; a first word `install` is the `install copilot` row whatever follows.
 */
function writingCommand(args: string[]): WritingCommand | null {
  const [first, second] = args;
  if (first === undefined) return null;
  const row = WRITING_GROUP_NAMES.has(first)
    ? WRITING_COMMANDS.find((w) => w.name === `${first} ${second ?? ""}` || (w.guard === "deny" && w.name.split(" ")[0] === first))
    : WRITING_COMMANDS.find((w) => w.name === first);
  if (row === undefined) return null;
  if (row.when === "with-write") return args.includes("--write") ? row : null;
  if (row.when === "unless-dry-run") return args.includes("--dry-run") ? null : row;
  return row;
}

// The Serena command that §1.1 decides; serena-launch is a deny row (C018-REQ-105), so its data folder is no place any more.
const SERENA_COMMANDS = ["serena-config"];
const PLUGIN_DATA_LITERAL = /^(\$\{CLAUDE_PLUGIN_DATA\}|"\$\{CLAUDE_PLUGIN_DATA\}")$/;

/** A folder word the guard cannot resolve: `~…`, a shell expansion or wildcard, an ambiguous Windows path. */
function unresolvable(folder: string): boolean {
  return folder === "" || folder.startsWith("~") || /[$%`*?[\]]/.test(folder) || ambiguousWindowsPath(folder) !== null;
}

/**
 * The Serena rule of C002-IF-008 §1.1 (C002-REQ-517) as CHG-018 changes it (C018-REQ-105, C018-IF-001): a command whose words before
 * the first `--` name `serena-config` is allowed only with exactly one data-folder argument (`--user-data`, the literal
 * `${CLAUDE_PLUGIN_DATA}` in the Bash dialect, or a folder outside the repository root). Row 14 judges the word as read; row 13 the
 * lexical and the real reading from each start, the readings from the first start before any from the second ("Starts", "Root").
 * The literal is resolved from this process's own environment (unset or empty: denied); with `{ expands: false }` (the sdd MCP
 * server, which runs no shell) it is not expanded. Returns the deny reason, or null when the command is no Serena command or passes.
 */
function serenaViolation(words: string[], raw: string[], cwd: string, dialect: Dialect, expands: boolean, twoStarts: boolean): string | null {
  const allWords = cliArgs(words);
  const allRaw = bareSdd(words) ? raw.slice(1) : raw.slice(2);
  const dashdash = allWords.indexOf("--");
  const args = dashdash < 0 ? allWords : allWords.slice(0, dashdash);
  const sub = args.find((w) => SERENA_COMMANDS.includes(w));
  if (sub === undefined) return null;
  const cannot = (word: string) => `sdd ${sub} with an argument the guard cannot resolve (${coded(word)}); give --user-data or a folder outside the repository`;
  let subSeen = false;
  let folder: { word: string; raw: string } | null = null;
  for (let i = 0; i < args.length; i++) {
    const w = args[i]!;
    if (w === sub && !subSeen) subSeen = true;
    else if (folder === null && (w === "--user-data" || !w.startsWith("-"))) folder = { word: w, raw: allRaw[i]! };
    else return cannot(w);
  }
  if (folder === null) return cannot("no data folder");
  if (folder.word === "--user-data") return null;
  let target = folder.word;
  if (dialect === "bash" && expands && PLUGIN_DATA_LITERAL.test(folder.raw)) {
    const value = process.env["CLAUDE_PLUGIN_DATA"];
    if (value === undefined || value === "") return cannot(folder.word);
    target = value;
  } else if (unresolvable(target)) return cannot(target);
  if (ambiguousWindowsPath(target) !== null) return cannot(target);
  const root = findRepositoryRoot(cwd);
  const realRoot = realPath(root);
  const [first, second] = starts(cwd, twoStarts);
  const lexical = normalisePath(target, { cwd: first! });
  const readingsOfRoot: [string, string][] = [[lexical, root], [realPath(lexical), realRoot]];
  if (second !== undefined) {
    const after = normalisePath(target, { cwd: second });
    if (after !== lexical) readingsOfRoot.push([after, realRoot], [realPath(after), realRoot]);
  }
  const inside = readingsOfRoot.find(([p, base]) => isInside(base, p));
  if (inside !== undefined) return `sdd ${sub} with a data folder inside the repository (${coded(inside[0])}); give --user-data or a folder outside the repository`;
  return null;
}

/** The words after the CLI prefix up to the first `--`: the CLI's own subcommand and options. */
function subcommandArgs(words: string[]): string[] {
  const all = cliArgs(words);
  const dashdash = all.indexOf("--");
  return dashdash < 0 ? all : all.slice(0, dashdash);
}

/** The reason of each `deny` row, by its first word: rows 12 and 15 of C018-IF-001, "Refusal texts". */
const DENY_REASONS: Readonly<Record<string, string>> = {
  install: "sdd install writes outside .sdd/; P-03 runs it in their own terminal",
  "serena-launch": "sdd serena-launch starts Serena, which agents may not do; the host starts Serena from its own configuration",
};

/**
 * The deny rule of C002-IF-008 §1.2 (C002-REQ-325, C018-REQ-105): `serena-launch` among the words before the first `--` is refused with
 * row 12 wherever it stands, also where the first word names no row; then a row marked `deny` (`install copilot`; a first word
 * `install` selects it whatever follows) is denied in every form, with its own reason. A later word `install` (`sdd lint install`) is
 * no subcommand. Returns the deny reason, or null.
 */
function deniedCommand(words: string[]): string | null {
  const args = subcommandArgs(words);
  if (args.includes("serena-launch")) return DENY_REASONS["serena-launch"]!;
  const row = writingCommand(args);
  return row?.guard === "deny" ? (DENY_REASONS[row.name.split(" ")[0]!] ?? `sdd ${row.name} is denied in every form`) : null;
}

/** Every `--cwd` folder word among `args` (`--cwd <dir>` or `--cwd=<dir>`); null for a `--cwd` without a word. */
function cwdWords(args: string[]): (string | null)[] {
  const found: (string | null)[] = [];
  args.forEach((w, i) => {
    if (w === "--cwd") found.push(args[i + 1] ?? null);
    else if (w.startsWith("--cwd=")) found.push(w.slice("--cwd=".length));
  });
  return found;
}

/**
 * The `--cwd` rule (C018-REQ-101, C018-IF-001 step 5; C002-IF-008 §1.2, C002-REQ-521): every `--cwd` before the first `--` of every
 * subcommand, in turn: row 4 on the word as read (on Windows a word that ambiguousWindowsPath() flags; for a writing subcommand also a
 * `--cwd` without a word and the words of `unresolvable()`); then rows 1 and 2 over every reading from each start; then, for a writing
 * subcommand, row 3 over the lexical and the real reading from each start, the readings from the first start before any from the
 * second ("Starts", "Root"). Returns the deny reason, or null when the command passes.
 */
function cwdViolation(words: string[], cwd: string, twoStarts: boolean): string | null {
  const args = subcommandArgs(words);
  const row = writingCommand(args);
  const writing = row !== null && row.guard === "cwd";
  const name = subcommandName(args);
  const root = findRepositoryRoot(cwd);
  const realRoot = realPath(root);
  const [first, second] = starts(cwd, twoStarts);
  for (const folder of cwdWords(args)) {
    const why = folder === null ? null : ambiguousWindowsPath(folder);
    if (why !== null || (writing && (folder === null || unresolvable(folder)))) return `sdd ${name} with a --cwd the guard cannot resolve (${coded(folder ?? "--cwd")})`;
    if (folder === null) continue;
    const agent = firstInAgentFolder(readings(folder, cwd, twoStarts));
    if (agent !== null)
      return name === "task set"
        ? `sdd task set with --cwd in an agent folder (${coded(agent)}); give the full task ID C<NNN>-T-<nnn> in place of a change folder, or leave --cwd out`
        : `sdd ${name} with --cwd in an agent folder (${coded(agent)}); give --change <NNN> in place of a change folder, or leave --cwd out`;
    if (!writing) continue;
    // Row 3: from the first start the lexical reading against the root as given and the real one against its real path; from the
    // second start only a lexical reading of its own, both its readings against the real path of the root.
    const lexical = normalisePath(folder, { cwd: first! });
    const readingsOfRoot: [string, string][] = [[lexical, root], [realPath(lexical), realRoot]];
    if (second !== undefined) {
      const after = normalisePath(folder, { cwd: second });
      if (after !== lexical) readingsOfRoot.push([after, realRoot], [realPath(after), realRoot]);
    }
    const outside = readingsOfRoot.find(([p, base]) => !isInside(base, p));
    if (outside !== undefined) return `sdd ${name} with --cwd outside the repository (${coded(outside[0])})`;
  }
  return null;
}

/**
 * The subcommand as the lookup of the CLI reads it (C018 "Refusal texts", `<subcommand>`): the first word after the CLI prefix, with the
 * second for a group. The groups are those of the writing-command table, which the guard reads already (`src/cli/run.ts` takes its
 * own from the command table; `template` is the one group without a writing row).
 */
function subcommandName(args: string[]): string {
  const [first = "", second] = args;
  return WRITING_GROUP_NAMES.has(first) && second !== undefined && !second.startsWith("-") ? `${first} ${second}` : first;
}

/** The index in `words` of the data-folder argument of a Serena command (the word `serenaViolation` judges), or -1. */
function serenaFolderIndex(words: string[]): number {
  const args = subcommandArgs(words);
  const sub = args.findIndex((w) => SERENA_COMMANDS.includes(w));
  const at = sub < 0 ? -1 : args.findIndex((w, i) => i !== sub && !w.startsWith("-"));
  return at < 0 ? -1 : at + words.length - cliArgs(words).length;
}

/**
 * True for a path that Git Bash can change on its way to the program (C013-REQ-104; S-09). The list names what is
 * left alone, because Git Bash changes more than a leading `/`: a path from a drive letter on, a plain relative path,
 * and a word that other rules judge (`~`, `$`). Only ASCII letters and digits count here.
 */
function gitBashCanChange(path: string): boolean {
  if (!path.includes("/") || /^[A-Za-z]:[\\/]/.test(path) || /^[~$]/.test(path)) return false;
  return !/^[A-Za-z0-9.]/.test(path) || /[=,;:'"]/.test(path);
}

/**
 * The first path that Git Bash can change, at a place where the guard judges a path; else null (C018-REQ-104, the table of places):
 * the script word, each `--cwd` of every subcommand before the first `--`, the data folder of `serena-config`, the ripwire path word
 * and each ast-grep path word, each taken from the same function as in steps 3 and 5. The ripwire and ast-grep places came first, in
 * C018-T-008, by P-01's decision for C018-TS-147.
 */
function changedPath(words: string[]): string | null {
  const paths = ripwire(words) ? [ripwirePathWord(words)] : astGrep(words) ? astGrepPathWords(words) : [];
  const path = paths.find((p) => p !== null && gitBashCanChange(p));
  if (path !== undefined && path !== null) return path;
  const script = scriptWord(words);
  if (script === null && !bareSdd(words)) return null;
  const args = subcommandArgs(words);
  const folder = serenaFolderIndex(words);
  const places = [script, ...cwdWords(args), folder < 0 ? null : words[folder]!];
  return places.find((p) => p !== null && gitBashCanChange(p)) ?? null;
}

// --- Words that a shell rewrites (C013-REQ-102, C013-REQ-103) -------------------------------------------

/** A form as it was typed, at its index in the text it stands in. */
interface Form {
  at: number;
  text: string;
}

const LETTER = /^[\p{L}\p{M}]/u;
const DIGIT = /^\p{Nd}/u;
/** White space of the spec's Domain notes; `trim()` removes all of it but U+0085. */
const SPACE = /[\s\u0085]/;
/** A control character other than tab and line feed. */
const CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/;

/** The `$` at `i` with the name, number, brace or sign that belongs to it, or null when Bash and zsh leave it alone. */
function dollarForm(s: string, i: number): string | null {
  const rest = s.slice(i + 1);
  const c = rest[0];
  if (c === undefined) return null;
  if (c === "{" || c === "[") {
    const end = rest.indexOf(c === "{" ? "}" : "]");
    return "$" + (end < 0 ? rest : rest.slice(0, end + 1));
  }
  if (DIGIT.test(rest)) return "$" + /^\p{Nd}+/u.exec(rest)![0];
  if (c === "_" || LETTER.test(rest)) return "$" + /^[\p{L}\p{M}\p{Nd}_]+/u.exec(rest)![0];
  return "@*#?-$!+=^~".includes(c) ? "$" + c : null;
}

/**
 * The brace group that opens at `i` outside quotes, when it makes more than one word: a `,` or `..` up to its closing
 * brace. A `}` before the first `,` or `..` closes nothing: Bash reads on, so `{a},b}` is `a}` and `b`.
 */
function braceGroup(s: string, i: number): string | null {
  let depth = 0;
  let splits = false;
  for (let j = i; j < s.length; j++) {
    const c = s[j]!;
    if (c === "\\") j++;
    else if (c === "'") j = s.indexOf("'", j + 1);
    else if (c === '"') {
      for (j++; s[j] !== '"'; j++) if (s[j] === "\\") j++;
    } else if (c === "{") depth++;
    else if (c === "," || (c === "." && s[j + 1] === ".")) splits = true;
    else if (c === "}" && depth > 1) depth--;
    else if (c === "}" && splits) return s.slice(i, j + 1);
  }
  return null;
}

/**
 * The first form of rows 1 to 7 of C013-REQ-102 in a Bash word as typed (its quotes are closed, or the tokeniser
 * had refused the command), or null.
 */
function bashForm(word: string): Form | null {
  if (word[0] === "~" || word[0] === "=" || word[0] === "#") return { at: 0, text: word[0] };
  // In an assignment a `~` is a home folder also directly after the `=` and after each later `:`.
  const assigned = /^[A-Za-z_][A-Za-z0-9_]*\+?=/.exec(word)?.[0].length ?? Infinity;
  for (let i = 0; i < word.length; i++) {
    const c = word[i]!;
    const next = word[i + 1];
    if (c === "\\") i++;
    else if (c === "'") i = word.indexOf("'", i + 1);
    else if (c === '"') {
      for (i++; word[i] !== '"'; i++) {
        if (word[i] === "\\" && /^\r?\n|^\r/.test(word.slice(i + 1))) return { at: i, text: word.slice(i, i + 2) };
        if (word[i] === "\\" && '"\\$`'.includes(word[i + 1]!)) i++;
        else if (word[i] === "$") {
          const text = dollarForm(word, i);
          if (text !== null) return { at: i, text };
        }
      }
    } else if (c === "$") {
      const text = next === "'" || next === '"' ? "$" + next : dollarForm(word, i);
      if (text !== null) return { at: i, text };
    } else if (c === "*" || c === "?" || c === "[") return { at: i, text: c };
    else if (c === "{") {
      const text = braceGroup(word, i);
      if (text !== null) return { at: i, text };
    } else if (c === "~" && (i === assigned || (i > assigned && word[i - 1] === ":"))) return { at: i, text: c };
  }
  return null;
}

/**
 * The first character of the command as it came in that a shell may not read as the guard does: white space at
 * either end that `trim()` takes away and the shell does not (all but `plain`), or a character of `anywhere`.
 * Bash: rows 8 and 9 of C013-REQ-102. PowerShell: rows 14 and 15 of C013-REQ-103.
 */
function hiddenCharacter(command: string, anywhere: RegExp, plain: string): Form | null {
  let start = 0;
  while (start < command.length && SPACE.test(command[start]!)) start++;
  let end = command.length;
  while (end > start && SPACE.test(command[end - 1]!)) end--;
  for (let at = 0; at < command.length; at++) {
    const c = command[at]!;
    if (anywhere.test(c) || ((at < start || at >= end) && !plain.includes(c))) return { at, text: c };
  }
  return null;
}

/** A form for a message of one line: what does not show as its code, cut after 40 characters. */
function shown(form: string): string {
  const cs = [...form];
  const code = (c: string) => (c !== " " && (SPACE.test(c) || CONTROL.test(c)) ? "U+" + c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0") : c);
  return cs.slice(0, 40).map(code).join("") + (cs.length > 40 ? "…" : "");
}

/** C013-REQ-105, row 5, for both shells. */
const hiddenReason = (form: Form) => `the shell may not read \`${shown(form.text)}\` as the guard does; write the command without it`;

/** The reason to deny a Bash command for a form of C013-REQ-102 (C013-REQ-105, rows 5 and 9), or null. */
function bashFormReason(command: string, words: string[], raw: string[], entry: boolean): string | null {
  const hidden = hiddenCharacter(command, CONTROL, " \t\n");
  if (hidden !== null) return hiddenReason(hidden);
  // The two variables that the host sets go by place: the script word, and the data folder that the Serena rule resolved.
  const folder = entry ? serenaFolderIndex(words) : -1;
  for (const [i, word] of raw.entries()) {
    if (entry && ((i === 1 && !bareSdd(words) && PLUGIN_SCRIPT_LITERAL.test(word)) || (i === folder && PLUGIN_DATA_LITERAL.test(word)))) continue;
    const form = bashForm(word);
    if (form !== null) return `the shell does not pass \`${shown(form.text)}\` on as typed; put the whole word in single quotes or, if it holds a ', a backslash before the character`;
  }
  return null;
}

/** Typographic quotation marks, which PowerShell reads as a single or a double quote outside the other kind (rows 7a, 7b). */
const SINGLE_MARK = /[\u2018\u2019\u201a\u201b]/;
const DOUBLE_MARK = /[\u201c\u201d\u201e]/;
/** A `$` that PowerShell replaces inside double quotes, with its name (row 1). */
const PS_DOLLAR = /^\$(?:\{[^}]*\}?|\p{Nd}+|[\p{L}\p{M}_][\p{L}\p{M}\p{Nd}_]*|[:$?^])/u;
/** What PowerShell hands on as it stands outside quotes; every other character is a form, known or not (row 2). */
const PS_PLAIN = /^[\p{L}\p{M}\p{Nd}\-_./\\:=+!%^~#@]/u;

/** A form in a PowerShell word: the row of C013-REQ-105 that its reason comes from, its place, and the text to show. */
interface PowerShellForm extends Form {
  row: 4 | 6 | 7 | 8;
}

/**
 * The forms of C013-REQ-103 in one PowerShell word: `raw` as typed, `word` as read. `bare`: the first word of the command
 * is `sdd`, so a start file runs that can be a `.cmd` or a `.ps1` file (rows 11, 13 and 16).
 */
function powershellForms(raw: string, word: string, bare: boolean): PowerShellForm[] {
  const found: PowerShellForm[] = [];
  const marked = SINGLE_MARK.test(word);
  // Rows 1 to 6 and 7b: single quotes keep the word; with a mark of row 7a only double quotes do (rows 8 and 7 of C013-REQ-105).
  const quote = (at: number, text: string) => found.push({ row: marked ? 7 : 8, at, text });
  const blank = /[ \t]/.test(word);

  // Forms of the word as a whole.
  if (word === "") found.push({ row: 4, at: 0, text: raw });
  if (word === "--%") found.push({ row: 4, at: 0, text: word });
  if (word.endsWith("\\") && SPACE.test(word)) found.push({ row: 4, at: raw.length, text: "\\" });
  if (marked && (DOUBLE_MARK.test(word) || word.includes("`") || /\$\(/.test(word) || [...word.matchAll(/\$/g)].some((m) => PS_DOLLAR.test(word.slice(m.index)))))
    found.push({ row: 4, at: raw.search(SINGLE_MARK), text: SINGLE_MARK.exec(word)![0] });
  if (bare && !blank && /^~(?:$|[/\\])/.test(word)) found.push({ row: 6, at: 0, text: "~" });
  if (/^[~#@]/.test(raw)) quote(0, raw[0]!);
  // A form of the record (docs/spikes/S-09-shell-words.md, list C): a word ends at a `.` that stands at its start directly before a quote.
  if (/^\.['"]/.test(raw)) quote(0, raw.slice(0, 2));
  if (raw === "--" || raw.startsWith("--%")) quote(0, raw);
  else if (/^-(?!-)/.test(raw) && !/^-[\p{L}\p{M}\p{Nd}]*$/u.test(raw)) quote(0, raw);

  // Forms at a place of the word.
  let quoted: "'" | '"' | null = null;
  let parts = 0;
  for (let i = 0; i < raw.length; ) {
    const c = String.fromCodePoint(raw.codePointAt(i)!);
    const next = raw[i + c.length];
    if (quoted === null && (c === "'" || c === '"')) quoted = c;
    else if (c === quoted && next === c) {
      // A doubled quote inside its own kind of quotes is one quote of the text; a `"` there is row 8.
      if (c === '"') found.push({ row: 4, at: i, text: c });
      i++;
    } else if (c === quoted) {
      quoted = null;
      // Row 6: a word that begins with a quote ends at the closing quote.
      if (parts++ === 0 && /^['"]/.test(raw) && next !== undefined) quote(i, c + String.fromCodePoint(raw.codePointAt(i + 1)!));
    } else {
      if (c === '"') found.push({ row: 4, at: i, text: c });
      if (quoted !== '"' && SINGLE_MARK.test(c)) found.push({ row: 7, at: i, text: c });
      else if (quoted !== "'" && DOUBLE_MARK.test(c)) quote(i, c);
      else if (quoted === '"' && c === "$" && PS_DOLLAR.test(raw.slice(i))) quote(i, PS_DOLLAR.exec(raw.slice(i))![0]);
      else if (quoted === null && !PS_PLAIN.test(c)) quote(i, c === "$" ? (PS_DOLLAR.exec(raw.slice(i))?.[0] ?? c) : c);
      if (bare && !blank && /[&|<>^]/.test(c)) found.push({ row: 6, at: i, text: c });
      if (bare && quoted !== null && (CONTROL.test(c) || c === "\n") && c !== "\u0000") found.push({ row: 6, at: i, text: c });
    }
    i += c.length;
  }
  return found;
}

/** The reason to deny a PowerShell command for a form of C013-REQ-103 (C013-REQ-105, rows 4 to 8), or null. */
function powershellFormReason(command: string, words: string[], raw: string[], caller: BashOptions["caller"]): string | null {
  const bare = bareSdd(words);
  const found: PowerShellForm[] = [];
  let at = 0;
  for (const [i, typed] of raw.entries()) {
    // The words stand in the command in their order, with white space only between them.
    at = command.indexOf(typed, at);
    for (const f of powershellForms(typed, words[i]!, bare)) found.push({ ...f, at: at + f.at });
    at += typed.length;
  }
  // Row 12: a `.cmd` start file looks for a `%` in the whole command line, in quotes or not.
  const percent = bare ? command.indexOf("%") : -1;
  const second = percent < 0 ? -1 : command.indexOf("%", percent + 1);
  if (second >= 0) found.push({ row: 6, at: percent, text: command.slice(percent, second + 1) });
  const firstOf = (row: PowerShellForm["row"]) => found.filter((f) => f.row === row).sort((a, b) => a.at - b.at)[0];

  const lost = firstOf(4);
  if (lost !== undefined) {
    const way = caller === "claude-hook" ? ", or give it as it stands to the Bash tool, where this session has it" : "";
    return `PowerShell has no spelling that passes \`${shown(lost.text)}\` on unchanged in this command; write the text without it${way}`;
  }
  const hidden = hiddenCharacter(command, /\u0000/, " \t\r\n");
  if (hidden !== null) return hiddenReason(hidden);
  const start = firstOf(6);
  if (start !== undefined) return `the start file of \`sdd\` can change \`${shown(start.text)}\`; type \`node <path>/sdd.mjs …\` in place of \`sdd …\`, or write the text without it`;
  const double = firstOf(7);
  if (double !== undefined) return `the shell does not pass \`${shown(double.text)}\` on as typed; put the whole word in double quotes`;
  const single = firstOf(8);
  if (single !== undefined) return `the shell does not pass \`${shown(single.text)}\` on as typed; put the whole word in single quotes, with each ' in it doubled`;
  return null;
}

// Exact word count: `node --version --eval=x` (BG-166) and `node -v -e x` (BG-160) stay denied.
export const VERSION_PROBES: readonly (readonly string[])[] = [["node", "-v"], ["node", "--version"], ["git", "--version"], ["claude", "--version"], ["serena", "--version"], ["ast-grep", "--version"], ["uv", "--version"]];
function versionProbe(words: string[]): boolean {
  return VERSION_PROBES.some((p) => p.length === words.length && exe(words[0], p[0]!) && words[1] === p[1]);
}

export const RIPWIRE_VALUE_VERBS: readonly string[] = ["--for", "--pack-task", "--callers", "--uses", "--impact", "--expand"];
export const RIPWIRE_FLAG_VERBS: readonly string[] = ["--test-gate", "--situ", "--hotspots", "--quality-panel", "--quality-delta", "--pack-signatures", "--doctor", "--help-task", "--version"];
/**
 * The map bound of the bounded default map (C001-IF-07 §3.1 rule 2; C002-IF-001 §6.3 ripwire rules, defect
 * D-024): the one bound that admits `ripwire [<path>] --max-tokens=N` without a verb. Exported beside the
 * two verb lists so that the OpenCode generator's `bashRules()` reads it instead of copying it (C002-CON-06).
 */
export const RIPWIRE_MAP_BOUND = "--max-tokens";
const RIPWIRE_BOUNDS = ["--token-budget", RIPWIRE_MAP_BOUND, "--limit", "--offset", "--top-k"];

/**
 * The two ripwire forms of C001-IF-07 §3.1 (defect D-012; flags per C001-IF-14 §2), words in any order:
 * - verb form: `ripwire [<path>] <one read verb> [bounds] [--json]`, where a verb is a value verb
 *   `--<verb>=<v>` (including `--test-gate=<file>`) or a flag verb (including bare `--test-gate`);
 * - default-map form: `ripwire [<path>] --max-tokens=N [bounds] [--json]`, no verb; `--max-tokens=N`
 *   (`RIPWIRE_MAP_BOUND`) is the only map bound, so `--token-budget=N` alone does not admit it.
 * A bound needs `=N` with digits only. At most one path word. A word that fits no class denies (fail closed).
 * The guard reads the file system for the path word: it must name an existing file or folder inside the repository root and in no
 * agent folder, as written, after links are resolved, and with each link resolved before the `..` that follows it (C018-REQ-103;
 * `ripwirePathReason()`). The guard need not tell a file from a folder, since both pass. `ripwire --test-gate src/a.ts` holds one path
 * word, the file, and the flag verb `--test-gate`, so the verb form allows it where that file exists.
 */
function ripwire(words: string[]): boolean {
  if (!exe(words[0], "ripwire")) return false;
  let verbs = 0;
  let paths = 0;
  let mapBounds = 0;
  for (const w of words.slice(1)) {
    const eq = w.indexOf("=");
    const name = eq < 0 ? w : w.slice(0, eq);
    const value = eq < 0 ? undefined : w.slice(eq + 1);
    // `--test-gate=<file>` is a value verb here only; the exported lists stay as CHG-002 reads them.
    if ((RIPWIRE_VALUE_VERBS.includes(name) || name === "--test-gate") && value) verbs++;
    else if (RIPWIRE_FLAG_VERBS.includes(w)) verbs++;
    else if (name === RIPWIRE_MAP_BOUND && num(value)) mapBounds++;
    else if (RIPWIRE_BOUNDS.includes(name) && num(value)) continue;
    else if (w === "--json") continue;
    else if (!w.startsWith("-") && w !== "") paths++;
    else return false;
  }
  return paths <= 1 && (verbs === 1 || (verbs === 0 && mapBounds >= 1));
}

/** The ast-grep entry: its subcommand and the pattern option it needs (long form first). */
export const AST_GREP_RUN = { subcommand: "run", pattern: ["--pattern", "-p"] } as const;

/**
 * The ripwire path word (C018-REQ-103, "Path words"; C001-IF-07 §3.1): the one word that is not empty and does not start with `-`; the
 * value of an option such as `--test-gate=<file>` is none. Null without one. The one function for this word, so that the checks of
 * steps 2 and 3 cannot come to differ.
 */
function ripwirePathWord(words: string[]): string | null {
  return words.slice(1).find((w) => w !== "" && !w.startsWith("-")) ?? null;
}

/** Options of ast-grep that take the next word as their value (C018-REQ-103, "Path words"). */
const AST_GREP_VALUE_OPTIONS: readonly string[] = [...AST_GREP_RUN.pattern, "--lang", "-l"];

/**
 * The ast-grep path words (C018-REQ-103, "Path words"; E-84): each word after `ast-grep run` that is no option and no value of
 * `--pattern`, `-p`, `--lang` or `-l`. The one function for these words, as `ripwirePathWord()` is for ripwire.
 */
function astGrepPathWords(words: string[]): string[] {
  const out: string[] = [];
  for (let i = 2; i < words.length; i++) {
    const w = words[i]!;
    if (AST_GREP_VALUE_OPTIONS.includes(w)) i++;
    else if (!w.startsWith("-")) out.push(w);
  }
  return out;
}

/**
 * A web address (C018-REQ-103, "Path words"), told from the word alone: a scheme of two or more characters before `://`; a word that
 * starts with `git@`; or a word with a `:` whose text before the first `:` has two or more characters and holds no `/` (the ssh form
 * without a scheme). A drive letter, as in `C:/repo`, is one character, so it makes no web address.
 */
function webAddress(word: string): boolean {
  const colon = word.indexOf(":");
  return /^[A-Za-z][A-Za-z0-9+.-]+:\/\//.test(word) || word.startsWith("git@") || (colon >= 2 && !word.slice(0, colon).includes("/"));
}

/**
 * Rows 6 to 10 of C018-IF-001 for the ripwire path word, in this order, or null: a web address (from the word alone, before the file
 * system is read); a word the guard cannot resolve; a reading in an agent folder; a reading outside the repository root (lexical
 * against the root as written, real and physical against its real path; every reading before row 10); a word that names nothing (its
 * real reading does not exist, or the walk met a missing name or an entry that it cannot resolve).
 */
function ripwirePathReason(words: string[], cwd: string): string | null {
  const word = ripwirePathWord(words);
  if (word === null) return null;
  const w = coded(word);
  if (webAddress(word)) return `ripwire path ${w} is a web address; give a file or folder of the repository`;
  const why = ambiguousWindowsPath(word);
  if (why !== null) return `ripwire path ${w} is ambiguous (${why})`;
  const r = readings(word, cwd, false);
  const agent = firstInAgentFolder(r);
  if (agent !== null) return `ripwire path ${w} lies in an agent folder (${coded(agent)}); give a file or folder of the repository outside .sdd/ and .claude/agent-memory/`;
  const root = findRepositoryRoot(cwd);
  const realRoot = realPath(root);
  const outside = ([[r.lexical[0]!, root], [r.real[0]!, realRoot], [r.physical.path, realRoot]] as const).find(([p, base]) => !isInside(base, p));
  if (outside !== undefined) return `ripwire path ${w} lies outside the repository (${coded(outside[0])}); give a file or folder inside the repository`;
  const gone = !existsSync(r.real[0]!) ? r.real[0]! : (r.physical.missing ?? r.physical.unresolved);
  if (gone !== null) return `ripwire path ${w} names no existing file or folder (${coded(gone)}); give one that exists in the repository`;
  return null;
}

/** Rows 7 and 11 of C018-IF-001 for each ast-grep path word in turn, or null. */
function astGrepPathReason(words: string[], cwd: string): string | null {
  for (const word of astGrepPathWords(words)) {
    const w = coded(word);
    const why = ambiguousWindowsPath(word);
    if (why !== null) return `ast-grep path ${w} is ambiguous (${why})`;
    const agent = firstInAgentFolder(readings(word, cwd, false));
    if (agent !== null) return `ast-grep path ${w} lies in an agent folder (${coded(agent)}); search folders of the repository outside .sdd/ and .claude/agent-memory/`;
  }
  return null;
}

/** `ast-grep run --pattern <p> [--lang <l>] [<paths>] [--json]`; rewriting flags are not on the list. Its path words lie in no agent folder (C018-REQ-103; `astGrepPathReason()`). */
function astGrep(words: string[]): boolean {
  if (!exe(words[0], "ast-grep") || words[1] !== AST_GREP_RUN.subcommand) return false;
  let pattern = 0;
  for (let i = 2; i < words.length; i++) {
    const w = words[i]!;
    if ((AST_GREP_RUN.pattern as readonly string[]).includes(w)) {
      if (words[i + 1] === undefined) return false;
      pattern++;
      i++;
    } else if (w.startsWith("--pattern=")) pattern++;
    else if (w === "--lang" || w === "-l") {
      if (words[i + 1] === undefined || words[i + 1]!.startsWith("-")) return false;
      i++;
    } else if (w.startsWith("--lang=")) continue;
    else if (w === "--json" || /^--json=(pretty|stream|compact)$/.test(w)) continue;
    else if (w.startsWith("-")) return false;
  }
  return pattern === 1;
}

export const GIT_READ: readonly string[] = ["log", "show", "diff", "blame", "ls-files", "rev-parse", "status", "grep"];
/**
 * Git options that write files or run a pager or external command (C013-REQ-101): the one list of them.
 * How a word is compared with them is `refusedGitWord()`; `prefix` only says how the generator of the
 * OpenCode rules writes the pattern (C013-IF-001, "Git words").
 */
export const GIT_OUTPUT_OPTIONS: readonly { readonly option: string; readonly prefix: boolean }[] = [
  { option: "-o", prefix: false },
  { option: "--output", prefix: true },
  { option: "-O", prefix: true },
  { option: "--open-files-in-pager", prefix: true },
  { option: "--ext-diff", prefix: false },
];
const GIT_OUTPUT_LONG = GIT_OUTPUT_OPTIONS.map((o) => o.option).filter((o) => o.startsWith("--"));

/**
 * True for a word after the read verb that can be one of GIT_OUTPUT_OPTIONS in any spelling (C013-REQ-101).
 * Every word counts, also after a path and after `--`. Short names of long options are refused for every
 * verb, because git versions differ in which verbs take them.
 */
function refusedGitWord(verb: string, word: string): boolean {
  if (word.startsWith("--")) {
    if (word === "--") return false;
    const name = word.split("=", 1)[0]!;
    return GIT_OUTPUT_LONG.some((o) => o.startsWith(name) || name.startsWith(o));
  }
  if (word === "-o") return true;
  // `git grep` joins short options: -O<pager> can stand behind others, but not behind one that takes the rest as its value.
  return verb === "grep" ? /^-[^ABCefmO]*O/.test(word) : word.startsWith("-O");
}

/** `git <read verb> …` without output files or pager/external commands. */
function gitRead(words: string[]): boolean {
  if (!exe(words[0], "git") || !GIT_READ.includes(words[1] ?? "")) return false;
  return words.slice(2).every((w) => !refusedGitWord(words[1]!, w));
}

/**
 * The canonical spelling of each pipe-only entry (`N` stands for a number), as the allow summary names
 * them; `pipeOnly` also accepts the other spellings its comment lists.
 */
export const PIPE_ONLY_FORMS: readonly (readonly string[])[] = [["head", "-n", "N"], ["tail", "-n", "N"], ["wc", "-l"], ["sort"], ["uniq"]];

/** Pipe-only entries: `head -n N`, `tail -n N` (also `-N`, `-nN`), `wc -l`, `sort`, `uniq`. */
function pipeOnly(words: string[]): boolean {
  const [cmd, ...args] = words;
  if (cmd === "head" || cmd === "tail") {
    if (args.length === 0) return true;
    if (args.length === 1) return /^-n?\d+$/.test(args[0]!);
    return args.length === 2 && args[0] === "-n" && num(args[1]);
  }
  if (cmd === "wc") return args.length === 1 && args[0] === "-l";
  if (cmd === "sort") return args.every((a) => ["-r", "-n", "-u", "-f"].includes(a));
  if (cmd === "uniq") return args.every((a) => ["-c", "-d", "-u"].includes(a));
  return false;
}

function deny(rule: string, tool: string, cmd: string, reason: string): BashDecision {
  const shown = cmd.length > 200 ? cmd.slice(0, 200) + "…" : cmd;
  return { allow: false, message: `${rule}: ${tool} on ${JSON.stringify(shown)} denied — ${reason}. Allowed: ${ALLOWED}.` };
}

export interface BashOptions {
  /** True (default): a shell of the host runs the command. False: the caller starts the words as read. */
  expands?: boolean;
  /** Whether Git Bash runs the Bash commands (default: on Windows). No caller passes it; a test asks for either answer. */
  windows?: boolean;
  /** Who asks (C013-IF-001): only the Claude Code hook names the Bash tool as a way out. */
  caller?: "claude-hook";
}

export function decideBash(input: HookInput | null, options: BashOptions = {}): BashDecision {
  if (input === null) return deny(RULE_ALLOWLIST, "tool call", "", "the hook input is not a JSON object");
  if (!isArchitectAgent(input)) return { allow: true };
  const tool = input.tool_name;
  if (tool !== "Bash" && tool !== "PowerShell") return { allow: true };
  const cmd = input.tool_input?.["command"];
  if (typeof cmd !== "string" || cmd.trim() === "") return deny(RULE_ALLOWLIST, tool, "", "the tool input has no command");
  const cwd = typeof input.cwd === "string" && input.cwd !== "" ? input.cwd : null;
  if (cwd === null) return deny(RULE_ALLOWLIST, tool, cmd, "the hook input has no cwd");
  const dialect = dialectOf(tool);
  const t = tokenise(cmd.trim(), dialect);
  if ("error" in t) return deny(RULE_COMPOUND, tool, cmd, t.error);
  const [first, ...rest] = t.segments;
  const bad = rest.find((s) => !pipeOnly(s.words));
  const shell = options.expands !== false;
  if (dialect === "bash" && shell && (options.windows ?? IS_WINDOWS) && bad === undefined) {
    const path = changedPath(first!.words);
    if (path !== null) return deny(RULE_ALLOWLIST, tool, cmd, `the shell can change the path \`${shown(path)}\` at a "/"; type it from its drive letter on: C:/…`);
  }
  const literal = dialect === "bash" || !shell;
  // The second start, the session folder after links, where the guard does not decide as on Windows (C018-IF-001, "Starts").
  const twoStarts = !(options.windows ?? IS_WINDOWS);
  // C018-REQ-102, first in step 3: in a session folder in an agent folder only the `node` form passes, with a workspace root found
  // from each start and in no agent folder; a later pipe-only entry is left to step 4.
  if (firstInAgentFolder(readings(cwd, cwd, false)) !== null) {
    const node = scriptWord(first!.words) !== null && sddCli(first!.words, first!.raw, cwd, literal, twoStarts) && workspaceRootsOutside(first!.words, cwd, twoStarts);
    if (!node)
      return deny(rest.length > 0 ? RULE_COMPOUND : RULE_ALLOWLIST, tool, cmd, `the session folder (${coded(normalisePath(cwd))}) lies in an agent folder, where only node <path>/sdd.mjs … with a workspace outside agent folders passes; start the session in the root of the repository`);
  }
  const entry = sddEntry(first!.words, first!.raw, cwd, literal, twoStarts);
  const allowed = dialect === "powershell" ? entry || versionProbe(first!.words) : entry || versionProbe(first!.words) || ripwire(first!.words) || astGrep(first!.words) || gitRead(first!.words);
  if (!allowed) {
    const reason = pipeOnly(first!.words) && rest.length === 0 ? `${first!.words[0]} is allowed only after |` : `${first!.words[0]} … is not on the allowlist`;
    return deny(rest.length > 0 ? RULE_COMPOUND : RULE_ALLOWLIST, tool, cmd, reason);
  }
  // Step 3, the entries narrowed (C018-REQ-103): the ripwire path word (rows 6 to 10), then each ast-grep path word (rows 7 and 11).
  if (dialect === "bash") {
    const path = ripwire(first!.words) ? ripwirePathReason(first!.words, cwd) : astGrep(first!.words) ? astGrepPathReason(first!.words, cwd) : null;
    if (path !== null) return deny(rest.length > 0 ? RULE_COMPOUND : RULE_ALLOWLIST, tool, cmd, path);
  }
  if (bad) return deny(RULE_COMPOUND, tool, cmd, `piped segment "${bad.words.join(" ")}" is not a pipe-only entry`);
  if (entry) {
    const violation = deniedCommand(first!.words) ?? serenaViolation(first!.words, first!.raw, cwd, dialect, shell, twoStarts) ?? cwdViolation(first!.words, cwd, twoStarts);
    if (violation !== null) return deny(RULE_ALLOWLIST, tool, cmd, violation);
  }
  if (shell) {
    const rewritten = dialect === "bash" ? bashFormReason(cmd, first!.words, first!.raw, entry) : powershellFormReason(cmd, first!.words, first!.raw, options.caller);
    if (rewritten !== null) return deny(RULE_ALLOWLIST, tool, cmd, rewritten);
  }
  return { allow: true };
}
