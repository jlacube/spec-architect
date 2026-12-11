---
id: "C013-PLAN"
artifact: plan/lite
change: "CHG-013"
phase: 20-plan
status: draft
---
# CHG-013 — Plan (lite)

## Strategy

### Approach
All new behaviour stands in one module, `src/hooks/guard-bash.ts`, in the order of checks of C013-IF-001. It is built in three slices, each from the
typed command to the answer of every caller: git options (C013-T-002), Bash forms and Git Bash paths (C013-T-003), PowerShell forms (C013-T-004).
The record of shell facts comes before them (C013-NFR-002), documents, evidence and archive after them. "E-nn" is an entry of
`../00-ideation/evidence/baseline-survey.md`; "step n" is a step of C013-IF-001.

- **Tests first, in the same commit.** A task writes its tests and corpus cases, runs them, sees the refused rows fail, then changes the guard. No
  commit holds a failing test, so `npm run check` passes at each one.
- **Allowed spellings are pinned before the stricter rules come.** C013-T-002 commits C013-TS-121 and C013-TS-124, which pass on the guard of today.
- **An outline with rows for both shells is built in two parts:** the Bash rows in C013-T-003, the PowerShell rows in C013-T-004 (C013-TS-114,
  C013-TS-118, C013-TS-125, C013-TS-128).
- **One chain.** Each task depends on the one before it, because C013-T-002 to C013-T-004 change the same module, the same corpus and the same bundle.

### Checkpoints
| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C013-T-001 | 1. `node docs/spikes/s09/run-facts.mjs`<br>2. Open `docs/spikes/S-09-shell-words.md` | The run prints one line per fact with shell, version, typed word and received words, and ends with `0 facts without a result`; the record holds the same facts, each with what follows from it | — | foundation | The task is a spike: C013-NFR-002 wants the facts in the repository before the first change of the guard |
| C013-T-002 | 1. Ask the hook for `git log --outp=x.txt` (tool `Bash`)<br>2. Ask it for `git log --oneline -3` | 1. Exit code 2, and standard error starts with `GUARD-BASH-001: Bash on "git log --outp=x.txt" denied`; no file `x.txt` exists<br>2. Exit code 0 and no output | C013-TS-101, C013-TS-121 | — | — |
| C013-T-003 | 1. Ask the hook for `git log $REF` (tool `Bash`)<br>2. Ask it for `git log '$REF'`<br>3. Ask it for `node /c/p/scripts/sdd.mjs lint 001`<br>4. Ask it for `node C:/p/scripts/sdd.mjs lint 001` | 1. Exit code 2; the reason names `$REF` and single quotes<br>2. Exit code 0<br>3. Exit code 2; the reason names `/c/p/scripts/sdd.mjs` and `C:/…`<br>4. Exit code 0 | C013-TS-106, C013-TS-112, C013-TS-117, C013-TS-118 | — | — |
| C013-T-004 | 1. Ask the hook for `sdd lint "R&D"` (tool `PowerShell`)<br>2. Ask it for `sdd lint ''`<br>3. Ask it for `sdd change new "R & D"` | 1. Exit code 2; the reason names `&` and `node <path>/sdd.mjs`<br>2. Exit code 2; the reason says that PowerShell has no spelling for `''` and names the Bash tool<br>3. Exit code 0; no change folder is created, because the hook only decides | C013-TS-129, C013-TS-115, C013-TS-123 | — | — |
| C013-T-006 | 1. `node scripts/test.mjs tests/guards/bash-corpus`<br>2. Open section 4, the shell guard, of `SAFETY.md`<br>3. Open `docs/chg013-evidence.md` | 1. The output counts the corpus cases, with 0 under `allow/deny` and 0 under `deny/allow`<br>2. The section states the rule on rewritten words and paths, the git options, the limits and the accepted exception<br>3. Each DoD item except C013-DOD-006, DOD-G-03 and DOD-G-06 has its evidence | C013-TS-124, C013-TS-127, C013-DOD-002, C013-DOD-004 | — | — |

**Asking the hook.** Write this call into a file outside the repository with an editor or the Write tool, with the command of the step as a JSON string, and
run `node plugins/architect/scripts/sdd.mjs guard-bash < call.json` in Git Bash from the repository root. The hook reads the call, decides and
starts nothing. The command is data in a file and is never typed in a shell.

```json
{ "session_id": "demo", "hook_event_name": "PreToolUse", "cwd": "<repository root, written C:/…>",
  "agent_type": "architect:sdd-cartographer", "tool_name": "Bash", "tool_input": { "command": "git log --outp=x.txt" } }
```

C013-T-007 archives the change and has no row of its own.

### What a result of the record leads to
C013-T-001 writes one of these letters beside each fact; the rules come from `../10-spec/spec.md`, Domain notes ("Form that joins a table").

| | The record shows | What the implementer does |
|---|---|---|
| A | a row of C013-REQ-102 to C013-REQ-104 is rewritten as the row says, or an allowed spelling arrives unchanged | nothing more; the row is built as specified |
| B | a row is harmless in every shell, version and start file | builds the row all the same; tells the conductor, who decides whether a defect takes the row out |
| C | a form that no row names is rewritten, and neither a row of C013-REQ-106 nor a case allowed at commit `b72a877` holds it | the form joins its table without a defect: C013-T-003 (Bash, zsh) or C013-T-004 (PowerShell) refuses it in step 6, with the row of C013-REQ-105 whose advice the record shows to work, and adds a refused corpus case whose note names the form. C013-TS-108 and C013-TS-111 run with it. A form that only a `.cmd` file changes joins for the first word `sdd` only |
| D | an allowed spelling, an allowed case of commit `b72a877`, or a spelling that a reason advises is rewritten | opens a defect (`sdd defect add --ref C013-REQ-106`, or `--ref C013-REQ-105` for an advice), leaves the command allowed, and stops the work on this form only. Every other form and task up to C013-T-005 goes on. The defect is closed before C013-T-006 starts |
| E | a path is rewritten that row 7 of C013-REQ-106 allows | records the fact; no defect (Q-pathform-01) |
| F | a fact about git, or about zsh from its documentation | records the fact; no rule changes |

**From a defect (letter D, or B where a row goes) to the built rule.** The conductor and P-01 decide; all five steps end before C013-T-006 starts.

1. The implementer enters the rows of the form in the list of open rows (`tests/guards/open-rows.ts`, created by C013-T-002), each with scenario, command and defect
   ID, in the task that builds the rows. The two test files that read the spec pass over a listed row and print it, so the task can be `done`.
2. If the decision changes no row and no text of the spec, the conductor closes the defect, and the entries leave the list. Otherwise the conductor gives the
   new text of the rows, and the implementer adds it to the list and commits. A listed row may be missing in the spec.
3. Only then the conductor edits the spec, under a revision, and gets G2 and G3 approved again. A new scenario gets its row of the Test mapping before G2. `npm run check` stays green, because old and new rows are listed.
4. The implementer reopens the task that carries the form, C013-T-003 for Bash and zsh, C013-T-004 for PowerShell. One guard commit holds guard, corpus, tests, the
   list without these rows, bundle and reports, with all closing steps.
5. The conductor closes the defect.

D-001 to D-004 took a shorter way, because they were decided before C013-T-002 started. The spec holds the result, and the letters C and D of their facts
lead to nothing more: rows 16 and 17 of C013-REQ-103 refuse the words of D-001 to D-003, in single and in double quotes, and C013-T-004 builds them with the
others; D-004 widens the paths of C013-REQ-104, which C013-T-003 builds in step 2 of the guard, and elsewhere row 7 of C013-REQ-106 lets its words pass, so they are letter E. The list of open rows starts empty, no form of list C is left to join by itself,
and no task is reopened. C013-T-001 ends with the record as it stands; its facts are not run again for this.

**Revision of 2026-12-11 (D-005 and Q-memoryscript-01).** Two tasks that are done are reopened, after G2 and G3 are approved again, in this order:

1. **C013-T-002** for C013-REQ-109: the tests and cases of C013-TS-132 first, then `sddCli()`, which refuses a script with a folder `.sdd`, or `agent-memory` directly in `.claude`, anywhere in its path, as written and after links are resolved. The rule on the `.sdd/` of this repository stays as it is. One guard commit with all closing steps. Nothing else of
   the task is done again.
2. **C013-T-005** for statement 5 in `SAFETY.md`, whose bullet calls `.sdd/` "the only place agents can write" today, and for the exception in the sentence of the skill. One commit; it is the final implementation commit.

Then C013-T-006 goes on from its step 1. What its reviews found for parts that these two commits do not change stays valid; the reviewer looks at C013-REQ-109, the two texts and the new cases. The conductor closes D-005 with the approval.

If the decision refuses one of the 197 cases, that case stays in the fixed list of C013-TC-024 and is named there as an exception with its defect ID; the same
revision changes the count in C013-NFR-001 and C013-TS-124.

### Closing steps of a guard commit
C013-T-002, C013-T-003 and C013-T-004 end with these steps, in this order. The bundle and the four reports of E-32 belong into the same commit as guard and
corpus: the test "C002-T-063 reports under docs/releases/*/0.0.1/ pass the replay recomputation" (`tests/integration/cap06/release-check.test.ts`)
fails in `npm run check` as soon as the corpus holds a case that a report omits. Any change under `src/` or to the corpus after step 2 starts them again at
step 2, because the reports must come from the bundle that is committed.

1. `git status --porcelain -- src scripts tests plugins docs/releases` lists own files only. If it lists a file of another session, wait until that session has
   committed: `npm run build` would take its source into the bundle (C013-RISK-005).
2. `npm run typecheck`, then `npm run build`, then the tests of the task.
3. `npm run package`: the server replay installs the tarball in `dist/`, which git ignores.
4. The four replays. `--version 0.0.1` is needed each time; without it the run overwrites the released reports of version 0.1.1 (C013-RISK-006).
   - `npm run replay -- --mechanism copilot-hooks --version 0.0.1`: exit 0, 0 differing
   - `npm run replay -- --mechanism sdd-mcp-server --target copilot --version 0.0.1`: exit 0, 0 differing
   - `npm run replay -- --mechanism sdd-mcp-server --target opencode --version 0.0.1`: exit 0, 0 differing
   - `npm run replay -- --mechanism opencode-permissions --version 0.0.1`: needs the pinned OpenCode 1.18.31 (`SDD_OPENCODE_BIN`). Start it from
     Git Bash, and only after the check below has passed: OpenCode runs for real what its native rules let through. Exit 1 is expected:
     156 decisions differ today and the new refusals add to them (E-33). No line `report problem` may appear. Note the new number in the commit message.
5. `git status --porcelain -- docs/releases` lists the four reports under `0.0.1` and nothing else. The OpenCode report holds no dialect `powershell`: the run
   was started from Git Bash, as the one of today.
6. `npm run check`: exit 0.
7. Make the demo run of the task. Then one commit that names its files: guard, tests, corpus, bundle, four reports, demo evidence. Then `npm run build` and
   `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`: exit 0.

### Check before the OpenCode replay
Facts read at commit `580bf22` in `tests/replay/adapters/opencode-permissions.ts`:

- **Real and inert.** Git Bash, `git` and Node.js are real. `sdd`, ripwire, ast-grep, Serena, uv and claude are stubs that exit 0 (`:34`, `:460`). The native rules
  let `node` pass for its version only. So only a case with `git` can write a file or start a program.
- **Where a file lands.** In the fixture repository, a temporary folder that the run removes. The shell starts there (S-07 §3.3, files written by a
  redirection), and every Examples row that names a file to write names `x.txt` or `y.txt`.
- **Why nothing starts.** `git grep` opens its pager only for a match in a tracked file, and an external diff needs a changed one. The fixture has no tracked file: its
  one commit is empty (`:579`), and no case can add one. C013-T-001, step 5, tests the first of these facts.

Two tests of `npm test` keep this true; both run in closing step 2:

1. `tests/integration/cap02/permissions.test.ts` takes each refused case of CHG-013 (by its `note`) whose first word is `git` and keeps those that the native
   rules let through, by the functions `globMatch()` and `decide()` of that file. It always keeps a case with a pipe, a `;` or a redirection, because OpenCode judges the
   parts one by one. The result must equal a list in the test: case ID and effect, which is `reads`, `writes <file>` or `pager, no match`. A file to write is a bare
   name, without `/`, `\`, `:`, `~` and `$`. So a new case fails the test until someone has held it against "writes only inside the fixture, starts nothing".
2. `tests/unit/replay/opencode-decision.test.ts` asks for the tracked files of the fixture that the adapter has set up for its stub host: none.

A case that does not hold gets another file name or target in the corpus before the run. If its command is an Examples row, it stays out of the corpus, and the row
gets a defect and an entry in the list of open rows. By reading, no row of today needs this.

### Tests that bind the work
| Test | What it holds fixed |
|---|---|
| `tests/integration/contracts/claude-behaviour.test.ts` | `if (entry) {` and `const dialect = dialectOf(tool);` stand in `guard-bash.ts` exactly once each, comments included. Its planted lines use the names `tool`, `cmd`, `RULE_ALLOWLIST` and `deny(rule, tool, cmd, reason)`. It copies `tests/guards/` without `tests/replay/` and `docs/`, so no file in `tests/guards/` that its runs need may read from there |
| `tests/integration/cli/guard-message.test.ts` | the list of allowed commands, byte for byte |
| `tests/integration/cap02/permissions.test.ts` | `GIT_OUTPUT_OPTIONS` with its five entries, and the OpenCode rules made from it |
| `tests/unit/replay/expect.test.ts`, rule 6 | the list of Serena cases with `${CLAUDE_PLUGIN_DATA}` bare or in double quotes: the corpus gets no further one; BG-374 and BG-403 are reused |
| `tests/replay/scenarios/suite.test.ts`, C002-TS-631 (`npm run replay -- suite`) | no corpus case is limited to `posix`; the Linux rows of C013-TS-113 use the option `windows` |
| `tests/integration/cap01/wiring.test.ts` | lines 13 and 16 to 18 of the skill `sdd-conventions`, by number and by text |
| `tests/integration/cap02/skills-portability.test.ts`, `tests/integration/cap06/structure-checks.test.ts`, `tests/integration/cap11/TS-1126.test.ts` | no host tool names and no plugin paths in skill text; at most 24,000 characters per skill and 64,000 per agent |

A positional argument of `node scripts/test.mjs` is a part of a test file's path; the runner does not build the bundle, so run `npm run build` first.

No test, check script or eval fixture reads `SAFETY.md`. The eval cases load the skill `sdd-conventions` as it is and hold no copy of it. Both searched at commit `580bf22`.

### Work breakdown
```mermaid
flowchart LR
  C013_T_001["T-001 shell facts"] --> C013_T_002["T-002 git options"]
  C013_T_002 --> C013_T_003["T-003 Bash forms and paths"]
  C013_T_003 --> C013_T_004["T-004 PowerShell forms"]
  C013_T_004 --> C013_T_005["T-005 documents"]
  C013_T_005 --> C013_T_006["T-006 evidence"]
  C013_T_006 --> C013_T_007["T-007 archive"]
```

**Critical path** (S = ½ day, M = 1 day, L = 2 days): all seven tasks, C013-T-001 (M) → C013-T-002 (M) → C013-T-003 (L) → C013-T-004 (L) → C013-T-005 (S) →
C013-T-006 (S) → C013-T-007 (S), about 7½ working days without waiting for P-01 or for CHG-004.

### Rollout and rollback
- **Publication.** The public repository must not describe the gaps before it holds the fix (C013-DOD-006). Nothing is pushed before the last guard commit, that of the
  reopened C013-T-002 with C013-REQ-109, is on `main` beside those of C013-T-003 and C013-T-004, also not by a session that works on another change. P-01 pushes. State on 2026-12-10: no remote branch holds a commit that
  touches `.sdd/013-git-option-hole-in-the-command-filter/` or the spec of CHG-010.
- **Release.** None of its own; the change ships with 0.2.0 (Q-guardhole-01). No flag and no migration. For the release notes of 0.2.0, kept by the conductor for
  CHG-004: agents are refused more spellings, and the message says how to type the command.
- **Rollback.** Revert the commit of the faulty task and reopen it with `sdd task set <T-ID> --status in-progress`; later guard commits go first, in reverse order.
  A revert takes guard, corpus, bundle and reports together; then run closing steps 2 to 7. After the push a revert opens a published gap again, so P-01 decides.

### Observability
The guard writes no log and no metric; the reason in its message is its only signal (C013-REQ-105).

| NFR | Evidence | Produced by |
|---|---|---|
| C013-NFR-001 | C013-TC-031: counts (a) and (b) from the corpus test and the replay reports, count (c) as the list of cases per row | C013-T-002 to C013-T-004; recorded by C013-T-006 |
| C013-NFR-002 | `docs/spikes/S-09-shell-words.md`, results under `docs/spikes/s09/results/`, and the review of both | C013-T-001 |
| decision time of a hook (constitution) | `bench/guards.mjs`, p95 ≤ 300 ms | C013-T-006 (C013-TC-034) |

## Tasks

### C013-T-001 — Record of the shell facts, with its harmless script
- **Status:** done
- **Depends on:** none
- **Implements:** C013-NFR-002, C013-REQ-102, C013-REQ-103
- **Satisfies AC:** C013-AC-102.2, C013-AC-103.2
- **Verified by:** C013-TC-032
- **Components:** C013-COMP-001
- **Risk refs:** C013-RISK-001, C013-RISK-002, C013-RISK-003
- **Estimate:** M
- **Intent:** test every fact of the method of C013-NFR-002 and commit the record before any commit that changes `src/hooks/guard-bash.ts`, so that the rules rest on what the shells do. The requirements named here get only their "form from the record" from this task.
- **Targets:**
  - add `docs/spikes/S-09-shell-words.md`: the record, in the form of the spike records S-01 to S-08. It is the fixed place that C013-T-003 and C013-T-004 read
  - add `docs/spikes/s09/print-words.mjs`: prints the words it gets as one line of JSON, every character outside ASCII and every control character as `\uXXXX`, so that no code page changes the result. It does nothing else
  - add `docs/spikes/s09/facts.json`: one entry per fact with part, shell, start file, typed command and the table row it belongs to; characters that do not show stand as JSON escapes
  - add `docs/spikes/s09/run-facts.mjs`: gives each typed command of `facts.json` to its shell from a scratch folder outside the repository, with the print script in the place of the program, and writes the results
  - add `docs/spikes/s09/results/`: the results as JSON, one file per shell and version
  - add `docs/chg013-evidence.md`: the DOD-G-03 baseline and the review of the record
- **Preconditions:** none. REF-WIN with git, Git Bash, Windows PowerShell 5.1 and PowerShell 7 (`C:/Program Files/PowerShell/7/`).
- **Steps:**
  1. Before any edit run `node plugins/architect/scripts/sdd.mjs lint --json` and write its error-severity findings (code, path, ID) with head commit and date into `docs/chg013-evidence.md`, as `docs/chg007-evidence.md` does. Folders of other open changes may have findings; they are part of the baseline.
  2. Write the print script and `facts.json` from the table of C013-NFR-002, part by part. Every refused spelling stands in this data file. It is not typed in a shell of the session, and not as an argument of the runner.
  3. Build the start files as npm writes them: install a small local package whose command is the print script with `npm install --global --prefix <scratch>`, offline, and start the `.ps1` and the `.cmd` file by their full names. The third start is `node <path>/print-words.mjs`.
  4. Start the shells as a host does: Bash without interactive mode and with the command as one argument of `-c`; PowerShell without profile and without interactive mode. Write the exact start line of each shell into the record. Where a shell cannot be given a character, such as U+0000, that is the result.
  5. Git part: a scratch repository with two commits, a configuration of its own (no user or system configuration), and a pager script that only writes its words into a file of the scratch folder. `--output` names a file of the scratch folder too. The result is whether that file appears. Then, for the check before the OpenCode replay, the pager spellings of `git grep` once more in a second repository whose one commit is empty and which holds an untracked file with the searched word, as the replay fixture does, once with the configuration of the scratch repository and once with the user's own: the pager script must not start. If it starts, tell the conductor; no OpenCode replay runs until the check is changed.
  6. zsh part: nothing is started. Read the documentation of the hosts and of zsh; record address, date and the sentence that answers the question.
  7. Write the record: for each fact shell, version, start file, typed word, received words, the row, and the letter of "What a result of the record leads to". End it with three lists: forms that join a table (C, with the advice that keeps the text unchanged), defects opened (D), rows found harmless (B). An empty list says "none".
  8. Open the defects of list D and tell the conductor about lists B and D. Do not wait for their decision.
  9. Let a reviewer who wrote none of it hold record and results against the method: 0 facts without a result, and shell, version, typed word and received words in each. Write role, date and result into `docs/chg013-evidence.md`, entry C013-DOD-003. Close gaps before the commit.
  10. Make the demo run and run `npm run check`, then commit the files of this task, the demo evidence included, in one commit.
- **Verification:**
  - `node docs/spikes/s09/run-facts.mjs` ends with `0 facts without a result`
  - `npm run check`: exit 0
  - `git log --oneline 580bf22..HEAD -- src/hooks/guard-bash.ts` prints no commit of CHG-013
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-001/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] Every fact of the table of C013-NFR-002 has a recorded result with shell, version, typed word and received words, or the reason why the shell cannot be given the character
  - [ ] Each fact has its letter, and the three lists stand at the end of the record
  - [ ] Each result of letter D has a defect; the reviewer's result stands in `docs/chg013-evidence.md`
  - [ ] The DOD-G-03 baseline stands in `docs/chg013-evidence.md`
  - [ ] The commit changes no file under `src/`, `tests/` or `plugins/`, and the scratch folders are removed
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-001/`
- **Completed at:** 2026-12-10
- **Commit:** 62d1ed0
- **Notes:** 1,141 facts (3,267 results), 0 without a result; lists: B no whole row harmless (41 single forms), C 2 forms, now rows 16 and 17 of the revision, D 4 defects (D-001 to D-004); reviewed in two rounds; npm run check green

### C013-T-002 — Git options refused in every spelling, with the allowed spellings pinned
- **Status:** done
- **Depends on:** C013-T-001
- **Implements:** C013-REQ-101, C013-REQ-106, C013-REQ-108, C013-REQ-109
- **Satisfies AC:** C013-AC-101.1, C013-AC-101.2, C013-AC-106.1, C013-AC-106.2, C013-AC-108.1, C013-AC-109.1
- **Verified by:** C013-TS-132, C013-TC-036, C013-TS-131, C013-TC-035, C013-TS-101, C013-TC-001, C013-TS-102, C013-TC-002, C013-TS-103, C013-TC-003, C013-TS-104, C013-TC-004, C013-TS-105, C013-TC-005, C013-TS-121, C013-TC-021, C013-TS-124, C013-TC-024, C013-TC-033
- **Components:** C013-COMP-001, C013-COMP-003
- **Risk refs:** C013-RISK-002, C013-RISK-003, C013-RISK-004, C013-RISK-005, C013-RISK-006, C013-RISK-007, C013-RISK-008
- **Estimate:** M
- **Intent:** close gap 1 from the typed command to the answer of the Claude Code hook, the Copilot guard hook and the sdd MCP server, and fix the allowed spellings in tests before the stricter rules of the next tasks come.
- **Targets:**
  - modify `src/hooks/guard-bash.ts` › `gitRead()`: the words after the read verb are judged by a function that takes the read verb and the word (C013-IF-001, Git words)
  - modify `src/hooks/guard-bash.ts` › `sddCli()`: a second word that starts with `-` is no script (C013-REQ-108), and neither is a file below a folder in which agents can write (C013-REQ-109)
  - modify `src/hooks/guard-bash.ts` › comment of `GIT_OUTPUT_OPTIONS`: `prefix` now says only how the generator writes its pattern. The five entries and their order stay
  - modify `src/hooks/guard-bash.ts` › `decideBash()`: the option type gets `caller` (C013-IF-001), because the new tests pass it. Nothing reads it before C013-T-004
  - add `tests/guards/open-rows.ts`: the list of open rows, empty unless the record gives a letter D ("From a defect … to the built rule")
  - modify `tests/guards/corpus-format.test.ts`: the text of `bash-corpus.json` holds no raw control character but the line feed, and no raw U+00A0 or U+FEFF. The corpus of today passes
  - modify `tests/integration/cap02/permissions.test.ts` and `tests/unit/replay/opencode-decision.test.ts`: one new test each ("Check before the OpenCode replay"); their present tests stay as they are
  - modify `tests/guards/bash-corpus.json`: a refused case per row and verb of C013-REQ-101 from the Examples, the six of C013-TS-131, the eight of C013-TS-132, and the allowed cases of C013-REQ-106, rows 1 to 6, 8 and 9
  - add or extend the test files that the Test mapping names for the scenarios above
  - modify `tests/integration/cap06/release-check.test.ts`: the reports under `0.0.1` cite the corpus as it is, and the check finds nothing at all for `copilot-hooks` and `sdd-mcp-server` (C013-TC-033)
  - modify `plugins/architect/scripts/sdd.mjs` (build) and the four reports `docs/releases/{copilot,opencode}/0.0.1/replay-*.json` (replay)
  - unchanged: `scripts/generate/`, `plugins/architect/targets/opencode.json`, `tests/fixtures/targets/`
- **Preconditions:** C013-T-001 committed. No open work of another change on the files of closing step 1.
- **Steps:**
  1. Take the 197 cases that the corpus allows at commit `b72a877` as a fixed list for C013-TS-124, so that a later edit of the corpus cannot shrink it.
  2. Write the tests and the corpus cases: IDs from the next free `BG-` number, `note` with requirement and row. Reuse BG-142, BG-143, BG-144 and the other cases that the spec names. C013-TS-105 and C013-TS-121 pass before and after. An example that the record of C013-T-001 shows to be rewritten stays allowed (letter D).
     No fixture holds a file that a row of C013-TS-131 or C013-TS-132 names, such as `.sdd/tools/sdd.mjs`: before the guard is changed, the sdd MCP server really starts node for these rows, and node then only reports a missing file.
  3. Run the new tests: the refused rows that are new today fail, the others pass. Name the failing rows in the commit message.
  4. Write the function from the table of C013-REQ-101. The long names come from the entries of `GIT_OUTPUT_OPTIONS` that start with `--`. Every word after the read verb counts, also after a path and after `--`; the word `--` itself is none of row 1.
  5. Run the closing steps of a guard commit.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp/shell cap03/hook-adapter`
  - `node scripts/test.mjs cap02/permissions cap06/release-check contracts/claude-behaviour unit/replay`
  - the closing steps of a guard commit, with the results named there
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-002/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] Every Examples row of the scenarios under Verified by passes or stands in the list of open rows with its defect ID
  - [ ] The 197 allowed cases of commit `b72a877` are allowed
  - [ ] `GIT_OUTPUT_OPTIONS` has its five entries in their order, and the tests of the OpenCode rules pass unchanged
  - [ ] Guard, tests, corpus, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-002/`
- **Completed at:** 2026-12-11
- **Commit:** 9b6b440
- **Notes:** first built in 7bde8a4; reopened for C013-REQ-109: a script below a folder .sdd/ or .claude/agent-memory/ is refused wherever the folder lies, cases BG-780 to BG-787, C013-TC-036 with links, letter case and short names on the disk; npm run check green

### C013-T-003 — Bash forms and Git Bash paths refused, with the corpus mark and the replay rule
- **Status:** done
- **Depends on:** C013-T-002
- **Implements:** C013-REQ-102, C013-REQ-104, C013-REQ-105, C013-REQ-106
- **Satisfies AC:** C013-AC-102.1, C013-AC-102.2, C013-AC-104.1, C013-AC-104.2, C013-AC-105.1, C013-AC-105.2, C013-AC-106.1, C013-AC-106.2, C013-AC-106.3
- **Verified by:** C013-TS-106, C013-TC-006, C013-TS-107, C013-TC-007, C013-TS-108, C013-TC-008, C013-TS-112, C013-TC-012, C013-TS-113, C013-TC-013, C013-TS-114, C013-TC-014, C013-TS-117, C013-TC-017, C013-TS-118, C013-TC-018, C013-TS-119, C013-TC-019, C013-TS-122, C013-TC-022, C013-TS-125, C013-TC-025, C013-TS-126, C013-TC-026, C013-TS-128, C013-TC-028
- **Components:** C013-COMP-001, C013-COMP-003
- **Risk refs:** C013-RISK-001, C013-RISK-002, C013-RISK-003, C013-RISK-004, C013-RISK-005, C013-RISK-006, C013-RISK-007, C013-RISK-008, C013-RISK-009
- **Estimate:** L
- **Intent:** refuse the words that Bash or zsh rewrites and the paths that Git Bash changes, with a reason that says what to type. The corpus and the replay learn which cases are refused only because a shell runs the command.
- **Targets:**
  - modify `src/hooks/guard-bash.ts` › `decideBash()`: option `windows`; step 2; step 6 for Bash; the reasons of rows 2, 5 and 9 of C013-REQ-105. `expands` keeps its name and gets its wider meaning in the header comment
  - modify `src/hooks/guard-bash.ts` › `sddCli()`: the test that finds the script word becomes one function, which steps 2 and 3 both call
  - modify `tests/guards/fixture.ts` › `BASH_FIELDS`, `BashCase`, `formatProblems()`: the fields `platforms` and `form_only` with their checks (C013-IF-002); `tests/guards/corpus-format.test.ts` tests them
  - modify `tests/guards/bash-corpus.test.ts`: a case with `platforms` runs on these systems only; each refused case of the two tools is decided a second time with `expands: false`
  - modify `tests/replay/expect.ts` › `expectationOf()`: the row for `form_only`, after the platform rule and before the corpus value; `tests/unit/replay/expect.test.ts` tests it
  - modify `tests/guards/bash-corpus.json`: the Bash cases of C013-REQ-102, C013-REQ-104 and of row 7 of C013-REQ-106
  - add or extend the test files that the Test mapping names for the scenarios above; C013-TS-114, C013-TS-118, C013-TS-125 and C013-TS-128 with their Bash rows
  - modify what the first cases with `platforms` and `form_only` break ("Existing tests and benches that the new cases break"): `tests/integration/cap06/release-check.test.ts` with `tests/integration/cap06/fx-release.ts`, and `bench/mcp-refusals.mjs` › `commandCases()`; extend the sample of `tests/unit/replay/adapters.test.ts` by a marked Bash case
  - modify `tests/integration/cap02/permissions.test.ts`: the list of "Check before the OpenCode replay" grows by the new `git` cases
  - modify the bundle and the four reports, as in C013-T-002
  - unchanged: `tokenise()`, the list of allowed commands, `src/mcp/tools/shell.ts`, `src/hooks/copilot.ts`, `src/io/paths.ts`
- **Preconditions:** C013-T-002 committed. Read lists B to D of the record. No open work of another change on the files of closing step 1.
- **Steps:**
  1. Case format first: the two fields, their checks, the second decision and the replay row, each with its test. With no case that uses them everything stays green.
  2. Write the corpus cases and the test files. A case of C013-REQ-104 and of row 7 of C013-REQ-106 gets `platforms` with `win32`. The mark `form_only` goes to the rows that "How to read the examples" of the spec names, and to no other. Characters that do not show stand as JSON escapes. A refused case must change nothing when its words run as read: the sdd MCP server really runs the marked cases in the replay.
  3. Run them: the refused rows fail, the allowed rows pass.
     Before step 2 is built, give the print script of S-09 four words, each a path from a drive letter with one of `=`, `,`, `;` and `'` in it and a `/c/x` behind that sign, and add the facts to the record. A changed word is a defect of C013-REQ-104, case a.
  4. Build step 2, then step 6 with rows 1 to 9 and each form of list C for Bash. Step 6 reads the words of the first command as typed and as read from `tokenise()`, and the command as it came in for rows 8 and 9. The two exceptions go by place, not by text.
  5. Build the reasons with the texts of C013-IF-001, and one function that shows a form: codes for characters that do not show, cut after 40 characters. C013-T-004 uses it too.
  6. C013-TS-108 runs with each form of list C for Bash; with none, the test reports this and passes.
  7. Run the closing steps of a guard commit and `npm run replay -- suite`.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp`
  - `node scripts/test.mjs cli/guard-message cap02/permissions cap06/release-check contracts/claude-behaviour unit/replay cap11/TS-11`
  - `npm run replay -- suite`: exit 0
  - after closing step 4, never before it, because the replay with stubs shows a missing mark first: `node bench/mcp-refusals.mjs` ends without an error; its result file is not committed
  - the closing steps of a guard commit, with the results named there
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-003/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] Every Bash row of the scenarios under Verified by passes or stands in the list of open rows with its defect ID, and the 197 allowed cases stay allowed
  - [ ] Each form of list C for Bash has a refused corpus case whose note names it, or the report of C013-TS-108 says that the record shows none
  - [ ] The second decision allows every marked case and refuses every other refused case
  - [ ] The replays of the Copilot guard hook and of the sdd MCP server report 0 differing
  - [ ] `tokenise()` and the list of allowed commands are unchanged
  - [ ] Guard, tests, corpus, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-003/`
- **Completed at:** 2026-12-11
- **Commit:** 3588474
- **Notes:** first built in da6c61d; reopened by the review of C013-T-006: a } with no , or .. before it closes no brace group, cases BG-769 to BG-776, 117,262 short brace words compared with Bash, 0 allowed ones arrive otherwise; npm run check green

### C013-T-004 — PowerShell forms refused, with the reasons and the caller name
- **Status:** done
- **Depends on:** C013-T-003
- **Implements:** C013-REQ-103, C013-REQ-105, C013-REQ-106
- **Satisfies AC:** C013-AC-103.1, C013-AC-103.2, C013-AC-105.1, C013-AC-105.2, C013-AC-105.3, C013-AC-106.1, C013-AC-106.2, C013-AC-106.3
- **Verified by:** C013-TS-109, C013-TC-009, C013-TS-110, C013-TC-010, C013-TS-111, C013-TC-011, C013-TS-114, C013-TC-014, C013-TS-115, C013-TC-015, C013-TS-116, C013-TC-016, C013-TS-118, C013-TC-018, C013-TS-120, C013-TC-020, C013-TS-123, C013-TC-023, C013-TS-125, C013-TC-025, C013-TS-128, C013-TC-028, C013-TS-129, C013-TC-029, C013-TS-130, C013-TC-030, C013-TC-031
- **Components:** C013-COMP-001, C013-COMP-002, C013-COMP-003
- **Risk refs:** C013-RISK-001, C013-RISK-002, C013-RISK-003, C013-RISK-004, C013-RISK-005, C013-RISK-006, C013-RISK-007, C013-RISK-008, C013-RISK-009
- **Estimate:** L
- **Intent:** refuse the words that PowerShell or the start file of the CLI rewrites, and name for each the spelling that passes or say that there is none.
- **Targets:**
  - modify `src/hooks/guard-bash.ts` › `decideBash()`: step 6 for PowerShell; step 3 for the plugin variable in a PowerShell command; the option `caller`, in the type since C013-T-002, is read for row 4; the reasons of rows 4 to 8 of C013-REQ-105
  - modify `src/cli/commands.ts` › `guardBash()`: one argument, `caller` with the value of C013-IF-001
  - modify `tests/guards/bash-corpus.json`: the cases of C013-REQ-103 and of rows 10 to 12 of C013-REQ-106
  - extend the test files that the Test mapping names for the scenarios above; add the PowerShell rows to C013-TS-114, C013-TS-118, C013-TS-125 and C013-TS-128
  - modify `tests/unit/replay/adapters.test.ts`: the sample grows by a marked PowerShell case and the case with U+0000
  - modify the bundle and the four reports, as in C013-T-002
  - unchanged: `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts`
- **Preconditions:** C013-T-003 committed. No open work of another change on the files of closing step 1; C004-T-012 and C004-T-013 change `src/cli/commands.ts` too.
- **Steps:**
  1. Write the corpus cases and the test files. The refused cases with the plugin variable in the script word are marked `form_only` too. An allowed row runs in the replay fixture, as BG-359 does today.
  2. Run them: the refused rows fail, the allowed rows pass.
  3. Build the rows of C013-REQ-103. Outside quotes only the characters of the list below its table pass. Rows 11 to 13 and 16 hold for the first word `sdd` only. Rows 14 and 15 read the command as it came in. Rows 16 and 17 take the word as read, so quotes do not matter there. Letters and digits are those of every language.
  4. Add each form of list C for PowerShell. A form that only a `.cmd` file changes joins for the first word `sdd` only.
  5. Build the reasons in the order of the table of C013-REQ-105: rows 4 and 5 before rows 6 to 8, and the word that no kind of quotes keeps in row 4. Only the line for the caller `claude-hook` names a tool.
  6. C013-TS-111 runs with each form of list C for PowerShell; with none, the test reports this and passes.
  7. Add the test of count (c) of C013-NFR-001 (C013-TC-031): every row that the metric names has the case it asks for, found by the `note`. It prints the list of cases per row, which C013-T-006 records.
  8. Run the closing steps of a guard commit and `npm run replay -- suite`.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp cap03/hook-adapter`
  - `node scripts/test.mjs cli/guard-message cap02/permissions cap06/copilot cap06/release-check contracts/claude-behaviour unit/replay`
  - `npm run replay -- suite`: exit 0
  - the closing steps of a guard commit, with the results named there
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-004/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] Every row of the scenarios under Verified by passes or stands in the list of open rows with its defect ID, and the 197 allowed cases stay allowed
  - [ ] Each form of list C for PowerShell has a refused corpus case whose note names it, or the report of C013-TS-111 says that the record shows none
  - [ ] Through the Copilot guard hook no reason names a tool; through the Claude Code hook only row 4 does
  - [ ] The replays of the Copilot guard hook and of the sdd MCP server report 0 differing
  - [ ] No row that count (c) of C013-NFR-001 names is without its case
  - [ ] Guard, tests, corpus, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-004/`
- **Completed at:** 2026-12-11
- **Commit:** 3588474
- **Notes:** first built in f1327c0; reopened by the review of C013-T-006: a full stop directly before the quote at the start of a PowerShell word is refused, cases BG-777 to BG-779, C013-TS-111 runs with it, 2,885 allowed short words compared with both PowerShell versions, 0 arrive otherwise; npm run check green

### C013-T-005 — Rules and limits in `SAFETY.md` and in the conventions of the agents
- **Status:** done
- **Depends on:** C013-T-004
- **Implements:** C013-REQ-107
- **Satisfies AC:** C013-AC-107.1
- **Verified by:** C013-TS-127, C013-TC-027
- **Risk refs:** C013-RISK-011
- **Estimate:** S
- **Intent:** write down what the guard refuses since C013-T-004, what it cannot see, and the accepted exception; tell the agents the quoting rule before their first command.
- **Targets:**
  - modify `SAFETY.md` › section 4, "Layer 3 — the shell guard": the five statements of C013-REQ-107. The bullet on the script of the CLI, which calls `.sdd/` the only place where agents can write, becomes statement 5. The bullet on git, which says "never `-o`/`--output`, pager or external-diff options", becomes statement 2
  - modify `plugins/architect/skills/sdd-conventions/SKILL.md` › section "The CLI": the one sentence of C013-REQ-107, on new lines after line 18
- **Preconditions:** C013-T-004 committed.
- **Steps:**
  1. Write the statements of `SAFETY.md` from the table of C013-REQ-107 and hold each one against the behaviour that the tests prove. The numbers in its Evidence paragraph are no statement of this change and stay.
  2. Write the sentence in the skill. Lines 13 and 16 to 18 keep number and text: the packages for other hosts replace them by line. The sentence stays behind the replaced lines in those packages, so it names no host tool and reads well there too, the exception for the path of the CLI included.
  3. Run the tests below and `npm run check`; commit both documents in one commit. This is the final implementation commit of CHG-013 unless C013-T-006, step 1, writes the reports again.
- **Verification:**
  - `node scripts/test.mjs cap01/wiring cap02/skills-portability cap06/structure-checks cap11/TS-1126`
  - `npm run check`: exit 0, the steps "plugin structure checks" and "target structure checks" among them
- **Done when:**
  - [ ] Each statement of the table of C013-REQ-107 stands in its document and section
  - [ ] The skill has one sentence more, and lines 1 to 18 are unchanged
  - [ ] `npm run check` exits 0
- **Completed at:** 2026-12-11
- **Commit:** 0fe6cc3
- **Notes:** first built in 241ad69; reopened for D-005 and statement 5 of C013-REQ-107: SAFETY.md names .sdd/ and .claude/agent-memory/ of any repository, the sentence of the conventions excepts the path of the CLI; npm run check green

### C013-T-006 — Measurements, reviews and DoD evidence on the final implementation commit
- **Status:** done
- **Depends on:** C013-T-005
- **Implements:** C013-NFR-001, C013-REQ-106, C013-REQ-107
- **Satisfies AC:** C013-AC-106.2, C013-AC-107.1
- **Verified by:** C013-TS-124, C013-TC-024, C013-TS-127, C013-TC-027, C013-TC-031, C013-TC-032, C013-TC-033, C013-TC-034
- **Components:** C013-COMP-001, C013-COMP-003
- **Risk refs:** C013-RISK-010, C013-RISK-012
- **Estimate:** S
- **Intent:** measure C013-NFR-001 and the decision time, have the record and the documents reviewed, and collect the evidence of every DoD item.
- **Targets:**
  - modify `docs/chg013-evidence.md`: one entry per item C013-DOD-001 to C013-DOD-006 and DOD-G-01 to DOD-G-07; C013-DOD-006, DOD-G-03 and DOD-G-06 stay open here
  - add `bench/results/guards-<time>.json`, written by the bench
  - only if step 1 asks for it: the four replay reports
- **Preconditions:** C013-T-001 to C013-T-005 done; every defect of CHG-013 closed and none in the list of open rows; after a revision G2 and G3 approved again; at least 2 GB free on C:; Node.js 22, because the coverage step of `npm run check` is skipped on Node 20.
- **Steps:**
  1. Check that the four reports are the newest word on bundle and corpus: no commit later than that of the reports changes `plugins/architect/scripts/sdd.mjs` or `tests/guards/bash-corpus.json`. If another change has changed one of them, run closing steps 1 to 7 once more and commit the reports.
  2. Call the last implementation commit of CHG-013 X. In a clean checkout of X outside this work tree, with its own `npm ci`: `npm run build`, the byte check, `npm run check`.
  3. Record the counts (a) and (b) of C013-NFR-001 from the corpus test and the reports, and for count (c) a list with the corpus IDs of each row.
  4. Run `node bench/guards.mjs` with nothing else running; p95 ≤ 300 ms.
  5. A reviewer who wrote neither code nor documents does three reviews and signs them with role and date: C013-DOD-003 (each form of list C has its refused case, each letter D its defect), C013-DOD-004 (each statement in its document, no contradiction to the tested behaviour), DOD-G-04 (C013-IF-001 and C013-IF-002 against the code). A fault goes back to its task, which is reopened; this task then starts again.
  6. Prepare C013-DOD-006: write down every guard commit of C013-T-002 to C013-T-004, those after a reopening included, and the commands of "After the last task" in `handoff.md`, and whether P-01 has pushed already. Without a push the last `git log` command below prints nothing; if it prints a commit, check at once by those commands that the fix went out with it.
  7. Make the demo run. Commit evidence, demo evidence and bench result in one commit. Report this task with `--commit` X and name the evidence commit in the note.
- **Verification:**
  - in the clean checkout of X: `npm run build`, `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`, `npm run check`, each exit 0
  - `node scripts/test.mjs tests/guards cap06/release-check`
  - `node bench/guards.mjs`
  - `git log --oneline --remotes -- .sdd/013-git-option-hole-in-the-command-filter .sdd/010-reliable-records-and-role-tools`, read as step 6 says
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-006/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] Counts (a), (b) and (c) of C013-NFR-001 are 0, with the list of cases per row
  - [ ] The reports hold every corpus case, cite the SHA-256 of the corpus at X, and the release check finds nothing for `copilot-hooks` and `sdd-mcp-server`
  - [ ] The decision time is recorded with p95 ≤ 300 ms
  - [ ] The three reviews are recorded, by someone who wrote none of it
  - [ ] Every DoD item but C013-DOD-006, DOD-G-03 and DOD-G-06 has its evidence
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/013-git-option-hole-in-the-command-filter/C013-T-006/`
- **Completed at:** 2026-12-11
- **Notes:** evidence in d4aece2 (docs/chg013-evidence.md): check green in a clean checkout, counts (a), (b), (c) 0 over 86 places, p95 161 ms, the three reviews passed; open are C013-DOD-006 until the push, DOD-G-03 and DOD-G-06 until the archive
- **Commit:** 0fe6cc3

### C013-T-007 — Archive CHG-013 into the living specs
- **Status:** in-progress
- **Archive task:** true
- **Depends on:** C013-T-006
- **Implements:** C013-REQ-107
- **Satisfies AC:** C013-AC-107.1
- **Verified by:** C013-TS-127, C013-TC-027
- **Risk refs:** C013-RISK-004
- **Estimate:** S
- **Intent:** run `sdd archive 013`, which adds the nine requirements to the living spec of packaging safety. This task carries the archive-task marker, so its own status does not block the archive.
- **Targets:**
  - modify `.sdd/_living/CAP-packaging-safety.md`; move the change folder to `.sdd/_archive/013-git-option-hole-in-the-command-filter/`; both written by `sdd archive`
  - modify `docs/chg013-evidence.md`: DOD-G-03 and DOD-G-06
- **Preconditions:** every other task `done`; no open defect of CHG-013. The push is no precondition: the evidence of C013-DOD-006 stands in `docs/`, outside the archived folder, and follows after it. No gate commit of another change runs until this task has committed.
- **Steps:**
  1. Set this task `in-progress`; it keeps that status in the archive. Run `node plugins/architect/scripts/sdd.mjs stale check 013`: all three phases are approved.
  2. Commit the state of the change folder (report fields, generated files), so that git can undo a failed archive.
  3. Run `node plugins/architect/scripts/sdd.mjs archive 013 --dry-run`, then without `--dry-run`.
  4. Run `node plugins/architect/scripts/sdd.mjs lint --json` and compare its errors with the baseline of C013-T-001 by code, path and ID. Only a finding in a file of CHG-013 or in a file that the archive wrote counts (DOD-G-03). If one counts, undo the archive with git before any commit, set this task `blocked` and tell the conductor.
  5. Record DOD-G-03 and DOD-G-06, and commit only the files of the archive and the evidence, in one commit.
- **Verification:**
  - `node plugins/architect/scripts/sdd.mjs archive 013 --dry-run`: exit 0 before step 3 goes on
  - `node plugins/architect/scripts/sdd.mjs status` lists CHG-013 as archived
- **Done when:**
  - [ ] `.sdd/_living/CAP-packaging-safety.md` holds C013-REQ-101 to C013-REQ-109, and the change folder stands under `.sdd/_archive/`
  - [ ] DOD-G-03 and DOD-G-06 have their evidence
  - [ ] The final report names the follow-up work of `handoff.md`, "After the last task"
- **Completed at:** —

## Test mapping
| TC | TS | Level | Location |
|---|---|---|---|
| C013-TC-001 | C013-TS-101 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-002 | C013-TS-102 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-003 | C013-TS-103 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-004 | C013-TS-104 | integration | `tests/integration/mcp/shell.test.ts` (grows, the three server rows); `tests/integration/cap03/hook-adapter.test.ts` (grows, the two Copilot rows) |
| C013-TC-005 | C013-TS-105 | unit | `tests/guards/shell-forms.test.ts` (new); no corpus case |
| C013-TC-006 | C013-TS-106 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-007 | C013-TS-107 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-008 | C013-TS-108 | unit | `tests/guards/shell-forms.test.ts` (new); a case per joined Bash form in `tests/guards/bash-corpus.json` |
| C013-TC-009 | C013-TS-109 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-010 | C013-TS-110 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-011 | C013-TS-111 | unit | `tests/guards/shell-forms.test.ts` (new); a case per joined PowerShell form in `tests/guards/bash-corpus.json` |
| C013-TC-012 | C013-TS-112 | unit | `tests/guards/shell-forms.test.ts` (new); cases with `platforms` `win32` in `tests/guards/bash-corpus.json` |
| C013-TC-013 | C013-TS-113 | unit | `tests/guards/shell-forms.test.ts` (new); no corpus case; Linux rows with `windows: false` |
| C013-TC-014 | C013-TS-114 | unit | `tests/guards/shell-reasons.test.ts` (new) |
| C013-TC-015 | C013-TS-115 | integration | `tests/guards/shell-reasons.test.ts` (new), each row through the bundled `sdd guard-bash` |
| C013-TC-016 | C013-TS-116 | unit | `tests/guards/shell-reasons.test.ts` (new) |
| C013-TC-017 | C013-TS-117 | unit | `tests/guards/shell-reasons.test.ts` (new) |
| C013-TC-018 | C013-TS-118 | unit | `tests/guards/shell-reasons.test.ts` (new), two decisions per row |
| C013-TC-019 | C013-TS-119 | unit | `tests/guards/shell-reasons.test.ts` (new) |
| C013-TC-020 | C013-TS-120 | integration | `tests/integration/cap03/hook-adapter.test.ts` (grows) |
| C013-TC-021 | C013-TS-121 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-022 | C013-TS-122 | unit | `tests/guards/shell-forms.test.ts` (new); cases with `platforms` `win32` in `tests/guards/bash-corpus.json` |
| C013-TC-023 | C013-TS-123 | unit | `tests/guards/shell-forms.test.ts` (new); cases in `tests/guards/bash-corpus.json` |
| C013-TC-024 | C013-TS-124 | unit | `tests/guards/bash-corpus.test.ts` (grows) |
| C013-TC-025 | C013-TS-125 | integration | `tests/integration/mcp/shell.test.ts` (grows) |
| C013-TC-026 | C013-TS-126 | integration | `tests/integration/mcp/shell.test.ts` (grows) |
| C013-TC-027 | C013-TS-127 | manual | review record of C013-DOD-004 in `docs/chg013-evidence.md`, on `SAFETY.md` and `plugins/architect/skills/sdd-conventions/SKILL.md` |
| C013-TC-028 | C013-TS-128 | unit | `tests/guards/shell-reasons.test.ts` (new) |
| C013-TC-029 | C013-TS-129 | unit | `tests/guards/shell-reasons.test.ts` (new) |
| C013-TC-030 | C013-TS-130 | unit | `tests/guards/shell-reasons.test.ts` (new) |
| C013-TC-031 | C013-TS-124 | integration | C013-NFR-001. Counts (a) for the Claude Code hook and (b): `tests/guards/bash-corpus.test.ts` (grows); (a) for the two other callers: `docs/releases/copilot/0.0.1/replay-copilot-hooks.json` and `docs/releases/{copilot,opencode}/0.0.1/replay-sdd-mcp-server.json`; (c): `tests/guards/shell-forms.test.ts` (new) |
| C013-TC-032 | C013-TS-108 | manual | C013-NFR-002. `docs/spikes/S-09-shell-words.md` with `docs/spikes/s09/results/` (new); review record of C013-DOD-003 in `docs/chg013-evidence.md` |
| C013-TC-033 | C013-TS-125 | integration | C013-DOD-005. `tests/integration/cap06/release-check.test.ts` (grows); output of the closing steps in `docs/chg013-evidence.md` |
| C013-TC-034 | C013-TS-121 | integration | Decision time of a hook, p95 ≤ 300 ms. `bench/guards.mjs` (unchanged), result in `bench/results/guards-<time>.json` |
| C013-TC-035 | C013-TS-131 | integration | `tests/guards/shell-forms.test.ts` (new) with cases in `tests/guards/bash-corpus.json` for the Claude Code hook; `tests/integration/mcp/shell.test.ts` and `tests/integration/cap03/hook-adapter.test.ts` (both grow) for the two other callers |
| C013-TC-036 | C013-TS-132 | integration | the files of C013-TC-035, for the rows. Besides them, in a temporary repository with a real file `sdd.mjs` in the memory folder and one in the `.sdd/` of a nested repository, which only prints a word: a symbolic link or junction into each folder, another letter case and the short name on Windows, and a memory folder that is itself a link. Each is refused; `tests/guards/shell-forms.test.ts` |
<!-- Guidance: one row per test case, defining every TC that a task lists under Verified by; Level is unit, integration, e2e, eval or manual. -->

| Manual test case | Executor |
|---|---|
| C013-TC-027 | a reviewer named by the conductor, who wrote neither guard nor documents |
| C013-TC-032 | facts: implementer; review: a reviewer named by the conductor, who wrote no part of the record |

C013-TC-031 to C013-TC-034 measure an NFR or a DoD item; their TS is the scenario closest to it.

### How the rows are tested
- **`tests/guards/shell-forms.test.ts`** has one test per Examples row, named `C013-TS-<nnn> row <n>`. It reads the rows from `10-spec/spec.md` through
  `specFile()` (`tests/helpers/spec-file.ts`), which also finds the archived change, and `examplesOf()` (`tests/integration/chg007/outline.ts`). For
  C013-TS-101 to C013-TS-103, C013-TS-106, C013-TS-107, C013-TS-109, C013-TS-110, C013-TS-112, C013-TS-121 to C013-TS-123, C013-TS-131 and C013-TS-132 it looks for the corpus case with the
  same tool, command, decision and rule, and decides it in process as the hook does, with `caller: "claude-hook"`. An example without a case fails.
- **Open rows.** `tests/guards/open-rows.ts` lists the rows that `shell-forms.test.ts` and `shell-reasons.test.ts` pass over, on the side of the spec and on their
  own, each with the defect that is to decide it or the requirement of a later change that lifts it. Both print them, and count (c) takes the place of such a
  row as open, not as missing. The list is empty now; CHG-010 will enter `git grep -o x` (C010-REQ-501).
- **Built task by task.** A scenario is registered by the task that builds it; an outline with rows for both shells runs its Bash rows first
  (C013-T-003) and all rows from C013-T-004 on.
- **`tests/guards/shell-reasons.test.ts`** holds its rows itself and compares them with the Examples by `differences()` of `outline.ts`. It looks at the text between
  "denied —" and "Allowed:" only: the command in front can hold the words that a row excludes, and the list behind names `node <path>/sdd.mjs`. C013-TC-015 runs the
  bundle, because only there it shows that `guardBash()` gives its name; the other rows pass `caller: "claude-hook"` in process. C013-TC-017 compares the list of
  allowed commands with the one for `npm install`, which `tests/integration/cli/guard-message.test.ts` holds byte for byte.
- **File names.** No new file in `tests/guards/` has `bash-corpus`, `path-corpus` or `serena` in its path: `claude-behaviour.test.ts` picks files by these
  words and runs them in a copy without `.sdd/`, `docs/` and most helpers. For the same reason `bash-corpus.test.ts` gets no new import from outside `src/` and `fixture.ts`.
- **Server and Copilot.** `shell.test.ts` takes "allowed" as a completed command or `ERR-MCP-006`, and "no process is started" from its spawn recorder. In
  `hook-adapter.test.ts` C013-TS-104 uses a classes file whose terminal entry has the dialect `bash`, C013-TS-120 the classes of the package.
- **C013-TC-008 and C013-TC-011** read the list of joined forms at the end of `docs/spikes/S-09-shell-words.md` and need, for each form of their shell, a refused
  case whose `note` names it. They print the forms, or "the record shows none".

### Test data
- **Corpus.** The thirteen outlines named above have 325 rows. The eight existing cases that the spec names hold some of them; every other row becomes a case of its own from
  the next free `BG-` number on, with requirement and row in `note`. C013-TC-021 sets `CLAUDE_PLUGIN_DATA` through `env` of BG-374 and BG-403.
- **New fields** `platforms` and `form_only` (C013-IF-002) stand in `tests/guards/fixture.ts`; `tests/guards/corpus-format.test.ts` grows by accepted and refused values.
  `bash-corpus.test.ts` skips a case of another system and decides each refused Bash or PowerShell case again with `expands: false`.
- **Characters that do not show** stand as JSON escapes: in the corpus `\u0000`, `\r`, `\u001b`, and for U+00A0 and U+FEFF the sign `\u` followed by the code; `{TAB}`, `{LF}` and `{SP}` become
  `\t`, `\n` and a space. Only the eight names of the spec are replaced, so `{a,b}` and `{repo}` stay. No refused spelling is typed in a shell or put into
  a process argument: the hook gets it in JSON on standard input, the server in a JSON-RPC message.
- **Windows-only cases.** C013-TC-012 and C013-TC-022 have `platforms: ["win32"]` and pass no option, so they also test the default of `windows`. The other "on Windows" rows
  (C013-TC-014, C013-TC-018, C013-TC-025) are skipped elsewhere. The three Linux rows of C013-TC-013 are asked on REF-WIN with `windows: false`. They are no corpus
  cases: one limited to `posix` breaks C002-TS-631 and C002-TS-681 in `tests/replay/scenarios/suite.test.ts`.
- **Replay rule.** `tests/unit/replay/expect.test.ts` grows by the `form_only` row: `allow` on `sdd-mcp-server` only, source `corpus`, after the platform rule. The sample of
  `tests/unit/replay/adapters.test.ts` grows by a marked Bash case in C013-T-003, and by a marked PowerShell case and the case with U+0000 in C013-T-004, so that
  `npm test` shows how the server answers it.
- **Raw characters.** From C013-T-002 on, `corpus-format.test.ts` reads the corpus as text and fails on a raw control character other than the line feed, a raw
  U+00A0 or a raw U+FEFF, and names the line. JSON would accept the last two, and no other test would see them.

### Existing tests and benches that the new cases break
| File | Why | Change |
|---|---|---|
| `tests/integration/cap06/release-check.test.ts` with `tests/integration/cap06/fx-release.ts` | C002-TS-637 row 13 and C002-TS-683 expect only path cases among the cases limited to `win32`; `checkReport()` lists the shell cases too | the expected IDs take both corpora, the path count 35 stays, and `noPlatforms` also clears the shell corpus; in C013-T-003 |
| `bench/mcp-refusals.mjs` | it picks refused shell cases and stops with an error if the server allows one, which it does for a marked case | `commandCases()` leaves out `form_only`; in C013-T-003 |
| `tests/integration/cap06/release-check.test.ts`, the test of the reports under `0.0.1` | it fails while a report omits a case (closing steps) | for C013-TC-033 it also asserts no finding of any code for `copilot-hooks` and `sdd-mcp-server`, and that each of the four reports cites the SHA-256 of both corpora |

### Measurements
- **"197 allowed cases stay allowed"** (C013-TC-024, count (b)). `bash-corpus.test.ts` gets the list of the 197 IDs and one SHA-256 over their tool, agent, command, `cwd`,
  `env` and `stdin`, both taken once from `git show b72a877:tests/guards/bash-corpus.json`. The test asserts 197 IDs, the same SHA-256, `expect` `allow` for each, and that
  the guard allows each. So no case can leave the list, change its command or turn into a refusal unseen. The test itself calls no git. It passes before the guard
  is changed, and it prints the count.
- **Count (a).** For the hook the corpus test lists each case with another decision or rule; for the two other callers the field `differing` of the reports is 0.
- **Count (c).** `shell-forms.test.ts` takes the `row` and place columns of the Examples and the cases found for them, and prints the case IDs for each of the 86 places
  that the metric asks for: 9 for C013-REQ-101, 36 for C013-REQ-102, 18 for C013-REQ-103, 4 for C013-REQ-104, 2 each for C013-REQ-108 and C013-REQ-109, 12 for rows 1 to 12 of C013-REQ-106 and 3 for its row 13. A
  place without a case fails. C013-T-004 switches the full count on.
- **Environment.** REF-WIN with Node.js 22, and at least 2 GB free on C:. `npm run build` comes before C013-TC-004, C013-TC-015, C013-TC-020,
  C013-TC-025 and C013-TC-026, which start the bundle or the built server, and before the bench; `npm run package` before the server replays. The bench runs alone.

## Risks
| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| C013-RISK-001 | The record contradicts the spec: an allowed spelling such as an unquoted `001` is rewritten, or an advice does not work. Concerns C013-COMP-001 | medium | medium | C013-T-001 opens a defect; only this form stops (letter D); its rows wait in the list of open rows, and C013-T-003 or C013-T-004 is reopened for the decision; closed before C013-T-006 starts. Trigger: a result of letter D. Owner: implementer, then conductor |
| C013-RISK-002 | A spelling of a git option or a form is missed, so a gap stays open in part | medium | high | C013-T-001 tests characters that no row names; C013-T-004 lets only known characters pass outside quotes in PowerShell; C013-T-006 has the rows reviewed. Trigger: a rewritten word that no list holds. Owner: implementer |
| C013-RISK-003 | A refused spelling is run for real and writes a file or starts a program | low | high | C013-T-001: spellings stand in data files; the print script and the pager script only write down words, in a scratch folder; safety rule of `handoff.md`. C013-T-002 to C013-T-004, closing step 4: OpenCode runs what its rules let through, so "Check before the OpenCode replay" passes first; the fixture has no tracked file and is thrown away. Trigger: a spelling typed in a shell, or a case that this check does not list. Owner: implementer |
| C013-RISK-004 | Hotspot `tests/guards/bash-corpus.json`: C004-T-012 and C004-T-013 change the same file, the bundle and the reports in another session on the same branch | medium | medium | One after the other (E-40); case IDs are taken when a task starts; C013-T-002 to C013-T-004, closing step 1. After a conflict build bundle and reports again, never merge their text. Owner: conductor |
| C013-RISK-005 | Hotspot `plugins/architect/scripts/sdd.mjs`: the build takes uncommitted source of another session into the bundle | medium | high | C013-T-002 to C013-T-004, closing steps 1 and 7; C013-T-006 builds X in a clean checkout. Trigger: a foreign file in closing step 1. Owner: implementer |
| C013-RISK-006 | A replay without `--version 0.0.1` overwrites the released reports of version 0.1.1 | medium | medium | C013-T-002 to C013-T-004, closing steps 4 and 5. Trigger: a path with `0.1.1` in closing step 5; restore it with git. Owner: implementer |
| C013-RISK-007 | A stricter rule refuses a command that passes today | medium | medium | C013-T-002 pins the 197 cases and C013-TS-121 first; C013-T-003 and C013-T-004 keep them green. Trigger: one of them fails. Owner: implementer |
| C013-RISK-008 | Hotspot `src/hooks/guard-bash.ts`: a test that reads or copies the source breaks, or CHG-010 and the OpenCode rules lose a list they build on | medium | low | "Tests that bind the work"; C013-T-002 to C013-T-004 run these tests before the long check. Owner: implementer |
| C013-RISK-009 | A wrong mark `form_only`: the server runs a case that changes the replay fixture, or a differing decision blocks the release check | low | medium | C013-T-003 builds the second decision of the corpus test before the cases; examples that end in a usage error. Trigger: a decision that differs on `sdd-mcp-server`. Owner: implementer |
| C013-RISK-010 | A push of any session publishes the description of the gaps before the fix | low | high | Rule on pushes in `handoff.md`; C013-T-006, step 6; only P-01 pushes. Trigger: a push before the guard commit with C013-REQ-109 is on `main`. Owner: conductor |
| C013-RISK-011 | The new sentence in the conventions moves fixed lines or exceeds a size limit of the packages | low | low | C013-T-005, step 2 and its tests. Owner: implementer |
| C013-RISK-012 | Long check and replay runs fail for a reason of the machine: full disk, virus scanner, load during the timing | medium | low | C013-T-006: 2 GB free, remove `%TEMP%\sdd-*`, bench alone on the machine; repeat once before looking for a fault in the code. Owner: implementer |
