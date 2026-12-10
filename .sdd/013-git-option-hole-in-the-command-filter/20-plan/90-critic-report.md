---
artifact: critic-report
change: CHG-013
phase: 20-plan
reviewed_ids: [C013-T-001, C013-T-002, C013-T-003, C013-T-004, C013-T-006, C013-T-007, C013-TC-012, C013-TC-022, C013-TC-031, C013-TC-035, C013-TS-112, C013-TS-122, C013-TS-131, C013-REQ-104, C013-REQ-108, C013-NFR-001, C013-DOD-001, C013-DOD-002, C013-RISK-003, C013-RISK-009]
---
# Critic report — CHG-013 20-plan

First review: all of `plan.md` and `handoff.md`, held against the approved `10-spec/spec.md` and `10-spec/dod.md`. Re-review 1: what the fixes changed or brought in,
with the IDs linked to it (this file at commit `677e5a9`, `reviewed_ids`). Revision 1: the plan lines for rows 16 and 17 of C013-REQ-103 and what they touch. Re-review of Revision 1: CR-10, CR-11 and the lines for D-004.
Closing check of Revision 1: CR-12 and the places of C013-REQ-108 (the set in `reviewed_ids`).
Everything was checked by reading, the first two at commit `580bf22` plus the uncommitted plan; no refused spelling was run.
`sdd lint 013 --phase 20-plan` gives 0 errors and 0 warnings with the released CLI 0.1.1 and with the CLI of this repository. `sdd trace 013` gives 100 % for TR-01 to
TR-08 and an acyclic task graph. Both hold for each version in revision too (released CLI).

**Line numbers.** Evidence of CR-1 to CR-7: first version. Status lines of CR-1 to CR-7, evidence of CR-8 and CR-9: version of re-review 1. Status lines of CR-8 and CR-9, evidence of CR-10 and CR-11 and "Revision 1": version of that review.
Status lines of CR-10 and CR-11, evidence of CR-12 and "Revision 1, re-review": version of that re-review. Status line of CR-12 and "Revision 1, closing check": the version now in revision, with the report lines of C013-T-001 in it.

## Summary
Open after the closing check of Revision 1. CR-1 to CR-12 (4 major, 8 minor) are resolved; there is no new finding.

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 0 |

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
- **Status:** resolved — as suggested, in step 5 of C013-T-001 (`plan.md:190`). The record shows both runs: no pager with the configuration of the repository (S-09, G-067 to G-072) and with the
  user's own (G-076 to G-081), and the pager starts where the file is tracked (G-044 to G-051). Fixed before G3; checked in Revision 1.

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
- **Status:** resolved — as suggested, in receiver 4 (`handoff.md:32-33`) and in the verification of C013-T-003 (`plan.md:286`). Fixed before G3; checked in Revision 1.

### CR-10 — The paragraph on the decided defects leaves out D-003, so the implementer has two orders for the same word
- **Severity:** major
- **Refs:** C013-T-004, C013-T-006, C013-REQ-103, C013-REQ-105, C013-RISK-001
- **Evidence:**
  - "D-001 and D-002 took a shorter way, because P-01 decided them before C013-T-002 started: rows 16 and 17 of C013-REQ-103 stand in the spec" — `20-plan/plan.md:68`
  - letter D: "leaves the command allowed, and stops the work on this form only" — `20-plan/plan.md:53`
  - D-003 is open: "PowerShell 7 hands \"~/it’s\" on with the home folder when sdd starts from its .ps1 file (S-09, P-455); same cause as D-001" — `change.md:18`; D-004 is open too — `change.md:19`
  - "so it stays allowed until that defect is decided" — `docs/spikes/S-09-shell-words.md:1487`
  - row 16: "a word as read without a blank, in quotes or not", with "`~/` or `~\` at its start" — `10-spec/spec.md:181`
- **Why it matters:** Row 16 refuses `sdd lint "~/it’s"`. Letter D and the record, which C013-T-004 reads for its list C, say that this word stays allowed while D-003 is open. Both texts are in force, so the
  implementer of C013-T-004 must guess or ask. C013-T-006 starts only with "every defect of CHG-013 closed" (`20-plan/plan.md:380`), so D-003 would go through the five steps, with G2 and G3 a third time, although
  the answer of P-01 to Q-quotedforms-01 covers it ("a quoted '~' or '~/…' in commands that start with sdd", `10-spec/questions-log.md:16`). The paragraph also does not say that D-004 goes the
  normal way, so "the list of open rows starts empty" can be read as "no defect is open".
- **Suggested fix:** Write "D-001, D-002 and D-003 took a shorter way", with row 16 for D-001 and D-003. Add: "D-004 is open and takes the five steps; no Examples row holds its form, so the list is empty all
  the same", or decide D-004 within this revision. Close the three defects when G2 and G3 are approved. The spec side is CR-15 of `10-spec/90-critic-report.md`.
- **Status:** resolved — the paragraph names all four defects, what each became and which task builds it (`plan.md:68-71`); D-004 is decided within this revision. The record no longer says that the word of D-003 stays allowed
  (`docs/spikes/S-09-shell-words.md:1493`). The four defects are still open in `change.md`; C013-T-006 waits for their closing.

### CR-11 — What list C of the record means for C013-T-004 after the revision is not said
- **Severity:** minor
- **Refs:** C013-T-004, C013-T-001, C013-TC-011, C013-DOD-001
- **Evidence:**
  - "4. Add each form of list C for PowerShell." — `20-plan/plan.md:321`, and "C013-TS-111 runs with each form of list C for PowerShell; with none, the test reports this and passes." — `20-plan/plan.md:323`
  - C013-TC-011 reads "the list of joined forms at the end of `docs/spikes/S-09-shell-words.md`" — `20-plan/plan.md:495`
  - the list still holds both words in double quotes: "C013-TS-108 and C013-TS-111 run with the forms of this table." — `docs/spikes/S-09-shell-words.md:1479`
  - the scenario: "and no row of C013-REQ-103 names it" — `10-spec/spec.md:623`
  - "C013-T-001 does not run again." — `20-plan/plan.md:69`, while its status is "in-progress" — `20-plan/plan.md:168`
- **Why it matters:** The two forms of list C are rows 16 and 17 now, so by the spec nothing joins and C013-TS-111 reports "none". By the record and C013-TC-011 the test finds two joined forms and wants a case whose `note`
  names each. Either way ends in the same refusals, but C013-DOD-001 asks the report to say which of the two it was. The last sentence adds to this: C013-T-001 is still running and its record is not committed, so
  its lists can follow the decision, and "does not run again" seems to forbid it.
- **Suggested fix:** Replace the last sentence by: "C013-T-001 ends as planned; no fact is run again. Its list C says 'none' for PowerShell and names rows 16 and 17 as the place of the two forms, and list D names the
  decision. So step 4 of C013-T-004 adds nothing, and C013-TS-111 reports that the record shows none."
- **Status:** resolved — "no form of list C is left to join by itself" (`plan.md:70`), and the record gives the two tests a line of their own: "Bash: none. PowerShell: none." (`docs/spikes/S-09-shell-words.md:1490`). The last sentence now says that C013-T-001 ends with the record
  (`plan.md:71`).

### CR-12 — Step 2 of C013-T-003 leaves the mark off two rows that need it
- **Severity:** minor
- **Refs:** C013-T-003, C013-TC-012, C013-RISK-009
- **Evidence:**
  - "The mark `form_only` goes to the rows that "How to read the examples" of the spec names, so not to the cases with `/c/repo` behind `--cwd`." — `20-plan/plan.md:278`
  - the spec now: "with the folder `/c/repo` alone behind `--cwd` have none, and neither has the one with `@/c/fx-data`" — `10-spec/spec.md:314`
  - the new rows: "sdd trace 001 --write --cwd -n/c/repo" and "sdd trace 001 --write --cwd a=/c/repo" — `10-spec/spec.md:669-670`
- **Why it matters:** Both rows hold `/c/repo` behind `--cwd`, lie inside the repository as read, and are allowed by the server, so they need the mark. The step says that they get none, and it does not name the one new row that really gets none. The second decision of the corpus test, built in step 1, finds
  the mistake, so it costs one failed run. Two sentences of the spec have the same fault (CR-20 of the spec report).
- **Suggested fix:** End the sentence after "of the spec names", or repeat the words of the spec: "so not to the cases with `/c/repo` alone behind `--cwd`, nor to the one with `@/c/fx-data`".
- **Status:** resolved — the sentence ends with "of the spec names, and to no other" (`plan.md:281`), so the spec alone says which rows get the mark.

## Revision 1, closing check
Version of 2026-12-10 after round 2 of the questions log of the spec. Reviewed: CR-12, the lines for C013-REQ-108 and the counts (`reviewed_ids`). Result: CR-12 resolved; no new finding. The plan changed while it was read: C013-T-001 got its report lines (`plan.md:170`, `:210-212`).

- **C013-REQ-108.** C013-T-002 implements it, with a target in `sddCli()` (`plan.md:226`), the six cases (`:232`), C013-TS-131 and C013-TC-035 (`:219`, `:473`). The Verification of the task runs the three test files of C013-TC-035. C013-T-003 then makes one function of the test for the script word; the condition on `-` belongs to it by the definition of "Script word". C013-T-007 and
  `handoff.md:80` name C013-REQ-101 to C013-REQ-108.
- **Numbers.** 316 rows in the twelve outlines and 84 places are right (count by scenario: spec report, "Revision 1, closing check").
- **Replays.** The native rules of OpenCode let `node` pass for `node -v` and `node --version` only (`plugins/architect/targets/opencode.json:309-310`), so none of the six new cases runs there. The server refuses them, so they have no mark and start nothing.
- **For the implementer, no finding.** Step 3 of C013-T-002 runs the new tests on the guard of today. There the server still lets `node --import=./.sdd/tools/sdd.mjs` pass and starts it. That is harmless as long as no test creates this file; today none does. C013-TC-035 should keep it so.
- **What the open findings of the spec report would change here.** CR-21: one more row in C013-TS-112, so 317 rows (`plan.md:505`). CR-22: four facts more; C013-T-001 is done, so C013-T-003 would run them before its step 4, and "its facts are not run again for this" (`plan.md:71`) stays true for the old ones.

## Revision 1, re-review
Version of 2026-12-10 after the fixes of Revision 1, with the answer to D-004. Reviewed: the changed lines of `plan.md` and the IDs linked to them. Result: CR-10 and CR-11 resolved; new are 0 blocker, 0 major and 1 minor.

- **D-004.** C013-T-003 builds the wider paths in step 2 of the guard, as `plan.md:70` says, and needs no new target: the rule compares text, and the rows stand in C013-TS-112 and C013-TS-122, which the task already has. Row 7 makes the facts letter E.
- **Numbers.** 306 rows in the eleven outlines is right (count by scenario: spec report, "Revision 1, re-review"). The 82 places of count (c) do not change, because C013-REQ-104 keeps its three places and the script its two spellings of `node`.
- **Replays.** The new refused rows have `node` or `sdd` as their first word, and the two new allowed rows with `git` only read, so "Check before the OpenCode replay" stays as it is.

## Revision 1
Version of 2026-12-10 in revision. Reviewed: the changed lines of `plan.md` and the IDs linked to them: C013-T-001, C013-T-003 to C013-T-006, C013-RISK-001, C013-RISK-003, C013-TC-009 to C013-TC-011, C013-TC-015, C013-TC-018, C013-TC-023, C013-TC-027, C013-TC-029, C013-TC-031, C013-TC-032,
C013-REQ-103, C013-REQ-105, C013-REQ-106, C013-NFR-001, C013-NFR-002, C013-DOD-001, C013-DOD-003; `handoff.md` has no change. Result: CR-8 and CR-9 resolved; new are 0 blocker, 1 major
and 1 minor.

- **Numbers.** All three are right. The eleven outlines named under "How the rows are tested" have 32 + 10 + 4 + 36 + 46 + 32 + 37 + 18 + 52 + 7 + 23 = 297 rows (C013-TS-101, 102, 103, 106, 107, 109, 110, 112, 121, 122,
  123): 287 before, 7 new in C013-TS-110 and 3 in C013-TS-123. The seven new rows of C013-TS-115, C013-TS-118 and C013-TS-129 belong to the reasons and need no corpus case. C013-REQ-103 has 18 rows (1 to 6, 7a, 7b,
  8 to 17), and 9 + 36 + 18 + 4 + 12 + 3 = 82.
- **Is it clear that nothing is reopened?** Yes for D-001 and D-002: C013-T-002 to C013-T-004 are `todo`, rows 16 and 17 are built by C013-T-004 in step 3, and the list of open rows starts empty. That is true for D-003 and
  D-004 as well, since no Examples row holds their forms. What is not clear is the word of D-003 (CR-10), list C and the end of C013-T-001 (CR-11).
- **Step 3 of C013-T-004.** Agrees with the rows: 16 for the first word `sdd` only, 17 for every command, both on the word as read. `tokenise()` returns the word as read, so nothing else is needed. Step 5 takes the order
  from the table of C013-REQ-105 and needs no change.
- **Commits.** The edited spec breaks no test of today: the two test files that read the Examples do not exist before C013-T-002. The new refused rows start nothing in the replays: the server gets a script
  that does not exist or a usage error, and no new row has `git` as its first word, so the list of "Check before the OpenCode replay" stays as it is.
- **C013-T-005.** It writes the sentence of C013-REQ-107 as the spec gives it. CR-14 of the spec report changes that sentence, not the task.

## Re-review 1 and checks of the first review
Both sections stand unchanged in this file at commit `677e5a9`, the version that P-01 approved with G3, under "Re-review 1" and "Checks of the first review".

## Rubric
State after the closing check of Revision 1. "First review" marks a row that neither the fixes nor the revision touch.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: C013-REQ-108 by C013-T-002; rows 16 and 17 of C013-REQ-103 by C013-T-004, the paths of C013-REQ-104 by C013-T-003 |
| plan | P2 Each task has targets, verification and done-checks | pass: CR-9, CR-11 and CR-12 resolved |
| plan | P3 Dependency graph acyclic, milestones coherent | pass: CR-10 resolved; `sdd trace 013` gives an acyclic graph |
| plan | P4 Every scenario maps to a planned test | pass: 31 of 31, C013-TS-131 by C013-TC-035 |
| plan | P5 Risks cover the hotspots touched | pass: CR-8 resolved; C013-RISK-009 covers a wrong mark |
| plan | P6 Rollout and rollback stated | pass: the rule on pushes waits for C013-T-002, so it covers the third gap too |
| plan | P7 ADRs for every remaining technical decision | n/a: the decisions stand in C013-IF-001 and C013-IF-002 of the spec; the plan adds none |
| dod | O1 Every REQ and NFR covered | pass: C013-DOD-001 covers C013-REQ-108 |
| dod | O2 Evidence types fit the statements | pass: C013-DOD-005 and C013-DOD-006 have their evidence now; CR-11 resolved |
| dod | O3 Global items referenced | pass: DOD-G-06 counts eight requirements |

## Why no further findings
**Plan, closing check.** Every line of the plan and the hand-off that names C013-REQ-108, C013-TS-131, C013-TC-035, the mark, a row count or a range of requirements was read against the spec. The new requirement is one more condition in a function that C013-T-002 changes anyway, so it needs no task, file or order of its own. The strategy and the intent of C013-T-002 name gap 1 only,
but target, cases, tests and "Done when" leave nothing to guess.

**DoD, closing check.** C013-DOD-001 takes C013-TS-131 into its range, and count (c) of C013-DOD-002 can be met: C013-TS-131 has refused rows in Bash and in PowerShell.

**Plan and DoD, earlier versions.** What Revision 1 and its re-review checked stands in their own sections; the paragraphs for re-review 1 stand in this file at commit `677e5a9`.
