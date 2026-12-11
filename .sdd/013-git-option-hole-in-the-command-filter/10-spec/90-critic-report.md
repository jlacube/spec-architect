---
artifact: critic-report
change: CHG-013
phase: 10-spec
reviewed_ids: [C013-REQ-107, C013-REQ-109, C013-REQ-104, C013-REQ-105, C013-NFR-001, C013-IF-001, C013-COMP-001, C013-US-101, C013-US-102, C013-AC-104.1, C013-AC-107.1, C013-AC-109.1, C013-TS-112, C013-TS-127, C013-TS-132, C013-DOD-001, C013-DOD-002, C013-DOD-004]
---
# Critic report — CHG-013 10-spec

Revision 2, focused review of 2026-12-11: C013-REQ-109, the new sentence of C013-REQ-107 (D-005), what they touch, and the fixes of CR-21 to CR-23.

**Earlier reviews.** The first review, re-review 1 and the three sections of Revision 1 stand in this file at commit `2ceb1b4` (there also the way to the older versions). CR-1 to CR-23 are shortened here to severity, refs and
status; their evidence, reason and suggested fix stand in the same commit.

**Line numbers** of CR-24 to CR-26, of the status lines of CR-21 to CR-23 and of "Revision 2": the version now in revision. Those in older texts belong to older versions.

`sdd lint 013`: 0 errors, 0 warnings. `sdd trace 013`: 100 % for TR-01 to TR-08. No example command was run or sent to a live guard, and no file was planted. A statement on the guard is a reading of its code; "general knowledge" marks what nobody tested.

## Summary
Open findings after the review of Revision 2:

| blocker | major | minor |
|---|---|---|
| 0 | 2 | 1 |

26 findings in total (0 blocker, 11 major, 15 minor). CR-1 to CR-23 are resolved. CR-24 to CR-26 are new.

## Findings
### CR-24 — Agents can also write below `.sdd/` of another working tree, and a script there still runs
- **Severity:** major
- **Refs:** C013-REQ-109, C013-REQ-107, C013-TS-132, C013-TS-127, C013-IF-001
- **Evidence:**
  - "Other folders below `.claude/` stay open: no agent can write there." — `10-spec/spec.md:304`
  - "the two places where agents can write, so a planted script cannot run" — `10-spec/spec.md:324`
  - the path guard takes the repository from the working folder of the call: "const repo = normalisePath(findWorkspace(normalisePath(cwd)) ?? cwd);" — `src/hooks/guard-path.ts:66`; the bash guard does the same: "const repo = findWorkspace(normalisePath(cwd)) ?? cwd;" — `src/hooks/guard-bash.ts:172`; `findWorkspace()` stops at the first folder upward that holds `.sdd/` — `src/workspace/find.ts:6-15`
- **Why it matters:** Both guards look at one workspace only, the nearest one above the working folder. Claude Code puts its git worktrees below `.claude/worktrees/` (general knowledge), and a worktree of this repository holds its own `.sdd/`. An agent of a session in such a worktree may write `.claude/worktrees/a/.sdd/tools/sdd.mjs`,
  and an agent of a session in the main folder may then run it: the script lies neither below the `.sdd/` nor below the `.claude/agent-memory/` of the main folder. The other direction works too (`../../../.sdd/…`), and so does a workspace in a subfolder or a second repository. This is the gap of C013-REQ-109 again, by its own reason: "one agent could run
  what another has written". It needs two sessions with different working folders, hence no blocker. But line 304 is not true as it stands, and `SAFETY.md` would promise more than the guard does.
- **Suggested fix:** Judge the names of the folders, not their place: deny a script word that names a file below a folder `.sdd`, or below a folder `agent-memory` that lies directly in a folder `.claude`, wherever these folders lie, as written and after links. Keep the checks of today beside it, for a linked folder. Add two rows to C013-TS-132:
  `node .claude/worktrees/a/.sdd/tools/sdd.mjs lint 001` and `node .claude/worktrees/a/.claude/agent-memory/x/sdd.mjs lint 001`. The plan then has 325 rows. No command of today is lost: no allowed case of the corpus names such a script, and neither the plugin cache nor a package lies there. If P-01 wants the smaller rule, correct line 304 and name the limit in statement 5
  and in C013-TS-127: "of the repository in which the agent works".
- **Status:** open

### CR-25 — "The call of the CLI" can mean the whole command, so the exception takes titles and notes out of the rule
- **Severity:** major
- **Refs:** C013-REQ-107, C013-TS-127, C013-DOD-004
- **Evidence:**
  - "in single quotes, except in the call of the CLI, which is typed as this section gives it" — `10-spec/spec.md:325`; the same words in `10-spec/spec.md:1162`
  - what "this section gives" are whole commands: "`sdd lint [<NNN>] [--phase <phase>]`, `sdd trace <NNN> --write`" — `plugins/architect/skills/sdd-conventions/SKILL.md:14`
  - the defect asks for less: "the sentence needs an exception for the path of the CLI" — `change.md:20`
  - the packages for Copilot and OpenCode replace line 13 of the skill by "`sdd` is the bare `sdd` command of the `architect-sdd` package on PATH" — `plugins/architect/targets/copilot/wiring/cli-conventions.md:1`, `plugins/architect/targets/opencode/wiring/cli-conventions.md:1`
- **Why it matters:** The texts with `$` stand mostly in calls of the CLI: titles, reasons, summaries. An agent that reads "call" as the whole command takes them as excepted, types `sdd change stop 001 --reason "costs $5"` and is refused by row 1 of C013-REQ-102. That is the kind of failed try which the sentence is there to save. The narrow reading needs a `$` in the call, and the reader often sees none.
  In the two other packages the line has no `$` at all. On Claude Code the skill reached this review with the path filled in (`node "C:/…/scripts/sdd.mjs"`, release 0.1.1), so `${CLAUDE_PLUGIN_ROOT}` shows only where the file itself is read. Then the wide reading is the only one that makes sense.
- **Suggested fix:** Name the path, in both places: "put a word with `$`, `*`, `?`, `[`, `{` or a leading `#` in single quotes (the path of the CLI itself stays as given above), and type a path in full, not with `~`, on Windows as `C:/…`". It stays one sentence, names no host tool, and is true where no path is shown.
- **Status:** open

### CR-26 — "Other names of the same file" takes in hard links, which the planned check does not see
- **Severity:** minor
- **Refs:** C013-REQ-109, C013-TS-132
- **Evidence:** "letter case on Windows, links and other names of the same file are resolved" — `10-spec/spec.md:303`; the plan: "by the same three readings as one below `.sdd/`" — `20-plan/plan.md:75`. These readings compare paths (`src/hooks/guard-bash.ts:174-176`). The path guard needs a check of its own for hard links: "A hard link shares its content with a file that may lie outside the allowed folder." — `src/hooks/guard-path.ts:92`
- **Why it matters:** A hard link is another name of the same file, and no path shows it. An implementer who takes the statement at its word must add a check that the plan, C013-TC-036 and the rule for `.sdd/` do not have; one who follows the plan does not meet the statement. The harm is small, because no agent can make a hard link.
- **Suggested fix:** Write "links and short names of Windows" in place of "links and other names of the same file".
- **Status:** open

### CR-1 — The path rule finds the script by a narrower test than the entry that admits it
- **Severity:** major
- **Refs:** C013-REQ-104, C013-IF-001, C013-TS-112
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-2 — The guard removes a no-break space at the end of a command before it judges the words
- **Severity:** major
- **Refs:** C013-REQ-102, C013-IF-001, C013-CAP-01
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-3 — "A letter" after `$` is not defined, and one reading leaves PowerShell open
- **Severity:** major
- **Refs:** C013-REQ-103, C013-REQ-102, C013-TS-109
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-4 — The Bash list lets everything else pass, and the test before the rules looks only at what is already listed
- **Severity:** major
- **Refs:** C013-NFR-002, C013-REQ-102, C013-TS-108
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-5 — A typographic apostrophe in double quotes is refused without need, with a reason that is not true
- **Severity:** major
- **Refs:** C013-REQ-103, C013-REQ-105, C013-REQ-106, C013-TS-110, C013-TS-115
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-6 — `SAFETY.md` would claim more than the rule does, and the DoD item cannot be met
- **Severity:** major
- **Refs:** C013-REQ-107, C013-REQ-101, C013-REQ-106, C013-TS-121, C013-TS-127, C013-DOD-004
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-7 — C013-REQ-106 gives way by its own condition, where its rationale promises a contradiction that a defect decides
- **Severity:** minor
- **Refs:** C013-REQ-106, C013-REQ-103, C013-NFR-001, C013-NFR-002
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-8 — Rows 11 to 13 refuse texts for `node <path>/sdd.mjs` that no `.cmd` file ever reads
- **Severity:** minor
- **Refs:** C013-REQ-103, C013-REQ-105, C013-TS-110
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-9 — What follows where the shell is neither Bash nor PowerShell as judged is not said
- **Severity:** minor
- **Refs:** C013-REQ-102, C013-REQ-107, C013-NFR-002, C013-COMP-002
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-10 — Row 10 looks for a space or a tab, while Windows PowerShell 5.1 looks for any white space
- **Severity:** minor
- **Refs:** C013-REQ-103, C013-TS-110
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-11 — Count (c) asks for an allowed case that row 13 of C013-REQ-106 cannot have
- **Severity:** minor
- **Refs:** C013-NFR-001, C013-REQ-106, C013-DOD-002
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-12 — The path form that P-01 left allowed must get a defect by the new rule
- **Severity:** minor
- **Refs:** C013-DOD-003, C013-REQ-106, C013-REQ-104, C013-NFR-002
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-13 — Whether a rewritten text in quotes joins in PowerShell can be read both ways
- **Severity:** minor
- **Refs:** C013-REQ-106, C013-REQ-103, C013-REQ-105, C013-TS-111, C013-DOD-003
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-14 — The sentence for the agents still says that single quotes keep a leading `~`
- **Severity:** major
- **Refs:** C013-REQ-107, C013-TS-127, C013-DOD-004, C013-REQ-103
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-15 — Row 16 also decides D-003, but nothing says so and no example shows it
- **Severity:** minor
- **Refs:** C013-REQ-103, C013-REQ-105, C013-TS-110, C013-TS-129, C013-TS-118
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-16 — Row 17 leaves out that a `.ps1` file hands the word on unchanged
- **Severity:** minor
- **Refs:** C013-REQ-103
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-17 — The rule for `<form>` gives another text for row 16 than the examples
- **Severity:** minor
- **Refs:** C013-IF-001, C013-REQ-103, C013-TS-129, C013-TS-115
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-18 — Cases a to c name each recorded shape, but not two of them in one path
- **Severity:** major
- **Refs:** C013-REQ-104, C013-TS-112, C013-NFR-002
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-19 — "Before it" in case a can mean directly before or anywhere before
- **Severity:** minor
- **Refs:** C013-REQ-104, C013-REQ-106, C013-TS-121, C013-TS-124
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-20 — Two sentences on the marked cases do not fit the new `--cwd` rows
- **Severity:** minor
- **Refs:** C013-NFR-001, C013-IF-002, C013-TS-112
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-21 — "A letter" in cases a and b takes in letters that Git Bash may pass over
- **Severity:** major
- **Refs:** C013-REQ-104, C013-TS-112
- **Status:** resolved — as suggested. Only `A` to `Z`, `a` to `z` and `0` to `9` count in the cases (`spec.md:219-220`), "Letter, digit" excepts cases a and b (`spec.md:1232`), and C013-TS-112 has the row with `é/c/../../other` (`spec.md:697`). The guard is built that way (`src/hooks/guard-bash.ts:324-327`). Finding: commit `2ceb1b4`

### CR-22 — Case a lets a path with a drive letter pass whatever stands behind it, and no fact covers that
- **Severity:** minor
- **Refs:** C013-REQ-104, C013-NFR-002
- **Status:** resolved — the four words were given to the print script in C013-T-003 (`20-plan/plan.md:295`) and arrive unchanged (B-586 to B-589, `docs/spikes/S-09-shell-words.md:1551`), so case a stands as written. Finding: commit `2ceb1b4`

### CR-23 — The story and the component still speak of two gaps
- **Severity:** minor
- **Refs:** C013-US-101, C013-COMP-001, C013-REQ-108
- **Status:** resolved — value, context and sources of the story name the third and the fourth gap (`spec.md:73`, `:75`, `:78`), and so does the responsibility of the component (`spec.md:1395-1396`). The want leaves the two out, but the context below it says what they are. Finding: commit `2ceb1b4`

## Revision 2
Reviewed: the set in `reviewed_ids`. Result: CR-21 to CR-23 resolved; new are 0 blocker, 2 major and 1 minor.

**Question 1, a third place or another program.** One place is left, another working tree or workspace (CR-24). Nothing else was found:

- **Writing tools.** On Claude Code `.sdd/` and the agent's own memory folder, nothing else (`src/hooks/guard-path.ts:70`). With the Copilot guard hook and the sdd MCP server only `.sdd/` (`src/hooks/copilot.ts:198`, `src/mcp/tools/files.ts:95-97`). Memory folders for one machine or for the user (`.claude/agent-memory-local/`, the home folder) are refused. The Serena tools that the agents hold only read.
- **The CLI itself.** No subcommand takes the name of a file to write. The Serena commands write a file with a fixed name, `serena_config.yml` (`src/workspace/serena-config.ts:35`), and `install` is refused.
- **Working folder.** No agent can choose it: `cd` and `git -C` are refused, and the command tool of the server starts in the repository root (`src/mcp/tools/shell.ts:269`). So a configuration file that an agent puts below `.sdd/` is not in the folder where a program looks.
- **git.** It reads `.git/` of the working folder. A `.gitattributes` below `.sdd/` can pick a driver, but only one that the user's own configuration names; statement 3 of C013-REQ-107 says so.
- **ast-grep.** It looks for `sgconfig.yml` from the working folder upward (general knowledge), and the option that names another one is refused (`src/hooks/guard-bash.ts:627`).
- **ripwire.** It keeps its index outside the repository (`docs/spikes/S-01-ripwire.md:45`). Whether it reads a configuration file of the folder that it is given is not recorded, and I could not check it.
- **node.** No option and no variable can stand before the script, and it looks for `package.json` and modules from the folder of the script upward.
- **Git Bash.** `/c/repo/.claude/agent-memory/…` is refused in step 2, which comes first, so C013-REQ-104 leaves no way around the new rule.

**Question 2, the rows of C013-TS-132.** All six follow from the rule, for the three callers and on every system.

- Rows 1 to 3 and 5: step 2 does not apply (a relative path that starts with `.` or a letter, a drive letter, or PowerShell), and step 3 refuses with 001. Row 3 is refused after `..`.
- Row 4: 002 for each caller. The Claude Code hook and the server come to it in step 3. The Copilot guard hook judges the tool `Bash` as PowerShell and refuses the pipe in step 1, with the same number.
- Row 6: allowed in both dialects, and no form stands in it. The server starts node, which reports a missing file. No row needs the mark `form_only`.

**Question 3, the sentence.** It is true in the narrow reading in each package, but not clear (CR-25). An agent that takes the exception for the path only gets no refusal. One that takes it for the whole command does.

**Places.** Goal table, story, callers, rule numbers, row 3 of C013-REQ-105, coverage, count (c), step 3, component, C013-DOD-001 and DOD-G-06 (nine requirements) agree with each other. The questions log has the answer of P-01.

For the conductor, no findings:

- Letter case needs no file on the disk, against `spec.md:1144`: the guard compares lower-case text on Windows. A row limited to `win32` would do; C013-TC-036 tests it all the same.
- A folder below `.sdd/` that holds its own `.git/` is harmless as long as nobody adds it to the index. Once added, `git status` looks into it and reads its configuration, which an agent may have written (general knowledge). CHG-010, which commits records, should refuse such a folder.

## Rubric
State after Revision 2. A row that says "not touched" keeps its result of commit `2ceb1b4`.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona defined | pass: not touched |
| stories | S2 Value stated | pass: CR-23 resolved |
| stories | S3 INVEST | pass: one more requirement of the same kind |
| stories | S4 At least one requirement | pass |
| stories | S5 Out of scope stated | pass: not touched |
| stories | S6 Traces to the ideation | pass: Q-memoryscript-01 is among the sources |
| requirements | R1 Singular outcome | pass: one refusal, with the two numbers of today |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-25, CR-26 |
| requirements | R4 EARS pattern | pass: unwanted behaviour |
| requirements | R5 Implementation-free | pass: code names stand in the rationale only |
| requirements | R6 Complete | CR-24 |
| requirements | R7 Consistent | CR-24 (the rationale and statement 5 against the path guard) |
| requirements | R8 Feasible | pass: the check for `.sdd/` exists, the new one is of the same kind |
| requirements | R9 Necessary | pass: Q-memoryscript-01, D-005 |
| requirements | R10 Units and limits | n/a: no value |
| requirements | R11 Delta and evidence | pass: ADDED; `src/hooks/guard-path.ts:70` and `src/hooks/guard-bash.ts:172-176` say what the text says |
| requirements | R12 Priority | pass |
| NFRs | N1 Category | pass: not touched |
| NFRs | N2 Metric with unit | pass: count (c) names C013-REQ-109 |
| NFRs | N3 Threshold | pass: not touched |
| NFRs | N4 Method and environment feasible | pass: not touched |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Criterion and scenario for each requirement | pass: C013-AC-109.1 with C013-TS-132 |
| acceptance | A2 Observable and concrete | pass |
| acceptance | A3 One behaviour per scenario | pass: the allowed neighbour is the limit of the same rule |
| acceptance | A4 Error and abuse cases | CR-24 (no row for another working tree) |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities | n/a: no entity |
| domain, interfaces, architecture | D2 Lifecycles | n/a: no state machine |
| domain, interfaces, architecture | D3 Interfaces parse and name errors | pass: step 3 of C013-IF-001 holds the rule |
| domain, interfaces, architecture | D4 Components | pass: CR-23 resolved |
| domain, interfaces, architecture | D5 Decisions with alternatives | pass: round 3 of the questions log, four candidates |
| DoD and index | O1 Every REQ and NFR covered | pass: C013-DOD-001 covers C013-REQ-109 |
| DoD and index | O2 Evidence types fit | CR-25 (C013-DOD-004 compares the sentence with the behaviour) |
| DoD and index | O3 Global items referenced | pass: DOD-G-06 counts nine |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index |
