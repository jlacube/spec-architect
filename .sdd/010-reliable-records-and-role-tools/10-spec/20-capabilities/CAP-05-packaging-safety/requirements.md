---
id: "C010-CAP-05"
artifact: spec/requirements
change: "CHG-010"
phase: 10-spec
status: draft
capability: "packaging-safety"
---
# C010-CAP-05 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md` (E-nnn), the baseline survey (survey
E-nn). In C010-REQ-506, "form of C013-…", "form that joins a table", "typed", "as read", "letter", "digit" and "blank" have the meaning of the Domain notes in the
specification of CHG-013. The tables of C010-REQ-501, C010-REQ-502 and C010-REQ-506 are complete: what they do not name is decided as
before CHG-010, that is, with CHG-013 in place. Each row brings its corpus cases (C010-CON-07; C010-NFR-201).

### C010-REQ-501 — Allowlist with more read-only git forms, version probes and the pull request view
- **Delta:** MODIFIED C002-REQ-503
- **Pattern:** event-driven
- **Statement:** WHEN an Architect agent requests a Bash or PowerShell command, THE bash guard SHALL allow it only if it matches an entry of the allowlist in C001-IF-07 §3, in which the sdd CLI entry also accepts a bare `sdd …` command, the tool-versions entry also accepts `node --version` and the version probes of the table below for their callers, and the git entry also accepts the git forms of the table below, or if it is a command of the pull request view that C010-REQ-502 does not refuse, and deny it otherwise with rule `GUARD-BASH-001`.
- **Rationale:** ideation §5 (item 7); `C-31`, `A-23`; survey E-41, E-42, E-44. Exact rows, never a list of refused flags (C010-OA-002, Rejected, A). The list stays in the guard: a list in the project could be widened by the agents (`../../10-context/scope.md` §6). Languages (ideation §11): JavaScript, Python, Java, .NET, Rust and Go; a further one needs a row of its own. C001-REQ-1107 applies unchanged, and so does the PowerShell part of the allowlist, which holds the sdd CLI and the version probes only. `git -C` is no row and stays refused in every form, as today: git reads the configuration of the folder that it enters, and that can start a program; a repository without a `.git` folder of its own can lie anywhere among the files. Nobody needs the form, because the agents run from the repository root. CHG-013 is built first: C013-REQ-101 alone lists the refused words of the git entry, and the row on `git grep` changes its row 4 only (`../../10-context/current-state.md`).
- **Stories:** C010-US-501, C010-US-502
- **Priority:** Must
- **Acceptance:** C010-AC-501.1
- **Evidence:** E-118 — `src/hooks/guard-bash.ts:292` › `VERSION_PROBES` (seven exact probes; layer: grep); survey E-41 — `src/hooks/guard-bash.ts:360` › `GIT_READ` (eight read verbs, second word only; layer: grep); survey E-44 — `src/hooks/guard-bash.ts:416` › `decideBash` (`-o` denied for `git grep` too; layer: grep)

| Added | Allowed form | Condition |
|---|---|---|
| git tags | `git tag`; `git tag --list` or `git tag -l`, with at most one pattern that does not start with `-` | no other word, since `git tag <name>` writes |
| git branches | `git branch` with only `-a`, `-r`, `-v`, `-vv` or `--show-current` | no other word, since `git branch <name>` writes |
| git grep | `-o` and `--only-matching` | for `git grep` only: row 4 of C013-REQ-101 no longer holds for this verb; `--only-matching` passes already (C013-REQ-106, row 9). Everything else in C013-REQ-101 stays, so `-onOvim` stays refused by its row 2 |
| version probe, every caller | `npm --version`, `python --version`, `python3 --version`, `java --version`, `dotnet --version` | exact words |
| version probe, hook callers only | `cargo --version`, `rustc --version`, `go version` | exact words. The tools of Rust and Go may fetch the toolchain that a project names before they answer, so the sdd MCP server does not start them (C010-CON-03); the plan tests this, and the row may then become one for every caller |

### C010-REQ-502 — Pull request view for the conductor only
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a `gh` command matches no row of the table below, is a PowerShell command, or comes from another agent than the conductor, from the Copilot guard hook or from the sdd MCP server, THEN THE bash guard SHALL deny it with rule `GUARD-BASH-001`.
- **Rationale:** C010-DEC-002; C010-OA-002 ("What the guard admits in B"); C010-R-001 (Q3). Only the conductor answers P-01, so no specialist that reads the web or the code gets a way to GitHub. The sdd MCP server would start `gh` itself (finding F-9; E-117; C010-CON-03). On Copilot the conductor has no shell of its own in either mode (C002-REQ-306, C002-REQ-321), so there is no caller to serve. The view is no entry of the allowlist from which the OpenCode rules are generated (C002-REQ-207), so those rules hold no line for `gh` (E-119). PowerShell splits a list of fields at its commas, so the guard would judge other words than `gh` gets. Not in the table, and so refused: `--web`, `--watch`, `--repo`, a web address or a branch in place of a number, `--jq` and `--template` (an expression may read the environment, a token included), the log flags, `gh api`, aliases and extensions. An alias that hides a built-in command is tested before the rows are admitted; if one can, the rows are dropped (ideation §9).
- **Stories:** C010-US-501
- **Priority:** Must
- **Acceptance:** C010-AC-502.1

| Command | Options |
|---|---|
| `gh pr list` | `--state open`, `closed`, `merged` or `all`; `--limit <n>`; `--json <fields>` |
| `gh pr view`, with a pull request number or without one | `--json <fields>` |
| `gh pr checks`, with a pull request number or without one | `--required`; `--json <fields>` |
| `gh run list` | `--limit <n>`; `--json <fields>` |
| `gh run view` with a run number | `--json <fields>` |

A number and `<n>` are digits only; `<fields>` are letters and commas only. Each option stands at most once, with its value as the
next word and never joined to it by `=`. Without a number `gh` takes the pull request of the current branch.

### C010-REQ-503 — Questions about a pull request answered from the view
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01 asks for the state of a pull request of the repository, THE conductor SHALL answer from output of the pull request view that it read in the same turn, or say that it cannot read pull requests in this session.
- **Rationale:** C010-GOAL-05; `A-12` ("can I merge now?"). A state from an earlier turn may have changed. The second case covers hosts without the view and a `gh` that is missing or not signed in. Titles, descriptions and check names are text of others, so data (C010-CON-08). The rule of the conductor that limits its shell to `sdd`, git reads and version checks changes with it (E-127).
- **Stories:** C010-US-501
- **Priority:** Must
- **Acceptance:** C010-AC-503.1

### C010-REQ-504 — Read-only GitHub token recommended
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE plugin SHALL recommend, in its README and in the text that its doctor command prints, a GitHub token that can only read, and say there that with any other sign-in the bash guard is the only barrier between an agent and a `gh` command that writes.
- **Rationale:** Q-token-01 ("Recommend, no check"): nothing is checked, so the doctor gets no row, status or warning for it. The text names the read permissions of a fine-grained token that the five commands need; which ones `gh pr checks` needs is open in C010-R-001 (Follow-up questions) and is tested when the text is written.
- **Stories:** C010-US-501
- **Priority:** Must
- **Acceptance:** C010-AC-504.1

### C010-REQ-505 — A refusal names its cause
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the bash guard denies a command and neither C010-REQ-506, nor one of the rows 2 and 4 to 9 of C013-REQ-105, nor one of the rows 1 to 15 of the refusal texts of CHG-018 sets the reason, THE bash guard SHALL name in its message the first word, option or character of that command that no allowed form admits, or, where the command ends before an allowed form is complete, the words given and what has to follow them.
- **Rationale:** `gh run view` without a run number is the second case: each of its words is admitted, and the number is missing. Today every command that is not on the list gets the same reason (survey E-44; `C-31`, where one option was tried five times). The rows 2 and 4 to 9 of C013-REQ-105 and C010-REQ-506 name the cause themselves, with the way out. Rows 1 and 3 of C013-REQ-105 take over what the other refusal names, so their wording changes with this requirement (`../../10-context/current-state.md`). Rule codes and the form of the message stay (C001-IF-07 §4). The list of allowed commands after `Allowed:` changes with C010-REQ-501 and C010-REQ-502 and so differs per caller: it is the text of C010-IF-011 §5 for that caller, which keeps every part of the summary of C018-IF-001. The tests that fix one text for all callers today (E-120) take it per caller, so it offers the pull request view to no caller that C010-REQ-502 refuses. **Living scenario superseded (D-002).** The last step of C018-TS-121 (C018-AC-105.1 of C018-REQ-105, `.sdd/_living/CAP-cli-distribution.md:131`), by which the text after "Allowed:" is the summary of CHG-018 for every caller, no longer holds as written once CHG-010 is built: from then on that text is the one of C010-IF-011 §5 for the caller, which C010-TS-518 checks. C010-REQ-501 and C010-REQ-502, which make that text differ per caller, supersede that step (as `../../10-context/current-state.md` says), as the last step of C018-TS-121 superseded one of C013-TS-117; the other steps of C018-TS-121 and the statement of C018-REQ-105 stay (`../../10-context/current-state.md`, "Scenarios in force whose call or record changes"). **CHG-018 (D-003).** Its refusals name the cause already, with what passes instead: the folder or the word of C018-REQ-101 (`.sdd/_living/CAP-cli-distribution.md:258`), the session folder of C018-REQ-102 (`.sdd/_living/CAP-packaging-safety.md:1609`), the path word of C018-REQ-103 (`.sdd/_living/CAP-packaging-safety.md:1773`), the subcommand of C018-REQ-105 (`.sdd/_living/CAP-cli-distribution.md:112`), and `install` of C002-REQ-325; their texts are rows 1 to 15 of the refusal texts in the Interfaces of `.sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/spec.md`, and no case of this requirement changes them (C010-IF-011 §5, "Reasons of CHG-018 stand"). So in a session folder that lies in an agent folder every refusal of step 3 of C018-IF-001 keeps row 5, also for a `gh` command or a git form of C010-REQ-501, and where an earlier step refuses first, its reason stands (C018-TS-146, `.sdd/_living/CAP-packaging-safety.md:1659`). A command that no entry admits stays with this requirement, also where the script word is refused from one of its starts (C013-REQ-109; C018-IF-001, "Starts"), since CHG-018 gives that case the reason of today.
- **Stories:** C010-US-503
- **Priority:** Should
- **Acceptance:** C010-AC-505.1

### C010-REQ-506 — Free text that the shell could alter
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a free text in the argument form of an `sdd` command that an Architect agent gives to a shell itself matches a row of the table below, and no other requirement on the bash guard than C013-REQ-102 and C013-REQ-103 refuses the command, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001` and a reason that names the matching part of the text and the file form of that text.
- **Rationale:** C010-GOAL-06; `B-09` (`$0` became the name of the shell; survey E-30). C013-REQ-102 and C013-REQ-103 own the forms and refuse them in every word (Q-overlap-01 of CHG-013). For a free text the file form is a way out that needs no quoting, so the reason names it in place of the advice of C013-REQ-105. Row 3 is the one refusal that CHG-013 lacks: C013-REQ-106, row 7, lets a leading `/` pass where the bash guard judges no path, unless another requirement refuses it. It goes further than a leading `/`, because the shell record of CHG-013 (`docs/spikes/S-09-shell-words.md`, B-393 to B-424) shows Git Bash changing `a=/x`, `@/x`, `,/x`, `(/x)`, `$/x` and `-n/x` as well, and nobody has tested how these shapes combine. So the row names what passes (D-001): a text refused without need, such as `(see a/b)`, costs one file, a changed one damages a record. Only the argument that is the free text is judged, as it is typed, and no other word of the command; a word `--%` elsewhere in the command stays with C013-REQ-103. So in Bash `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" gate approve 001 10-spec --note "Approve"` passes, although its path holds `${`. Place of the check and several free texts in one command: C010-IF-011 §4. The sdd MCP server starts the command without a shell, so nothing is refused there for this reason (C002-IF-008 §1.1 rule 2). Under the Copilot guard hook the rule holds as on Claude Code. Sources: C010-R-001 (Q4); C013-NFR-002 records what each shell makes of the forms. Its words with a `/` hold few blanks, so the plan gives Git Bash each text that C010-TS-519 allows with a `/` in it before the check is written; one that is changed is a defect of this requirement.
- **Stories:** C010-US-504
- **Priority:** Must
- **Acceptance:** C010-AC-506.1

| Row | Command | The free text |
|---|---|---|
| 1 | Bash | holds a form of rows 1 to 7 or 9 of C013-REQ-102, or a form that joins that table |
| 2 | PowerShell | holds a form of C013-REQ-103, its rows 9, 14 and 15 excepted, or a form that joins that table |
| 3 | Bash, on Windows | holds, as read, in quotes or not, a part with a `/` that does not pass below: Git Bash can turn it into a Windows path |

Row 3 names what passes, as C013-REQ-104 does for a path. The text is the argument alone; the `=` between option and text is no part of it. It is cut into
parts behind each `=`, `,`, `;`, `'`, `"` and line break. A part that holds a `/` passes only if

- a. its first character other than a blank is one of `A` to `Z`, `a` to `z`, `0` to `9`, `.` and `~`; and
- b. behind its first `/` it holds no `:` that a `/` or a `.` follows directly, a `://` excepted.

A text whose first character other than a blank is `-` passes in no part that holds a `/`.

| Passes | Does not pass |
|---|---|
| `see src/a.ts, and/or b/c`, `src/a.ts:42`, `../x`, `HEAD:/x`, `see http://x/y`, `reads /etc`, `~/x` | `/etc is read`, `(see a/b)`, `- see a/b`, `a=/x`, `a=-n/x`, `(-n/x`, `é/x`, `src/a:/b`, `../a:../b`, `- done; see a/b`, `the '/x' flag` |

These texts match no row, because the sdd CLI refuses them in a file too (C010-REQ-402): a text without a visible character, the empty
one included; a text that holds U+0000, alone or beside another form; and, for rows 1 and 2 only, a text with a line break for an option that
takes one line (C010-IF-009 §4). Row 3 refuses such a text all the same, since no other rule does. White space at the ends of the whole command is no part of the text. Each text is judged by itself, so a pair of `%` that
is spread over two words (C013-REQ-103, row 12) matches no row. Where C013-REQ-102 or C013-REQ-103 refuses one of these, the reason of
C013-REQ-105 stays. Command substitution and the backtick stay with C001-REQ-1107.

### C010-REQ-507 — State log closed to agents, review files open to the critic only
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent, the conductor included, requests a write to the state log of a change, whether the file exists or not, or an Architect agent that the host names and that is not the critic requests a write in the folder for review files of a change, THEN THE path guard SHALL deny the call with rule `GUARD-PATH-001` and say who writes that file.
- **Rationale:** ideation §8 (Protection of the state log); C010-DEC-001 rests on it. Today an agent may write any file below `.sdd/` (E-115, E-116; survey E-29). Closed are the exact names of the files of the log, directly in the folder of a change (C010-IF-003 §1), and nothing else: an artifact or a text file with a similar name stays open. The path is judged after the steps of C001-REQ-1104, so another letter case, a short name or a link changes nothing; the state logs of archived changes count too. Review files: whoever writes one can set `resolved` in the critic's name, the rule on which P-01 trusts a gate without open blockers. The hooks of Claude Code and Copilot name the agent; the sdd MCP server knows one identity for all, so there the text of the conductor is the only bar (C010-REQ-109). The rule on the state log holds for every caller of the path guard core: the hook of Claude Code, the Copilot guard hook and the write tools of the sdd MCP server. Under the OpenCode permission rules, which name folders and no files, `50-interfaces/` adds a refusal of the same names or records the gap (E-115). An unguarded session is not bound: C010-REQ-111 notices its edit.
- **Stories:** C010-US-505
- **Priority:** Must
- **Acceptance:** C010-AC-507.1
