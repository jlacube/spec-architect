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
E-nn). The tables of C010-REQ-501, C010-REQ-502 and C010-REQ-506 are complete: what they do not name is decided as before
CHG-010. Each row brings its corpus cases (C010-CON-07; C010-NFR-201).

### C010-REQ-501 — Allowlist with more read-only git forms, version probes and the pull request view
- **Delta:** MODIFIED C002-REQ-503
- **Pattern:** event-driven
- **Statement:** WHEN an Architect agent requests a Bash or PowerShell command, THE bash guard SHALL allow it only if it matches an entry of the allowlist in C001-IF-07 §3, in which the sdd CLI entry also accepts a bare `sdd …` command, the tool-versions entry also accepts `node --version` and the version probes of the table below for their callers, and the git entry also accepts the git forms of the table below, or if it is a command of the pull request view that C010-REQ-502 does not refuse, and deny it otherwise with rule `GUARD-BASH-001`.
- **Rationale:** ideation §5 (item 7); `C-31`, `A-23`; survey E-41, E-42, E-44. Exact rows, never a list of refused flags (C010-OA-002, Rejected, A). The list stays in the guard: a list in the project could be widened by the agents (`../../10-context/scope.md` §6). Languages (ideation §11): JavaScript, Python, Java, .NET, Rust and Go; a further one needs a row of its own. C001-REQ-1107 applies unchanged, and so does the PowerShell part of the allowlist, which holds the sdd CLI and the version probes only. `git -C` is no row and stays refused in every form, as today: git reads the configuration of the folder that it enters, and that can start a program; a repository without a `.git` folder of its own can lie anywhere among the files. Nobody needs the form, because the agents run from the repository root. CHG-013 is built first and refuses the joined and shortened spellings in the row on `git grep`; CHG-010 finds that part done and keeps its cases (`../../10-context/current-state.md`).
- **Stories:** C010-US-501, C010-US-502
- **Priority:** Must
- **Acceptance:** C010-AC-501.1
- **Evidence:** E-118 — `src/hooks/guard-bash.ts:292` › `VERSION_PROBES` (seven exact probes; layer: grep); survey E-41 — `src/hooks/guard-bash.ts:360` › `GIT_READ` (eight read verbs, second word only; layer: grep); survey E-44 — `src/hooks/guard-bash.ts:416` › `decideBash` (`-o` denied for `git grep` too; layer: grep)

| Added | Allowed form | Condition |
|---|---|---|
| git tags | `git tag`; `git tag --list` or `git tag -l`, with at most one pattern that does not start with `-` | no other word, since `git tag <name>` writes |
| git branches | `git branch` with only `-a`, `-r`, `-v`, `-vv` or `--show-current` | no other word, since `git branch <name>` writes |
| git grep | `-o` and `--only-matching` | for `git grep` only. An option that writes a file or starts a program stays refused for every git verb in each spelling that git accepts, joined to other short options (`-nO…`) or abbreviated (`--outp=…`); the refusal of these spellings is delivered by CHG-013 |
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
- **Statement:** WHEN the bash guard denies a command, THE bash guard SHALL name in its message the first word, option or character of that command that no allowed form admits, or, where the command ends before an allowed form is complete, the words given and what has to follow them.
- **Rationale:** `gh run view` without a run number is the second case: each of its words is admitted, and the number is missing. Today every command that is not on the list gets the same reason (survey E-44; `C-31`, where one option was tried five times). Rule codes and the form of the message stay (C001-IF-07 §4). The list of allowed commands at its end changes with C010-REQ-501; one test fixes that text for all callers (E-120), so it must not offer the pull request view to a caller that C010-REQ-502 refuses.
- **Stories:** C010-US-503
- **Priority:** Should
- **Acceptance:** C010-AC-505.1

### C010-REQ-506 — Free text that the shell could alter
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a free text in the argument form of an `sdd` command that an Architect agent gives to a shell itself holds a form of the table below, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001` and name the file form of that option.
- **Rationale:** C010-GOAL-06; `B-09` (`$0` became the name of the shell; survey E-30). The test is whether the sdd CLI could get another text than the one that plain reading of quotes and escapes gives. Only the argument that is the free text is judged, as it is typed, and no other word of the command; the word `--%` is the one exception, because PowerShell stops reading there. So `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" gate approve 001 10-spec --note "Approve"` passes, although its path holds `${`. Free text without such a form passes as today, and so does every `sdd` command without free text; the allowed cases of today's shell corpus hold none of the forms. The sdd MCP server starts the command without a shell, so nothing is refused there for this reason (C002-IF-008 §1.1 rule 2). Under the Copilot guard hook the rule holds as on Claude Code. Sources: C010-R-001 (Q4); the plan tests each row on Git Bash and both PowerShell versions, and adds a form that a test shows to be altered.
- **Stories:** C010-US-504
- **Priority:** Must
- **Acceptance:** C010-AC-506.1

| Command form | Counts as text that the shell could alter |
|---|---|
| Bash | outside single quotes, a `$` that no backslash escapes and that stands before a letter, a digit, `_`, `{`, `[` or one of `@ * # ? - $ !`; outside every quote also a `$` before a quote |
| Bash | outside every quote: `*`, `?` or `[`; `{…}` with `,` or `..` inside; `~` or `#` at the start of the text |
| Bash, on Windows | a free text that starts with `/`, in quotes or not: Git Bash turns it into a Windows path |
| PowerShell | outside single quotes, a `$` before a letter, a digit, `_`, `{`, `:`, `$`, `?` or `^` |
| PowerShell | outside every quote: `,`, `*`, `?` or `[`; `~`, `#` or `@` at the start of the text; the word `--%` anywhere in a command with free text |
| PowerShell | a typographic quotation mark anywhere: PowerShell reads it as a quote |
| PowerShell | a free text that holds `"`, ends with `\` or is empty: Windows PowerShell 5.1 hands it on changed |

Not counted: a `$` before a space, a full stop or the end of the text; `!` before another character, since the shells that a
host starts for a command do not expand it (to be tested with the rows above). Command substitution and the backtick stay with
C001-REQ-1107.

### C010-REQ-507 — State log closed to agents, review files open to the critic only
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent, the conductor included, requests a write to the state log of a change, whether the file exists or not, or an Architect agent that the host names and that is not the critic requests a write in the folder for review files of a change, THEN THE path guard SHALL deny the call with rule `GUARD-PATH-001` and say who writes that file.
- **Rationale:** ideation §8 (Protection of the state log); C010-DEC-001 rests on it. Today an agent may write any file below `.sdd/` (E-115, E-116; survey E-29). Closed are the exact names of the files of the log, directly in the folder of a change (C010-IF-003 §1), and nothing else: an artifact or a text file with a similar name stays open. The path is judged after the steps of C001-REQ-1104, so another letter case, a short name or a link changes nothing; the state logs of archived changes count too. Review files: whoever writes one can set `resolved` in the critic's name, the rule on which P-01 trusts a gate without open blockers. The hooks of Claude Code and Copilot name the agent; the sdd MCP server knows one identity for all, so there the text of the conductor is the only bar (C010-REQ-109). The rule on the state log holds for every caller of the path guard core: the hook of Claude Code, the Copilot guard hook and the write tools of the sdd MCP server. Under the OpenCode permission rules, which name folders and no files, `50-interfaces/` adds a refusal of the same names or records the gap (E-115). An unguarded session is not bound: C010-REQ-111 notices its edit.
- **Stories:** C010-US-505
- **Priority:** Must
- **Acceptance:** C010-AC-507.1
