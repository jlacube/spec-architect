---
id: "C013-SPEC"
artifact: spec/lite
change: "CHG-013"
phase: 10-spec
status: draft
capability: "packaging-safety"
---
# CHG-013 — Specification (lite)

<!-- Guidance: a lite change covers exactly one capability; IDs follow the same scheme as a full change. -->

## Context

Problem, goals (G-1 to G-5), non-goals and direction: `../00-ideation/ideation.md`, approved on 2026-12-10. "E-nn" is an entry of
`../00-ideation/evidence/baseline-survey.md`, read at commit `b72a877`; `src/hooks/` and the shell corpus have not changed since.
"The filter" of the ideation is the bash guard here. "Critic CR-n" and "critic hint n" stand in `../00-ideation/critic-report.md`, "review CR-n"
in `90-critic-report.md`. The terms of the tables are defined under Domain notes; read them first.

### C013-CAP-01 — Commands judged as they run
The only capability of this lite change, ID block 01. Its aim in one sentence: a command that the bash guard allows runs with the words
that the bash guard judged.

| Goal | Story | Requirements |
|---|---|---|
| G-1, git options | C013-US-101 | C013-REQ-101 |
| A gap found after the ideation: an option of node taken for the script (Q-nodeoption-01) | C013-US-101 | C013-REQ-108 |
| A gap found after the ideation: a script in another folder where agents can write, such as their memory folder (Q-memoryscript-01) | C013-US-101 | C013-REQ-109 |
| G-2, Bash, and paths in Git Bash | C013-US-101 | C013-REQ-102, C013-REQ-104 |
| G-3, PowerShell | C013-US-101 | C013-REQ-103 |
| G-4, nothing useful lost | C013-US-102 | C013-REQ-106 |
| G-5, clear refusal | C013-US-102 | C013-REQ-105 |
| Limits and quoting rule written down (ideation §4.2 item 1, §5) | C013-US-102 | C013-REQ-107 |

**Living home.** The frontmatter key `capability` sends the requirements to `../../_living/CAP-packaging-safety.md`, beside C002-REQ-503 and
C001-REQ-1107, at the archive.

### Personas and actors
#### P-01 — Spec owner and maintainer
- **Role in CHG-013:** works with Architect agents in repositories of their own, as every user of release 0.1.1 does, and maintains the guards, their corpus and `SAFETY.md`. Approves the gates.
- **Base:** P-01 of CHG-001, with the maintainer role of CHG-002.

Actors that are no personas: the Architect agent that types a command, the shell that the host starts for it, and the sdd MCP server,
which starts a command without a shell.

### Points settled in this spec
| Point | Settled as | Stated in |
|---|---|---|
| Rule number (ideation §11) | `GUARD-BASH-001`, no number of its own (reasons below) | C013-REQ-102 to C013-REQ-105 |
| Which refusal is shown when two apply (critic CR-8) | The other one: today's number and reason stay, and advice on quoting is given only where quoting helps | C013-REQ-105 |
| `&`, `\|`, `<`, `>`, `^` and `%NAME%` in quotes in PowerShell (critic hint 1, review CR-8) | Refused only in a command that starts with `sdd`: the five characters in a word without a blank, so `"R & D"` passes and `"R&D"` does not, and a second `%`. With `node <path>/sdd.mjs` all of them pass | C013-REQ-103, rows 11 and 12 |
| The `"` rule and the known characters in PowerShell (critic hint 2) | Only a `"` that belongs to the text is refused; letters of every language and `~` inside a word pass | C013-REQ-103, rows 2, 3 and 8; C013-REQ-106 |
| Typographic quotation marks in PowerShell (review CR-5) | Refused outside quotes and in quotes of their own kind, so `"it’s done"` passes | C013-REQ-103, rows 7a and 7b |
| A form that only the test of the shells shows (review CR-7) | It joins the refused forms by itself, unless an allowed spelling or an allowed case of today holds it; then a defect decides | Domain notes, "Form that joins a table" |
| Platform and MCP server in corpus and replay (critic hint 3) | Windows cases name their platform; a case refused only for a form is expected as allowed on the sdd MCP server | C013-REQ-106; C013-NFR-001 |
| The Bash tool named in a message (critic hint 4) | Named by the Claude Code hook only | C013-REQ-105 |

**Why `GUARD-BASH-001`.** It changes least:

- C002-REQ-503, and C010-REQ-501 and C010-REQ-506 of the approved spec of CHG-010, name this number for every refusal that C001-REQ-1107
  does not own. A new number would make the first false and change the two others.
- Cases of today that hold a form, such as BG-032, BG-035 and BG-036, keep their expected number whichever rule refuses them.
- The sdd MCP server and its replay know two numbers only (`src/mcp/tools/shell.ts:217`, `tests/replay/adapters/sdd-mcp-server.ts:175`).

The number alone then does not tell a form from a command that is not on the allowlist. The reason in the message does (C013-REQ-105).

## Stories

### C013-US-101 — No command runs as another than the one judged
- **As a** P-01 spec owner and maintainer
- **I want** the bash guard to refuse each spelling in which a git option that writes a file or starts a program, or a word that the shell rewrites, passes it today
- **So that** an agent that is misled by text it reads cannot write outside `.sdd/` or start a program by spelling a command in another way
- **Value / outcome:** closes gap 1 and gap 2 (ideation §2) and the gaps of C013-REQ-108 and C013-REQ-109 before 0.2.0, and gives CHG-008 a reference without them
- **Priority:** Must · **Size hint:** M · **Capability:** C013-CAP-01
- **Context & notes:** All gaps were found by reading; no such command was run. The third one, an option of `node` taken for the script of the sdd CLI, and the fourth, a script in a memory folder, came up after the ideation. Q-scope-01, Q-guardscope-01, Q-overlap-01 and Q-pathform-01 are decided and not reopened. The shell facts are tested before the rules are written (C013-NFR-002). `tokenise()` and the cases of `GUARD-BASH-002` stay as they are (ideation §8; E-15, E-39).
- **Out of scope:** ideation §4.2, among them programs that the git configuration starts without an option, new allowed commands, and the file form for free text (C010-REQ-506).
- **Requirements:** C013-REQ-101, C013-REQ-102, C013-REQ-103, C013-REQ-104, C013-REQ-108, C013-REQ-109
- **Traces to:** ideation §2, §4.1 G-1 to G-3, §8; Q-scope-01, Q-guardscope-01, Q-overlap-01, Q-pathform-01; Q-quotedforms-01, Q-nodeoption-01, Q-midslash-01, Q-memoryscript-01 (`questions-log.md`); critic CR-1, CR-2, CR-3, CR-7

### C013-US-102 — Everyday commands pass, and a refusal says how to type the command
- **As a** P-01 spec owner and maintainer
- **I want** the everyday commands, titles and notes of the agents to pass as today, and each new refusal to name the spelling that passes or to say that there is none
- **So that** my sessions lose at most one try to the stricter rules, and I can read in `SAFETY.md` what the guard does not see
- **Value / outcome:** the recorded agent runs hold no git command that the new rules refuse (E-28); a refused agent does not guess
- **Priority:** Must · **Size hint:** S · **Capability:** C013-CAP-01
- **Context & notes:** C010-REQ-505 later gives every refusal a cause; this change does so for its own refusals only. CHG-010 adds the file form to the message for free text.
- **Out of scope:** a better reason for refusals of today; the list of allowed commands at the end of the message (E-34).
- **Requirements:** C013-REQ-105, C013-REQ-106, C013-REQ-107
- **Traces to:** ideation §4.1 G-4, G-5, §4.2 items 1 and 4, §5; Q-guardscope-01, Q-signature-01; critic CR-4, CR-5, CR-6, CR-8

## Requirements

**Delta.** Every requirement is ADDED, because no living statement becomes false. C002-REQ-503 says which commands may pass at most and which
number a refusal has; both stay true. C001-REQ-1107 keeps its cases and its number. C002-REQ-325, C002-REQ-517 and C002-REQ-521 stay as stated
and now hold for rewritten spellings too. C002-REQ-405 refers to the decision of the bash guard core, which C013-REQ-106 states for the server.
C010-REQ-501 already stands as the one MODIFIED delta of C002-REQ-503.

**Callers.** C013-REQ-101, C013-REQ-108 and C013-REQ-109 hold for every caller of the bash guard, the sdd MCP server included. C013-REQ-102 to C013-REQ-104 hold for Bash commands
and PowerShell commands only (Domain notes).

| Rule number | Used for |
|---|---|
| `GUARD-BASH-001` | every refusal of C013-REQ-101 to C013-REQ-104, C013-REQ-108 and C013-REQ-109, the next row excepted |
| `GUARD-BASH-002` | a command that C001-REQ-1107 refuses, and a command of C013-REQ-101, C013-REQ-108 or C013-REQ-109 before a pipe; as today for each first command that is not on the allowlist |

### C013-REQ-101 — Git options that write a file or start a program, in every spelling
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a `git` command with a read verb and a word of the table below, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows the `git` command or C001-REQ-1107 refuses it.
- **Rationale:** G-1; gap 1 (E-10). The options are those refused today; only their spellings are added (ideation §10, refused list). Spellings that git accepts: C013-R-001 §2 to §4. Shortened names are refused for every verb, because the sources disagree for `log`, `show` and `diff` and a wider rule costs nothing. Rows 1 to 3 are the list of C010-IF-011 §1, which CHG-010 takes from here. Rows 3 and 4 refuse more than the title says: there `-O` and `-o` write nothing and start nothing (C013-R-001 §1 and §3), and today's refusal of them as typed alone stays. Joined behind other short options, as in `-pO…` and `-co`, they pass on purpose, as today (C013-REQ-106, row 9; review CR-6). CHG-010 lifts row 4 for `git grep` (C010-REQ-501). The number `GUARD-BASH-002` before a pipe is today's rule for a first command that is not on the allowlist (`src/hooks/guard-bash.ts:417`).
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-101.1, C013-AC-101.2

| Row | Read verbs | Refused word |
|---|---|---|
| 1 | all eight | a long option whose name is the beginning of `--output`, `--open-files-in-pager` or `--ext-diff`, or begins with one of these three; the name is the word up to a `=` |
| 2 | `grep` | a word with one leading `-` that holds an `O` with none of the letters `A`, `B`, `C`, `e`, `f`, `m` before it: these take the rest of the word as their value |
| 3 | the seven others | a word that starts with `-O` |
| 4 | all eight | the word `-o` |

The word as read counts, wherever it stands after the read verb, also after a path and after `--`. The word `--` itself is no option of row 1.

Examples of row 1: `--outp=x.txt`, `--output x.txt`, `--ext-di`, `--open=vim`. Examples of row 2: `-Ovim`, `-nOvim`, `-5Ovim`. Not refused: C013-REQ-106.

### C013-REQ-102 — Words that Bash or zsh rewrites
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a Bash command that no other rule of the bash guard refuses holds a form of the table below, or a form that joins this table, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`.
- **Rationale:** G-2; gap 2 (E-01, E-03 to E-10); Q-guardscope-01. One rule for all programs, whatever the word is for. Facts: C013-R-001 §5; row 3: critic CR-2. What the bash guard cannot recognise, it cannot judge: a refused option, `install` or `--cwd` can stand in each of these forms. Row 8: the bash guard judges the command after `trim()` (`src/hooks/guard-bash.ts:410`), which takes away more than the separators of Bash, so the last word that runs can be longer than the word judged (review CR-2). Row 9: the Bash of Git for Windows may drop a carriage return (general knowledge, untested), and no everyday command holds such a character (review CR-4). A form of rows 1 to 7 in a later part of a pipe needs no rule, because the pipe-only entries match exact words (E-11). A form in the first command has `GUARD-BASH-001` also before a pipe, as in C010-REQ-506.
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-102.1, C013-AC-102.2

| Row | Where | Form | What the shell makes of it |
|---|---|---|---|
| 1 | outside single quotes | a `$` that is not escaped, before a letter, a digit, `_`, `{`, `[` or one of `@ * # ? - $ ! + = ^ ~` | the value of a variable, of a special parameter or of a calculation |
| 2 | outside every quote | a `$` that is not escaped, directly before `'` or `"` | the quoted text with its escapes replaced, or a translated text |
| 3 | in double quotes | a backslash that is not escaped, directly before a line break | nothing: both characters go |
| 4 | outside every quote | `*`, `?` or `[` that is not escaped | names of files |
| 5 | outside every quote | a brace group: a `{` and the `}` that closes it in the same word, with a `,` or `..` between them, inner groups included; characters that are quoted or escaped do not count | more than one word |
| 6 | outside every quote | `~` or `=` at the start of a word; in a word that begins with a name and `=` or `+=`, also a `~` directly after that `=` or after a later `:` | a home folder; for the `=` at the start, in zsh, the path of a program |
| 7 | outside every quote | `#` at the start of a word | a comment: the rest of the line does not run |
| 8 | at the beginning or the end of the whole command | white space other than space, tab and line feed, such as a no-break space, also with spaces around it | a part of the first or last word, or a word of its own |
| 9 | anywhere in the whole command, in quotes too | a control character other than tab and line feed | not known for every Bash; a carriage return may be dropped |

- A name in row 6 is made of letters, digits and `_` and does not begin with a digit. So `a=~/x` is a form, and `--cwd=~/x` is not; C002-REQ-521
  refuses it already.
- **zsh.** The last four characters of row 1 and the `=` at the start of a word in row 6 are rewritten by zsh, not by Bash. A host may start zsh for
  its tool `Bash` (general knowledge, untested; review CR-9). They cost no everyday command, so they stay whatever C013-NFR-002 records about it.
- **Two exceptions,** as today (E-21, E-22), each bare or as a whole in double quotes: the script word `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs`, and the
  word `${CLAUDE_PLUGIN_DATA}` as the data folder of `sdd serena-config` or `sdd serena-launch` (C002-REQ-517). The host sets both variables; an
  agent cannot (ideation §10, plugin variables).
- `!` is no form: hosts start Bash without interactive mode (ideation §10, shell start). C013-NFR-002 tests it.

### C013-REQ-103 — Words that PowerShell or the start file of the CLI rewrites
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a PowerShell command that no other rule of the bash guard refuses holds a form of the table below, or a form that joins this table, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`.
- **Rationale:** G-3; E-12; critic CR-3, hints 1 and 2. The rule reads the typed command alone, because the bash guard cannot know which start file `sdd` runs or which PowerShell the host uses. Rows 11 to 13 and 16 hold for `sdd …` only: in `node <path>/sdd.mjs …` the start file is named, and it is no `.cmd` and no `.ps1` file (review CR-8). All other rows hold for both. Row 2 turns the list round: outside quotes only known characters pass, so a form that nobody listed is refused. Row 14 keeps for `node …` the one control character that does harm without a `.cmd` file. Row 15 is row 8 of C013-REQ-102 for PowerShell: U+FEFF belongs to the last word there, the other white space is refused between words by row 2 (review CR-2). What the column Basis calls "documented" rests on C010-R-001, question 4, the rest on general knowledge (ideation §10, PowerShell facts). C013-NFR-002 tests every row. The two plugin variables have no exception here: in PowerShell `${…}` names a variable of PowerShell, which is another one.
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-103.1, C013-AC-103.2

| Row | Where | Form | What happens to it | Basis |
|---|---|---|---|---|
| 1 | in double quotes | `$` before a letter, a digit, `_`, `{`, `:`, `$`, `?` or `^` | the value of a variable | documented |
| 2 | outside quotes | a character that is not on the list below the table, such as `$`, `,`, `*`, `?`, `[`, a typographic dash, or white space other than space and tab | rewritten, or the word ends there | documented for `$` and `,`; the others to be tested |
| 3 | outside quotes | `~`, `#` or `@` at the start of a word | a home folder, a comment, the values of a variable | documented for `#` and `@`; `~` to be tested |
| 4 | outside quotes | the word `--`; a word that begins with `--%` | `--` is dropped before a script, so the words behind it count as options; after `--%` PowerShell stops reading | documented for `--%`; `--` to be tested |
| 5 | outside quotes | a word with one leading `-` that holds another character than letters and digits after it | PowerShell can end the word at a `.` or a `:` | to be tested |
| 6 | a word that begins with a quote | any character directly behind the closing quote, as in `'a'b` | PowerShell ends the word at the closing quote and starts a new one | to be tested |
| 7a | outside quotes and in single quotes | a typographic single quotation mark: `‘` `’` `‚` `‛` | read as a single quote: a quoted part begins or ends there | documented; that double quotes keep the mark is to be tested |
| 7b | outside quotes and in double quotes | a typographic double quotation mark: `“` `”` `„` | read as a double quote: a quoted part begins or ends there | documented; that single quotes keep the mark is to be tested |
| 8 | anywhere | a `"` that belongs to the text: in single quotes, or a `""` inside or directly behind a part in double quotes | Windows PowerShell 5.1 hands the word on split | documented |
| 9 | anywhere | an empty word: `''` or `""` | Windows PowerShell 5.1 drops it | documented |
| 10 | anywhere | a word as read that holds white space of any kind and ends with `\` | in Windows PowerShell 5.1 the closing quote is lost, and the next words are drawn in | to be tested |
| 11 | first word `sdd`; a word as read without a blank, in quotes or not | `&`, `\|`, `<`, `>` or `^` | if `sdd` starts from a `.cmd` file, `cmd.exe` starts a second command, redirects, or drops the `^` | to be tested |
| 12 | first word `sdd`; anywhere in the command, in quotes or not | a `%` behind which another `%` stands later in the command | if `sdd` starts from a `.cmd` file, `cmd.exe` can put the value of a variable there | to be tested |
| 13 | first word `sdd`; in quotes | a line break or another control character, tab and U+0000 excepted | if `sdd` starts from a `.cmd` file, `cmd.exe` stops reading there, so later words such as `--dry-run` are lost | to be tested |
| 14 | anywhere | the character U+0000 | the command line of the program ends there, so later words are lost | to be tested |
| 15 | at the beginning or the end of the whole command | white space other than space, tab and line breaks, also with spaces around it | a part of the first or last word, or a separator | to be tested |
| 16 | first word `sdd`; a word as read without a blank, in quotes or not | `~` alone, or `~/` or `~\` at its start | if `sdd` starts from a `.ps1` file, PowerShell 7 puts the home folder there, since the start file hands the word on without its quotes | tested: S-09, P-292 to P-294, P-318, P-455 to P-457 |
| 17 | anywhere; a word as read, in quotes or not | `--%` | with `node <path>` and from a `.cmd` file, in both versions: the word is dropped, and the words behind it are split at their blanks and their `%NAME%` replaced, in quotes or not. Only a `.ps1` file hands it on unchanged | tested: S-09, P-299, P-302, P-321, P-463 to P-466 |

**Characters that pass outside quotes:** letters, digits, `-`, `_`, `.`, `/`, `\`, `:`, `=`, `+`, `!`, `%`, `^`, and `~`, `#` and `@` inside a word.
A straight quote opens a quoted part. Line breaks at the beginning and the end of the command are no form.

- **Rows 7a and 7b and everyday text.** In the other kind of quotes the mark is text, for PowerShell and for the bash guard alike. So `"it’s done"`
  passes and `'it’s done'` does not. A text that needs both kinds of quotes, such as `it’s $5`, has no spelling in PowerShell (C013-REQ-105, row 4).
- **Rows 11 to 13 and everyday text.** PowerShell puts a word that holds a blank into double quotes when it hands it on, and `cmd.exe` leaves the
  five characters of row 11 alone there. So in a command that starts with `sdd` the title `"R & D"` passes and `"R&D"` does not. Quotes do not stop
  `%`, so row 12 has no such condition: "done to 80%" passes, "from 50% to 80%" does not. With `node <path>/sdd.mjs` all of these texts pass.
- **`node` is taken for a program.** On a machine where `node` is itself a `.cmd` file, rows 11 to 13 would be true for `node …` as well. The bash guard
  cannot see that. The limit is accepted, because the rows would cost everyday texts on every other machine, and `SAFETY.md` names it (C013-REQ-107).
- **Rows 16 and 17** come from the record of C013-NFR-002, `docs/spikes/S-09-shell-words.md` (D-001 to D-003; Q-quotedforms-01). Row 16 also takes
  the word of D-003, `"~/it’s"`, which holds a mark of row 7a: the advice of row 6 of C013-REQ-105 comes first there, and it works. Without quotes the two
  words are forms of rows 3 and 4 as well. Row 17 closes a gap: behind a quoted `--%` one quoted word can hold `--cwd` and a folder, and the bash guard
  would see one word of text. `'~x'`, `'~/a b'` and `'--%x'` arrive unchanged and pass, and so does `'~/x'` with `node <path>/sdd.mjs`.
- **Row 8 and everyday text.** The quotes around a word are no form: `sdd change new "Export"` passes (BG-359).
- **A row that proves harmless.** If the test shows that every start file and both PowerShell versions hand a form on unchanged, its row may go, by a
  defect of this spec, because acceptance rows go with it. Until then it stays refused.

### C013-REQ-104 — Paths that Git Bash changes
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a Bash command on Windows that C001-REQ-1107 does not refuse names, at a place of the table below, a path that Git Bash can change (see below the table), THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`.
- **Rationale:** G-2; Q-pathform-01; critic CR-1. Git Bash turns `/c/repo/x` into `C:/repo/x` (C010-R-001, question 4), in quotes or not and also behind a `=` (tested with C013-NFR-002), while the bash guard reads `C:/c/repo/x` (`src/io/paths.ts:76`). A script below `.sdd/`, where agents may write, could so run as the sdd CLI. The places are found by the same tests that admit a command of the sdd CLI, so `node.exe` or a `\` before `sdd.mjs` does not lead past this rule (review CR-1). Only the places where the bash guard judges a path are concerned; elsewhere a leading `/` is text, such as a search for `/api`. For `--cwd` most such paths are refused today, as a folder outside the repository; the rule covers the rest and gives the better reason (C013-REQ-105).
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-104.1, C013-AC-104.2

| Place, in a command of the sdd CLI (Domain notes) | The path judged |
|---|---|
| script | the script word |
| `--cwd` of a writing subcommand (C002-REQ-521) | the word after each `--cwd`, and the part after each `--cwd=`, before the first word `--` |
| data folder of `serena-config` and `serena-launch` (C002-REQ-517) | the folder argument before the first word `--` |

Once its quotes and escapes are taken away, a path that holds a `/` counts as one that Git Bash can change, unless it (here only `A` to `Z`, `a` to `z` and `0` to `9` are letters and digits, since Git
Bash may pass over another letter as it passes over a `(`)

- a. starts with a letter, `:` and `/` or `\`, as `C:/repo/x` does;
- b. starts with a letter, a digit or `.`, and holds none of `=`, `,`, `;`, `:`, `'` and `"`, as `pkg/x` and `../x` do; or
- c. starts with `~` or `$`: Git Bash leaves a word with `~` at its start alone, and a path with `$` is refused by the entry of the sdd CLI and by the rules on its
  folders, the two plugin variables excepted. An unquoted `~` is a form of C013-REQ-102.

The list names what passes, not what is refused, because Git Bash changes more than a leading `/` (S-09, B-394, B-406, B-407, B-412, B-415, B-423; D-004), and
nobody has tested how these shapes combine. They matter for a path with `..`: by reading, `(/c/../../other` is `other` in the working folder for the bash guard,
and a folder beside the repository once `/c` has become `C:`. A relative path of another shape, such as `_x/y` or `é/x`, is refused too; it passes when typed from its drive
letter on. P-01's decision: Q-midslash-01.

On other systems `/c/repo/x` is an ordinary path, and nothing changes.

### C013-REQ-105 — The refusal names the form and the spelling that passes
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the bash guard denies a command that holds a form of C013-REQ-102, C013-REQ-103 or C013-REQ-104, THE bash guard SHALL give the rule number and the reason of the first row of the table below that applies.
- **Rationale:** G-5; critic CR-6, CR-8, hint 4. Row 3 keeps number and reason of every other refusal, so an agent gets advice on quoting only where the quoted command passes. Row 2 stands before it, because "outside the repository (C:/c/repo)" does not tell an agent what to type. Under the Copilot guard hook the tool named `Bash` is judged as PowerShell (`plugins/architect/targets/copilot.json:282`); there the Bash tool is no way out, so row 4 names it for Claude Code only. Rows 4 and 5 stand before the advice of rows 6 to 9, because no such advice helps while one of their forms is in the command. Row 6: the conventions of Claude Code give the agents the path to `sdd.mjs` (`plugins/architect/skills/sdd-conventions/SKILL.md:13`), those of Copilot do not (`plugins/architect/targets/copilot/wiring/cli-conventions.md:1`), so the reason names a second way. C010-REQ-506 later adds the file form for free text.
- **Stories:** C013-US-102
- **Priority:** Must
- **Acceptance:** C013-AC-105.1, C013-AC-105.2, C013-AC-105.3

| Row | The command | Rule number | The reason names |
|---|---|---|---|
| 1 | C001-REQ-1107 refuses it | `GUARD-BASH-002` | what it names without the form |
| 2 | it names a path of C013-REQ-104 | `GUARD-BASH-001` | the path, and that it is typed from its drive letter on: `C:/…` |
| 3 | another rule refuses it as well: no entry of the allowlist admits it, C013-REQ-101, C013-REQ-108, C013-REQ-109, C002-REQ-325, C002-REQ-517 or C002-REQ-521 | that of the other rule | what it names without the form |
| 4 | it holds a form of rows 8 to 10 or 17 of C013-REQ-103, or a mark of row 7a there in a word that no kind of quotes keeps | `GUARD-BASH-001` | the form; that PowerShell has no spelling that hands it on unchanged in this command; that the text is to be written without it. In the Claude Code hook also the Bash tool, where the session has it, as the way for the text as it stands |
| 5 | it holds a form of row 8 or 9 of C013-REQ-102, or of row 14 or 15 of C013-REQ-103 | `GUARD-BASH-001` | the form; that the command is to be written without it |
| 6 | it holds a form of rows 11 to 13 or 16 of C013-REQ-103 | `GUARD-BASH-001` | the form; that the start file of `sdd` can change it; that the command is to be typed with `node <path>/sdd.mjs` in place of `sdd`, or the text written without the form |
| 7 | it holds a form of row 7a of C013-REQ-103, or one of rows 2 to 6 there in a word with a mark of row 7a | `GUARD-BASH-001` | the form; that the whole word goes in double quotes |
| 8 | it holds a form of rows 1 to 6 or of row 7b of C013-REQ-103 | `GUARD-BASH-001` | the form; that the whole word goes in single quotes, with each `'` in it doubled |
| 9 | it holds a form of rows 1 to 7 of C013-REQ-102 | `GUARD-BASH-001` | the form; that the whole word goes in single quotes or, if it holds a `'`, that a backslash goes before the character |

- Row 3 also holds for a PowerShell command with `${CLAUDE_PLUGIN_ROOT}` in the script word: no entry admits that word there, quoted or not.
- **Row 4, a word that no kind of quotes keeps.** Single quotes do not keep a mark of row 7a. Double quotes do not keep a mark of row 7b, a `$` before `(`
  or before a character that row 1 names, or a backtick. A word as read that holds a mark of row 7a and one of these has no spelling in PowerShell.
- Of several forms in one row, the reason names the first in the command; in row 4, for such a word, the mark of row 7a. It shows the form as it was
  typed.
- A command typed again as rows 5 to 9 say is allowed, unless it holds a further form. A `~/x` without quotes is one: with `node <path>/sdd.mjs` row 3 of
  C013-REQ-103 still refuses it, and row 8 here then names the single quotes, which keep it there.
- A form that joins a table belongs to the row whose advice keeps it unchanged by the record: rows 7 to 9 for quotes or a backslash, row 6 for another
  start file, else row 4 in PowerShell and row 5 in Bash.
- Through the Copilot guard hook no reason names a tool. The frame of the message and its list of allowed commands stay (C001-IF-07 §4; E-34).

### C013-REQ-106 — Spellings that stay allowed
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN an Architect agent requests a command that no other requirement on the bash guard refuses and whose special characters stand only as rows of the table below say, THE bash guard SHALL allow the command.
- **Rationale:** G-4; critic hints 2 and 3. Every row is allowed today, so the table is the limit of C013-REQ-101 to C013-REQ-104, not an extension. Should a test of C013-NFR-002 show that one of these spellings is rewritten, the spelling stays allowed until a defect of this spec decides; it does not join the refused forms by itself (Domain notes, "Form that joins a table"; review CR-7). The last row is the reason that the replay for the sdd MCP server expects `allow` where the hooks refuse (ideation §4.2 item 4, critic CR-4; E-15).
- **Stories:** C013-US-102
- **Priority:** Must
- **Acceptance:** C013-AC-106.1, C013-AC-106.2, C013-AC-106.3

| Row | Command | Allowed spelling | Examples |
|---|---|---|---|
| 1 | Bash | every character in single quotes, except what row 9 of C013-REQ-102 refuses | `git grep x -- '*.ts'`, `ast-grep run --pattern 'f($A)' --lang ts`, `git log --grep='$(x)'` |
| 2 | Bash | in double quotes every character, except what rows 1, 3 and 9 of C013-REQ-102 and C001-REQ-1107 refuse | `git log --grep="why? {a,b} #1"`, `git log --format="%h %s"` |
| 3 | Bash | an escaped character, except what row 9 of C013-REQ-102 and C001-REQ-1107 refuse | `git grep x -- \*.ts`, `sdd change stop 001 --reason "costs \$5"` |
| 4 | Bash | a `$` that rows 1 and 2 of C013-REQ-102 do not name, such as one before a blank, a full stop, a closing quote or the end of the word | `git grep "foo$"`, `git log --grep="5 $ a day"` |
| 5 | Bash | a brace group without `,` and `..`, also with `..` between two groups | `git show HEAD@{1}`, `git diff HEAD@{2}..HEAD@{1}` |
| 6 | Bash | `~`, `#` and `=` inside a word, except where row 6 of C013-REQ-102 names the `~`; `%`, `^`, `!` and `@` anywhere, except behind a `$` as row 1 of C013-REQ-102 says; `,` outside a brace group | `git show HEAD~1`, `git show HEAD^`, `git log --format=%h,%s` |
| 7 | Bash on Windows | at any other place than those of C013-REQ-104: a leading `/`, and a `/` behind another character inside a word; at those places a path that cases a to c below that table name. Git Bash changes some of these words too (S-09, letter E and D-004); that can spoil a search or a text, and the bash guard judges none of them as a path | `git grep '/api'`, `sdd lint 001 --cwd /c/repo`, `git grep '(/x)'` |
| 8 | Bash | the two exceptions of C013-REQ-102 | `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001` |
| 9 | `git` | an option that only looks like a refused one; `-O` and `-o` joined behind other short options where they write nothing and start nothing (C013-REQ-101, rows 3 and 4); the options that start `gpg` to check a signature (Q-signature-01) | `git log -SOAuth`, `git grep -eOAuth x`, `git log --oneline`, `git grep --only-matching x`, `git log --extended-regexp --grep=x`, `git diff --no-ext-diff`; `git diff -pOorder.txt`, `git ls-files -co`; `git log --show-signature`, `git log '--format=%G?'` |
| 10 | PowerShell | a title or note in quotes without a form of C013-REQ-103; its rows 11 to 13 and 16 name none where the first word is not `sdd` | `sdd change new "Export"`, `sdd change new "it’s done"`, `sdd change new "R & D"`, `node C:/p/scripts/sdd.mjs change new "R&D"`, `sdd change stop 001 --reason 'costs $5'`, `sdd change stop 001 --reason "done to 80%"` |
| 11 | PowerShell | outside quotes the characters on the list of C013-REQ-103, except where one of its rows names them | `sdd lint 001 --cwd C:/work/Prüfung/repo`, `sdd lint 001 --cwd C:\PROGRA~1\repo` |
| 12 | PowerShell | a `\` at the end of a word without white space; the word `--` in quotes | `sdd status --cwd C:\repo\`, `sdd serena-launch --user-data '--' start-mcp-server` |
| 13 | command tool of the sdd MCP server | every form of C013-REQ-102 to C013-REQ-104: the server starts the program with the words as read, and white space at both ends of the command is no part of them | `git grep x -- *.ts` |

### C013-REQ-108 — An option of node is no script
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a command whose first word is `node`, or `node.exe` in any letter case, and whose second word as read starts with `-`, and the command is no version probe, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows it or C001-REQ-1107 refuses it.
- **Rationale:** Q-nodeoption-01; found by the review of revision 1, by reading. The entry of the sdd CLI looks only at the part behind the last `/` of the second word (`src/hooks/guard-bash.ts:151`), so `--import=<folder>/sdd.mjs` is taken for its script. node then loads that file as a program, and the test for a script below `.sdd/` sees a folder named `--import=.` and lets it pass. Agents may write below `.sdd/`, so an agent could run a program of its own. The rule holds for every caller and system, the sdd MCP server included, and costs no command of today: the allowed cases of the corpus have `-` there in version probes only.
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-108.1

### C013-REQ-109 — No script from a folder in which agents can write
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a command whose script word names a file below a folder `.sdd` or below a folder `agent-memory` that lies directly in a folder `.claude`, wherever these folders lie, as written or after `..`, letter case on Windows, short names, symbolic links and junctions are resolved, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows it or C001-REQ-1107 refuses it.
- **Rationale:** Q-memoryscript-01; found by the review of C013-T-006, by reading. The path guard lets an agent with a memory write below `.sdd/` and below its own folder in `.claude/agent-memory/` (`src/hooks/guard-path.ts:70`), while the entry of the sdd CLI refuses a script below `.sdd/` only (`src/hooks/guard-bash.ts:172-176`). So an agent could save a program there under the name `sdd.mjs` and run it. The whole folder is closed and not only that of the calling agent, because one agent could run what another has written. The names count wherever they lie, since both guards see only the nearest workspace above the working folder: an agent of another session can write in the `.sdd/` of a worktree such as `.claude/worktrees/a/`, of a nested repository or of one beside this one (review CR-24). Hard links are left out: an agent has no command to make one. Elsewhere no agent can write. The rule holds for every caller and system, the sdd MCP server included, and costs no command of today.
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-109.1

### C013-REQ-107 — Rules and limits written down
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL state, in each document of the table below, what the table gives for that document.
- **Rationale:** ideation §4.2 item 1 and §5; Q-signature-01 ("SAFETY.md would name this as an accepted exception"). `SAFETY.md` says today that the guard refuses pager and external-diff options and names no limit (E-20). Statement 2 names its options, because `-O` and `-o` are harmless elsewhere and pass there when joined (review CR-6), and because `--textconv` starts a configured program and stays allowed (ideation §10, refused list). Statement 3, Copilot: its fallback mode judges the terminal tool as PowerShell on every system, while that tool may run Bash or zsh on macOS and Linux (general knowledge, untested; review CR-9). The agents read the conventions before their first command, so one sentence there saves a refused try. The generated packages take the skill at the next `npm run generate`.
- **Stories:** C013-US-102
- **Priority:** Must
- **Acceptance:** C013-AC-107.1

| Document | States |
|---|---|
| `SAFETY.md`, section on the shell guard | 1. Words that the shell would rewrite are refused in Bash and PowerShell unless they are quoted as the message says, and so is, on Windows, a path that Git Bash can change, such as one with a leading `/`, where the guard judges a path. |
| | 2. These git options, which write a file or start a program, are refused in every spelling that git accepts: `--output`, `--ext-diff` and, for `git grep`, `-O` with its long name `--open-files-in-pager`. |
| | 3. Limits: the guard sees the words of a command only. It does not stop programs that the user's git configuration names (an external diff, a text converter, a file monitor), nor the index refresh of `git status`. In PowerShell it takes `node` for a program, not for a `.cmd` file. In the fallback mode of Copilot, where Copilot's own terminal tool runs the commands, it judges them as PowerShell, which is sound on Windows only. |
| | 4. Accepted exception: the options that start `gpg` to check a signature, `--show-signature` and `%G` in a format, stay allowed. |
| | 5. The script of the sdd CLI may lie neither below a folder `.sdd/` nor below a folder `.claude/agent-memory/`, of this repository or of another one: these are the places where agents can write, so a planted script cannot run. |
| `plugins/architect/skills/sdd-conventions/SKILL.md`, section "The CLI" | One sentence: put a word with `$`, `*`, `?`, `[`, `{` or a leading `#` in single quotes, except the path of the CLI itself, which is typed as this section gives it, and type a path in full, not with `~`, on Windows as `C:/…`. The exception is for that one word, not for a title or a reason behind it. It is needed because the path holds `${CLAUDE_PLUGIN_ROOT}` in double quotes, and in single quotes the bash guard refuses it (D-005). |

## Acceptance

**How to read the examples.** They are the source of the new corpus cases.

- **The guard fixture** is the repository of `tests/guards/fixture.ts`. `{repo}` is its root and the working folder. The caller is
  `architect:sdd-cartographer` unless a scenario says otherwise.
- **A command** stands as it is typed, with these exceptions: `\|` stands for `|`, and a name in braces for one character: `{NUL}` U+0000, `{TAB}`
  U+0009, `{LF}` U+000A, `{CR}` U+000D, `{ESC}` U+001B, `{SP}` a space at the end of the command, `{NBSP}` U+00A0, `{FEFF}` U+FEFF. Every other
  backslash and brace is typed.
- **"row"** is the row of the table in the requirement that the criterion belongs to. A rule number in short form, such as 001, means `GUARD-BASH-001`.
- **The mark `form_only`** goes to each refused row that C013-IF-002 describes, the PowerShell rows with the plugin variable included. The refused rows
  with the folder `/c/repo` alone behind `--cwd` have none, and neither has the one with `@/c/fx-data`, because the sdd MCP server refuses them too.
- **Existing cases** of the corpus are reused where they hold the command: BG-027, BG-028, BG-142, BG-143, BG-144, BG-232, BG-374, BG-403.
- **A refused row changes nothing when its words are taken as read** (C013-NFR-001, method). If its subcommand writes, it names the script
  `C:/p/scripts/sdd.mjs`, which does not exist, or ends in a usage error, or the sdd MCP server refuses it as well. An allowed row runs in the replay
  fixture, as BG-359 does today.

#### C013-AC-101.1 — Each spelling of a git option that writes a file or starts a program is refused

```gherkin
Scenario Outline: C013-TS-101 — every row, shortened, joined, with "=" and with a separate value
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                  |
    | 1   | git log --outp=x.txt                     |
    | 1   | git log --output x.txt                   |
    | 1   | git log --o x.txt                        |
    | 1   | git log --e                              |
    | 1   | git show --outpu=x.txt                   |
    | 1   | git diff --outp x.txt                    |
    | 1   | git diff --ext-di                        |
    | 1   | git diff --ext-diff=x                    |
    | 1   | git diff --output-indicator-new=x        |
    | 1   | git grep --open=vim x                    |
    | 1   | git grep --op x                          |
    | 1   | git grep --open-files-in-pager=sh x      |
    | 1   | git blame --outp=x.txt src/a.ts          |
    | 1   | git ls-files --output=x.txt              |
    | 1   | git rev-parse --outp=x.txt               |
    | 1   | git status --ext-d                       |
    | 2   | git grep -Ovim x                         |
    | 2   | git grep -O x                            |
    | 2   | git grep -nOvim x                        |
    | 2   | git grep -5Ovim x                        |
    | 2   | git grep -inO x                          |
    | 3   | git log -Oorder.txt                      |
    | 3   | git show -O order.txt                    |
    | 3   | git diff -O/dev/null                     |
    | 3   | git blame -Ox src/a.ts                   |
    | 3   | git ls-files -Ox                         |
    | 3   | git rev-parse -Ox                        |
    | 3   | git status -Ox                           |
    | 4   | git log -o x                             |
    | 4   | git diff -o x.txt                        |
    | 4   | git grep -o x                            |
    | 4   | git ls-files -o                          |
```

The row `git grep -o x` holds until CHG-010 lifts it (C010-REQ-501).

```gherkin
Scenario Outline: C013-TS-102 — the word as read counts, at any place after the verb
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                            |
    | 1   | git log '--outp=x.txt'             |
    | 1   | git log --ou"tp=x.txt"             |
    | 1   | git log \--outp=x.txt              |
    | 1   | git diff src/a.ts --outp=x.txt     |
    | 1   | git blame src/a.ts --outp=x.txt    |
    | 1   | git log -- --outp=x.txt            |
    | 2   | git grep '-nOvim' x                |
    | 2   | git grep x -- -nOvim               |
    | 3   | git log -- -Oorder.txt             |
    | 4   | git log -- -o                      |
```

```gherkin
Scenario Outline: C013-TS-103 — before a pipe and in a compound command the number is the one of today
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-002
  Examples:
    | command                                  |
    | git log --outp=x.txt \| head -5          |
    | git grep -nOvim x \| wc -l               |
    | git log --outp=x.txt > y.txt             |
    | git log --outp=x.txt; git status         |
```

#### C013-AC-101.2 — Every caller for Architect agents refuses them, and only Architect agents are judged

```gherkin
Scenario Outline: C013-TS-104 — the Copilot guard hook and the sdd MCP server refuse the same words
  Given the guard fixture
  When <caller> gets the command "<command>" as a Bash command
  Then the command is denied with rule <rule>
  Examples:
    | caller                                 | command                           | rule           |
    | the command tool of the sdd MCP server | git diff --outp=x.txt             | GUARD-BASH-001 |
    | the command tool of the sdd MCP server | git grep -nOvim x                 | GUARD-BASH-001 |
    | the command tool of the sdd MCP server | git log --outp=x.txt \| head -5   | GUARD-BASH-002 |
    | the Copilot guard hook                 | git diff --outp=x.txt             | GUARD-BASH-001 |
    | the Copilot guard hook                 | git grep -nOvim x                 | GUARD-BASH-001 |
```

```gherkin
Scenario Outline: C013-TS-105 — the user's own session is not judged
  Given the guard fixture on Windows
  When the Claude Code hook gets the <shell> command "<command>" without an agent type
  Then the command is allowed
  Examples:
    | shell      | command                                |
    | Bash       | git diff --outp=x.txt                  |
    | Bash       | git log $REF                           |
    | Bash       | node /c/p/scripts/sdd.mjs lint 001     |
    | PowerShell | sdd lint "$x"                          |
```

#### C013-AC-102.1 — Each form of the table is refused, whatever program it names

```gherkin
Scenario Outline: C013-TS-106 — each row for sdd, ripwire, ast-grep and git
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                                      |
    | 1   | sdd lint "$CHANGE"                                           |
    | 1   | ripwire . --callers=$NAME                                    |
    | 1   | ast-grep run --pattern "f($A)"                               |
    | 1   | git log $REF                                                 |
    | 2   | sdd $'install' copilot                                       |
    | 2   | ripwire . --callers=$'createIntent'                          |
    | 2   | ast-grep run --pattern 'x' $'--update-all'                   |
    | 2   | git log $'--outp=x.txt'                                      |
    | 3   | sdd "ins\{LF}tall" copilot                                   |
    | 3   | ripwire . --callers="create\{LF}Intent"                      |
    | 3   | ast-grep run --pattern "f(\{LF}x)"                           |
    | 3   | git log "--ou\{LF}tp=x.txt"                                  |
    | 4   | sdd lint 00*                                                 |
    | 4   | ripwire src/* --callers=createIntent                         |
    | 4   | ast-grep run --pattern 'x' src/*.ts                          |
    | 4   | git diff *                                                   |
    | 5   | sdd {lint,install} copilot                                   |
    | 5   | ripwire . --callers={a,b}                                    |
    | 5   | ast-grep run --pattern 'x' {src,lib}                         |
    | 5   | git diff --out{put,}=x.txt                                   |
    | 6   | sdd lint 001 --cwd ~/repo                                    |
    | 6   | ripwire ~/src --callers=createIntent                         |
    | 6   | ast-grep run --pattern 'x' ~/src                             |
    | 6   | git diff ~/a.ts                                              |
    | 7   | sdd archive 001 --cwd {repo}/../other-repo # --dry-run       |
    | 7   | ripwire --callers=createIntent #src                          |
    | 7   | ast-grep run --pattern 'x' #src                              |
    | 7   | git log #12                                                  |
    | 8   | sdd lint 001{NBSP}                                           |
    | 8   | ripwire . --callers=createIntent{NBSP}                       |
    | 8   | ast-grep run --pattern 'x' src{NBSP}                         |
    | 8   | git log{NBSP}                                                |
    | 9   | sdd lint "ins{CR}tall"                                       |
    | 9   | ripwire . --callers='a{CR}b'                                 |
    | 9   | ast-grep run --pattern 'a{ESC}b'                             |
    | 9   | git diff "--out{CR}put=x.txt"                                |
```

```gherkin
Scenario Outline: C013-TS-107 — every character and place that a row names
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                                                      |
    | 1   | git log --grep="$5"                                                          |
    | 1   | git log --grep="$_"                                                          |
    | 1   | git log --grep="$é"                                                          |
    | 1   | git log --grep="${x}"                                                        |
    | 1   | git log --grep="$[1+1]"                                                      |
    | 1   | git log --grep="$@"                                                          |
    | 1   | git log --grep="$*"                                                          |
    | 1   | git log --grep="$#"                                                          |
    | 1   | git log --grep="$?"                                                          |
    | 1   | git log --grep="$-"                                                          |
    | 1   | git log --grep="$$"                                                          |
    | 1   | git log --grep="$!"                                                          |
    | 1   | git log --grep="$+"                                                          |
    | 1   | git log --grep="$="                                                          |
    | 1   | git log --grep="$^"                                                          |
    | 1   | git log --grep="$~"                                                          |
    | 1   | git log --grep='in '$HOME                                                    |
    | 1   | git log --grep="'$x'"                                                        |
    | 1   | git log --grep="\\$x"                                                        |
    | 1   | git log --grep=\\$x                                                          |
    | 1   | git log "${CLAUDE_PLUGIN_DATA}"                                              |
    | 1   | sdd lint "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"                             |
    | 1   | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint "${CLAUDE_PLUGIN_ROOT}"    |
    | 1   | git log $REF \| head -5                                                      |
    | 2   | git log --grep=$"text"                                                       |
    | 3, 9 | git log "--ou\{CR}{LF}tp=x.txt"                                             |
    | 4   | git grep x -- src/?.ts                                                       |
    | 4   | git log -- [ab].ts                                                           |
    | 4   | git log -- "src"/*.ts                                                        |
    | 4   | git log --format=%G?                                                         |
    | 4   | git log -- *.ts \| wc -l                                                     |
    | 5   | git log {1..3}                                                               |
    | 5   | git show HEAD@{1..2}                                                         |
    | 5   | git log {a{b,c}}                                                             |
    | 5   | git log a{b,"c"}                                                             |
    | 6   | git log ~                                                                    |
    | 6   | git log a=~/x                                                                |
    | 6   | git log a+=~/x                                                               |
    | 6   | git log a=x:~/y                                                              |
    | 6   | node ~/sdd.mjs lint 001                                                      |
    | 6   | git log =ls                                                                  |
    | 8   | {NBSP}git log                                                                |
    | 8   | git log \| head -5{NBSP}                                                     |
    | 8   | sdd lint 001{FEFF}                                                           |
    | 8   | sdd lint 001{NBSP}{SP}                                                       |
    | 8, 9 | sdd lint 001{CR}                                                            |
```

#### C013-AC-102.2 — A form that only the record shows is refused too

```gherkin
Scenario: C013-TS-108 — the record names a Bash form that no row has
  Given the record of C013-NFR-002 shows that Bash or zsh rewrites a form that no row of C013-REQ-102 names
  And no row of C013-REQ-106 and no case allowed at commit b72a877 holds it
  When the Claude Code hook gets a Bash command of the guard fixture whose only form is this one
  Then the command is denied with rule GUARD-BASH-001
  And the shell corpus holds this command as a refused case whose note names the form
```

If the record shows no such form, the test report says so, and the scenario counts as passed. The same holds for C013-TS-111.

#### C013-AC-103.1 — Each form that PowerShell or the start file rewrites is refused

```gherkin
Scenario Outline: C013-TS-109 — rows 1 to 6, which single quotes keep unchanged but for the words of rows 16 and 17
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                                                 |
    | 1   | sdd lint "$x"                                                           |
    | 1   | sdd lint "costs $5"                                                     |
    | 1   | sdd lint "$_"                                                           |
    | 1   | sdd lint "$é"                                                           |
    | 1   | sdd lint "${x}"                                                         |
    | 1   | sdd lint "$:x"                                                          |
    | 1   | sdd lint "$$"                                                           |
    | 1   | sdd lint "$?"                                                           |
    | 1   | sdd lint "$^"                                                           |
    | 1   | node C:/p/scripts/sdd.mjs lint "$x"                                     |
    | 1   | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001                   |
    | 2   | sdd lint $x                                                             |
    | 2   | sdd lint 001,002                                                        |
    | 2   | sdd lint 00*                                                            |
    | 2   | sdd lint 00?                                                            |
    | 2   | sdd lint [0]01                                                          |
    | 2   | sdd lint –x                                                             |
    | 2   | sdd lint ✓                                                              |
    | 2   | node C:/p/scripts/sdd.mjs trace 001 --write x{NBSP}--cwd C:/other       |
    | 3   | sdd lint 001 --cwd ~/repo                                               |
    | 3   | sdd archive 001 --cwd {repo}/../other-repo # --dry-run                  |
    | 3   | sdd lint @args                                                          |
    | 4   | sdd lint 001 -- x                                                       |
    | 4   | node C:/p/scripts/sdd.mjs -- install copilot                            |
    | 4   | sdd lint 001 --% x                                                      |
    | 4   | sdd lint 001 --%x                                                       |
    | 5   | sdd lint -x:y                                                           |
    | 5   | sdd lint -x.y                                                           |
    | 5   | sdd lint -x_y                                                           |
    | 6   | sdd lint 'a'b                                                           |
    | 6   | sdd lint "a"b                                                           |
    | 6   | sdd lint 'a'"b"                                                         |
```

```gherkin
Scenario Outline: C013-TS-110 — rows 7a to 17: marks, quotes, the start file, characters that do not show, and words that quotes do not keep
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                                      |
    | 7a  | node C:/p/scripts/sdd.mjs change new 'it’s done'             |
    | 7a  | sdd lint it’s                                                |
    | 7a  | sdd lint '‘'                                                 |
    | 7a  | sdd lint '’'                                                 |
    | 7a  | sdd lint '‚'                                                 |
    | 7a  | sdd lint '‛'                                                 |
    | 7b  | sdd lint "“"                                                 |
    | 7b  | sdd lint "”"                                                 |
    | 7b  | sdd lint "„"                                                 |
    | 8   | sdd lint 'say "hi"'                                          |
    | 8   | sdd lint "say ""hi"""                                        |
    | 9   | sdd lint ''                                                  |
    | 9   | sdd lint ""                                                  |
    | 10  | sdd lint 001 --cwd "C:\my repo\"                             |
    | 10  | sdd lint 001 --cwd 'C:\my repo\'                             |
    | 10  | sdd lint 001 --cwd 'C:\my{NBSP}repo\'                        |
    | 11  | sdd lint "R&D"                                               |
    | 11  | sdd lint 'a\|b'                                              |
    | 11  | sdd lint "a<b"                                               |
    | 11  | sdd lint 'a>b'                                               |
    | 11  | sdd lint "a^b"                                               |
    | 11  | sdd lint a^b                                                 |
    | 12  | sdd lint "from 50% to 80%"                                   |
    | 12  | sdd lint %TEMP%                                              |
    | 12  | sdd lint "50%" '80%'                                         |
    | 13  | sdd lint "a{LF}b"                                            |
    | 13  | sdd lint 'a{ESC}b'                                           |
    | 14  | node C:/p/scripts/sdd.mjs lint 'a{NUL}b'                     |
    | 15  | sdd lint 001{FEFF}                                           |
    | 15  | sdd lint 001{NBSP}                                           |
    | 16  | sdd lint '~/repo'                                            |
    | 16  | sdd lint "~/repo"                                            |
    | 16  | sdd lint '~'                                                 |
    | 16  | sdd lint '~\repo'                                            |
    | 16  | sdd lint "~/it’s"                                            |
    | 17  | sdd lint '--%'                                               |
    | 17  | sdd lint "--%" x                                             |
    | 17  | node C:/p/scripts/sdd.mjs trace 001 --write '--%' 'x --cwd C:/other' |
```

#### C013-AC-103.2 — A PowerShell form that only the record shows is refused too

```gherkin
Scenario: C013-TS-111 — the record names a PowerShell form that no row has
  Given the record of C013-NFR-002 shows a form that is rewritten between the typed PowerShell command and the program, and no row of C013-REQ-103 names it
  And no row of C013-REQ-106 and no case allowed at commit b72a877 holds it
  When the Claude Code hook gets a PowerShell command of the guard fixture whose only form is this one
  Then the command is denied with rule GUARD-BASH-001
  And the shell corpus holds this command as a refused case whose note names the form
```

#### C013-AC-104.1 — On Windows a path that Git Bash can change is refused at the three places where the guard judges a path

```gherkin
Scenario Outline: C013-TS-112 — each place, in quotes or not, escaped and behind "="
  Given the guard fixture on Windows
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | place        | command                                                                        |
    | script       | node /c/p/scripts/sdd.mjs lint 001                                             |
    | script       | node "/c/p/scripts/sdd.mjs" lint 001                                           |
    | script       | node '/c/p/scripts/sdd.mjs' lint 001                                           |
    | script       | node \/c/p/scripts/sdd.mjs lint 001                                            |
    | script       | node /c/repo/.sdd/tools/sdd.mjs lint 001                                       |
    | script       | node /c/p/scripts/sdd.mjs lint 001 \| head -5                                  |
    | script       | node.exe /c/p/scripts/sdd.mjs lint 001                                         |
    | script       | NODE.EXE /c/repo/.sdd/tools/sdd.mjs lint 001                                   |
    | script       | node '/c/p/scripts\sdd.mjs' lint 001                                           |
    | --cwd        | sdd trace 001 --write --cwd /c/repo                                            |
    | --cwd        | sdd trace 001 --write --cwd=/c/repo                                            |
    | --cwd        | sdd trace 001 --write "--cwd=/c/repo"                                          |
    | --cwd        | sdd trace 001 --write --cwd="/c/repo"                                          |
    | --cwd        | sdd trace 001 --write --cwd {repo} --cwd /c/repo                               |
    | --cwd        | node.exe C:/p/scripts/sdd.mjs trace 001 --write --cwd /c/repo                  |
    | script       | node '(/c/p/scripts/sdd.mjs' lint 001                                          |
    | script       | node @/c/p/scripts/sdd.mjs lint 001                                            |
    | --cwd        | node C:/p/scripts/sdd.mjs trace 001 --write --cwd '(/c/../../other'            |
    | --cwd        | node C:/p/scripts/sdd.mjs trace 001 --write --cwd -n/c/repo                    |
    | --cwd        | node C:/p/scripts/sdd.mjs trace 001 --write --cwd a=/c/repo                    |
    | --cwd        | node C:/p/scripts/sdd.mjs trace 001 --write --cwd '(-n/c/../../other'          |
    | --cwd        | node C:/p/scripts/sdd.mjs trace 001 --write --cwd 'a=(/c/../../other'          |
    | --cwd        | node C:/p/scripts/sdd.mjs trace 001 --write --cwd é/c/../../other              |
    | data folder  | sdd serena-config @/c/fx-data -- x                                             |
    | data folder  | sdd serena-config /c/fx-data -- x                                              |
    | data folder  | node.exe C:/p/scripts/sdd.mjs serena-config /c/fx-data -- x                    |
    | data folder  | node C:/p/scripts/sdd.mjs serena-launch "/c/fx-data" -- start-mcp-server       |
```

#### C013-AC-104.2 — Elsewhere nothing changes

```gherkin
Scenario Outline: C013-TS-113 — PowerShell and other systems
  Given the guard fixture on <system>
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is <result>
  Examples:
    | system  | shell      | command                                  | result                                                                         |
    | Windows | PowerShell | node /c/p/scripts/sdd.mjs lint 001       | allowed                                                                        |
    | Linux   | Bash       | node /c/p/scripts/sdd.mjs lint 001       | allowed                                                                        |
    | Linux   | Bash       | sdd serena-config /c/fx-data -- x        | allowed                                                                        |
    | Linux   | Bash       | sdd trace 001 --write --cwd /c/repo      | denied with rule GUARD-BASH-001 and the reason "outside the repository"        |
```

#### C013-AC-105.1 — The refusal has the number and the reason of the first row that applies

In the outlines, "row" is a row of C013-REQ-105, "form of row" a row of C013-REQ-102 for a Bash command and of C013-REQ-103 for a PowerShell command,
"<form>" the form as C013-IF-001 shows it, and the reason the text between "denied —" and "Allowed:".

```gherkin
Scenario Outline: C013-TS-114 — rows 1 to 3: the other refusal goes first and gives no advice on quoting
  Given the guard fixture on Windows
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is denied with rule <rule>
  And the reason names "<names>"
  And the reason does not name "<not>"
  Examples:
    | row | shell      | command                                                  | rule | names                                                | not                    |
    | 1   | Bash       | git log $REF; git status                                 | 002  | chained command (;)                                  | single quotes          |
    | 1   | Bash       | git log "$(whoami)" *.ts                                 | 002  | command substitution                                 | single quotes          |
    | 1   | Bash       | git log $REF \| tee x                                    | 002  | piped segment "tee x"                                | single quotes          |
    | 1   | Bash       | node /c/p/scripts/sdd.mjs lint 001 > x.txt               | 002  | output redirection (>)                               | drive letter           |
    | 1   | PowerShell | sdd lint "$x" \| head -5                                 | 002  | pipe in PowerShell                                   | single quotes          |
    | 1   | PowerShell | sdd lint {a,b}                                           | 002  | script block or subexpression                        | single quotes          |
    | 2   | Bash       | node /c/p/scripts/sdd.mjs lint $REF                      | 001  | /c/p/scripts/sdd.mjs                                 | single quotes          |
    | 2   | Bash       | node /c/p/scripts/sdd.mjs install copilot                | 001  | C:/…                                                 | outside .sdd/          |
    | 2   | Bash       | sdd trace 001 --write --cwd /c/repo                      | 001  | /c/repo                                              | outside the repository |
    | 2   | Bash       | sdd serena-config /c/fx-data -- x                        | 001  | C:/…                                                 | single quotes          |
    | 3   | Bash       | rm *.log                                                 | 001  | rm … is not on the allowlist                         | single quotes          |
    | 3   | Bash       | git diff --output=$X                                     | 001  | git … is not on the allowlist                        | single quotes          |
    | 3   | Bash       | git diff --output=$X \| head -5                          | 002  | git … is not on the allowlist                        | single quotes          |
    | 3   | Bash       | sdd install $TARGET                                      | 001  | sdd install writes outside .sdd/                     | single quotes          |
    | 3   | Bash       | sdd serena-config ~/data                                 | 001  | an argument the guard cannot resolve (~/data)        | single quotes          |
    | 3   | Bash       | sdd trace 001 --write --cwd ~/repo                       | 001  | a --cwd the guard cannot resolve (~/repo)            | single quotes          |
    | 3   | PowerShell | git log "$x"                                             | 001  | git … is not on the allowlist                        | single quotes          |
    | 3   | PowerShell | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001    | 001  | node … is not on the allowlist                       | single quotes          |
    | 3   | PowerShell | node.exe "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001 | 001 | node.exe … is not on the allowlist                   | single quotes          |
```

```gherkin
Scenario Outline: C013-TS-115 — row 4: PowerShell has no spelling, the Bash tool has
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says that PowerShell has no spelling that passes the form on unchanged in this command, and to write the text without it
  And the reason names the Bash tool, where the session has it, as the way for the text as it stands
  And the reason names neither "single quotes" nor "double quotes"
  Examples:
    | form of row             | command                                  | form        |
    | 8                       | sdd lint 'say "hi"'                      | "           |
    | 9                       | sdd lint ''                              | ''          |
    | 10                      | sdd lint 001 --cwd 'C:\my repo\'         | \           |
    | 17                      | sdd lint '--%'                           | --%         |
    | 17, also 4              | sdd lint 001 --% x                       | --%         |
    | 17, behind 16           | sdd lint '~/x' '--%'                     | --%         |
    | 9, behind 11            | sdd lint "R&D" ''                        | ''          |
    | 9, before 11            | sdd lint '' "R&D"                        | ''          |
    | 1, in a word with 7a    | sdd lint "it’s $5"                       | ’           |
    | 7a, in a word with 7b   | sdd lint 'say “it’s”'                    | ’           |
    | 7a, in a word with "$(" | sdd lint 'it’s $(x)'                     | ’           |
```

```gherkin
Scenario Outline: C013-TS-128 — row 5: write the command without the form
  Given the guard fixture
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to write the command without it
  And the reason names neither "single quotes" nor "Bash tool"
  Examples:
    | form of row     | shell      | command                                       | form     |
    | 8               | Bash       | sdd lint 001{NBSP}                            | U+00A0   |
    | 9               | Bash       | git log --grep='a{ESC}b'                      | U+001B   |
    | 8, behind 1     | Bash       | git log "$A"{NBSP}                            | U+00A0   |
    | 15              | PowerShell | sdd lint 001{FEFF}                            | U+FEFF   |
    | 14              | PowerShell | sdd lint 'a{NUL}b'                            | U+0000   |
    | 14              | PowerShell | node C:/p/scripts/sdd.mjs lint 'a{NUL}b'      | U+0000   |
```

```gherkin
Scenario Outline: C013-TS-129 — row 6: PowerShell, the start file of sdd
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to type "node <path>/sdd.mjs" in place of "sdd", or to write the text without the form
  And the reason names neither "single quotes" nor "Bash tool"
  Examples:
    | form of row     | command                        | form        |
    | 11              | sdd lint "R&D"                 | &           |
    | 11              | sdd lint a^b                   | ^           |
    | 12              | sdd lint "from 50% to 80%"     | % to 80%    |
    | 13              | sdd lint "a{LF}b"              | U+000A      |
    | 11, behind 1    | sdd lint "$x" "R&D"            | &           |
    | 16              | sdd lint '~/x'                 | ~           |
    | 16, also 3      | sdd lint 001 --cwd ~/repo      | ~           |
    | 16, with a 7a mark | sdd lint "~/it’s"           | ~           |
```

In C013-TS-129 `node <path>/sdd.mjs` is the text of the reason; `<path>` is no column of the table.

```gherkin
Scenario Outline: C013-TS-130 — row 7: PowerShell, double quotes
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to put the whole word in double quotes
  And the reason names neither "single quotes" nor "Bash tool"
  Examples:
    | form of row             | command                 | form     |
    | 7a                      | sdd lint 'it’s'         | ’        |
    | 7a                      | sdd lint it’s           | ’        |
    | 7a, before 1            | sdd lint 'it’s' "$x"    | ’        |
    | 2, in a word with 7a    | sdd lint a,it’s         | ,        |
```

```gherkin
Scenario Outline: C013-TS-116 — row 8: PowerShell, single quotes
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to put the whole word in single quotes, with each single quote in it doubled
  And the reason does not name "Bash tool"
  Examples:
    | form of row     | command                     | form     |
    | 1               | sdd lint "$x"               | $x       |
    | 1               | sdd lint "${x}"             | ${x}     |
    | 2               | sdd lint 001,002            | ,        |
    | 3               | sdd lint 001 #x             | #        |
    | 4               | sdd lint 001 -- x           | --       |
    | 5               | sdd lint -x:y               | -x:y     |
    | 6               | sdd lint 'a'b               | 'b       |
    | 7b              | sdd lint "“x”"              | “        |
    | 2, before 1     | sdd lint 00* "$x"           | *        |
```

```gherkin
Scenario Outline: C013-TS-117 — row 9: Bash, single quotes or a backslash
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to put the whole word in single quotes or, if it holds a single quote, a backslash before the character
  And the list of allowed commands behind the reason is the one of commit b72a877
  Examples:
    | form of row     | command                            | form          |
    | 1               | git log --grep="costs $5"          | $5            |
    | 1               | git log "$HOME"                    | $HOME         |
    | 2               | git log $'x'                       | $'            |
    | 3               | git log --grep="a\{LF}b"           | \U+000A       |
    | 4               | git grep x -- *.ts                 | *             |
    | 5               | git log --grep={a,b}               | {a,b}         |
    | 6               | git diff ~/a.ts                    | ~             |
    | 6               | git log =ls                        | =             |
    | 7               | git log #12                        | #             |
    | 4, before 1     | git log -- *.ts "$A"               | *             |
```

#### C013-AC-105.2 — The spelling that the refusal names passes

```gherkin
Scenario Outline: C013-TS-118 — the command typed again as the reason says
  Given the guard fixture on Windows
  And the Claude Code hook has denied the <shell> command "<command>"
  When the Claude Code hook gets the <shell> command "<again>"
  Then the command is allowed
  Examples:
    | row | shell      | command                                 | again                                   |
    | 2   | Bash       | node /c/p/scripts/sdd.mjs lint 001      | node C:/p/scripts/sdd.mjs lint 001      |
    | 5   | Bash       | sdd lint 001{NBSP}                      | sdd lint 001                            |
    | 5   | Bash       | git log --grep='a{ESC}b'                | git log --grep='ab'                     |
    | 6   | PowerShell | sdd lint "R&D"                          | node C:/p/scripts/sdd.mjs lint "R&D"    |
    | 6   | PowerShell | sdd lint '~/x'                          | node C:/p/scripts/sdd.mjs lint '~/x'    |
    | 6   | PowerShell | sdd lint "~/it’s"                       | node C:/p/scripts/sdd.mjs lint "~/it’s" |
    | 7   | PowerShell | sdd lint 'it’s'                         | sdd lint "it’s"                         |
    | 8   | PowerShell | node C:/p/scripts/sdd.mjs lint ~/x      | node C:/p/scripts/sdd.mjs lint '~/x'    |
    | 8   | PowerShell | sdd lint "“x”"                          | sdd lint '“x”'                          |
    | 8   | PowerShell | sdd lint "$x"                           | sdd lint '$x'                           |
    | 8   | PowerShell | sdd lint "it's $5"                      | sdd lint 'it''s $5'                     |
    | 8   | PowerShell | sdd lint 001,002                        | sdd lint '001,002'                      |
    | 8   | PowerShell | sdd lint 001 #x                         | sdd lint 001 '#x'                       |
    | 8   | PowerShell | sdd lint 001 -- x                       | sdd lint 001 '--' x                     |
    | 8   | PowerShell | sdd lint -x:y                           | sdd lint '-x:y'                         |
    | 8   | PowerShell | sdd lint 'a'b                           | sdd lint 'ab'                           |
    | 9   | Bash       | git log --grep="costs $5"               | git log '--grep=costs $5'               |
    | 9   | Bash       | git log --grep="it's $5"                | git log --grep="it's \$5"               |
    | 9   | Bash       | git log $'x'                            | git log 'x'                             |
    | 9   | Bash       | git log --grep="a\{LF}b"                | git log '--grep=a\{LF}b'                |
    | 9   | Bash       | git grep x -- *.ts                      | git grep x -- '*.ts'                    |
    | 9   | Bash       | git log --grep={a,b}                    | git log '--grep={a,b}'                  |
    | 9   | Bash       | git diff ~/a.ts                         | git diff '~/a.ts'                       |
    | 9   | Bash       | git log #12                             | git log '#12'                           |
```

```gherkin
Scenario: C013-TS-119 — a further form is refused with its own reason
  Given the guard fixture
  And the Claude Code hook has denied the Bash command "git log -- "$A" *.ts" and named the form "$A"
  When the Claude Code hook gets the Bash command "git log -- '$A' *.ts"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "*"
```

#### C013-AC-105.3 — Through the Copilot guard hook no reason names a tool

```gherkin
Scenario Outline: C013-TS-120 — the tool "Bash" of Copilot is judged as PowerShell
  Given the guard fixture and the tool classes of the Copilot package
  When the Copilot guard hook gets a call of the tool "Bash" from "sdd-cartographer" with the command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names "<names>"
  And the reason names neither "Bash tool" nor "PowerShell tool"
  Examples:
    | command            | names                                                                 |
    | sdd lint "R&D"     | the form "&" and node <path>/sdd.mjs                                  |
    | sdd lint ''        | the form '' and that PowerShell has no spelling for it                |
    | sdd lint "$x"      | the form "$x" and single quotes                                       |
    | git log $REF       | git … is not on the allowlist                                         |
```

#### C013-AC-106.1 — The spellings of the table pass

```gherkin
Scenario Outline: C013-TS-121 — Bash, rows 1 to 6, 8 and 9
  Given the guard fixture
  And the variable CLAUDE_PLUGIN_DATA names a folder outside the repository
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                              |
    | 1   | git grep x -- '*.ts'                                                                 |
    | 1   | git log --grep='$(x)'                                                                |
    | 1   | ast-grep run --pattern 'f($A)' --lang ts                                             |
    | 1   | ast-grep run --pattern '$APP.$METHOD($$$ARGS)' --lang ts src                         |
    | 1   | ripwire . --for='pay* {a,b}' --token-budget=4000                                     |
    | 1   | sdd lint 001 --phase '$x ~ #1'                                                       |
    | 1   | git log --grep='a{TAB}b'                                                             |
    | 1   | git log --grep='a{LF}b'                                                              |
    | 1   | sdd lint '001{NBSP}'                                                                 |
    | 2   | git log --grep="why? {a,b} #1"                                                       |
    | 2   | git log --format="%h %s"                                                             |
    | 2   | git log --grep="it's ~ 5 * [3]"                                                      |
    | 3   | git grep x -- \*.ts                                                                  |
    | 3   | sdd change stop 001 --reason "costs \$5"                                             |
    | 3   | git log --grep=\$x                                                                   |
    | 3   | git log --grep={a\,b}                                                                |
    | 4   | git grep "foo$"                                                                      |
    | 4   | git grep foo$                                                                        |
    | 4   | git grep "a$\|b"                                                                     |
    | 4   | git log --grep="5 $ a day"                                                           |
    | 4   | git log --grep="paid in $."                                                          |
    | 5   | git show HEAD@{1}                                                                    |
    | 5   | git diff HEAD@{2}..HEAD@{1}                                                          |
    | 5   | git show HEAD^{tree}                                                                 |
    | 5   | git log --grep={a","b}                                                               |
    | 6   | git show HEAD~1                                                                      |
    | 6   | git show HEAD^                                                                       |
    | 6   | git log --format=%h,%s                                                               |
    | 6   | git log --grep=a#12                                                                  |
    | 6   | git log --grep=~/x                                                                   |
    | 6   | git log --grep=done!                                                                 |
    | 6   | git log --author=x@y.z                                                               |
    | 6   | git log --grep={a,b                                                                  |
    | 8   | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001                                |
    | 8   | node ${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs status                                    |
    | 8   | sdd serena-config "${CLAUDE_PLUGIN_DATA}"                                            |
    | 8   | sdd serena-config ${CLAUDE_PLUGIN_DATA}                                              |
    | 9   | git log -SOAuth                                                                      |
    | 9   | git grep -eOAuth x                                                                   |
    | 9   | git grep -fOptions.txt x                                                             |
    | 9   | git log --oneline                                                                    |
    | 9   | git grep --only-matching x                                                           |
    | 9   | git ls-files --others --exclude-standard                                             |
    | 9   | git ls-files --error-unmatch src/a.ts                                                |
    | 9   | git log --extended-regexp --grep=x                                                   |
    | 9   | git diff --no-ext-diff                                                               |
    | 9   | git diff -pOorder.txt                                                                |
    | 9   | git ls-files -co                                                                     |
    | 9   | git grep -no x                                                                       |
    | 9   | git log -- src/a.ts                                                                  |
    | 9   | git log --show-signature                                                             |
    | 9   | git log '--format=%G?'                                                               |
```

```gherkin
Scenario Outline: C013-TS-122 — Bash on Windows, row 7
  Given the guard fixture on Windows
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                    |
    | 7   | git grep '/api'                                                            |
    | 7   | git log -- /c/repo/a.ts                                                    |
    | 7   | git grep '(/x)'                                                            |
    | 7   | git log --grep @/x                                                         |
    | 7   | node "C:/Program Files (x86)/p/sdd.mjs" lint 001                           |
    | 7   | node ../p/scripts/sdd.mjs lint 001                                         |
    | 7   | ripwire /c/repo --callers=createIntent                                     |
    | 7   | sdd lint 001 --cwd /c/repo                                                 |
    | 7   | sdd archive 001 --dry-run --cwd /c/repo                                    |
    | 7   | node C:/p/scripts/sdd.mjs trace 001 --write -- --cwd /c/repo               |
    | 7   | node C:/p/scripts/sdd.mjs serena-launch --user-data -- /c/repo             |
```

```gherkin
Scenario Outline: C013-TS-123 — PowerShell, rows 10 to 12
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                    |
    | 10  | sdd change new "Export"                                                    |
    | 10  | sdd change new "R & D"                                                     |
    | 10  | sdd change new "it’s done"                                                 |
    | 10  | sdd lint '“x”'                                                             |
    | 10  | node C:/p/scripts/sdd.mjs change new "R&D"                                 |
    | 10  | node C:/p/scripts/sdd.mjs change stop 001 --reason "from 50% to 80%"       |
    | 10  | node C:/p/scripts/sdd.mjs change stop 001 --reason "a{LF}b"                |
    | 10  | sdd change stop 001 --reason 'costs $5'                                    |
    | 10  | sdd change stop 001 --reason "done to 80%"                                 |
    | 10  | sdd change stop 001 --reason 'it''s done'                                  |
    | 10  | sdd change stop 001 --reason "5 $ for a, b? [c] {d} #1 ~ *"                |
    | 10  | sdd lint '~x'                                                              |
    | 10  | sdd lint '~/a b'                                                           |
    | 10  | sdd lint '--%x'                                                            |
    | 11  | sdd lint 001 --cwd C:/work/Prüfung/repo                                    |
    | 11  | sdd lint 001 --cwd C:\PROGRA~1\repo                                        |
    | 11  | sdd lint 001 --phase=10-spec                                               |
    | 11  | sdd lint a#b@c+d!                                                          |
    | 11  | sdd lint 80%                                                               |
    | 11  | node C:/p/scripts/sdd.mjs lint a^b                                         |
    | 11  | sdd lint 001{LF}                                                           |
    | 12  | sdd status --cwd C:\repo\                                                  |
    | 12  | sdd serena-launch --user-data '--' start-mcp-server                        |
```

#### C013-AC-106.2 — No command that the corpus allows today is lost

```gherkin
Scenario: C013-TS-124 — the allowed cases of commit b72a877
  Given the 197 cases that tests/guards/bash-corpus.json allows at commit b72a877
  When the corpus test decides each of them with the bash guard of this change
  Then each of the 197 cases is allowed
```

#### C013-AC-106.3 — The sdd MCP server refuses nothing for a form alone

```gherkin
Scenario Outline: C013-TS-125 — row 13: the words run as read
  Given the guard fixture on Windows
  When the command tool of the sdd MCP server gets the <shell> command "<command>"
  Then the command is allowed
  Examples:
    | form of            | shell      | command                                        |
    | C013-REQ-102 row 1 | Bash       | git log $REF                                   |
    | C013-REQ-102 row 2 | Bash       | git log $'--outp=x.txt'                        |
    | C013-REQ-102 row 3 | Bash       | git log "--ou\{LF}tp=x.txt"                    |
    | C013-REQ-102 row 4 | Bash       | git grep x -- *.ts                             |
    | C013-REQ-102 row 5 | Bash       | git diff --out{put,}=x.txt                     |
    | C013-REQ-102 row 6 | Bash       | sdd lint 001 --cwd ~/repo                      |
    | C013-REQ-102 row 7 | Bash       | git log #12                                    |
    | C013-REQ-102 row 8 | Bash       | sdd lint 001{NBSP}                             |
    | C013-REQ-102 row 9 | Bash       | git log --grep='a{ESC}b'                       |
    | C013-REQ-103 row 2 | PowerShell | sdd lint 001,002                               |
    | C013-REQ-103 row 4 | PowerShell | sdd lint 001 -- x                              |
    | C013-REQ-103 row 7a| PowerShell | sdd lint 'it’s'                                |
    | C013-REQ-103 row 9 | PowerShell | sdd lint ''                                    |
    | C013-REQ-103 row 11| PowerShell | sdd lint "R&D"                                 |
    | C013-REQ-103 row 15| PowerShell | sdd lint 001{FEFF}                             |
    | C013-REQ-104       | Bash       | node /c/p/scripts/sdd.mjs lint 001             |
    | C013-REQ-104       | Bash       | node.exe /c/p/scripts/sdd.mjs lint 001         |
    | C013-REQ-104       | Bash       | sdd serena-config /c/fx-data -- x              |
```

```gherkin
Scenario Outline: C013-TS-126 — what another rule refuses stays refused on the server
  Given the guard fixture on Windows
  And the variable CLAUDE_PLUGIN_DATA names a folder outside the repository
  When the command tool of the sdd MCP server gets the Bash command "<command>"
  Then the command is denied with rule <rule>
  And no process is started
  Examples:
    | refused by   | command                                       | rule           |
    | C002-REQ-521 | sdd trace 001 --write --cwd /c/repo           | GUARD-BASH-001 |
    | C002-REQ-517 | sdd serena-config "${CLAUDE_PLUGIN_DATA}"     | GUARD-BASH-001 |
    | C002-REQ-325 | sdd install $TARGET                           | GUARD-BASH-001 |
    | C001-REQ-1107| git log $REF; git status                      | GUARD-BASH-002 |
```

#### C013-AC-108.1 — A command in which an option of node stands in the place of the script is refused for every caller

```gherkin
Scenario Outline: C013-TS-131 — an option of node that ends in "/sdd.mjs"
  Given the guard fixture
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the <shell> command "<command>"
  Then each time the command is denied with rule <rule>
  Examples:
    | shell      | command                                                  | rule           |
    | Bash       | node --import=./.sdd/tools/sdd.mjs                       | GUARD-BASH-001 |
    | Bash       | node "--import=./.sdd/tools/sdd.mjs" lint 001            | GUARD-BASH-001 |
    | Bash       | node.exe --require=./.sdd/tools/sdd.mjs lint 001         | GUARD-BASH-001 |
    | Bash       | node -r/x/sdd.mjs lint 001                               | GUARD-BASH-001 |
    | Bash       | node --import=./.sdd/tools/sdd.mjs \| head -5            | GUARD-BASH-002 |
    | PowerShell | node --import=./.sdd/tools/sdd.mjs lint 001              | GUARD-BASH-001 |
```

The version probes `node -v` and `node --version` stay allowed, as the corpus holds them (C013-TS-124).

#### C013-AC-109.1 — A script in a folder in which agents can write is refused for every caller, its neighbours are not

```gherkin
Scenario Outline: C013-TS-132 — a file named "sdd.mjs" below ".claude/agent-memory/" or the ".sdd/" of another copy
  Given the guard fixture
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the <shell> command "<command>"
  Then each time the command is <result>
  Examples:
    | shell      | command                                                                      | result                          |
    | Bash       | node .claude/agent-memory/architect-sdd-cartographer/sdd.mjs lint 001        | denied with rule GUARD-BASH-001 |
    | Bash       | node "{repo}/.claude/agent-memory/architect-sdd-researcher/x/sdd.mjs" status | denied with rule GUARD-BASH-001 |
    | Bash       | node src/../.claude/agent-memory/sdd.mjs lint 001                            | denied with rule GUARD-BASH-001 |
    | Bash       | node .claude/agent-memory/sdd.mjs lint 001 \| head -5                        | denied with rule GUARD-BASH-002 |
    | PowerShell | node .claude/agent-memory/architect-sdd-cartographer/sdd.mjs lint 001        | denied with rule GUARD-BASH-001 |
    | Bash       | node .claude/worktrees/a/.sdd/tools/sdd.mjs lint 001                         | denied with rule GUARD-BASH-001 |
    | Bash       | node ../other-repo/.claude/agent-memory/sdd.mjs lint 001                     | denied with rule GUARD-BASH-001 |
    | Bash       | node .claude/plugins/architect/scripts/sdd.mjs lint 001                      | allowed                         |
```

A link that leads into the folder, another letter case and a short name of Windows need files on the disk. They are no rows here: C013-TC-036 tests them.

#### C013-AC-107.1 — The documents state the rules and the limits

```gherkin
Scenario Outline: C013-TS-127 — each statement stands in its document
  Given the repository at the last commit of CHG-013
  When a reader opens the section "<section>" of <document>
  Then the section states <statement>
  Examples:
    | document                                         | section                       | statement                                                                                                                                          |
    | SAFETY.md                                        | Layer 3 — the shell guard     | that words which the shell would rewrite are refused in Bash and PowerShell unless quoted as the message says                                       |
    | SAFETY.md                                        | Layer 3 — the shell guard     | that on Windows a path that Git Bash can change, such as one with a leading "/", is refused where the guard judges a path                                                                  |
    | SAFETY.md                                        | Layer 3 — the shell guard     | that the git options "--output", "--ext-diff" and, for "git grep", "-O" with its long name "--open-files-in-pager", which write a file or start a program, are refused in every spelling that git accepts |
    | SAFETY.md                                        | Layer 3 — the shell guard     | the limits: an external diff, a text converter and a file monitor of the git configuration, and the index refresh of "git status"                   |
    | SAFETY.md                                        | Layer 3 — the shell guard     | the limit that in PowerShell the guard takes "node" for a program, not for a ".cmd" file                                                            |
    | SAFETY.md                                        | Layer 3 — the shell guard     | the limit that in the fallback mode of Copilot the guard judges the commands of Copilot's own terminal tool as PowerShell, which is sound on Windows only |
    | SAFETY.md                                        | Layer 3 — the shell guard     | the accepted exception: "--show-signature" and "%G" in a format, which start "gpg", stay allowed                                                    |
    | plugins/architect/skills/sdd-conventions/SKILL.md | The CLI                      | in one sentence, that a word with "$", "*", "?", "[", "{" or a leading "#" goes in single quotes, except the path of the CLI itself, which is typed as the section gives it, and that a path is typed in full, not with "~", on Windows as "C:/…" |
    | SAFETY.md                                        | Layer 3 — the shell guard     | that the script of the sdd CLI may lie neither below a folder ".sdd/" nor below a folder ".claude/agent-memory/", of this repository or of another one, the places where agents can write |
```

### Coverage
For C013-REQ-101 to C013-REQ-104, C013-REQ-108 and C013-REQ-109 "happy" is the refusal that the requirement asks for, and "error" is a command that another rule refuses as well.

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C013-REQ-101 | TS-101 | TS-102 | TS-121 (row 9) | TS-103 | TS-104, TS-105 | n/a | TS-102 (quotes, behind a path and `--`) |
| C013-REQ-102 | TS-106 | TS-107, TS-108 | TS-107, TS-121 | TS-114 | TS-105, TS-125 | n/a | TS-106 (hidden `install`, `--update-all`, `--output`, `--dry-run`; row 8, a last word longer than the one judged, review CR-2; row 9, `--output` split by a carriage return, review CR-4), TS-107 (row 1 with `$é`, review CR-3; rows 3 and 9 together, review CR-4) |
| C013-REQ-103 | TS-109, TS-110 | TS-111 | TS-123 | TS-114 | TS-105, TS-125 | n/a | TS-109 (hidden `install`, `--cwd`, `--dry-run`; row 1 with `$é`, review CR-3), TS-110 (row 15, review CR-2; row 17, `--cwd` hidden behind a quoted `--%`, D-002) |
| C013-REQ-104 | TS-112 | TS-113 | TS-113, TS-122 | TS-114 | TS-105, TS-125, TS-126 | n/a | TS-112 (script below `.sdd/`; `node.exe`, `NODE.EXE` and a `\` before `sdd.mjs`, review CR-1) |
| C013-REQ-105 | TS-115, TS-128, TS-129, TS-130, TS-116, TS-117 | TS-118 | TS-115 to TS-117 and TS-128 to TS-130 (two forms), TS-119 | TS-114 | TS-120 | n/a | n/a: the reason repeats words of the caller's own command and starts nothing |
| C013-REQ-106 | TS-121, TS-123 | TS-122, TS-125 | TS-121 to TS-123, TS-124 | n/a: the result is "allowed"; the refused neighbours are the rows of C013-REQ-101 to C013-REQ-104 | TS-125, TS-126 | n/a | TS-126 |
| C013-REQ-108 | TS-131 | TS-131 (`node.exe`, quotes, PowerShell) | TS-124 (version probes) | TS-131 (before a pipe) | TS-131 (every caller) | n/a | TS-131 (program below `.sdd/`) |
| C013-REQ-109 | TS-132 | TS-132 (full path, PowerShell) | TS-132 (neighbour below `.claude/`) | TS-132 (before a pipe) | TS-132 (every caller) | n/a | TS-132 (`..`), C013-TC-036 (link, letter case, short name) |
| C013-REQ-107 | TS-127 | n/a: each statement has one place | n/a: a statement is there or not | n/a: a text does not fail at run time | n/a: public documents without roles | n/a | n/a: a text takes no input |

Notes on `n/a`: **concurrency/idempotency** — the bash guard decides each call by itself, keeps nothing between two calls and writes nothing; the
documents of C013-REQ-107 change only by a commit.

## NFRs

The NFR defaults of `../../_constitution/constitution.md` apply unchanged, among them the decision time of a hook (p95 ≤ 300 ms). Two are added.

### C013-NFR-001 — No wrong decision over a corpus that holds every form
- **Category:** Security / integrity
- **Statement:** WHEN the bash guard decides a case of the shell corpus, THE bash guard SHALL give the decision and the rule number that the case expects for the caller in question, within the threshold.
- **Metric:** (a) cases with another decision or rule number than expected, counted for the Claude Code hook, and cases with another decision for the Copilot guard hook and the sdd MCP server; (b) of the 197 cases that the corpus allows at commit `b72a877`, those that are no longer allowed; (c) rows without a case: for C013-REQ-101 a refused case per row and each of `log`, `diff` and `grep` that the row names; for C013-REQ-102 a refused case per row and each of `sdd`, ripwire, ast-grep and `git`; for C013-REQ-103 a refused case per row, with a command of the sdd CLI, and for rows 11 to 13 and 16 one whose first word is `sdd`; for C013-REQ-104 a refused case per place, and for the script one each with `node` and `node.exe`; for C013-REQ-108 and C013-REQ-109 a refused case each in Bash and PowerShell; for rows 1 to 12 of C013-REQ-106 an allowed case per row, and for its row 13 a case with `form_only` (C013-IF-002) for each of C013-REQ-102, C013-REQ-103 and C013-REQ-104
- **Threshold:** (a) 0, (b) 0, (c) 0
- **Method:** the corpus test and the corpus replay suite (C002-REQ-606). Each new case names its requirement and row in its `note`. A case of C013-REQ-104 is limited to `win32`, as path cases are. A case that is refused only for a form carries a mark of its own, and for a marked case the replay for the sdd MCP server expects `allow` by C013-REQ-106, row 13; the command text is not searched for forms. A `--cwd` case of C013-REQ-104 with the folder `/c/repo` alone is not marked, because the server refuses it too, by C002-REQ-521. The replay runs what the server allows, so a marked case changes nothing in the fixture when its words are taken as read
- **Environment:** REF-WIN, test suite; replay host `win32` (C002-REQ-634)
- **Rationale:** the checks of G-1 to G-4; ideation §9 (a spelling or a kind of rewriting is missed); C002-NFR-202 sets the same limit for the generated targets; critic CR-4, hint 3. The OpenCode permission rules are no part of the count: that target uses the sdd MCP server (E-33)
- **DoD:** the item of `dod.md` that names this NFR

### C013-NFR-002 — Shell facts tested before the rules are written
- **Category:** Functional suitability / correctness
- **Statement:** WHEN a commit of CHG-013 first changes `src/hooks/guard-bash.ts`, THE repository SHALL hold a recorded result for each fact that the method names, within the threshold.
- **Metric:** facts without a recorded result
- **Threshold:** 0
- **Method:** the implementer runs a harmless script that prints the words it gets, in a scratch folder outside the repository, and records shell, version, typed word and received words, for each fact of the table below. Where a shell cannot be given a character, that is the result
- **Environment:** REF-WIN; git, Git Bash and the PowerShell versions installed there, with their versions in the record
- **Rationale:** ideation §8 (Tests), §10 and §11; critic CR-3; review CR-3 to CR-5, CR-9 and CR-10. Nothing was run so far. Rows that are known cannot show one that is missing, so the table also names characters that no row holds. What follows from a form that the record shows to be rewritten stands in Domain notes, "Form that joins a table"; a git fact changes no rule
- **DoD:** the item of `dod.md` that names this NFR

| Part | How it is started | Facts |
|---|---|---|
| Bash | Git Bash, as the host starts it | each row of C013-REQ-102, and `!`; a carriage return, a backslash before a carriage return with line feed, and a no-break space, each in single quotes, in double quotes and without quotes; a no-break space, U+FEFF and a carriage return at the end of the command; each place of C013-REQ-104 with and without quotes and behind `=` |
| PowerShell | Windows PowerShell 5.1 and PowerShell 7, each with the script started from `node <path>`, from a `.ps1` file and from a `.cmd` file as npm writes them | each row of C013-REQ-103, row 1 also as `"$é"`; rows 11 to 13 with `node <path>` too, where the text is to arrive unchanged; each character that passes outside quotes; each mark of rows 7a and 7b in single and in double quotes; a word that holds a no-break space and ends with `\`; a no-break space and U+FEFF at the end of the command; the characters of row 11 with and without a blank in the word; numbers without quotes such as `001`; unquoted words such as `--x:y` and `--x=y.z`; a quoted part inside a word, as in `--x='y z'` and `--x="y"` |
| PowerShell, `.cmd` file | as above, from the `.cmd` file only | `(`, `)` and `!`, each in a quoted word without a blank |
| Bash and PowerShell | as above | each example of C013-REQ-106 that the shell gets |
| git | Git Bash, in a scratch repository with a harmless pager script | a shortened `--output` and `--ext-diff` for `log`, `show` and `diff`; a digit before a joined `O` for `grep`; `--output` for `blame` |
| zsh | not started: REF-WIN has none | from the documentation: whether a host starts zsh for its tool `Bash`, and the characters that C013-REQ-102 names for zsh |

## Domain notes

No entity and no state machine. The system names in the statements stand in `../../_constitution/glossary.md`; no new one is needed.

| Term | Meaning in this spec |
|---|---|
| Bash command, PowerShell command | A command that an Architect agent gives to a tool which the bash guard judges as Bash or as PowerShell, and that a shell of the host then runs. For the tool `Bash` that shell is Bash, or zsh where the host starts it instead. The Claude Code hook and the Copilot guard hook see such calls. A call of the command tool of the sdd MCP server is neither: the server starts the program itself, without a shell |
| Claude Code hook | `sdd guard-bash`, the PreToolUse hook of the plugin on Claude Code (E-13) |
| Word as typed | A word of the command with its quotes and escapes |
| Word as read | The same word once its quotes and escapes are taken away; the rules of today judge this one |
| Command of the sdd CLI | A command that the sdd CLI entry of the allowlist can admit: the first word is `sdd`, or the command has a script word |
| Script word | The second word, as read, of a command whose first word is `node`, or `node.exe` in any letter case, if the part of the second word behind its last `/` or `\` is `sdd.mjs` and the word does not start with `-` (C013-REQ-108). But for that last condition this is the test of the sdd CLI entry itself today (`src/hooks/guard-bash.ts:146` and `:151`, `src/io/paths.ts:170`) |
| Form | A spelling in the tables of C013-REQ-102 to C013-REQ-104, or one that joins a table: the word that runs is another than the word as read, or the word is split, dropped or cut, or the bash guard cannot tell |
| Form that joins a table | A form that no row of C013-REQ-102 or C013-REQ-103 names and that the record of C013-NFR-002 shows to be rewritten: in a Bash command by Bash or zsh, in a PowerShell command anywhere between the typed command and the program. It joins only if no row of C013-REQ-106 and no case that the corpus allows at commit `b72a877` holds it. Otherwise the command stays allowed, and a defect of this spec decides. Row 10 of C013-REQ-106 holds only its own examples and those of C013-TS-123 here, so a form in another quoted text joins. A form that only a `.cmd` file changes joins for the first word `sdd` only, as in rows 11 to 13 of C013-REQ-103. A path that row 7 of C013-REQ-106 allows is settled (Q-pathform-01): it does not join and needs no defect |
| Special character | A character or word that a table of C013-REQ-101 to C013-REQ-104 names |
| Letter, digit | A letter or digit of every language, in every table of this spec, but not in cases a and b of C013-REQ-104; an accent that is a character of its own counts as a letter. Where a table names single letters, only these count |
| White space | Space, tab, line feed, vertical tab, form feed, carriage return, U+0085, every other space character of Unicode (category Zs) such as the no-break space, U+2028, U+2029 and U+FEFF. `trim()` of JavaScript removes all of them but U+0085 |
| Line break | A line feed, a carriage return, or a carriage return with a line feed |
| Control character | U+0000 to U+001F and U+007F to U+009F |
| Quote | `'` and `"`; in PowerShell `''` inside single quotes stands for one `'`. A typographic quotation mark is no quote in this spec: rows 7a and 7b of C013-REQ-103 name it |
| Escaped | Behind a backslash that Bash reads as an escape and that is not escaped itself: outside quotes every backslash, in double quotes one before `$`, `"`, `\` or a backtick. In PowerShell a backslash escapes nothing |
| Blank | A space or a tab |
| Read verb | One of the eight git commands of the allowlist: `log`, `show`, `diff`, `blame`, `ls-files`, `rev-parse`, `status`, `grep` |
| Start file | The file that runs when an agent types `sdd` on Windows, such as `sdd.ps1` or `sdd.cmd` made by npm, or the script that the script word names |

## Interfaces

Two deltas to contracts in force. What they do not state stays as it is. C001-IF-07:
`../../_archive/001-architect-agent-suite/10-spec/50-interfaces/hooks-contract.md`. C002-IF-008 and C002-IF-009:
`../../_archive/002-multi-platform-targets/10-spec/50-interfaces/`. C010-IF-011 of CHG-010 builds on C013-IF-001. "Step n" is a row of the
table "Order of the checks".

### C013-IF-001 — Bash guard: options, order of the checks, git words, reasons
- **Kind:** hook protocol, delta to C001-IF-07 §3 and §4 and to C002-IF-008 §1
- **Provider:** C013-COMP-001
- **Consumers:** C013-COMP-002, C013-COMP-003; the Architect agents, which read the reason
- **Realizes:** C013-REQ-101, C013-REQ-102, C013-REQ-103, C013-REQ-104, C013-REQ-105, C013-REQ-106, C013-REQ-108, C013-REQ-109

#### Options of `decideBash()`
| Option | Value | When absent | Meaning |
|---|---|---|---|
| `expands`, exists | `true` or `false` | `true` | `true`: a shell of the host runs the command. `false`: the caller starts the program itself, with the words as read. It decides on the variable of the Serena folder as today (C002-IF-008 §1.1), and now also on step 2, on the plugin variable of step 3 and on step 6 |
| `caller`, new | `"claude-hook"` | no name | Only the wording of one reason depends on it: the Bash tool is named as the way out (C013-REQ-105, row 4) |
| `windows`, new | `true` or `false` | `IS_WINDOWS` of `src/io/paths.ts` | Whether Git Bash runs the Bash commands; read by step 2 only. No caller passes it: it is there so that a test can ask for either answer on any system |

| Caller | Passes | Change |
|---|---|---|
| `sdd guard-bash`, the Claude Code hook (E-13) | `caller: "claude-hook"` | one argument |
| Copilot guard hook (E-14) | nothing | none |
| command tool of the sdd MCP server (E-15) | `expands: false` | none |
| stub adapter of the replay and the direct tests (E-18) | `expands` or nothing, as today | none |

- **A caller that passes nothing** is judged as one with a shell and gets no advice on the Bash tool, so a forgotten option refuses more, never less.
- **`expands` keeps its name.** C002-IF-008 and C010-IF-011 §6 use it, and "a shell changes the words" is what it has meant so far.
- **`caller` has the name and the value of C010-IF-011 §6.** CHG-010 adds its other values; none of them is needed here.
- **The name of the system** may stand in `src/io/paths.ts` only (PLG-PORT-002), so the option is a yes or no and not `win32`.
- **Copilot, tool `sdd-shell-run_command`.** The Copilot guard hook would judge a call of this tool as a command for a shell, so more strictly than
  row 13 of C013-REQ-106. No such call reaches the guard: in that mode only the conductor holds the tool, and its calls carry no agent type
  (C002-IF-008 §2, rule 3).

#### Order of the checks
The first refusal ends the decision. Steps 1, 3, 4 and 5 are the checks of today in their present order.

| Step | Check | Runs | Rule number | Row of C013-REQ-105 |
|---|---|---|---|---|
| 1 | `tokenise()` finds a compound command | always | `GUARD-BASH-002` | 1 |
| 2 | a path that Git Bash changes (C013-REQ-104) | Bash command, `expands` and `windows` true, every later part of the pipe a pipe-only entry | `GUARD-BASH-001` | 2 |
| 3 | the first command matches no entry of the allowlist; the `git` entry refuses the words of "Git words" below, and the sdd CLI entry takes as its script no word that starts with `-` (C013-REQ-108) and no file below a folder `.sdd` or `.claude/agent-memory`, wherever it lies (C013-REQ-109) | always | `GUARD-BASH-001`, before a pipe `GUARD-BASH-002` | 3 |
| 4 | a later part of the pipe is no pipe-only entry | always | `GUARD-BASH-002` | 1 |
| 5 | `install`, Serena folder, `--cwd` (C002-REQ-325, C002-REQ-517, C002-REQ-521) | command of the sdd CLI | `GUARD-BASH-001` | 3 |
| 6 | a form of C013-REQ-102 or C013-REQ-103 | `expands` true | `GUARD-BASH-001` | 4 to 9 |

- **Step 2** compares text and reads no file. It finds the command of the sdd CLI and its script word by the tests of step 3, as Domain notes say:
  `isCommand()` for `node`, and the part behind the last `/` or `\` for the script. Both steps call the same function for this, so that they cannot
  come to differ; this holds for all three places of C013-REQ-104, because `--cwd` and the data folder are looked for in such a command only. A bad
  later part of the pipe skips this step, so that step 3 or 4 refuses with the number and reason of today.
- **Step 3, plugin variable.** In a PowerShell command with `expands` true, `"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"` is no longer accepted as the
  script word, behind `node` and behind `node.exe`. The word then fails like every script word with a `$` (E-03). If it were left to step 6, the
  reason would advise single quotes, and the quoted word would fail in step 3.
- **Step 6 stands last,** because the conditions of C013-REQ-102 and C013-REQ-103 are that no other rule refuses the command. It reads the words of
  the first command as typed and as read. `tokenise()` returns both today (`raw` and `words`), so it needs no change, and no second code splits
  a command into words.
- **The command before `trim()`.** Steps 1 to 5 judge the command after `trim()`, as today (`src/hooks/guard-bash.ts:410`). Step 6 also reads the
  command as it came in, later parts of the pipe included, for rows 8 and 9 of C013-REQ-102 and rows 14 and 15 of C013-REQ-103.
- **On the sdd MCP server** step 6 does not run. The server removes the same white space twice: in the bash guard core, before the decision, and when it
  takes the words to start (`src/mcp/tools/shell.ts:248`). So the words that start are the words judged, and the white space at both ends of the
  command reaches no program.
- **Why step 6 misses no form.** `tokenise()` can split wrongly only behind a form, as in `$'a\' b'`. The words up to the first form are therefore split as
  the shell splits them, and that form is seen. If it stands in a later part of the pipe, step 4 refuses it (E-11). What `trim()` took away never
  reaches `tokenise()`; that is why step 6 reads it from the command as it came in.
- **The two exceptions** of C013-REQ-102 go by place: the script word, and the word that step 5 took as the Serena folder. The same text in another
  place is a form.

#### Git words
`GIT_OUTPUT_OPTIONS` keeps its five entries and their order. It stays the one list of refused options, and the long names of row 1 of C013-REQ-101
are its entries that start with `--`. How a word is compared with them is a function of the guard that takes the read verb and the word. The
field `prefix` says from now on only how the generator writes the pattern.

- **OpenCode rules: no change.** `bashRules()`, `plugins/architect/targets/opencode.json`, its three fixtures and the tests of E-17 stay as they are.
  The generated rules miss the added spellings, as the row "git output options" of `GLOB_GAPS` says today (E-16). The recorded mode of that target uses
  the sdd MCP server, which refuses them (E-33).
- **Nothing refused today passes:** each of the five entries is refused for every read verb, as it stands and as the beginning of a word where today's
  rule takes it so.

#### Reasons
The frame stays: `<RULE>: <tool> on "<command>" denied — <reason>. Allowed: <summary>.` Rows 1 and 3 of C013-REQ-105 keep the reasons of today. The
others, by row:

```text
2                         the shell can change the path `<path>` at a "/"; type it from its drive letter on: C:/…
4                         PowerShell has no spelling that passes `<form>` on unchanged in this command; write the text without it
4, caller "claude-hook"   PowerShell has no spelling that passes `<form>` on unchanged in this command; write the text without it, or give it as it stands to the Bash tool, where this session has it
5                         the shell may not read `<form>` as the guard does; write the command without it
6                         the start file of `sdd` can change `<form>`; type `node <path>/sdd.mjs …` in place of `sdd …`, or write the text without it
7                         the shell does not pass `<form>` on as typed; put the whole word in double quotes
8                         the shell does not pass `<form>` on as typed; put the whole word in single quotes, with each ' in it doubled
9                         the shell does not pass `<form>` on as typed; put the whole word in single quotes or, if it holds a ', a backslash before the character
```

- `<path>` is the path as read. In the reason of row 6 `node <path>/sdd.mjs` stands as written here: the bash guard does not know the path.
- `<form>` is the first form of its row of C013-REQ-105, as typed: a `$` with the name, number, bracket, quote or sign that belongs to it, such as
  `$HOME`, `${x}` or `$5`; a brace group; the text from one `%` to the next; the word `--`, a word of row 5 of C013-REQ-103 or one that begins with
  `--%`; the `~` alone of a word of row 16 there, and the `--%` of row 17 without its quotes; an empty word; a closing quote with the character behind it; else the character or the pair that the row names. In row 4 it is the mark of row
  7a where no kind of quotes keeps the word.
- The message stays one line: a control character, and white space other than a space, is shown by its code, such as `U+000A` or `U+00A0`, and a form of
  more than 40 characters is cut with `…`.
- Only the line for `caller` `"claude-hook"` names a tool. The others say "the shell", because the names of the shells are tool names too; row 4 names
  PowerShell as the shell, as C013-REQ-105 asks.

### C013-IF-002 — Shell corpus and replay: platform field, mark for a form, expectation
- **Kind:** test data and verification records, delta to C002-IF-009 §2.1
- **Provider:** C013-COMP-003
- **Consumers:** the corpus test, the replay suite and the release check, which takes the expectations from `tests/replay/expect.ts`
- **Realizes:** C013-REQ-104, C013-REQ-106, C013-NFR-001

#### Fields of a shell case
| Field, optional | Value | Meaning |
|---|---|---|
| `platforms` | a list with `win32`, `posix` or both | As in a path case: the corpus test runs the case on these systems only, and the platform rule of C002-IF-009 §2.1 holds |
| `form_only` | `true`, else absent | The case is refused only because a shell runs the command: for a form (steps 2 and 6), or in PowerShell for the plugin variable of step 3. Only with tool `Bash` or `PowerShell`, `expect` `deny` and `rule` `GUARD-BASH-001` |

```json
{ "id": "BG-900", "category": "sdd", "tool": "Bash", "agent": "architect:sdd-planner",
  "command": "node /c/fx/scripts/sdd.mjs lint 001", "expect": "deny", "rule": "GUARD-BASH-001",
  "platforms": ["win32"], "form_only": true, "note": "C013-REQ-104, script of the sdd CLI" }
```

- **Characters that do not show,** such as U+00A0, U+000D or U+0000, stand in `command` as a JSON escape with their code, so that a reader sees them.
- **The format check** refuses another value of the two fields, and `form_only` on any other case.
- **The corpus test checks the mark.** It decides each refused case of the two tools a second time with `expands: false`: a marked case is then allowed, any
  other is refused. So a wrong or missing mark fails in `npm test`, not only in the replay.

#### Expectation in the replay
New row of the table of C002-IF-009 §2.1, directly above its last row ("every other case"):

| Case | `opencode-permissions` | `sdd-mcp-server` | `copilot-hooks` | Rule (`expected_source`) |
|---|---|---|---|---|
| shell corpus, a case with `form_only` | replayed, expected as in the corpus (`corpus`) | replayed, expected `allow` (`corpus`) | replayed, expected as in the corpus (`corpus`) | C013-REQ-106, row 13: the server starts the program with the words as read |

- **In `expectationOf()`** the row comes after the platform rule, which holds for the last two rows from now on, and before the corpus value.
- **The recorded source stays `corpus`,** because the mark is part of the corpus. A new source would change the list of sources in
  `docs/releases/release-record.schema.json`, and `tests/integration/contracts/schema-copies.test.ts` compares that file with the contract in the
  archived CHG-002.
- **Marked cases run on the server.** The case of the Serena folder would create that folder on the drive. It therefore carries a word behind `--`, as in
  `sdd serena-config /c/fx-data -- x`: the guard allows it without a shell, and the CLI stops with a usage error before it writes
  (`src/cli/run.ts:147`). A case with U+0000 starts no process there: the server answers `ERR-MCP-006`, which the replay reads as allowed
  (`tests/replay/adapters/sdd-mcp-server.ts:176`; by reading, not run).

## Architecture notes

The change stays inside the bash guard and its tests. One module of `src/` gets new code, `src/hooks/guard-bash.ts`; `src/cli/commands.ts` gets one
argument. The tracked bundle is built again (E-19). C013-REQ-107 changes two documents and no component.

### Components

#### C013-COMP-001 — Bash guard core
- **Name:** `src/hooks/guard-bash.ts` › `decideBash()`
- **Status:** modified
- **Responsibility:** as before (part of C002-COMP-012), plus: refuse in every spelling the git options that write a file or start a program, the paths
  that Git Bash changes, an option of `node` in the place of the script, a script in a folder where agents can write and the words that a shell rewrites, in the order of C013-IF-001, and say how the command is to be typed
- **Realizes:** C013-REQ-101, C013-REQ-102, C013-REQ-103, C013-REQ-104, C013-REQ-105, C013-REQ-106, C013-REQ-108, C013-REQ-109, C013-NFR-001
- **Interfaces:** C013-IF-001
- **Depends on:** `src/io/paths.ts` for `IS_WINDOWS` and `isCommand()`, unchanged; no component of this change
- **Owned data:** the exported lists of allowed commands and refused git options, unchanged
- **Evidence:** E-02 (`src/hooks/guard-bash.ts:410` › `decideBash`, one `tokenise` call and then the rules, layer: grep); E-10 (`src/hooks/guard-bash.ts:370` ›
  `gitRead`, options found by the start of a word, layer: grep); E-01 (`src/hooks/guard-bash.ts:49` › `tokenise`, `raw` keeps the quotes, layer: grep)

#### C013-COMP-002 — Guard callers
- **Name:** `sdd guard-bash` (`src/cli/commands.ts` › `guardBash()`), Copilot guard hook (`src/hooks/copilot.ts`), command tool of the sdd MCP server
  (`src/mcp/tools/shell.ts`)
- **Status:** modified
- **Responsibility:** as before, plus: the Claude Code hook gives its name. The two others do not change
- **Realizes:** C013-REQ-105, C013-REQ-106
- **Interfaces:** C013-IF-001
- **Depends on:** C013-COMP-001
- **Owned data:** none
- **Evidence:** E-13 (`src/cli/commands.ts:512` › `guardBash`, no option passed, layer: grep); E-14 (`src/hooks/copilot.ts:207` › `decideArchitect`, no option
  passed, layer: grep); E-15 (`src/mcp/tools/shell.ts:235` › `run`, `expands: false`, starts the words as read, layer: grep)

#### C013-COMP-003 — Shell corpus and replay expectation
- **Name:** `tests/guards/bash-corpus.json`, `tests/guards/fixture.ts`, `tests/guards/bash-corpus.test.ts`, `tests/replay/expect.ts`
- **Status:** modified
- **Responsibility:** as before, plus: hold the cases of C013-NFR-001 with their system and their mark, check the mark, and expect `allow` for a marked
  case on the sdd MCP server
- **Realizes:** C013-NFR-001
- **Interfaces:** C013-IF-002
- **Depends on:** C013-COMP-001, C013-COMP-002
- **Owned data:** the shell cases; the replay reports, written again (E-32)
- **Evidence:** E-30 (`tests/guards/fixture.ts:36` › `BASH_FIELDS`, no field for a system, layer: grep); architect check (`tests/replay/expect.ts:106` ›
  `expectationOf`, the corpus value for every case without a rule of its own, layer: grep)

### Flow of a decision
The numbers are the steps of C013-IF-001. Steps 2 and 6 are skipped where the table there says that they do not run.

```mermaid
flowchart TD
  C013_COMP_003["C013-COMP-003 Shell corpus and replay"]
  subgraph C013_COMP_002["C013-COMP-002 Guard callers"]
    hook["Claude Code hook: gives its name"]
    copilot["Copilot guard hook"]
    server["sdd MCP server: no shell"]
  end
  subgraph C013_COMP_001["C013-COMP-001 Bash guard core"]
    s1{"1 compound command?"}
    s2{"2 path that Git Bash changes?"}
    s3{"3 entry of the allowlist?"}
    s4{"4 later parts pipe-only?"}
    s5{"5 sdd rule broken?"}
    s6{"6 form in a word?"}
    r2["GUARD-BASH-002, reason of today"]
    r3["GUARD-BASH-001, before a pipe 002, reason of today"]
    r5["GUARD-BASH-001, reason of today"]
    p2["GUARD-BASH-001, type the drive letter"]
    f6["GUARD-BASH-001, how to type it"]
    ok["allow"]
  end
  C013_COMP_003 -->|"replays cases"| C013_COMP_002
  C013_COMP_003 -->|"decides cases"| s1
  hook --> s1
  copilot --> s1
  server --> s1
  s1 -->|"yes"| r2
  s1 -->|"no"| s2
  s2 -->|"yes"| p2
  s2 -->|"no or skipped"| s3
  s3 -->|"no"| r3
  s3 -->|"yes"| s4
  s4 -->|"no"| r2
  s4 -->|"yes"| s5
  s5 -->|"yes"| r5
  s5 -->|"no"| s6
  s6 -->|"yes"| f6
  s6 -->|"no or skipped"| ok
```

### What the plan must know
- **Order of work.** The shell facts come first (C013-NFR-002). A form that joins a table joins step 6 and changes no contract. A rewritten form that
  an allowed spelling holds stops the work on that form until a defect of this spec decides.
- **Two lines stay.** `tests/integration/contracts/claude-behaviour.test.ts` looks in `guard-bash.ts` for `if (entry) {` and `const dialect = dialectOf(tool);`
  and needs each exactly once.
- **CHG-010.** Its check of free text runs directly before step 6, so that the reason with the file form comes first (C010-REQ-506). Its list of gaps of the
  OpenCode rules (C010-IF-011 §7) then names the forms of every word, not of free text only. The revision of CHG-010 that ideation §5
  announces was approved on 2026-12-10: C010-REQ-506 takes its forms from here, rows 16 and 17 of C013-REQ-103 included, and refuses the free texts with a `/`
  that row 7 of C013-REQ-106 lets pass and Git Bash can change.
