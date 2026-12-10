---
id: "C010-IF-011"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: hook protocol
---
# C010-IF-011 — Guards: allowlist, pull request view, state log, review files, free text, messages

Delta to C001-IF-07 §3 and §4, C002-IF-008 §1 and §5, C004-IF-006 §1.2 and C002-IF-001 §6.3; CHG-013 comes first (§1). Provider:
C010-COMP-012; callers: C010-COMP-013; generated rules: C010-COMP-014. What the rows admit is stated in the tables of C010-REQ-501, C010-REQ-502 and
C010-REQ-506; this contract gives the rules that a program needs to decide them. When a rule does not decide a word, the guard
denies the command. `tokenise()` and GUARD-BASH-002 stay as they are.

## §1 Allowlist rows changed

**git.** The entry takes one of these shapes; `<read verb>` is a verb of `GIT_READ`, which stays:

1. `git <read verb> <words>`, as before: the read verb is the second word, so no global option of git is taken, `-C <folder>` included.
2. `git tag`, `git tag --list [<pattern>]`, `git tag -l [<pattern>]`, the pattern being one word that does not start with `-`.
3. `git branch` with any number of the words `-a`, `-r`, `-v`, `-vv`, `--show-current`.

**Words that shape 1 refuses**, wherever they stand, the word `--` alone excepted. CHG-013 delivers this list for the spellings that git
accepts; CHG-010 adds only that `-o` and `--only-matching` pass for `git grep`, and takes the form that CHG-013 gave the list:

- a long option whose name (the word up to `=`) is the beginning of, or begins with, `--output`, `--open-files-in-pager` or `--ext-diff`, since git
  accepts an abbreviated name. `--only-matching`, `--oneline` and `--extended-regexp` are neither;
- for `git grep`, a word with one leading `-` whose letters hold an `O` before the first letter that takes a value (`A`, `B`, `C`, `e`, `f`, `m`);
- for every other read verb, the word `-o` and a word that starts with `-O`, as before.

**Version probes.** Two lists of exact words, each a list of its own in the code: `VERSION_PROBES` for every caller gains the probes that
C010-REQ-501 names for every caller; `HOOK_VERSION_PROBES` holds those for hook callers only. Both hold for Bash and PowerShell.

### §1.2 Writing sdd subcommands

Rows added to the union of C002-IF-008 §1.2 and C004-IF-006 §1.2; the test that compares them with `WRITING_COMMANDS` reads this
table too. `now` gets no row.

| Subcommand | Writes | Bash guard decision |
|---|---|---|
| `review register`, `item set`, `decision add` | `state-log.jsonl`, `state-log.head` and `state-overview.md` of the change, and `state-log.lock` during the call | allow; `--cwd` as below (C002-IF-008 §1.2) |
| `defect update` | `change.md` of the change, `.sdd/registry.json`, the status block of `.sdd/SDD.md` | allow; `--cwd` as below (C002-IF-008 §1.2) |
| `gate constitution` | `.sdd/_constitution/constitution.md` | allow; `--cwd` as below (C002-IF-008 §1.2) |
| `commit` | a git commit of the named files below `.sdd/`; no file of the working tree | allow; `--cwd` as below (C002-IF-008 §1.2) |

Rows that keep their decision and write more: `gate approve`, `gate record`, `change revise` and `change stop` also write the state log
and its page; every command that reads a text file may write `.sdd/_texts/.gitignore` (C010-IF-009 §3).

## §2 Pull request view

One exported list, `PULL_REQUEST_VIEW`, read by `decideBash()` only. Each row has a caller mark of its own:

| Field | Value | Meaning |
|---|---|---|
| `words` | for example `gh`, `pr`, `view` | the first three words, exactly; `gh` as other executables are matched |
| `number` | `none`, `optional`, `required` | whether the next word may or must be a number: digits only |
| `options` | per option `flag`, `digits`, `fields` or a list of words | what follows: nothing; one word of digits; one word of letters and commas with at least one letter; one of the listed words. Each option at most once, its value as the next word, never joined by `=` |
| `callers` | `claude-hook` | the callers of §6 that get the row |
| `agents` | `sdd-conductor` | the agent types, without `architect:`, that get the row |
| `dialects` | `bash` | the dialects that get the row |

The rows are those of C010-REQ-502; each carries the three marks above. A pipe to a pipe-only entry stays possible, as after every
allowed command. Output of the view is data (C010-CON-08).

## §3 Path guard

Two rules follow the folder rule. Both judge the lexical, the real and the physical reading of the target and compare without regard to
letter case on every platform. `<change folder>` is `.sdd/<NNN>-<slug>` or `.sdd/_archive/<NNN>-<slug>`, whether the folder or the file
exists or not.

1. **State log,** for every caller of `decidePath()`: denied when one reading is exactly `<change folder>/state-log.jsonl`,
   `<change folder>/state-log.head` or `<change folder>/state-log.lock`. A file of one of these names in a deeper folder, and any other
   name that begins with `state-log`, such as `10-spec/50-interfaces/state-log.md` or `.sdd/_texts/010-state-log.txt`, is not concerned.
2. **Review files,** for a call whose agent type the host gives: denied when one reading lies below `<change folder>/reviews/` and the agent is
   not `sdd-critic`. The hook of Claude Code gives the type of every Architect agent, the conductor included; the Copilot guard hook gives
   that of a subagent. The sdd MCP server passes one fixed identity for all agents, so it tells the core that the agent is not known, and
   this rule does not hold there.

```text
GUARD-PATH-001: Write on <target> denied — only the sdd CLI writes this file (state log); use sdd review register, sdd item set or sdd decision add. Allowed: files under .sdd/ …
GUARD-PATH-001: Write on <target> denied — only the critic writes review files; dispatch sdd-critic for a review. Allowed: files under .sdd/ …
```

The overview page, the approval records and the ID ledger are not closed (scope, section 2).

## §4 Free text that the shell could alter

For a command of the sdd CLI entry from an Architect agent, when the caller starts it in a shell (§6):

1. **Where the text is.** From `src/cli/text-options.ts` (C010-IF-009 §4) the guard takes the options of the subcommand that take free text; the text
   is the word after such an option, or the part after `=` in one word; for `change new` it is also the positional title.
2. **Judged** is this raw word alone, with its quotes and escapes, by the table of C010-REQ-506 for the dialect of the call. `--%` is looked for
   in the whole command, since PowerShell stops parsing there. The row on a leading `/` holds on Windows and reads the text after quotes
   and escapes are removed.
3. **Denied** with GUARD-BASH-001 and the reason of §5. The value of a `-file` option is a path and is not judged.

## §5 Refusal message

The form of C001-IF-07 §4 stays. The reason names the word, option or character (C010-REQ-505):

| Case | Reason |
|---|---|
| no entry has the first word, or none for this caller | `<word> … is not on the allowlist` (as before) |
| an entry has the first words, and a later word fits none of its shapes | `"<word>" is not allowed after "<words before it>"`, for the first such word |
| a word is missing | `"<words>" needs <what>`, for example a run number |
| free text (§4) | `the text of --note holds <form>, which the shell can alter; write it to a file below .sdd/_texts/ and give it with --note-file <path>` |
| compound command | as before, with the character or the piped command named |
| the sdd CLI rules of C002-IF-008 §1.1 and §1.2 | as before |

**Allowed: part**, in place of the text of C002-IF-008 §1. For the sdd MCP server:

```text
sdd … or node <path>/sdd.mjs … (not install; serena-config and serena-launch only with --user-data or a data folder outside the repository; --cwd of a writing subcommand only with a folder inside the repository), ripwire read verbs or the bounded default map, ast-grep run --pattern, git log|show|diff|blame|ls-files|rev-parse|status|grep, git tag [--list [<pattern>]], git branch [-a|-r|-v|-vv|--show-current], version probes (node -v, node --version, git --version, claude --version, serena --version, ast-grep --version, uv --version, npm --version, python --version, python3 --version, java --version, dotnet --version); head -n N, tail -n N, wc -l, sort, uniq only after |
```

For the two hook callers `, cargo --version, rustc --version, go version` follows `dotnet --version` inside the parentheses. For a Bash command of
the conductor on the Claude Code hook, `, gh pr list|view|checks and gh run list|view with the options of the pull request view` follows the
closing parenthesis of the version probes.

## §6 Callers

`decideBash()` takes `caller`, beside `expands`, which stays:

| `caller` | Passed by | Starts the command | Pull request view | `HOOK_VERSION_PROBES` | §4 |
|---|---|---|---|---|---|
| `claude-hook` | `sdd guard-bash` | the host's shell | yes, for the conductor in Bash | yes | yes |
| `copilot-hook` | `sdd hook guard --host copilot` | the host's shell | no | yes | yes |
| `mcp-server` | `run_command` of the sdd MCP server | the server itself, without a shell | no | no | no |
| not given | — | unknown | no | no | yes |

A caller that forgets its name therefore gets less, never more. On Copilot in the mode `sdd-mcp-server` the hook lets an Architect agent's call
pass without the guard core, as before (C002-IF-008 §2 rule 4).

## §7 OpenCode permission rules

The generated package uses the mode `sdd-mcp-server` (C002-IF-001 §5), where both guard cores decide every call, §3 included. The rules of the
mode `native-permissions` change as follows, and the table in `targets/opencode.json` with them (ERR-GEN-004):

- `edit`: three rules with `deny` after `.sdd/*`, because the last matching rule wins: `.sdd/*/state-log.jsonl`, `.sdd/*/state-log.head` and
  `.sdd/*/state-log.lock`. A `*` also matches `/`, so they hold below `_archive/` too.
- `bash`: the added entries of `VERSION_PROBES` as exact patterns; `git tag`, `git tag --list`, `git tag -l`, `git branch` and each single option of
  shape 3 as exact patterns. Nothing is generated from `HOOK_VERSION_PROBES` or `PULL_REQUEST_VIEW`.

| Guard rule that a glob cannot follow | Effect on OpenCode in that mode |
|---|---|
| `git tag --list <pattern>`; several options of `git branch`; `git grep -o` beside the denied `git * -o *`; a file with a name of the state log in a deeper folder (§3) | false deny |
| abbreviated and joined git options (§1) | false allow |
| free text that the shell could alter (§4) | false allow |
| the state log by another letter case, a short name or a link (§3); a review file written by another agent than the critic, since the edit rules are the same for every agent | false allow |

These rows join `GLOB_GAPS`; as before, one gap is enough to select the mode `sdd-mcp-server`.
