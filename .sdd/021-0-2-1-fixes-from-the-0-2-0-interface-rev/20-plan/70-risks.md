---
id: "C021-PLAN-RISKS"
artifact: plan/risks
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Risks

Hotspots: `30-impact/hotspots.md` §1. Rollback steps: `75-rollout.md`. Owner "conductor" means that the conductor takes the point to P-01.

Rows of `../00-ideation/ideation.md` §9 and what became of them: 1 and 2 are C021-RISK-004; 3 is settled, since C021-T-002 holds D3 and D4
together; 4 is C021-RISK-008; 5 is C021-RISK-010; 6 is C021-RISK-009.

## 1. Files and tools that several tasks share

| ID | Risk | Likelihood | Impact | Mitigation | Trigger | Owner | Refs |
|---|---|---|---|---|---|---|---|
| C021-RISK-001 | The bundle `plugins/architect/scripts/sdd.mjs`, which every source task rebuilds, is out of step with `src/`: a commit without the rebuild, an interrupted check, or a rebuild by another session. Tests and packages then run old code | medium | high | One chain of source tasks; each builds before its tests and commits source and bundle together; C021-T-007 rebuilds last, C021-T-008 checks it in a clean checkout; repair by C021-RB-001 | `git status --porcelain plugins/architect/scripts` lists the bundle after a build of committed source | implementer | C021-T-001, C021-T-002, C021-T-003, C021-T-005, C021-T-006, C021-T-007, C021-T-008 |
| C021-RISK-002 | `src/cli/commands.ts`, `src/cli/errors.ts` and `src/gate/gate.ts` take edits of several tasks; a later edit undoes an earlier fix, or the catalogue and its comparison test get out of step | medium | medium | The tasks follow each other; each runs all tests of `tests/integration/chg021/` and the front-end tests; C021-T-005 adds the code and the file for the test in one commit | a scenario of an earlier task or `frontend.test.ts` fails | implementer | C021-T-001, C021-T-002, C021-T-005, C021-T-006 |
| C021-RISK-003 | An added or moved line in `plugins/architect/commands/archive.md` breaks two pinned tests and the generated packages (`30-impact/regression-set.md` §3) | medium | low | C021-T-005 changes lines 13 and 14 only, keeps 18 lines, and generates both packages before its commit | `cap01/wiring` or `cap01/constructs` fails | implementer | C021-T-005 |
| C021-RISK-015 | `scripts/test.mjs` puts all test files on one command line. With the new test files it gets longer than Windows allows, by about 1,770 characters in the count of CR-1: no parallel test runs, the cause is not printed, and a filtered run still passes. A fault in the batches could in turn hide a failed test, because Node prints its totals once per batch | high | high | C021-T-013 comes before every new test file, cuts the batches by the length of the command line with a limit of 30,000 characters, and tests that a failed batch fails the run; evidence rests on the exit code and on totals added up over all batches (C021-ADR-004) | `npm run check` ends with 1 while its output shows tests of the timing file only, or the sum of the totals is lower than in the last full run | implementer | C021-T-013, C021-T-001, C021-T-002, C021-T-008 |

## 2. Other work in this repository

| ID | Risk | Likelihood | Impact | Mitigation | Trigger | Owner | Refs |
|---|---|---|---|---|---|---|---|
| C021-RISK-004 | CHG-010, approved and not built, changes the same source files. Built first or beside this change, it causes conflicts; built later from its present texts, it drops the overlap line or contradicts the codes and the Stop of 0.2.1 | medium | medium | No task of CHG-010 starts before the release commit of C021-T-007 and its own revision (`10-strategy.md` §1); the overlap line has its own tests (C021-T-006); C021-T-012 hands over the nine items | a task of CHG-010 is set `in-progress` while CHG-021 is active | conductor | C021-T-002, C021-T-005, C021-T-006, C021-T-012 |
| C021-RISK-005 | Another session works in the same directory and on the same branch: its changes get into a commit of this change, or a git command that discards changes destroys them | medium | high | Rules "Shared tree" of `handoff.md`; C021-T-013 and C021-T-001 start only without foreign changes in their target files; C021-T-008 runs the full check in a checkout of its own | `git status` shows a change that the implementer did not make in a file of the running task | implementer | C021-T-013, C021-T-001, C021-T-007, C021-T-008, C021-T-012 |
| C021-RISK-006 | `tests/integration/cli/frontend.test.ts` lints a copy of `.sdd/`: once this plan is approved, any error or warning in it turns `npm run check` red for every session | medium | medium | G3 only with a lint without errors and warnings; after it only report fields change, each on one line; C021-T-013, the first task, starts with the full check on the unchanged tree | the lint test of `frontend.test.ts` names a file of CHG-021 | implementer; conductor for a revision | C021-T-013, C021-T-012 |

## 3. Behaviour of 0.2.1

| ID | Risk | Likelihood | Impact | Mitigation | Trigger | Owner | Refs |
|---|---|---|---|---|---|---|---|
| C021-RISK-007 | A deviation does not behave as the survey read it from the code (C021-AS-01), so the fix rests on a wrong picture | low | medium | The first test of each fix runs on the unfixed code before anything is changed: C021-T-001, C021-T-002, C021-T-003 | such a test passes, or fails in another way than expected: defect, task `blocked` | implementer | C021-T-001, C021-T-002, C021-T-003 |
| C021-RISK-008 | Reading the older transcripts of a suspended window makes `sdd estimate` and `sdd gate show` slower than C021-NFR-001 allows | low | medium | C021-T-004 measures right after the fix, before other work builds on it; C021-T-008 measures again on the release commit | a verdict of `bench/suspended-window.mjs` fails | implementer | C021-T-003, C021-T-004, C021-T-008 |
| C021-RISK-009 | The overlap warning is read as "change the citation only", and the content of a requirement is lost from the living specs | medium | high | C021-T-005 prints the action text of the contract, which says to carry the content over, and has the archive command show it to P-01 first; C021-T-006 shows the overlap at the gates already. Nothing checks that it was followed (C021-DEC-001) | a WARN-CLI-007 at an archive | conductor | C021-T-005, C021-T-006 |

## 4. Release

| ID | Risk | Likelihood | Impact | Mitigation | Trigger | Owner | Refs |
|---|---|---|---|---|---|---|---|
| C021-RISK-010 | The version bump breaks tests tied to the current version or to the 0.2.0 entry (`30-impact/regression-set.md` §1) | high | low | C021-T-007 replaces the first test of `C004-TS-148.test.ts` and bumps every version place in one commit | `npm run check` fails after the bump | implementer | C021-T-007 |
| C021-RISK-011 | VS Code or Copilot Chat updates itself before the checklist is done. The release check then refuses the record with ERR-REL-006, whatever P-01 decides, and up to about 10 hours and 7.64 USD are lost. On 2026-12-30 the tested versions were installed: VS Code 1.145.2, Copilot Chat 0.73.0, and Copilot CLI 1.0.98 in its side folder | medium | high | The versions are read before C021-T-007 starts, in C021-T-009 before the first paid run, and before the first chat turn; at a difference the tested version is installed again and updates stay off; a change of `targets/copilot.json` goes back to P-01 before the release commit; C021-T-010 uses Copilot CLI from the side folder with its update off | a version differs from those that C021-T-009 names | conductor | C021-T-007, C021-T-009, C021-T-010 |
| C021-RISK-012 | A fault is found after the release commit, or the billing limit stops the paid checks half way. Evidence, packages and paid runs then have to be made again | medium | medium | The review of the contracts (C021-T-008) and the free checks (C021-T-009) come before the paid runs; in C021-T-010 P-01 reads the billing page before the Copilot runs, and the results are committed after each runner call; way back: C021-RB-003 | a defect while C021-T-008 to C021-T-010 run, or less than 10 EUR left | conductor | C021-T-008, C021-T-009, C021-T-010 |
| C021-RISK-013 | A wrong file is published: the first GitHub release of 0.2.0 lacked the plugin zip and held the npm tarball; an npm version cannot be replaced | medium | high | C021-T-009 records the hashes and writes the asset check into the procedure; C021-T-011 checks before each go-ahead, and a reviewer checks the published packages (C021-TS-408); way back: C021-RB-004 | an asset name, hash or version differs from the record | conductor | C021-T-009, C021-T-011 |

## 5. Gate approval

| ID | Risk | Likelihood | Impact | Mitigation | Trigger | Owner | Refs |
|---|---|---|---|---|---|---|---|
| C021-RISK-014 | `sdd gate approve --commit` ran for more than 10 minutes at G2, and the cause is open. At G3 it can look hung and be stopped half way, with the approval written and not committed | medium | medium | The conductor measures the G3 call as `10-strategy.md` §1 says, does not stop it early, and reads `approvals.json`, the Gate log and `git log` before any second call. No task of this change searches for the cause | the call runs for more than one minute | conductor | C021-COMP-002 |
