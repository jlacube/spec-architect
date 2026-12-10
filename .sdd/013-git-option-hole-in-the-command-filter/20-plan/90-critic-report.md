---
artifact: critic-report
change: CHG-013
phase: 20-plan
reviewed_ids: [C013-T-001, C013-T-002, C013-T-003, C013-T-004, C013-T-006, C013-RISK-001, C013-RISK-003, C013-RISK-010, C013-TC-001, C013-TC-006, C013-TC-010, C013-TC-024, C013-TC-031, C013-TC-033, C013-REQ-105, C013-REQ-106, C013-NFR-001, C013-NFR-002, C013-IF-001, C013-IF-002, C013-DOD-003, C013-DOD-005, C013-DOD-006]
---
# Critic report — CHG-013 20-plan

First review: all of `plan.md` and `handoff.md`, held against the approved `10-spec/spec.md` and `10-spec/dod.md`. Re-review 1: what the fixes changed or brought in,
with the IDs linked to it (`reviewed_ids`). Everything was checked by reading at commit `580bf22` plus the uncommitted plan; no refused spelling was run.
`sdd lint 013 --phase 20-plan` gives 0 errors and 0 warnings with the released CLI 0.1.1 and with the CLI of this repository. `sdd trace 013` gives 100 % for TR-01 to
TR-08 and an acyclic task graph.

Line numbers in the Evidence of CR-1 to CR-7 and in "Checks of the first review" are those of the first version; those in the status lines, in CR-8, CR-9 and in
"Re-review 1" are those of the present version.

## Summary
Open after re-review 1. The first review had 0 blocker, 3 major and 4 minor; all seven are resolved.

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

## Findings

### CR-1 — The OpenCode replay runs the new refused spellings for real, against the safety rule of the hand-off
- **Severity:** major
- **Refs:** C013-T-002, C013-T-003, C013-T-004, C013-RISK-003
- **Evidence:**
  - "A refused spelling is only ever given to three things" — `20-plan/handoff.md:26` (the guard, the print script, git in a scratch repository with the harmless pager script)
  - "`npm run replay -- --mechanism opencode-permissions --version 0.0.1`: needs the pinned OpenCode 1.18.31 (`SDD_OPENCODE_BIN`). Exit 1 is expected:" — `20-plan/plan.md:70`
  - "Allowlisted executables (C001-IF-07 §3) that the shell tool finds as inert shims; node and git stay real." — `tests/replay/adapters/opencode-permissions.ts:33`
  - "The generated rules miss the added spellings" — `10-spec/spec.md:1201`
  - "C013-T-001: spellings stand in data files; the print script and the pager script only write down words, in a scratch folder; safety rule of `handoff.md`." — `20-plan/plan.md:487` (the only mitigation of C013-RISK-003)
- **Why it matters:** Closing step 4 gives every refused case to a real OpenCode host under its native rules. A spelling that those rules miss is allowed there and then
  runs in a real shell with the real git: `git log --outp=x.txt` matches "git log *" (`plugins/architect/targets/opencode.json:284`) and not "git * --output*" (`:322`). The
  same holds for `git log $'--outp=x.txt'`, `git diff --out{put,}=x.txt`, `git grep -nOvim x` and `git grep --open=vim x`, and for each form of list C in a git command. This
  happens in all three guard commits. The implementer has two orders that exclude each other: obey the safety rule and skip the fourth replay (then `npm run check`
  fails, because the report omits cases), or run it and break the rule. The sdd MCP server is a fourth receiver too ("the sdd MCP server really runs the marked cases in
  the replay", `20-plan/plan.md:229`). By reading, the harm stays in the throw-away fixture: `x.txt` is written there, and `git grep` opens no pager because the fixture
  commit is `--allow-empty` (`opencode-permissions.ts:579`), so git has no tracked file to match. The plan does not say this, and nobody has checked it for the new cases.
- **Suggested fix:** Name the two replays in the safety rule as allowed receivers, with the reason why that is safe: throw-away fixture, sdd and the search tools inert,
  words as read on the server. State in closing step 4 that the OpenCode host runs what its rules miss, and that it is started from Git Bash. Add a check before the first run:
  no case that the native rules allow can start a program or write outside the fixture, for example because the fixture repository has no tracked file. Add closing
  step 4 to C013-RISK-003.
- **Status:** resolved — the safety rule names five receivers with the reason for each (`handoff.md:26-33`); "Check before the OpenCode replay" (`plan.md:94-113`) states the
  facts and adds two tests that run in closing step 2; closing step 4 says what OpenCode runs and where it is started from (`plan.md:85-87`); C013-RISK-003 names the step
  (`plan.md:535`). Two gaps at the edge are CR-8 and CR-9.

### CR-2 — A defect of letter D has no way from its decision to the built rule, and can block C013-T-003 and C013-T-004
- **Severity:** major
- **Refs:** C013-T-001, C013-T-003, C013-T-004, C013-T-006, C013-RISK-001, C013-REQ-105, C013-REQ-106
- **Evidence:**
  - "leaves the command allowed, and stops the work on this form only. Every other form and task up to C013-T-005 goes on. The defect is closed before C013-T-006 starts" — `20-plan/plan.md:53`
  - "Every row of the scenarios under Verified by passes, and the 197 allowed cases stay allowed" — `20-plan/plan.md:285`
  - "It reads the rows from `10-spec/spec.md` through" — `20-plan/plan.md:430`
  - "Do not change approved spec artifacts; report a spec defect instead." — `20-plan/handoff.md:21`
  - "if (plan !== "approved") out.push(`G3 not approved (20-plan ${plan})`);" — `src/archive/plan.ts:125`
- **Why it matters:** C013-RISK-001 rates this result "medium", so it must be expected. The plan says when the defect is closed, but not what happens then:
  1. No task builds the decision. If it is "refuse the spelling", guard, corpus case, test rows, bundle and the four reports change after C013-T-004, and only C013-T-005 and C013-T-006 are left.
  2. The decision changes the approved spec, so the spec goes `in-revision` and the plan `stale`. Both gates must be approved again, or the archive of C013-T-007 is refused. The plan names neither.
  3. `shell-forms.test.ts` and `shell-reasons.test.ts` read the Examples from `spec.md`. As soon as the conductor edits a row in the shared folder, `npm run check` is red for every session until corpus and tests follow.
  4. A decision against one of the 197 cases contradicts the fixed list with its SHA-256 (C013-TC-024) and threshold (b) = 0 of C013-NFR-001.
  5. If an advised spelling is rewritten (`--ref C013-REQ-105`), the rows of that form in C013-TS-114 to C013-TS-118 cannot be built, but "Done when" wants every row. The task can then not be `done`, and through the one chain of dependencies nothing after it can start. That contradicts "Every other form and task … goes on".
- **Suggested fix:** Add a short paragraph after the letter table, for letters B and D: who decides; the revision of the spec with G2 and G3 again before C013-T-006; which task
  carries the result (reopen C013-T-003 for Bash, C013-T-004 for PowerShell); spec rows, corpus, tests, guard, bundle and reports in one commit; how a case leaves the list
  of 197 (only with the defect ID beside it, and with the count in C013-NFR-001 changed). For case 5 keep a list of open rows with their defect ID in the test file, like the list for
  rows that a later change lifts, and let "Done when" accept it.
- **Status:** resolved — five steps from the defect to the built rule (`plan.md:57-66`): the task that carries it (step 4), both gates (step 3), and the order of the commits that keeps the
  check green (steps 1 to 3); the exception in the list of 197 (`plan.md:68-69`); "Done when" accepts listed rows (`plan.md:241`, `:286`, `:329`); C013-T-006 starts with an empty
  list and both gates approved (`plan.md:376`).

### CR-3 — The new tests pass the option `caller` two tasks before it exists, so C013-T-002 and C013-T-003 do not typecheck
- **Severity:** major
- **Refs:** C013-T-002, C013-T-003, C013-T-004, C013-TC-001, C013-IF-001
- **Evidence:**
  - "same tool, command, decision and rule, and decides it in process as the hook does, with `caller: "claude-hook"`." — `20-plan/plan.md:433` (`shell-forms.test.ts`, created by C013-T-002)
  - "the other rows pass `caller: "claude-hook"` in process." — `20-plan/plan.md:440` (`shell-reasons.test.ts`, created by C013-T-003)
  - "option `caller`; the reasons of rows 4 to 8 of C013-REQ-105" — `20-plan/plan.md:262` (C013-T-004)
  - "export function decideBash(input: HookInput | null, options: { expands?: boolean } = {}): BashDecision {" — `src/hooks/guard-bash.ts:400`
  - ""include": ["src/**/*.ts", "tests/**/*.ts"," — `tsconfig.json:20`
- **Why it matters:** `tsc` covers the tests, and an object with an unknown option is a type error. Built as written, `npm run typecheck` (closing step 2) and the typecheck of
  `npm run check` (closing step 6) fail in C013-T-002 and C013-T-003. So two of the three guard commits are not green, against "so `npm run check` passes at each one"
  (`20-plan/plan.md:19`). The implementer must guess whether to add the option early, which the target list of C013-T-004 speaks against, or to leave it out of the tests.
- **Suggested fix:** Either let C013-T-002 add `caller` to the option type (read by nothing until C013-T-004 builds row 4), or say under "How the rows are tested" that the tests pass
  `caller` from C013-T-004 on. No reason that is built before C013-T-004 depends on it. The option `windows` has no such problem: C013-T-003 adds it together with its first use.
- **Status:** resolved — C013-T-002 adds `caller` to the option type (`plan.md:219`), and C013-T-004 reads it (`plan.md:305`).

### CR-4 — The sample of the replay adapters is extended in C013-T-003 with cases that exist only from C013-T-004 on
- **Severity:** minor
- **Refs:** C013-T-003, C013-T-004, C013-IF-002
- **Evidence:**
  - "extend the sample of `tests/unit/replay/adapters.test.ts`" — `20-plan/plan.md:223` (target of C013-T-003; C013-T-004 does not name the file)
  - "grows by a marked Bash case, a marked PowerShell case and the case with U+0000, so that `npm test` shows how the server answers it." — `20-plan/plan.md:461`
  - "every sample case is in the corpora" — `tests/unit/replay/adapters.test.ts:34`
- **Why it matters:** PowerShell forms are refused from C013-T-004 on, and every example with U+0000 is a PowerShell command (`10-spec/spec.md:601`, `:731`, `:732`). In C013-T-003 the two cases
  can stand neither in the corpus nor in the sample, and in C013-T-004 no target reminds of them. Then the one `npm test` proof of how the server answers U+0000, which the spec knows
  only "by reading, not run", is lost. The replay of closing step 4 still runs the case.
- **Suggested fix:** Leave the marked Bash case in C013-T-003; add `tests/unit/replay/adapters.test.ts` with the marked PowerShell case and the U+0000 case to the targets of C013-T-004.
- **Status:** resolved — as suggested (`plan.md:265`, `:309`, `:505-507`).

### CR-5 — The plan shows two of the JSON escapes as the invisible characters themselves
- **Severity:** minor
- **Refs:** C013-TC-006, C013-TC-010, C013-IF-002
- **Evidence:** "(the last two are here the characters themselves:" — `20-plan/plan.md:454`. The two code spans before it hold a raw no-break space and a raw byte order mark (codes 00A0 and FEFF); no escape for them stands anywhere in `20-plan/`.
- **Why it matters:** C013-IF-002 wants such a character "as a JSON escape with their code, so that a reader sees them". Whoever copies from this line puts the raw character into
  the corpus. That is valid JSON, the decision is the same and every test passes, so nothing finds it, and the cases of rows 8 and 15 look like ordinary allowed commands.
- **Suggested fix:** Write the two escapes in the plan, or describe them in words, and let `corpus-format.test.ts` refuse a raw control character, no-break space or byte order mark in the corpus text.
- **Status:** resolved — the plan describes the two escapes in words (`plan.md:499`), and C013-T-002 adds the test (`plan.md:221`, `:508-509`). The corpus of today passes it: no control character
  other than the line feed, no-break space or byte order mark was found, and `.gitattributes:4` keeps line feeds in a clean checkout. No such character is left in `20-plan/`; the two in the first version of
  this report are gone too.

### CR-6 — Nothing proves that the reports come from the committed bundle when the guard changes after the replays
- **Severity:** minor
- **Refs:** C013-DOD-005, C013-TC-033, C013-T-006
- **Evidence:**
  - "C013-T-002, C013-T-003 and C013-T-004 end with these steps, in this order." — `20-plan/plan.md:58`
  - "no commit later than that of the reports changes `plugins/architect/scripts/sdd.mjs` or `tests/guards/bash-corpus.json`" — `20-plan/plan.md:334`
  - "are written from that bundle and that corpus" — `10-spec/dod.md:18`
- **Why it matters:** The replays (step 4) run before the long check (step 6). If the check finds a fault in the guard, the repair gives another bundle, while the four reports
  stay. They still cite the right corpus, and all of it goes into one commit, so neither C013-TC-033 nor the commit comparison of C013-T-006 notices. Count (a) of C013-NFR-001 for the Copilot
  guard hook and the server is then read from a run of another guard.
- **Suggested fix:** One sentence at the head of the closing steps: any change under `src/` or to the corpus after step 2 starts them again at step 2.
- **Status:** resolved — as suggested (`plan.md:74-75`).

### CR-7 — The commands after the push prove only one half of C013-DOD-006
- **Severity:** minor
- **Refs:** C013-DOD-006, C013-T-006, C013-RISK-010
- **Evidence:**
  - "No earlier push to any public branch holds one of the two" — `10-spec/dod.md:19`
  - "`git merge-base --is-ancestor <sha> origin/main` exits 0, and `git log --oneline origin/main -- src/hooks/guard-bash.ts` lists all three." — `20-plan/handoff.md:76`
- **Why it matters:** Both commands show that the fix is on `main` after the push. They do not show that no branch published the description before. C013-T-006, step 6, looks at the
  remote branches, but the push may come days later, after the archive. A push of another session in between stays unseen, and the item is recorded as proved.
- **Suggested fix:** Put the command of C013-T-006 (`git log --oneline --remotes -- …`, with the archived folder name added) directly before the push of P-01 in "After the last task", and record its empty output with the two others.
- **Status:** resolved — as suggested, with `git fetch --all` before it and the archived folder name (`handoff.md:84-88`).

### CR-8 — The one run that is to prove "no tracked file, no pager" cannot fail
- **Severity:** minor
- **Refs:** C013-T-001, C013-RISK-003, C013-NFR-002
- **Evidence:**
  - "the pager spellings of `git grep` once more in a second repository whose one commit is empty: the pager script must not start." — `20-plan/plan.md:187`
  - "C013-T-001, step 5, tests the first of these facts." — `20-plan/plan.md:102`
  - "a configuration of its own (no user or system configuration)" — `20-plan/plan.md:187`
  - `"README.md": "x` — `tests/guards/path-corpus.json:22`; the other files of the replay fixture hold the same word (`:19-23`)
  - `XDG_CONFIG_HOME: join(xdg, "config"),` — `evals/harness/opencode/driver.mjs:135`
- **Why it matters:** In the replay fixture every file is untracked, and nearly every file holds `x`, the word that the pager rows search (`10-spec/spec.md:321-332`). So one thing alone keeps the
  pager from starting: `git grep` leaves untracked files out. The second repository of step 5, as described, holds no file at all. There the pager stays away whether that is true or not, so the record calls a
  fact tested that the run cannot refute. The test also runs without the user's git configuration, while git in the replay reads it: the driver moves only the XDG folders. By general
  knowledge the fact holds with every configuration, so no harm is expected; but three OpenCode runs rest on this proof.
- **Suggested fix:** Put an untracked file that holds the searched word into the second repository, as in the fixture, and run the pager spellings there twice: with the configuration of the
  scratch repository and with the user's own. The first repository, where the file is tracked and the script starts, is then the counter-check.
- **Status:** open

### CR-9 — The safety rule leaves out the bench that C013-T-003 orders, and its reason does not hold there
- **Severity:** minor
- **Refs:** C013-T-003, C013-RISK-003, C013-RISK-009
- **Evidence:**
  - "A refused spelling is only ever given to these five receivers:" — `20-plan/handoff.md:26`
  - "the sdd MCP server, in its tests and its two replays." — `20-plan/handoff.md:30`
  - "PATH holds only stubs and Node.js (`tests/replay/adapters/package.ts:58`)" — `20-plan/handoff.md:31`
  - "`node bench/mcp-refusals.mjs` ends without an error; its result file is not committed" — `20-plan/plan.md:282`
  - `env: { ...process.env, SDD_DEBUG: undefined, SDD_TEST_FAULT: undefined },` — `bench/mcp-client.mjs:16`
- **Why it matters:** The bench gives 25 refused commands of the corpus to the server, outside of a test and of a replay. So C013-T-003 again orders what the rule forbids, and the
  implementer must skip a verification or ask. The server of the bench also has the user's own PATH, not stubs. If a case that the server allows has lost its mark `form_only`, a real
  program starts with the words as read before the bench stops with its error. By reading the harm is small: the bench works in a temporary folder, and a marked case changes nothing.
- **Suggested fix:** Add the bench to receiver 4 with its own reason: it takes only cases that the server refuses, in a temporary folder. Let C013-T-003 run it after closing step 4,
  because there the replay with stubs shows a missing mark first.
- **Status:** open

## Re-review 1
Version of 2026-12-10 after the fixes. Result: CR-1 to CR-7 resolved; new are 0 blocker, 0 major and 2 minor. Not read again: C013-T-005, C013-T-007 and the parts that the
brief does not name.

**Is the check before the OpenCode replay sufficient?** Yes, for the rows of today.

- **What runs.** The rules let through `sdd`, ripwire, ast-grep, the version calls, the eight git verbs and five pipe programs (`plugins/architect/targets/opencode.json:282-320`). The first
  three are stubs, and the pipe programs are let through only in forms that read. No row without `git` has a redirection outside quotes, also when Git Bash reads a PowerShell row.
- **No tracked file.** The committed report shows it for a real run, after all path cases: "nothing added to commit but untracked files present"
  (`docs/releases/opencode/0.0.1/replay-opencode-permissions.json:6639`). No case with `git add` or `git commit` belongs to a caller that the rules let pass. OpenCode's own snapshots are off
  (`tests/replay/fixtures/opencode/global.json:5`).
- **The user's git configuration.** It is not isolated, but neither fact depends on it: a pager needs a match in a tracked file, an external diff a changed one. What the configuration starts without an
  option, such as a file monitor at `git status` or a hook at the commit of the fixture, starts in today's replay as well, and the spec names the limit (`10-spec/spec.md:282`). Only the proof has a gap (CR-8).
- **The selection.** `decide()` on the whole command keeps at least what OpenCode allows. OpenCode ignores case on Windows, which for these rows makes only its deny rules match more; commands of several
  parts are always kept. A no-break space around `git log` may be judged otherwise there, but Bash then finds no such program or verb.

**Is it buildable?** Yes. `globMatch()`, `decide()` and the corpus are in the file (`tests/integration/cap02/permissions.test.ts:90`, `:96`, `:257`). The stub host gets the project folder
after the adapter has set up the repository (`tests/replay/adapters/opencode-permissions.ts:577-589`), so it can ask git there. For `git log --outp=x.txt > y.txt` the list needs two file names.

**Does the way with the open rows keep every commit green?** Yes. Followed for an allowed row that gets refused, an advice that changes, a harmless row that goes, and one of the 197 cases:

- Before the edit of the spec the old row is listed. After it the new row is listed too, and a listed row may be missing in the spec. The guard commit then takes both off the list.
- `examplesOf()` and `differences()` (`tests/integration/chg007/outline.ts:33`, `:42`) compare rows in order, so leaving listed rows out on both sides works. Count (c) reads the same list.
- The plan lets only `shell-forms.test.ts` and `shell-reasons.test.ts` read the Examples. The files of C013-TS-104, C013-TS-120, C013-TS-125 and C013-TS-126 read no spec file today, so an edit of the spec cannot break them.
- **For the conductor, no finding.** One test of `npm test` lints a copy of `.sdd/`: a change whose current phase is approved must have no error and no warning
  (`tests/integration/cli/frontend.test.ts:211`). While the spec is in revision, CHG-013 is left out. From G2 on the stale plan is linted too. New or moved rows in an existing outline give no
  finding there, and neither does an open defect or a reopened task. A new scenario would: it needs its row in the Test mapping before G2 is recorded.

**Does `tests/guards/open-rows.ts` fit the copy of `claude-behaviour.test.ts`?** Yes. The copy takes the whole folder (`claude-behaviour.test.ts:27`). It runs only files whose path has `path-corpus`, `serena`
or `bash-corpus`, and by the plan none of them imports the list (`plan.md:487-488`). The name does not match either, and it is no `.test.ts` file, so the runner does not pick it up (`scripts/test.mjs:30`).

## Checks of the first review
- **Paths, scripts, options.** Every target file, npm script, test filter and replay option exists; `--version 0.0.1` writes to the four report paths named, and without it the default is
  the version of `plugin.json` (0.1.1).
- **Counts.** The corpus at `b72a877` has 197 allowed cases. The eleven outlines have 287 rows. Count (c) gives 9 + 36 + 16 + 4 + 12 + 3 = 80 places.
- **Tests that the new cases break.** All readers of the shell corpus were searched; beyond the three files in the plan's table none breaks (`writing-commands.test.ts`, `permissions.test.ts`,
  `expect.test.ts`, `TS-1125.test.ts`, `opencode-decision.test.ts` read fixed IDs or only look for the presence of cases).
- **State between C013-T-003 and C013-T-004.** PowerShell commands are judged as today, and the second decision with `expands: false` equals today's rules, so no existing refused case needs a mark.
- **Order.** Facts stand before rules; C013-TS-121 and C013-TS-124 pass on the guard of today; the corpus tasks of CHG-004 are named in preconditions, risk and hand-off; no remote branch
  holds a commit of the two spec folders today.
- **Two lines that must stay** (`if (entry) {`, `const dialect = dialectOf(tool);`) and the copy without `.sdd/` in `claude-behaviour.test.ts` are described correctly.

## Rubric
State after re-review 1. "First review" marks a row that the fixes do not touch.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: first review |
| plan | P2 Each task has targets, verification and done-checks | CR-9 |
| plan | P3 Dependency graph acyclic, milestones coherent | pass: a defect of letter D no longer stops the chain |
| plan | P4 Every scenario maps to a planned test | pass: 30 of 30; the sample cases stand in the right tasks |
| plan | P5 Risks cover the hotspots touched | CR-8 |
| plan | P6 Rollout and rollback stated | pass |
| plan | P7 ADRs for every remaining technical decision | n/a: the decisions stand in C013-IF-001 and C013-IF-002 of the approved spec; the plan adds none |
| dod | O1 Every REQ and NFR covered | pass: first review |
| dod | O2 Evidence types fit the statements | pass: C013-DOD-005 and C013-DOD-006 have their evidence now |
| dod | O3 Global items referenced | pass: first review |

## Why no further findings
**Plan.** The changed parts of five tasks, the closing steps, the new check, the way of a defect and the two risks were held against the adapter, the session driver, the test runner, `npm run check`, the bench
and the approved spec. Targets, verification and "Done when" name the same files and rows. The two new tests run before the replay that they protect, in each of the three guard commits. What is left is the proof
of one fact (CR-8) and one receiver that the safety rule forgets (CR-9).

**DoD.** Only C013-DOD-003, C013-DOD-005 and C013-DOD-006 are touched. The review of the record covers lists C and D, the reports come from the committed bundle, and the state before the push is recorded
beside the state after it.
