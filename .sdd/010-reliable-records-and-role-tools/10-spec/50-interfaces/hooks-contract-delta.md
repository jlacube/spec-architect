---
id: "C010-IF-011"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: hook protocol
---
# C010-IF-011 — Guards: allowlist, pull request view, state log, review files, free text, messages

Delta to C013-IF-001, the base for the bash guard, as C018-IF-001 changes it, and to C001-IF-07 §3 and §4, C002-IF-008 §1 and §5,
C004-IF-006 §1.2 and C002-IF-001 §6.3. "Step n" is a row of the table "Order of the checks" in C013-IF-001, as C018-IF-001 changes it; the
refusal texts of CHG-018 are the table "Refusal texts" of its spec (`../../../_archive/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/spec.md`).
*Revised 2026-12-14 (D-002, D-003): CHG-018 is archived and its contract comes before this delta; §1.2 and §5 name what changes with it.*
Provider: C010-COMP-012; callers: C010-COMP-013; generated rules:
C010-COMP-014. What the rows admit or refuse is stated in the tables of C010-REQ-501, C010-REQ-502 and C010-REQ-506; this contract gives the
rules that a program needs to decide them. When a rule does not decide a word, the guard denies the command. `tokenise()` and the cases of
GUARD-BASH-002 stay as they are.

## §1 Allowlist rows changed

**git.** The entry takes one of these shapes; `<read verb>` is a verb of `GIT_READ`, which stays:

1. `git <read verb> <words>`, as before: the read verb is the second word, so no global option of git is taken, `-C <folder>` included.
2. `git tag`, `git tag --list [<pattern>]`, `git tag -l [<pattern>]`, the pattern being one word that does not start with `-`.
3. `git branch` with any number of the words `-a`, `-r`, `-v`, `-vv`, `--show-current`.

**Words that shape 1 refuses** are those of C013-REQ-101, compared as C013-IF-001, "Git words", says. CHG-010 lifts one row for one verb: row 4, the
word `-o`, does not hold for `git grep`. Its row 2 goes on there, so `-onOvim` stays refused. The lift stands in the function that compares a word
with the list; `GIT_OUTPUT_OPTIONS` keeps its entries, and the generated rules that come from it do not change (§7).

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

*Revised 2026-12-14 (D-003).* "`--cwd` as below" is the rule of C002-IF-008 §1.2 as C018-IF-001 ("Contract texts that change") changes it:
every `--cwd` before the first `--` gets the test for an agent folder, with rows 1 to 4 of the refusal texts of CHG-018 (C018-REQ-101).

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

For a command of the sdd CLI entry from an Architect agent. The forms are those of C013-REQ-102 and C013-REQ-103, which step 6 refuses in every word.
This check runs before it, for the free text alone: its reason names the file form, and it also refuses the text of row 3 of C010-REQ-506.

1. **Where the text is.** From `src/cli/text-options.ts` (C010-IF-009 §4) the guard takes the options of the subcommand that take free text; the text
   is the word after such an option, or the part after `=` in one word; for `change new` it is also the positional title.
2. **Judged** is this text alone, as typed, by the table of C010-REQ-506 for the dialect of the call. This check and step 6 take the forms from one
   function, so a form that joins a table of CHG-013 counts here too. A form counts when all of it lies in the text. What C013-REQ-102 and
   C013-REQ-103 say of the start of a word means the word of the command: in `--note=~/x` the `~` is no form. Row 3 reads the text once its quotes
   and escapes are taken away; in `--note=/etc` the text is `/etc`.
3. **Place.** Directly before step 6 and after step 5; the steps keep their numbers. What steps 1 to 5 refuse keeps its number and its reason.
4. **When it runs.** When `expands` is true; row 3 only when `windows` is true as well (§6).
5. **Left to step 6,** which gives the reason of C013-REQ-105 where it refuses: the texts that the sdd CLI refuses in a file too, as C010-REQ-506 says
   below its table (whether an option takes one line stands in `src/cli/text-options.ts`), and every form that does not lie in one free text as a whole, such as the word `--%` behind the text, a pair of `%` spread over two words or
   a `*` in the value of a `-file` option. The text is taken from the command after `trim()`, so white space at the ends of the command is in none.
6. **Denied** with GUARD-BASH-001 and the reason of §5. Of several free texts the first with a form counts, and in it the first form.

In the shell corpus a case that this check refuses carries `form_only`, as for step 6, and one of row 3 also `platforms` with `win32` (C013-IF-002).

**Corpus field `callers`,** a delta to C013-IF-002 and C002-IF-009 §2: an optional list with `claude-hook`, `copilot-hook` or `mcp-server`. Without it a case holds for all
three. A command whose result differs by caller stands as two cases. The corpus test decides a case once for each of its callers, the replay runs it only through their
mechanisms, and the format check refuses another value or an empty list.

## §5 Refusal message

The form of C001-IF-07 §4 stays. The reason names the word, option or character (C010-REQ-505). The second column gives the row of C013-REQ-105 that
the case belongs to:

| Case | Row there | Reason |
|---|---|---|
| no entry has the first word, or none for this caller | 3 | `<word> … is not on the allowlist` (as before) |
| an entry has the first words, and a later word fits none of its shapes | 3 | `"<word>" is not allowed after "<words before it>"`, for the first such word |
| a word is missing | 3 | `"<words>" needs <what>`, for example a run number |
| free text (§4) | none, between 3 and 4 | ``the text of --note holds `<form>`, which the shell can alter; write it to a file below .sdd/_texts/ and give it with --note-file <path>`` |
| compound command | 1 | as before, with the character or the piped command named |
| a rule of CHG-018: the session folder, a ripwire or ast-grep path word (step 3); `install`, `serena-launch`, the data folder of `serena-config`, a `--cwd` (step 5) | 3 | the row of the refusal texts of CHG-018 that applies (rows 1 to 15), unchanged |
| a path that Git Bash changes (step 2); a form that §4 leaves to step 6 | 2; 4 to 9 | as C018-IF-001 and C013-IF-001 give it |

*Revised 2026-12-14 (D-002, D-003):* the row of the rules of CHG-018 takes the place of the row "the sdd CLI rules of C002-IF-008 §1.1 and
§1.2, as before", and the `Allowed:` part below starts from the text of CHG-018.

- **Reasons of CHG-018 stand.** In a session folder that lies in an agent folder, row 5 of those refusal texts comes first in step 3 and
  gives the reason of every refusal of that step there; the first three cases of the table hold after it. Rows 6 to 11 judge the path words
  of a ripwire or ast-grep command only once its words fit the entry, so they never meet the second and the third case. Step 5 gives rows 1 to
  4 and 12 to 15 (C018-IF-001, "Order of the checks"). No case of this table changes the text of a row of CHG-018.

- **A later word that fails.** The second and the third case take the place of `<word> … is not on the allowlist` in step 3, before a pipe too, where the
  number stays GUARD-BASH-002. They hold where an entry of the dialect has the first word. In PowerShell `git --version` is such an entry, so the
  reason for `git log` there is `"log" is not allowed after "git"`.
- **Free text.** `<form>` is written as C013-IF-001 says. For row 3 of C010-REQ-506 it is, in the first part that does not pass, the
  `:` of rule b with the character behind it, where that rule alone is broken, and else the first `/` with the character of the text directly before it, if
  there is one, such as `/` or `=/`. `--note` stands for the option of the text; for the title of `change new` the reason says `the title` and
  `--title-file`. `<path>` stands as written here.

**Allowed: part**, in place of the text of C018-IF-001, "Summary after "Allowed:"" (`ALLOWED`). The text below keeps every part of that
text in its words, so `serena-launch` stands among what an agent may not run, beside `install`, and no part allows it with `--user-data`
(C018-REQ-105, row 12 of its refusal texts). CHG-010 adds `git tag` and `git branch` after the git read verbs and the probes of §1 to the
version probes. For the sdd MCP server:

```text
sdd … or node <path>/sdd.mjs … (not install or serena-launch; serena-config only with --user-data or a data folder outside the repository; no --cwd in .sdd/ or .claude/agent-memory/, and for a writing subcommand only one inside the repository), ripwire read verbs or the bounded default map on an existing file or folder of the repository outside .sdd/ and .claude/agent-memory/, ast-grep run --pattern on paths outside .sdd/ and .claude/agent-memory/, git log|show|diff|blame|ls-files|rev-parse|status|grep, git tag [--list [<pattern>]], git branch [-a|-r|-v|-vv|--show-current], version probes (node -v, node --version, git --version, claude --version, serena --version, ast-grep --version, uv --version, npm --version, python --version, python3 --version, java --version, dotnet --version); head -n N, tail -n N, wc -l, sort, uniq only after |; in a session folder in .sdd/ or .claude/agent-memory/ only node <path>/sdd.mjs … as the first command
```

For the two hook callers `, cargo --version, rustc --version, go version` follows `dotnet --version` inside the parentheses. For a Bash command of
the conductor on the Claude Code hook, `, gh pr list|view|checks and gh run list|view with the options of the pull request view` follows the
closing parenthesis of the version probes. The tests that pin `ALLOWED` today (`tests/integration/cli/guard-message.test.ts`; C018-TS-121)
take this text, per caller.

## §6 Callers

CHG-013 brings the options `expands`, `caller` and `windows` of `decideBash()` (C013-IF-001, "Options of `decideBash()`"). CHG-010 adds two values of
`caller` and no option:

| `caller` | Passed by | `expands` | Pull request view | `HOOK_VERSION_PROBES` |
|---|---|---|---|---|
| `claude-hook`, from CHG-013 | `sdd guard-bash` | not passed: the host's shell runs the command | yes, for the conductor in Bash | yes |
| `copilot-hook`, new | `sdd hook guard --host copilot` | not passed: the host's shell runs the command | no | yes |
| `mcp-server`, new | `run_command` of the sdd MCP server | `false`: the server starts the program itself | no | no |
| not given | — | a shell unless it is `false`, as C013-IF-001 says | no | no |

- **`caller`** now decides on the two lists and on the `Allowed:` part (§5), beside the reason that names the Bash tool, which stays with `claude-hook`.
- **`expands` and `windows`,** not `caller`, decide whether §4 runs. So `windows` has a second reader beside step 2.

A caller that forgets its name is taken for one with a shell and therefore gets less, never more. On Copilot in the mode `sdd-mcp-server` the hook
lets an Architect agent's call pass without the guard core, as before (C002-IF-008 §2 rule 4).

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
| a form of C013-REQ-102 or C013-REQ-103 in any word, a path of C013-REQ-104, a free text of row 3 of C010-REQ-506 (§4) | false allow |
| the state log by another letter case, a short name or a link (§3); a review file written by another agent than the critic, since the edit rules are the same for every agent | false allow |

These rows join `GLOB_GAPS`, which holds the one on git options already ("git output options"); as before, one gap is enough to select the mode
`sdd-mcp-server`. In that mode the gap on forms loses nothing: the server starts the words as read (C013-REQ-106, row 13).
