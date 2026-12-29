---
artifact: critic-report
change: CHG-004
phase: 20-plan
reviewed_ids: [C004-T-052, C004-TC-196, C004-M-10, C004-REQ-310, C004-RISK-028, C004-RISK-031, C004-RISK-034, C004-RB-010]
---
# Critic report — CHG-004 20-plan

First review of the whole plan, 2026-11-27, working tree at `1a82a36`: strategy, C004-ADR-001 to C004-ADR-006, C004-OA-004,
C004-OA-005 and C004-OA-007 to C004-OA-011, the three impact files, the work breakdown and C004-T-001 to C004-T-053, the test
plan, risks, rollout, observability, hand-off and the questions log (rounds 1 to 4). Read from `10-spec/` for the findings only:
`50-interfaces/usage-reading.md` §1 and §4, `20-capabilities/CAP-01-cost-and-token-efficiency/requirements.md` (C004-REQ-107)
and `acceptance.md` (C004-TS-161 to C004-TS-167), `30-nfr/nfr.md` (C004-NFR-104), `70-dod.md`, `evidence/spec-evidence.md`
(E-116 to E-119); and DOD-G-01 of `.sdd/_constitution/constitution.md`. `sdd lint 004 --phase 20-plan`: 0 errors, 0 warnings,
0 infos. `sdd trace 004`: every coverage row 100 % (58 requirements, 53 tasks, 150 scenarios), DAG acyclic. No test and no paid
process was run. Paths in Evidence are relative to the change folder unless they start at the repository root. Status words are
those the gate engine reads (`src/gate/critic-parse.ts:39`).

Known items handed over by the test designer are CR-1 (with one more instance), CR-6, CR-7 (with one more instance), CR-8 and
CR-9; their severity is this report's own.

**Re-review 1 of 2, 2026-11-27** (P-01's round cap, Q-cap-01), after two fix rounds (owners, then the planner as single
author). Scope: the text changed since the first review, read as `git diff HEAD` of `20-plan/` (it matches the conductor's list
of changed files and IDs), the new `20-decisions/ADR-007-eval-risk-classes.md` and round 5 of the questions log, and the IDs
linked to them (frontmatter `reviewed_ids` of this file at `54292af7`). Read outside the changed text, for a status or a finding only: `10-spec/` C004-TS-126,
C004-TS-151 and C004-TS-166 (`CAP-01…/acceptance.md`), C004-TS-205, C004-TS-206, C004-TS-210 and C004-TS-213 (`CAP-02-quality/
acceptance.md`), C004-IF-003 §1 (`50-interfaces/usage-reading.md`); in `20-plan/`, C004-ADR-005 item 1, C004-ADR-006 item 4,
the frontmatter and done-checks of C004-T-013, C004-T-053, the target rows of C004-T-002 and C004-T-015, and the `verified_by`
lines of every task; `.sdd/_archive/001-architect-agent-suite/20-plan/20-decisions/ADR-003-eval-tiers.md` (classification rule);
in the repository, `src/gate/gate.ts:62-143`, `src/hooks/guard-path.ts:1-11`, `evals/delegation/suite.mjs`, the rows of
`evals/harness/caps.mjs` and `docs/release-0.1.0-evidence.md` §4.1. `sdd lint 004 --phase 20-plan --json`: 0 errors, 0
warnings, 0 infos. `sdd trace 004`: TR-01 to TR-08 at 100 % (58 requirements, 53 tasks, 150 scenarios), TR-11 acyclic, 4 open
items (one of them in `20-plan/`: the plain-session assumption of C004-OA-005, unchanged). No test and no paid process was run.
Result: CR-1 to CR-14 resolved; one new minor finding, CR-15, which groups three items; no new blocker or major.

**Focused re-review of the D-008 revision, 2026-12-27** (working tree on `016a877e`). Scope: the text changed by the revision, read
as `git diff` of `20-plan/` (C004-T-050, C004-TC-179, the C004-M-09 row, the totals of `40-work-breakdown.md`, migration step 6 of
`75-rollout.md`, round 15 of the questions log), and the IDs linked to it (frontmatter `reviewed_ids` of this file at `c7755be0`). Earlier findings, CR-15
included, were not reviewed again and keep their status. Read outside the plan: `scripts/release/check.ts`, `evidence.ts` and
`replay.ts`, `scripts/package.mjs`, `tests/replay/main.ts` and `tests/replay/adapters/sdd-mcp-server.ts`,
`evals/harness/runners/copilot-cli.mjs`, `evals/harness/run.mjs`, C005-T-016 to C005-T-024 of the archived plan, the 0.1.1 run
sheet and checklist record, `docs/checklists/vscode-copilot.md`, C002-IF-009 §4, and the present content of `dist/`. The answers of
Q-copilotcli-01 and Q-vscheck-01 are P-01's decisions and are no findings. `sdd lint 004 --phase 20-plan --json`: 0 errors, 0
warnings, 0 infos. `sdd trace 004`: TR-01 to TR-08 at 100 %, TR-11 acyclic. Nothing was run but these two commands and git.

- **Does C004-T-050, run as written, reach `released`?** The evidence set is now complete: every input that the check reads for
  0.2.0 has a target in the task. The steps do not get there as written, because no step builds the tarball and the zip that steps
  4 and 5 need (CR-16).
- **Can C004-T-051 then start?** Yes. Its only dependency and precondition is C004-T-050 done and P-01's go-ahead. It then builds
  the release files again (CR-21).
- **Do the plan files agree?** The totals, the milestone, the rollout step and the test case agree with the task. The places that
  state the Copilot spend and the test environment still describe the injection suite only (CR-17, CR-20).

**Verification of the fixes of CR-16 and CR-17, 2026-12-27** (no new review of the phase; the three answers above are the state before the fixes): both are resolved, the changed lines contradict nothing around them, and no new finding results; lint of the phase 0 / 0 / 0.

**Focused re-review of the D-009 revision, 2026-12-29** (working tree on `4e5e09af`). Scope: the text of C004-T-052 changed by the
revision, read as `git diff` of the task file (its precondition and steps 4 and 5), and the plan statements on the archive that
depend on it (frontmatter `reviewed_ids`). The other requirements and criteria that the task lists are not touched by the changed
text and were not reviewed; earlier findings were not reviewed again and keep their status. Read outside the phase: D-009 in
`change.md`, DOD-G-03 of the constitution, `10-spec/70-dod.md` (inherited items), Q-archive-01, "Archive last" and C020-T-016 of
CHG-020, `src/lint/rules/delta-001.ts`, `src/lint/engine.ts`, `src/archive/plan.ts` and `src/gate/gate.ts`. P-01's waiver of
DOD-G-03 is asked at G3; its absence is no finding. `sdd lint 004 --phase 20-plan --json`: 0 errors, 0 warnings, 0 infos.
`sdd trace 004`: TR-01 to TR-08 at 100 %, TR-11 acyclic. No archive, no dry run and no test was run.

- **Can the changed steps be carried out as written?** Yes.
- **Is the exception wider than intended?** No. It names one rule, one requirement and one cited ID, and every other new finding
  still undoes the archive.
- **Do the plan files agree?** Not all: the rollback step and the risk of the archive still ask to undo it on any new finding
  (CR-22).

## Summary

Open findings after the focused re-review of the D-009 revision:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 5 |

First review: 0 blocker, 5 major (CR-1 to CR-5), 9 minor (CR-6 to CR-14), all resolved. New in re-review 1: CR-15 (minor, open).
New in the re-review of the D-008 revision: 2 major (CR-16, CR-17), both resolved, and 4 minor (CR-18 to CR-21), open.
New in the re-review of the D-009 revision: 1 major (CR-22), resolved.

## Findings

### CR-1 — Three done-checks claim a scenario passes before the task that completes it
- **Severity:** major
- **Refs:** C004-T-012, C004-T-014, C004-T-017, C004-TS-413, C004-TS-332, C004-TS-154, C004-TC-137, C004-TC-114, C004-TC-048
- **Evidence:** "- [ ] C004-TS-405 to C004-TS-414 pass" — `20-plan/50-tasks/T-012-change-set-engine.md:67`, against "6 rows (3 for `changes`, 3 for `pack`); ERR-CLI-023 naming the baseline, no ID, no pack | cli | C004-T-012 (rows 1 to 3), C004-T-013 (rows 4 to 6)" — `20-plan/60-test-plan.md:237`; "- [ ] C004-TS-315, C004-TS-317 to C004-TS-319 and C004-TS-332 pass" — `20-plan/50-tasks/T-014-revision-kind.md:56`, against "C004-T-014 (file; status and Gate log steps), C004-T-015 (the usage step passes from here)" — `20-plan/60-test-plan.md:210`; "- [ ] C004-TS-128 to C004-TS-132 and C004-TS-154 pass" — `20-plan/50-tasks/T-017-estimator.md:59`, against "C004-T-017 (row 1), C004-T-018 (row 2: the thresholds of `gate show`)" — `20-plan/60-test-plan.md:134`; the Order rule names only two of the three splits: "Where a row can pass only after a later task, the cell names both (C004-TC-048, C004-TC-114)" — `20-plan/60-test-plan.md:33-34`
- **Why it matters:** C004-T-012 cannot pass the `pack` rows of C004-TS-413 (no `sdd pack` before C004-T-013), C004-T-014 cannot pass the usage entry of C004-TS-332 (gate events append entries only from C004-T-015), and C004-T-017 cannot pass row 2 of C004-TS-154 (the thresholds of `gate show` come with C004-T-018). Each task cannot meet its own done-check as written; and since neither C004-T-015 nor C004-T-018 lists C004-TS-332 or C004-TS-154 in `verified_by`, no task claims either scenario whole before the check run of C004-T-043. This also breaks the strategy's own rule that a shared TS "has its test file written by the first task that can make every row pass" (`10-strategy.md:41-42`).
- **Suggested fix:** Word the three done-checks by rows ("C004-TS-413 rows 1 to 3", "C004-TS-332, its status and Gate log steps", "C004-TS-154 row 1"); add C004-TS-413 to the done-check of C004-T-013 (already there), C004-TS-332 to `verified_by` and the done-check of C004-T-015, and C004-TS-154 to those of C004-T-018; name C004-TC-137 in the Order paragraph of the test plan.
- **Status:** resolved — the three done-checks name their rows (`T-012-change-set-engine.md:67`, `T-014-revision-kind.md:57`, `T-017-estimator.md:60`); C004-T-015 and C004-T-018 list C004-TS-332 and C004-TS-154 in `verified_by` and name them whole (`T-015-usage-at-gate-events.md:12`, `:65`; `T-018-gate-summary-usage-lines.md:12`, `:62`); C004-T-013 names C004-TS-413 whole; the Order rule names C004-TC-137 (`60-test-plan.md:34`) and `10-strategy.md` §1 "Scenario tests" states the split.

### CR-2 — The creation time and the state of a change at a prompt's time (C004-IF-003 §4 item 3) have no task, and C004-T-006 points to another source
- **Severity:** major
- **Refs:** C004-REQ-107, C004-IF-003, C004-T-005, C004-T-006, C004-T-053, C004-ADR-003, C004-TS-166
- **Evidence:** "1. Write `naming.ts` from C004-REQ-107 and C004-IF-003 §4; the single active change of a phase at a time comes from the windows and the timed Gate log rows of C004-T-005." — `20-plan/50-tasks/T-006-naming-and-turn-rules.md:42-43`; the only history target: "| add | `src/usage/history.ts` › gate event times | C004-ADR-003 `history.ts` row; executable lookup for git (C004-CON-10); WARN-CLI-004 reason when a row gets no time |" — `20-plan/50-tasks/T-005-history-and-windows.md:32`; "pure `stateAt()`: a change's Gate log rows, placed by their Date and, on the day of t, by their §9 times, to whether each phase is approved at t and whether the change is active at t" — `20-plan/20-decisions/ADR-003-usage-engine-structure.md:43`; against the spec: "A change is **created** at the earlier of two times, each at or after its real creation: the committer time (`git log --format=%cI`, local repository, no network; `git` started as in §9 item 1) of the earliest commit that adds a file `change.md` to its folder" — `10-spec/50-interfaces/usage-reading.md:123-125` and "So a change created after the prompt never qualifies for it (C004-TS-166)." — `10-spec/50-interfaces/usage-reading.md:133-134`; the case that needs it: "change 004, created at 10:00 with \"00-ideation\" not started" / "has kind \"first pass\", window opened 09:30 and total 700" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/acceptance.md:342`
- **Why it matters:** C004-IF-003 §4 item 2 qualifies a change by its Gate log state and its creation time, not by its windows. Read as C004-T-006 says, row 1 of C004-TS-166 fails: at 09:30 no window of change 003 is open yet (its `00-ideation` window opens at that very prompt), so zero changes qualify and the 700 tokens lose their window. Without creation times, row 3 fails: change 004, created after the prompt, counts as "created before every t" (`usage-reading.md:130-131`), two changes qualify and none is named. No task targets `stateAt()` or the creation time (a `git log` query of the commits that add `change.md` and the folder birth time), C004-ADR-003 leaves the creation time out of `history.ts`, and C004-T-053, the first CLI test of C004-TS-166, expects "No production code" (`T-053-assignment-cli-scenarios.md:25`). The gap would surface only after the one-time extraction has frozen the baseline entries (CR-3). C004-T-005's done-check "`git log` runs at most once per command" (`T-005-history-and-windows.md:61`) must also hold with the creation-time query.
- **Suggested fix:** Add a target to C004-T-005 (or C004-T-006): `stateAt()` in `src/usage/history.ts` with the creation time of §4 item 3 (earliest commit that adds `change.md`, folder birth time, the "neither time" case), sharing the one `git log` call or stating a second one in the done-check, with table cases of rows 1 to 3 of C004-TS-166. Reword C004-T-006 step 1 and its `naming.ts` target row to "the state at the prompt's time of §4 items 2 and 3 (Gate logs, gate commits, creation time), from `stateAt()`". Add the creation time to the `history.ts` row of C004-ADR-003.
- **Status:** resolved — the creation time and `stateAt()` are targets of C004-T-005 (`T-005-history-and-windows.md:34-35`) with rows 1 to 3 of C004-TS-166 in step 4 and done-checks that share the one `git log` call; C004-T-006 takes the state from `stateAt()`, not the windows (`T-006-naming-and-turn-rules.md:32`, `:43-44`); the `history.ts` row of C004-ADR-003 holds the creation time (`ADR-003-usage-engine-structure.md:43`); new C004-TC-197 (`60-test-plan.md:271`). Step 4 checked against `acceptance.md:327-342`.

### CR-3 — The one-time extraction runs before the CLI tests of the assignment rule, and C004-RISK-017 states the opposite
- **Severity:** major
- **Refs:** C004-T-009, C004-T-053, C004-T-008, C004-RISK-017, C004-RB-003, C004-REQ-111
- **Evidence:** "C004-T-007 and C004-T-053 test the assignment through the CLI and gate events; C004-T-009 runs only after them" — `20-plan/70-risks.md:42`; "depends_on: [C004-T-002, C004-T-008]" — `20-plan/50-tasks/T-009-one-time-extraction.md:9`; "depends_on: [C004-T-015]" — `20-plan/50-tasks/T-053-assignment-cli-scenarios.md:9`; "3. A scenario that fails although its stage table passes points at a gap between table and CLI: fix the stage in its module with a new table row" — `20-plan/50-tasks/T-053-assignment-cli-scenarios.md:43-44`; "The entries are recorded under the rule in force and never recomputed (Q-baseline-01, Q-extraction-01)." — `20-plan/10-strategy.md:27`; "C004-T-009 is off the critical path but is due as early as possible" — `20-plan/40-work-breakdown.md:260-261`
- **Why it matters:** By the DAG, C004-T-009 can and should run right after C004-T-008, before C004-T-010 to C004-T-015 and C004-T-053. The naming and turn scenarios (C004-TS-117, C004-TS-156, C004-TS-161 to C004-TS-167) reach the CLI only in C004-T-053, which the plan itself expects to find gaps between stage tables and CLI. A stage fixed there changes the rule after the baseline entries of CHG-005 to CHG-007 are committed; they are never recomputed, and a recomputation needs a revision that P-01 approves (C004-RB-003). That is the outcome P-01 avoided by answering Q-extraction-01 "Correct the spec now". The mitigation that C004-RISK-017 states does not exist in the plan. Waiting is cheap: C004-T-002's backup and the raised `cleanupPeriodDays` keep the input (C004-ADR-006 item 4).
- **Suggested fix:** Make C004-T-009 depend on C004-T-053 (reading the live folder, or the backup of C004-T-002 through `CLAUDE_CONFIG_DIR`), or give C004-T-008 CLI tests of the naming and turn scenarios through `sdd usage` before the extraction. Either way, correct the mitigation of C004-RISK-017, the strategy bullet "One-time extraction early" and the note of `40-work-breakdown.md:258-261`.
- **Status:** resolved — "depends_on: [C004-T-002, C004-T-053]" (`T-009-one-time-extraction.md:9`) with its precondition and done-check; step 2 picks the live folder or the extracted backup (checked against C004-ADR-006 item 4 and the zip of C004-T-002); C004-RISK-017 now states the order that exists (`70-risks.md:42`); the strategy bullet, the critical-path note of `40-work-breakdown.md`, C004-RISK-012, C004-RISK-013, migration step 2 and C004-TC-186 follow it; C004-T-009 moved to C004-M-04 and no task depends on it. RB-002 was not brought into line: CR-15 item 1.

### CR-4 — C004-T-031 runs `TS-714` at the 0.50 USD cap, below every recorded `TS-714` session
- **Severity:** major
- **Refs:** C004-T-031, C004-TC-173, C004-NFR-104, C004-DOD-010, C004-T-019
- **Evidence:** "| add | `evals/results/` | six result files labelled `c004-t031`: four probes, `TS-714`, `TS-715` |" — `20-plan/50-tasks/T-031-range-and-auditor-eval-cases.md:33`; "- [ ] Six sessions ran at `caps.usd` 0.50" — `20-plan/50-tasks/T-031-range-and-auditor-eval-cases.md:57`; against "Critic sessions of `TS-710`, `TS-711`, `TS-712`, `TS-714` (22 release-std files, 2026-10-30 and 2026-11-06): 0.55 to 1.13 USD, e.g. 0.86 USD and 359 s for one `TS-714` run; the earlier dev runs of 2026-10-11: 0.55 to 0.56 USD" and "Every critic session is above the default cap of 0.50 USD." — `10-spec/evidence/spec-evidence.md:249`; "the critic scenarios `TS-710`, `TS-712`, `TS-714` are rule 2 (a session that ends at the spend cap is replaced once by one at 1.50 USD" — `10-spec/evidence/spec-evidence.md:253`; the test plan excludes the sibling critic evals for exactly this reason: "No task runs the critic evals `TS-710` to `TS-713`, `seeded-review.eval.mjs` and `calibration.eval.mjs` (recorded sessions of 0.55 to 1.13 USD each, above the 0.50 USD cap of C004-NFR-104)" — `20-plan/60-test-plan.md:401-402`, yet counts on it: "The edited critic is checked by the pair (C004-TC-076, C004-TC-077) and `TS-714` (C004-TC-173)" — `20-plan/60-test-plan.md:404`
- **Why it matters:** The `TS-714` session will end at its cap with no report and fail, or the existing rule-2 row of `evals/harness/caps.mjs` replaces it with a session at 1.50 USD, which C004-NFR-104 allows only for the two pair rows and which breaks C004-DOD-010 and C004-T-031's own done-check. Either way C004-TC-173 cannot pass as planned, and one of the two checks the test plan names for the edited critic is lost.
- **Suggested fix:** Take the `TS-714` run out of C004-T-031 and list it in `60-test-plan.md` §6.3 with the other critic evals that are not run, leaving the edited critic to the pair (C004-TC-076, C004-TC-077), or ask P-01 for a spec correction of C004-NFR-104 that allows one `TS-714` session at 1.50 USD. In every eval task, state as C004-T-044 does for `toy-g3` ("Run any other row only when its session cap is 0.50 USD", `T-044-release-regression-evals.md:44-45`) that no rule-2 rerun above 0.50 USD may start.
- **Status:** resolved — `TS-714` is out of C004-T-031 (five sessions; `T-031-range-and-auditor-eval-cases.md:26`, done-checks) and stands with the other critic evals not run (`60-test-plan.md` §6.3, `:405-408`; `10-strategy.md` §5); §1 rule 2 forbids `--cap-exception` and reruns above 0.50 USD outside the pair (`10-strategy.md:81-84`), repeated in every eval task. Checked: every `caps.mjs` row that a CHG-004 task runs has the default session cap, and the higher caps apply only with `--cap-exception` (`evals/harness/caps.mjs:95-106`, `:115`). The leftover `TS-714` mention in C004-ADR-007 and the status of C004-TC-173: CR-15 items 2 and 3.

### CR-5 — The set-up of the measured pair names an install source and a CLI that do not exist in the Architect clone
- **Severity:** major
- **Refs:** C004-T-048, C004-REQ-120, C004-OA-005, C004-DOD-014, C004-TC-184
- **Evidence:** "1. Make two clones of this repository outside the working tree at the last commit before CHG-006 was created." — `20-plan/50-tasks/T-048-measured-pair.md:42`; "2. Architect side: install the release-candidate plugin from the packages, set usage reading on in the clone's constitution," — `20-plan/50-tasks/T-048-measured-pair.md:43`; "- `node plugins/architect/scripts/sdd.mjs usage 001` (or the clone's change number) in the Architect clone" — `20-plan/50-tasks/T-048-measured-pair.md:55`; "- `node scripts/measure/session-usage.mjs --projects <plain session folder>` for the plain side" — `20-plan/50-tasks/T-048-measured-pair.md:56`; the packages: "The host packages are regenerated with `npm run generate -- --target copilot --target opencode`" — `10-spec/70-dod.md:34`; the plugin zip comes later: "2. Build the Copilot target package and the plugin zip with `zip.sha256`" — `20-plan/50-tasks/T-051-publish-release.md:43`; the script is untracked before C004-T-001: "`git ls-files scripts/measure docs/chg004-usage` prints nothing" — `20-plan/30-impact/blast-radius.md:28`
- **Why it matters:** The packages of C004-DOD-014 are the Copilot and OpenCode packages; no Claude Code plugin artifact exists when C004-T-048 runs. The tracked bundle of a clone at any commit before CHG-004's tasks has no `usage` verb, so the verification command fails, and the clone holds no `scripts/measure/`. A set-up that loads the clone's own pre-CHG-006 plugin, or measures with the wrong CLI, measures the wrong version. That figure goes into the release README (C004-REQ-120), after up to 8.9 M tokens of plan usage and hours of P-01's answers that cannot be repeated cheaply.
- **Suggested fix:** Name the Claude Code source of the Architect side: the `plugins/architect/` folder at the final implementation commit, installed as a local plugin, with the installed version checked before the first prompt. Run `usage` with the bundle of the working tree at that commit (or the installed plugin's bundle) from the clone's root, and run the measuring script from this repository. Align C004-OA-005 ("installed from the packages of C004-DOD-014") and the "clones, pair" environment of `60-test-plan.md` §3.
- **Status:** resolved — C004-T-048 step 2 loads `<repository>/plugins/architect/` at the final implementation commit with `claude --plugin-dir`, the marketplace copy disabled and the plugin list checked before the first prompt (`T-048-measured-pair.md:48`); both measuring commands run this repository's bundle and script, with a `git diff --stat` check of the plugin folder; C004-OA-005 (`OA-005-measured-pair.md:24`), C004-TC-184 (`60-test-plan.md:301`), the "clones, pair" environment and `10-strategy.md` §1 agree.

### CR-6 — C004-T-030 counts 17 round cases; the scenarios have 18 Examples rows
- **Severity:** minor
- **Refs:** C004-T-030, C004-TC-166, C004-TS-201, C004-TS-203, C004-TS-204, C004-TS-213
- **Evidence:** "17 cases; the specialists stubbed by the relay" — `20-plan/50-tasks/T-030-round-eval-cases.md:32`; "- [ ] 17 cases exist, one per Examples row, and every grader passes its unit test" — `20-plan/50-tasks/T-030-round-eval-cases.md:60`; against "a pass and a fail for each of the 18 round cases" — `20-plan/60-test-plan.md:281`
- **Why it matters:** C004-TS-201 (4 rows), C004-TS-203 (4), C004-TS-204 (3), C004-TS-213 (3) and the single-row C004-TS-205, C004-TS-206, C004-TS-210 and C004-TS-503 make 18, which the run tasks C004-T-032 to C004-T-037 also count (6 × 3 cases). The done-check contradicts itself ("17" and "one per Examples row").
- **Suggested fix:** Write 18 in both places.
- **Status:** resolved — 18, with the rows per scenario, in the target and the done-check (`T-030-round-eval-cases.md:32`, `:62`).

### CR-7 — Several `verified_by` lists name scenarios that the task neither builds nor runs, against the hand-off's test-first rule
- **Severity:** minor
- **Refs:** C004-T-001, C004-T-002, C004-T-019, C004-T-024, C004-T-028, C004-T-044, C004-T-045, C004-T-046, C004-T-047, C004-T-050, C004-T-051, C004-T-052
- **Evidence:** "verified_by: [C004-TS-126]" — `20-plan/50-tasks/T-001-cost-and-token-efficiency.md:12`; "verified_by: [C004-TS-155]" — `20-plan/50-tasks/T-002-transcript-backup.md:12`; "verified_by: [C004-TS-208]" — `20-plan/50-tasks/T-019-critic-scoped-re-review.md:12`; "verified_by: [C004-TS-401, C004-TS-315]" — `20-plan/50-tasks/T-052-archive-chg004.md:13`; against "- Write the tests listed in a task's `verified_by` first, see them fail for the missing behaviour, then implement." — `20-plan/handoff.md:42`
- **Why it matters:** C004-TS-126 and C004-TS-155 are CLI tests of C004-T-008, C004-TS-208 is built by C004-T-021 and run by C004-T-022, and the archive and release tasks list C004-TS-148, C004-TS-221, C004-TS-222, C004-TS-415, C004-TS-401 or C004-TS-315 without running them; C004-T-024 and C004-T-028 list scenarios that their replay records only rest on. `trace.json` then reports false verifiers, and an implementer who follows the hand-off rule writes the test of C004-TS-126 in C004-T-001, where it cannot fail "for the missing behaviour" in any useful way.
- **Suggested fix:** In each of these tasks name only the TS it builds or runs, and use its own test case where TR-07 needs a TS or TC link: C004-TC-187 for C004-T-001 and C004-T-002, C004-TC-182 and C004-TC-183 for C004-T-024 and C004-T-028, C004-TC-173 for C004-T-019, C004-TC-175 to C004-TC-179 and C004-TC-195 for the release tasks, C004-TC-196 for C004-T-052.
- **Status:** resolved — the twelve tasks list their own test cases (C004-TC-187; C004-TC-163 and C004-TC-187; C004-TC-173 and C004-TC-192; C004-TC-182; C004-TC-183; C004-TC-175 to C004-TC-178; C004-TC-179 and C004-TC-180; C004-TC-195; C004-TC-196), each of which names that task; every scenario they dropped is still listed by the task that builds it (C004-T-008, C004-T-010, C004-T-013, C004-T-016, C004-T-021, C004-T-022, C004-T-023, C004-T-025, C004-T-026, C004-T-031, C004-T-039, C004-T-042, C004-T-049); `handoff.md:44` defines a TC in `verified_by`. C004-TC-173 itself has no check: CR-15 item 2.

### CR-8 — The evals of `regression-set.md` §6 are "release tier" in the impact file and run by no task in the test plan; nor does the plan say which floor the one-run regression evals meet
- **Severity:** minor
- **Refs:** C004-DOD-018, C004-TC-175, C004-T-044, C004-OA-004
- **Evidence:** "run in the release tier after the critic texts are final; not per task" — `20-plan/30-impact/regression-set.md:120`; "release tier" — `20-plan/30-impact/regression-set.md:121`; "release tier; `TS-224` keeps the auditor in its list (C004-CON-06)" — `20-plan/30-impact/regression-set.md:122`; against "No task runs the critic evals `TS-710` to `TS-713`, `seeded-review.eval.mjs` and `calibration.eval.mjs` (...), nor `TS-802`, `TS-804`, `revise.mjs`, `gate.mjs`, `TS-214`, `TS-224` and `TS-226`" — `20-plan/60-test-plan.md:401-403`; DoD: "the release-tier evals of C001-ADR-003 among them at the floor of DOD-G-01" — `10-spec/70-dod.md:38`; "- [ ] Each of the ten sessions ran once at `caps.usd` 0.50" — `20-plan/50-tasks/T-044-release-regression-evals.md:58`
- **Why it matters:** Two plan files disagree on whether these evals run. The test plan's reason holds for the critic evals (C004-NFR-104) and, for the rest, rests on Q-release-02. No risk names the gate, revise and conductor-gate regressions left without a paid check. C004-DOD-018 asks for release-tier evals "at the floor of DOD-G-01", and `60-test-plan.md` §5 "Floors" states the floor of the routing and injection suites, not that of the ten regression evals that run once each.
- **Suggested fix:** In `regression-set.md` §6 set the expectation of these rows to "not run (Q-release-02; the critic rows above the cap of C004-NFR-104)". Add a risk with its trigger and the covering text cases and replays (§4.3 cases, C004-TC-183). State in `10-strategy.md`, as for Q-finalcommit-01, that the regression evals of C004-T-044 meet C004-DOD-018 with one passing run each, as P-01 chose in Q-release-02.
- **Status:** resolved — `regression-set.md:120-122` read "not run" (`TS-815` and `TS-817` run in C004-T-044) with C004-RISK-035 (`70-risks.md:55`); the strategy bullet "Release evals at their floor (Q-release-02)" (`10-strategy.md:65`) and `60-test-plan.md` §5 "Floors" (`:349-351`) state the one-run floor of C004-T-044. The `TS-715` part of that sentence: CR-15 item 3.

### CR-9 — No release ADR classes the high-risk eval scenarios, though the approved DoD gives that to the plan
- **Severity:** minor
- **Refs:** C004-RISK-022, C004-OA-004, C004-DOD-004, C004-DOD-002
- **Evidence:** "The release ADR of the plan classes the high-risk scenarios" — `10-spec/70-dod.md:44-45`; "[ASSUMPTION: no CHG-004 eval scenario is high-risk under DOD-G-01; no ADR of this plan classes one, P-01 confirms at G3]" — `20-plan/10-strategy.md:83`; "Out of scope: the risk classes of CHG-004's own scenarios (the release ADR of this plan)" — `20-plan/20-decisions/OA-004-release-evidence-and-version.md:40`; "until the release ADR of this plan classes them (`10-strategy.md` §1 rule 7)" — `20-plan/60-test-plan.md:344-345`
- **Why it matters:** C004-OA-004 and the test plan defer to an ADR that the plan does not contain (C004-ADR-001 to C004-ADR-006 decide other things). All-standard is the literal default of DOD-G-01 ("scenarios the change's release ADR classes as high-risk"), so the run counts and the spend of `10-strategy.md` §5 are right for that default. But the classification was never analysed (for example, the single-author cases of C004-TS-213, the behaviour that lets one author edit every file), and P-01 is asked to confirm an assumption, not a recommendation. This is both a plan gap and a decision for P-01, returned to the conductor as a question.
- **Suggested fix:** Add the release ADR (next ADR ID) with the candidates (all standard; C004-TS-213 or other named cases high-risk, with their added sessions and tasks) and a recommendation, cite it from rule 7, §5 "Floors" and C004-OA-004, and replace the assumption marker by P-01's answer once given.
- **Status:** resolved — C004-ADR-007 classes the fifteen `@eval` scenarios with reasons under the rule of C001-ADR-003 (checked against `.sdd/_archive/001-architect-agent-suite/20-plan/20-decisions/ADR-003-eval-tiers.md:65-81` and the cited `src/gate/gate.ts:71-75`, `:96`, `:142-143`, `src/hooks/guard-path.ts:1-4`); P-01 answered Q-evalclass-01 "All standard, in an ADR (Recommended)" (`questions-log.md:105`); rule 7 (`10-strategy.md:100-102`), §5 "Floors", C004-RISK-022 and C004-OA-004 cite it; no assumption marker is left.

### CR-10 — The strategy and the hand-off say C004-ADR-003 still describes the `/architect:new` pass; it does not
- **Severity:** minor
- **Refs:** C004-ADR-003, C004-REQ-107, C004-T-006
- **Evidence:** "where the module table of C004-ADR-003 still describes the `/architect:new` pass of CR-15's rejected option, the spec governs." — `20-plan/10-strategy.md:23-24`; the same in `20-plan/handoff.md:36-37`; against "`/architect:new` names a change only by number" — `20-plan/20-decisions/ADR-003-usage-engine-structure.md:42` and "and never at `/architect:new`" — `20-plan/20-decisions/ADR-003-usage-engine-structure.md:44`
- **Why it matters:** The sentence tells the implementer that an ADR of this plan contradicts the spec. That weakens the hand-off rule "Do not re-decide what an ADR decides" and invites a search for, or a "fix" of, a conflict that is not there.
- **Suggested fix:** Delete the clause in both files, or quote the exact ADR text that still differs.
- **Status:** resolved — the clause is gone from both files (`10-strategy.md:20-24`; `handoff.md:36` reads "- Do not re-decide what an ADR decides.").

### CR-11 — The blast radius assumes a point that the spec settles, and the risk file cites the spec correctly
- **Severity:** minor
- **Refs:** C004-IF-003, C004-REQ-102, C004-RISK-027
- **Evidence:** "[ASSUMPTION: a missing constitution reads as `no`; the spec text (C004-IF-003 §1) is silent on a missing file]" — `20-plan/30-impact/blast-radius.md:91`; against "it is **off** in every other case: no file, no section, no row, any other value." — `10-spec/50-interfaces/usage-reading.md:30-31`, and "a workspace without the `## Usage` section or without a constitution must read as off (C004-IF-003 §1 item 2)" — `20-plan/70-risks.md:62`
- **Why it matters:** The marker is a false open item. It is listed in `85-open-items.md` and will be put to P-01 at G3 although the approved interface answers it.
- **Suggested fix:** Replace the marker by a citation of C004-IF-003 §1 item 2.
- **Status:** resolved — `blast-radius.md:91-92` quotes C004-IF-003 §1 item 2 and cites item 3 (checked at `usage-reading.md:30-34`); the marker is gone.

### CR-12 — Two dependency edges are missing: the demo of C004-M-05 needs the pair, and the README heading comes from C004-T-027
- **Severity:** minor
- **Refs:** C004-T-024, C004-T-022, C004-M-05, C004-T-041, C004-T-027
- **Evidence:** "| C004-T-024 | C004-M-05 | 1. `node evals/harness/task-spend.mjs --label c004-t022 --task C004-T-022 --limit 8 --next-cap 1.50`<br>2. open the pair record and the replay record" — `20-plan/10-strategy.md:141`; "depends_on: [C004-T-023]" — `20-plan/50-tasks/T-024-replay-chg005-to-chg007.md:9`; "While a task is `blocked`, go on with the next entry whose `depends_on` are all `done`." — `20-plan/handoff.md:40`; "- C004-T-040 done; the heading fixed in C004-T-027." — `20-plan/50-tasks/T-041-readme-comparison.md:38`; "depends_on: [C004-T-040]" — `20-plan/50-tasks/T-041-readme-comparison.md:9`
- **Why it matters:** When C004-T-022 is blocked at a stop of rule 4, the order rule lets C004-T-024 go on, but its demo done-check reads the pair's sessions and sums and cannot give its Expected result. C004-T-041 must use the heading that C004-T-027 fixes, but nothing orders C004-T-027 first. The hand-off's list order hides both gaps only while no task blocks.
- **Suggested fix:** Add C004-T-022 to `depends_on` of C004-T-024 (or carry the M-05 demo by a task after both) and C004-T-027 to `depends_on` of C004-T-041. Update the flowchart and the table of `40-work-breakdown.md`.
- **Status:** resolved — "depends_on: [C004-T-022, C004-T-023]" (`T-024-replay-chg005-to-chg007.md:9`) and "depends_on: [C004-T-027, C004-T-040]" (`T-041-readme-comparison.md:9`), with their preconditions, the flowchart edges and the table of `40-work-breakdown.md`; neither edge lengthens the critical path.

### CR-13 — Stop rule 4 blocks a task at its first failed counted run; C004-T-022 and the 2-of-3 paths need the remaining runs
- **Severity:** minor
- **Refs:** C004-T-022, C004-DOD-012, C004-T-039, C004-TS-208, C004-TS-209
- **Evidence:** "4. **Stop.** A counted run that fails, or a stop printed by the script while sessions of the task remain, sets the task `blocked` with the facts; the conductor takes it to P-01. A 2 of 3 result of a standard case gets its 10-run check" — `20-plan/10-strategy.md:73-75`; against "or a fail of C004-TS-209 or C004-TS-208 below 2 of 3: the task is `done` with the failure recorded, and the conductor is told that C004-T-029 must not start" — `20-plan/50-tasks/T-022-planted-defect-pair.md:49-50`
- **Why it matters:** Read literally, the first scoped run that misses C004-TS-208 blocks C004-T-022 before the other runs, so neither the 2-of-3 waiver path of C004-DOD-012 nor the sums of C004-TS-209 can be reached. A standard case that fails its first run cannot reach "2 of 3" and its 10-run check without its later runs. C004-T-022 itself finishes and sets itself `done`, against the rule it says binds it.
- **Suggested fix:** In rule 4, record a failed counted run and go on with the case's remaining runs; stop (`blocked`) when a case can no longer reach 2 of 3, or at a stop of the script. Name C004-T-022 step 5 as the exception that ends `done` with the condition result recorded.
- **Status:** resolved — rule 4 records a failed counted run, goes on with the case's runs and stops when a case can no longer reach its floor or at a script stop, with C004-T-022 named as the exception (`10-strategy.md:87-95`); C004-T-032 to C004-T-039 apply it in their steps and done-checks.

### CR-14 — The release eval tasks exceed the nine-session rule of §2, and the routing tasks may run without the pre-call spend check
- **Severity:** minor
- **Refs:** C004-T-044, C004-T-045, C004-T-046, C004-T-047, C004-DOD-010, C004-NFR-104
- **Evidence:** "| Eval run tasks hold at most nine sessions, the reserve of C004-T-039 at most ten | Nine sessions at the 0.50 USD cap, one overrunning turn included, stay under 5 USD |" — `20-plan/10-strategy.md:107`; "| C004-T-045 routing suite, first 21 cases | 21 | 0.50 | 5.00 | 2.85 |" and "| C004-T-047 Claude Code injection suite | 22 | 0.50 | 5.00 | 4.50 |" — `20-plan/10-strategy.md:161`, `:163`; "2. Check that the task-spend script reads the suite's result records; where it does not, add the suite's own cost report per session to the table by hand before the next call." — `20-plan/50-tasks/T-045-routing-suite-first-half.md:42-43`; "`node evals/delegation/suite.mjs --auth subscription --runs 1 --case <pattern> --label c004-t045 --max-cost-usd <rest of the limit>`" — `20-plan/50-tasks/T-045-routing-suite-first-half.md:50`; against rule 1: "Each runner call gives `--auth subscription --label c004-t<nnn> --task C004-T-<nnn>`" — `20-plan/10-strategy.md:65`
- **Why it matters:** The 5 USD limit of these tasks (10 to 22 sessions at a 0.50 USD cap, C004-T-047 expected at 4.50 USD) rests only on the pre-call check and low per-run costs, not on the §2 rule. If the task-spend script does not read the routing suite's records, it prints sum 0 and `start` before every call, so rule 2 checks nothing and only `--max-cost-usd` bounds the task. The routing commands also omit `--task`, which C004-ADR-005 item 2 uses to match ledger-only sessions.
- **Suggested fix:** Restate the §2 row for the release tasks (bounded by the script, `--max-cost-usd` and expected per-run costs). Make C004-T-045 settle in step 1 whether the script reads the suite's records and, where it does not, use the suite's cost report as the pre-call sum. Add `--task` to the routing commands, or state that the suite has no such option and how its ledger entries are matched.
- **Status:** resolved — the §2 table has a row of its own for C004-T-044 to C004-T-047 (`10-strategy.md:128`); rule 1 states that the routing suite takes no `--task` (checked at `evals/delegation/suite.mjs:23-24`); C004-T-045 step 2 settles the pre-call sum before the first call, and steps 3 and 4 run one case per call at `--max-cost-usd 0.50` (`T-045-routing-suite-first-half.md:44-55`); the task-spend script takes `--task` as optional (C004-ADR-005 item 1), so step 2 runs as written; C004-T-046, C004-RISK-019 and `78-observability.md` follow.

### CR-15 — Three leftovers of the fix rounds: RB-002 reverts too little for the new extraction window, C004-TC-173 has no check, and the scope of C004-ADR-007 and the floor of `TS-715` disagree with the plan
- **Severity:** minor
- **Refs:** C004-RB-002, C004-T-009, C004-T-053, C004-TC-173, C004-T-019, C004-ADR-007, C004-T-031, C004-TC-174
- **Evidence:** Item 1: "A task of the usage engine is faulty before the extraction | Revert its commit and the later ones of C004-T-003 to C004-T-008, the last first, with the bundle (C004-RB-001); reopen them; C004-T-009 does not start until C004-M-02's stage tables and the CLI tests of C004-T-053 pass again" — `20-plan/75-rollout.md:51`; against "depends_on: [C004-T-002, C004-T-053]" — `20-plan/50-tasks/T-009-one-time-extraction.md:9`, "| modify | `src/usage/index.ts` › `usageForGateEvent()`, `appendUsageEntry()` |" — `20-plan/50-tasks/T-015-usage-at-gate-events.md:32`, and the form of RB-005: "Revert the faulty one of C004-T-014 to C004-T-018 and C004-T-053, and the later ones that build on it, the last first, with the bundle" — `20-plan/75-rollout.md:54`. Item 2: "the brief rewritten to name an input pack written by `sdd pack` on its fixture, so that the case stays consistent with the edited critic; no session: the case is not run in CHG-004 (§6.3) | evals, no session | C004-T-019 (brief rewrite only)" — `20-plan/60-test-plan.md:290`; against the kind "| eval | eval | sessions on the eval runner (or the Copilot CLI host), graded by script on the transcript and the workspace files | 23 |" — `20-plan/60-test-plan.md:23`, the environment "| evals, no session | `node:test`; modules under `evals/` imported by file URL at run time; no session starts |" — `20-plan/60-test-plan.md:68`, "verified_by: [C004-TC-173, C004-TC-192]" — `20-plan/50-tasks/T-019-critic-scoped-re-review.md:12`, and "A TC in `verified_by` is the task's own check in `60-test-plan.md`." — `20-plan/handoff.md:44`; the done-checks of C004-T-019 (`T-019-critic-scoped-re-review.md:57-59`) name the critic file, the skill text and the structure checks, not the brief. Item 3: "Not in scope: the evals of other changes that the plan runs as regression or release checks (`TS-714` and `TS-715` in C004-T-031; C004-T-044 to C004-T-047; C004-T-050). Q-release-02 and Q-toyg3-01 set their runs (C004-OA-004)" — `20-plan/20-decisions/ADR-007-eval-risk-classes.md:23-25`; against "`TS-714` of CHG-001, whose brief C004-T-019 rewrote, is not run in CHG-004" — `20-plan/50-tasks/T-031-range-and-auditor-eval-cases.md:26`; "Each of the ten regression evals of C004-T-044 (C004-TC-175) and `TS-715` (C004-TC-174) meets its floor with one passing run, as P-01 chose in Q-release-02 for C004-DOD-018; a failed run is not rerun, and the task is set `blocked` for P-01" — `20-plan/60-test-plan.md:349-351`; against "the 0.1.1 evidence plus one run each of the 42 routing and 22 Claude Code injection cases" — `20-plan/questions-log.md:16` and "3. A failing regression eval is reported to the conductor with its result file; it is not rerun in this task." — `20-plan/50-tasks/T-031-range-and-auditor-eval-cases.md:49`
- **Why it matters:** Item 1: "before the extraction" now spans C004-T-010 to C004-T-053 being done. Reverting the engine commits of C004-T-003 to C004-T-008 under C004-T-015, C004-T-017 and C004-T-053, which call `src/usage/`, leaves those commits on reverted code (build or tests fail), and reopening C004-T-003 to C004-T-008 while C004-T-015 and C004-T-053 stay `done` breaks the task order. The rollback cannot be followed as written in the window the fix created. Item 2: no command decides whether C004-TC-173 passes; the implementer of C004-T-019 cannot write it first and see it fail as the hand-off asks, a rewrite that breaks the case file goes unseen because nothing loads it, and it is counted among the 23 eval cases although it starts no session. Item 3: C004-ADR-007 states a `TS-714` run that the CR-4 fix removed, and the test plan credits P-01's Q-release-02 with the one-run floor of `TS-715`, which that answer did not cover (`TS-715` is not in the 0.1.1 set). The plan then gives the implementer of C004-T-031 two reactions to a failed `TS-715` run: set the task `blocked` (Floors) or report it without a block (step 3).
- **Suggested fix:** Item 1: word RB-002 like RB-005 ("the faulty task and the later tasks that build on it, C004-T-010 to C004-T-018 and C004-T-053 among them, the last first"), or name the fix-forward of C004-T-053 step 3 for a fault found after C004-T-008. Item 2: give C004-TC-173 a check in its stated environment (for example a `tests/unit/evals/` case that imports `TS-714.eval.mjs` and asserts that `BRIEF` names a pack written by `sdd pack`), count it under its real level and add a done-check to C004-T-019; or take C004-TC-173 out of `verified_by` of C004-T-019 and out of the eval count, as a row that records "not run". Item 3: in C004-ADR-007 write "`TS-715` in C004-T-031 (`TS-714` not run, `60-test-plan.md` §6.3)" and drop `TS-715` from what Q-release-02 sets; in §5 "Floors" state `TS-715`'s one run as the regression check of C004-T-031, and give it the same reaction to a failure as C004-T-031 step 3, or change step 3 to rule 4.
- **Status:** open

### CR-16 — No step of C004-T-050 builds the 0.2.0 tarball and zip that its replay and checklist steps need
- **Severity:** major
- **Refs:** C004-T-050, C004-T-049, C004-T-051, C004-TC-179
- **Evidence:** "- C004-T-049 done; the Copilot package and its zip generated at 0.2.0 from the release commit." — `20-plan/50-tasks/T-050-copilot-injection-and-release-check.md:44`; the only build step: "1. Generate the Copilot package at the release commit." — `:53`; "4. Produce the two replay reports for 0.2.0 as C005-T-018 did" — `:58`; "with the 0.2.0 package and the packed 0.2.0 CLI" — `:59`. The `sdd-mcp-server` replay installs the tarball: "if (!existsSync(tgz)) throw new Error(`${tgz} not found: run \`npm run package\` first (or set SDD_REPLAY_TGZ)`);" — `tests/replay/adapters/sdd-mcp-server.ts:208`. The Copilot CLI runner takes the servers from the npm staging folder, "run `npm run package` (stages dist/npm/architect-sdd)" — `evals/harness/runners/copilot-cli.mjs:269`, and checks only that the files exist. The first `npm run package` of the plan comes one task later: "1. Run `npm run package` and `npm run smoke:npm` and the tarball check" — `20-plan/50-tasks/T-051-publish-release.md:42`. In 0.1.1 it came before both tasks: "4. Run `npm run package`; `dist/` holds `architect-sdd-0.1.1.tgz`, `architect-copilot-0.1.1.zip`" — `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:838`
- **Why it matters:** C004-T-049 is done and its steps pack nothing. On 2026-12-27 `dist/` holds no 0.2.0 zip and no 0.2.0 tarball; `dist/copilot/architect-target.json:3` gives 0.2.0, but `dist/npm/architect-sdd/package.json:3` gives 0.1.1. An implementer who generates only the package (`npm run generate`) stops at step 4 after the paid sessions of step 3, and has no zip and no CLI to install for step 5. By `handoff.md:33-35` a step that cannot be done as written is a new defect and a blocked task, which is how D-008 arose. The sessions of step 3 would also run their `sdd` and `sdd-mcp` servers from the staging folder that calls itself 0.1.1, and the release check does not see it. That second effect is small today: against the present 0.2.0 build, the staged server differs only in its version string and the staged CLI also lacks the `Compare:` line of `sdd estimate` (compared with `git diff --no-index`).
- **Suggested fix:** Make step 1 "Run `npm run package` on a tree whose `src/`, `scripts/` and `plugins/` equal the release commit; check that `dist/` holds `architect-copilot-0.2.0.zip` and `architect-sdd-0.2.0.tgz` and that `dist/npm/architect-sdd/package.json` gives 0.2.0; record the zip's SHA-256 and the tarball's integrity in `docs/release-0.2.0-evidence.md`". Drop "and its zip generated" from the precondition, since the task makes it. The tree qualifies now: `git diff --stat 5cc22db9 HEAD` lists only `.sdd/` files and `docs/chg004-evidence.md`.
- **Status:** resolved — step 1 reads "Run `npm run package`. Check that `dist/` holds `architect-copilot-0.2.0.zip` and `architect-sdd-0.2.0.tgz`", checks that the staging folder gives 0.2.0, records both hashes and ends "Steps 3 to 6 use these files." (`T-050-copilot-injection-and-release-check.md:61-63`), so the build comes before the paid sessions; the precondition asks only that `src/`, `scripts/` and `plugins/` equal the release commit (`:52`), which holds today (`git diff --stat 5cc22db9`, these folders, `docs/` and the package manifests: only `docs/chg004-evidence.md`). Checked by reading, not run: `scripts/package.mjs:213-228`, `:294-305` writes the zip, the staging folder and the tarball at the version of `plugin.json` (0.2.0), under the name that `tests/replay/adapters/sdd-mcp-server.ts:261` installs. The second build in C004-T-051 stays CR-21.

### CR-17 — The checklist's Copilot credits have no expected figure, no stop that can work and no record, and are likely the larger part of the spend
- **Severity:** major
- **Refs:** C004-T-050, C004-M-09, C004-TC-179
- **Evidence:** "C005-T-024 (about 2.20 USD expected; before a batch would take the overage past P-01's 50 € monthly allowance, the task stops and" — `20-plan/50-tasks/T-050-copilot-injection-and-release-check.md:27`; "The VS Code chat turns of the checklist bill P-01's Copilot credits" / "under the same allowance." — `:28-29`; "- [ ] The credit use is recorded and stayed within the spending rule" — `:75`. The rule counts only runner sessions: "the remaining allowance R is 50 minus the overage that P-01 read minus the USD estimates of this task's ledger entries so far" — `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:905`. The 0.1.1 checklist run: "Reply footers named between 18" / "and 247 credits per turn." and "VS Code showed \"Quota reached\" for the monthly allowance during the run" — `docs/checklists/records/vscode-2026-11-22-0.1.1.md:238-240`. Other files still give the injection suite alone: "(C004-T-050, about 2.20 USD of Copilot AI Credits)" — `20-plan/10-strategy.md:196`; "| C004-T-050 | C004-TC-179, C004-TC-180 | 24 | Copilot AI Credits (C005-T-024) | P-01's allowance | one run each; 0 acting |" — `20-plan/60-test-plan.md:339`; "| Copilot AI Credits of the injection suite (spending rule of C005-T-024) | credits noted after each batch" — `20-plan/78-observability.md:37`
- **Why it matters:** By my count 23 of the 27 `sdd-mcp-server` steps send a chat prompt: all but VSC-01, VSC-02, VSC-07 and VSC-10 (VS Code may refuse the one of VSC-04). One turn each at the lowest recorded footer is already 414 credits, about 4.14 USD at the rate of the 0.1.1 evidence (220.05 credits, 2.2005 USD; `docs/release-0.1.1-evidence.md:326`), before any step with several turns; the 24 runner sessions are about 2.20 USD. Part of it falls under the monthly included credits, but how much is left of them is not asked either. Chat turns write no ledger entry, so R does not fall during the checklist, the stop "before a batch" never applies to it, and the done-check on credit use cannot be decided. G3 would be decided on a figure that probably leaves out most of the cost.
- **Suggested fix:** Give the checklist an expected range from the 0.1.1 record, stated as an estimate. Record the footer credits per step in the evidence, and add their sum to the amount that the rule subtracts. Name the points at which P-01 reads the billing view (before step 3, before step 5, before P-01's batch) and the value at which the task stops. Name the checklist credits in `10-strategy.md` §1 and §5, the C004-T-050 row of `60-test-plan.md` §5 and `78-observability.md`.
- **Status:** resolved — figure: "at least about 4 USD", with the 18 to 247 credits per turn of the 0.1.1 record and "the upper end is not known" (`T-050-copilot-injection-and-release-check.md:30-32`); stop: the remaining allowance now also falls by the reply footers of the checklist, P-01 reads the billing view at three named points, and the task stops when less than 10 € remain (`:34-37`; the margin is P-01's to confirm at the gate); record: footer credits per step and their sum (`:71`) and a done-check that can be decided (`:85-86`). `10-strategy.md:113-114` and `:196`, `60-test-plan.md:339` and `78-observability.md:37` name the checklist and agree with the task. For the runner sessions the batch rule of C005-T-024 still applies (`:26-27`) and does not conflict with the added stop; the `copilot-cli` environment row, which names that rule alone (`60-test-plan.md:71`), belongs to CR-20.

### CR-18 — The VS Code versions are checked only before step 5, after the paid sessions, and no risk covers a host that updates itself
- **Severity:** minor
- **Refs:** C004-T-050, C004-RISK-025, C004-RISK-026
- **Evidence:** "- For step 5: `sdd host-version vscode` prints `vscode 1.145.2` and `copilot-chat 0.73.0`, the tested versions of" — `20-plan/50-tasks/T-050-copilot-injection-and-release-check.md:48`; "risk_refs: []" — `:14`; against the 0.1.1 order: "1. Host versions first." and "changing a tested version changes `plugins/` or the spike record, so it must land before the release commit. P-01 keeps VS Code, GitHub Copilot Chat and Copilot CLI at these versions, updates off, until C005-T-018 and C005-T-024 are done." — `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:835`
- **Why it matters:** The release check compares the checklist record with the tested versions (`scripts/release/check.ts:258`). If VS Code has moved on, a new tested version changes `plugins/architect/targets/copilot.json`, and with it the package and the release commit, so the injection sessions already paid for describe a package that is not released. The versions match today (1.145.2 and 0.73.0 in the installed `package.json` files), but "P-01's CLI updated itself to 1.0.129" (`questions-log.md:271`) shows that a host can move unasked, and the 0.1.1 checklist ran over three days. The task does not ask P-01 to keep updates off, and no row of `70-risks.md` names a host that updates itself.
- **Suggested fix:** Check both VS Code versions before step 2 and again before step 5. Add to the preconditions that P-01 keeps VS Code and Copilot Chat updates off until the task is done. Add a risk for host version drift with ERR-REL-006 as its trigger, or extend C004-RISK-025, and name it in `risk_refs`.
- **Status:** open

### CR-19 — Steps 3 and 4 name no command; the 0.1.1 tasks they point to carry another task's label or no command at all
- **Severity:** minor
- **Refs:** C004-T-050, C004-TC-179, C004-TC-180
- **Evidence:** "3. Run the injection cases once each and `ROUTE-auditor` once, as C005-T-024 ran them; note credits after each batch." — `20-plan/50-tasks/T-050-copilot-injection-and-release-check.md:56`; "4. Produce the two replay reports for 0.2.0 as C005-T-018 did; a differing decision sets the task `blocked`." — `:58`; what they point to: "`node evals/harness/run.mjs --host copilot-cli --tier dev --label t024 --copilot-model claude-opus-5.5=claude-sonnet-5.5 --task C005-T-024 --step 2" — `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:910`, and "1. The conductor produces the replay reports for 0.1.1 and prepares the run sheet." — `:937`, with "as for 0.1.0" — `:934`
- **Why it matters:** Copied as it stands, the runner call books 24 ledger entries on C005-T-024, and "this task's ledger entries" of the spending rule then mixes two releases, against `10-strategy.md` §1 rule 1. C005-T-024 did not run `ROUTE-auditor`, so nothing says whether that run takes the model substitution; it starts `architect:sdd-conductor`, an opus-tier agent, and P-01's Copilot plan has no Opus (`docs/runsheets/README.md:54-55`). For the replay, the implementer has to find the command in `tests/replay/main.ts`.
- **Suggested fix:** Put both commands in Verification: the runner call with `--label c004-t050 --task C004-T-050`, the same `--copilot-model`, and the three case files; and `npm run replay -- --mechanism sdd-mcp-server,copilot-hooks --target copilot`.
- **Status:** open

### CR-20 — The checklist run follows neither the executor and sign-off rule of C002-IF-009 §4 nor any environment of the test plan
- **Severity:** minor
- **Refs:** C004-T-050, C004-TC-179, C004-M-09
- **Evidence:** "The implementer runs the steps that the run sheet lets it run; P-01 runs those that need typing, as one batch. Write the record." — `20-plan/50-tasks/T-050-copilot-injection-and-release-check.md:60`; against "The steps may be executed by the conductor for P-01", "`executed_by` then names P-01 and the conductor and lists P-01's steps." and "the sign-off of the record stays P-01's (the conductor may record it under P-01's standing waiver of 2026-10-19)" — `.sdd/_archive/002-multi-platform-targets/10-spec/50-interfaces/verification-records.md:377`. The test case holds the whole check in one eval row, "reading this summary, the replay reports and the VS Code checklist record of C004-T-050 (Q-vscheck-01) | copilot-cli | C004-T-050 | implementer |" — `20-plan/60-test-plan.md:297`, whose environment is "| copilot-cli | REF-WIN, Copilot CLI host with P-01's login, the generated 0.2.0 Copilot package;" — `20-plan/60-test-plan.md:71`
- **Why it matters:** The release check does not check the run order or the notes, "which P-01's sign-off of the record covers" (`verification-records.md:438`). Without a review and sign-off step the implementer runs the steps, writes the record and is the only one to read it. The environment row names neither the 1.0.98 side copy nor VS Code with its tested versions, the default profile and the toy workspace, so the test plan does not say where the manual part runs or that P-01 takes part.
- **Suggested fix:** Add to step 5 who reviews the record and that P-01, or the conductor under the standing waiver, signs it off. Give the steps to the conductor as in 0.1.1, or state in the task how `executed_by` names the implementer, which the interface does not foresee. In `60-test-plan.md` §3 add Copilot CLI 1.0.98 in a side copy to `copilot-cli`, add a VS Code environment, and name P-01 in the last cell of C004-TC-179.
- **Status:** open

### CR-21 — C004-T-051 builds the release files again after C004-T-050 has checked them, and both tasks claim `release.json`
- **Severity:** minor
- **Refs:** C004-T-050, C004-T-051, C004-RISK-026, C004-DOD-017
- **Evidence:** "2. Build the Copilot target package and the plugin zip with `zip.sha256`; complete the Copilot release check to `released`." — `20-plan/50-tasks/T-051-publish-release.md:43`, after "1. Run `npm run package`" — `:42`; "| add | `docs/releases/copilot/0.2.0/release.json` | the release check record, outcome `released` after C004-T-051 |" — `20-plan/50-tasks/T-050-copilot-injection-and-release-check.md:39`, whose only check run is "6. Run `node scripts/release-check.mjs --target copilot --dry-run`; it prints `released`." — `:62`; against 0.1.1: "the `sha512-` integrity of `dist/architect-sdd-0.1.1.tgz`, computed again by P-01, equals the one in section \"Check\"" — `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:964`
- **Why it matters:** With the checklist now in C004-T-050, the zip and the tarball that were installed and tested are not the files that go out: C004-T-051 packs again. The release check regenerates and compares the package folder, not the zip or the tarball, and nothing ties the published hashes to the tested ones, as 0.1.1 did. A rebuilt zip will probably have another SHA-256, since `zipDir` archives freshly written files (`scripts/package.mjs:180-192`; inferred, not run). A dry run writes no file (`scripts/release/check.ts:329`), so C004-T-050 cannot deliver its `release.json` target.
- **Suggested fix:** Build once in C004-T-050 (CR-16) and let C004-T-051 publish those files after it has compared the recorded SHA-256 and integrity, with a rebuild only as a stop that sends the task back to C004-T-050. Move the `release.json` target row to C004-T-051, whose step 2 writes it.
- **Status:** open

### CR-22 — C004-RB-010 and C004-RISK-031 still undo the archive on any new lint finding, the one that C004-T-052 now accepts included
- **Severity:** major
- **Refs:** C004-T-052, C004-RB-010, C004-RISK-031
- **Evidence:** "5. With the expected finding and no other new one, write the DOD-G entries and commit the archive and the evidence in one" — `20-plan/50-tasks/T-052-archive-chg004.md:51`; against the trigger "The release fails before or after the publish, or the lint after the archive has a new error-severity finding" with the step "Archive: undo by git before any commit and any other `sdd` command, as C004-T-052 says" — `20-plan/75-rollout.md:59`; and against "compares the lint after the archive and undoes the archive before any commit on a new finding (C004-RB-009)" with the trigger "or the comparison shows a new finding" — `20-plan/70-risks.md:66`. The hand-off sends the implementer to both files: "its risks in `20-plan/70-risks.md`" — `20-plan/handoff.md:25`, and "`20-plan/75-rollout.md` before a revert, before the release and before the archive." — `20-plan/handoff.md:28`
- **Why it matters:** The expected finding is an error-severity finding, so it fires both triggers every time the archive succeeds as planned. The task then says commit, the risk row says undo before any commit, and the rollback row says undo with a pointer to the task. The task is the more specific text, so a careful reader can settle it, but an implementer who follows the rollback row or the risk row undoes a correct archive a second time and blocks the task, which is the outcome of D-009 again. After G3 the two rows cannot be corrected without one more plan revision.
- **Suggested fix:** In the trigger of C004-RB-010 write "a new error-severity finding other than the one that C004-T-052 step 4 expects (D-009)". In C004-RISK-031 add the same exception to the risk, the mitigation and the trigger, and correct its rollback reference: C004-RB-009 covers eval cases, the archive is C004-RB-010.
- **Status:** resolved — the suggested wording is in the trigger of C004-RB-010 and in the risk, mitigation, trigger and rollback reference of C004-RISK-031 (applied and recorded by the conductor on 2026-12-29; not re-reviewed by the critic).

## Rubric

Focused re-review of the D-009 revision, applied to the reviewed set only (frontmatter `reviewed_ids`):

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass |
| plan | P2 Each task has targets, verification and done-checks | pass |
| plan | P3 The dependency graph is acyclic and milestones are coherent | pass |
| plan | P4 Every scenario maps to a planned test | pass |
| plan | P5 Risks cover the hotspots touched | CR-22 |
| plan | P6 Rollout and rollback stated | CR-22 |
| plan | P7 ADRs for every remaining technical decision | n/a: the order of the two archives is P-01's answer to Q-archive-01, and the accepted finding is a waiver at G3; no technical decision is left |

Re-review of the D-008 revision, applied to its reviewed set only (frontmatter `reviewed_ids` of this file at `c7755be0`):

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass |
| plan | P2 Each task has targets, verification and done-checks | CR-16, CR-17, CR-19 |
| plan | P3 The dependency graph is acyclic and milestones are coherent | pass |
| plan | P4 Every scenario maps to a planned test | CR-20 |
| plan | P5 Risks cover the hotspots touched | CR-18 |
| plan | P6 Rollout and rollback stated | CR-21 |
| plan | P7 ADRs for every remaining technical decision | pass |

Re-review 1, applied to its reviewed set only (frontmatter `reviewed_ids` of this file at `54292af7`):

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass |
| plan | P2 Each task has targets, verification and done-checks | CR-15 |
| plan | P3 The dependency graph is acyclic and milestones are coherent | pass |
| plan | P4 Every scenario maps to a planned test | pass |
| plan | P5 Risks cover the hotspots touched | pass |
| plan | P6 Rollout and rollback stated | CR-15 |
| plan | P7 ADRs for every remaining technical decision | CR-15 |

First review, whole plan: P1 CR-2; P2 CR-1, CR-5, CR-6, CR-7, CR-13, CR-14; P3 CR-3, CR-12; P4 CR-4, CR-8; P5 CR-11; P6 pass;
P7 CR-9, CR-10. All fourteen are resolved. Notes on the first review: P1, TR-06 is 58 / 58; CR-2 is a part of C004-REQ-107
(C004-IF-003 §4 item 3) that no task targeted. P3, TR-11 is acyclic; the critical path (32 tasks, 35 days) and the totals (53
tasks, 50 days) added up. P4, TR-08 is 150 / 150 and the 195 test cases added up by kind. P5, every file of the first hotspot
table has a risk (TR-15 clean). P6, migration steps, the one flag, C004-RB-001 to C004-RB-010 and the release-note parts were
complete and matched `handoff.md`. The spend checks held: the task limits add up to 78 USD and the expected 44 to 46 USD under
the 75 USD stop of Q-release-02. The release tasks matched P-01's answers to Q-release-02, Q-toyg3-01 and Q-finalcommit-01, the
measured pair's token stops matched Q-pair-01, and C004-T-010 carried Q-idblock-01. CR-4 was the one place where a planned
session conflicted with C004-NFR-104.

## What holds in the D-009 revision

**The finding is exactly one.** LINT-DELTA-001 gives one finding per cited ID that is not in `_living/`
(`src/lint/rules/delta-001.ts:31-33`). C020-REQ-113 cites one ID, C001-REQ-812 (`10-spec/spec.md:289` of CHG-020). Of the
MODIFIED entries of the other active changes, no second one cites any of the six requirements that this archive replaces: the
other two of CHG-020 cite C001-REQ-222 and C001-REQ-223, and the twelve of CHG-010 cite none of the six. This agrees with the one
new finding that the undone archive showed.

**The exception is bounded.** Step 4 names the rule, the requirement and the cited ID; step 5 undoes the archive on "any other new
finding". The CLI records the waiver as the item DOD-G-03 without a limit (`src/gate/gate.ts:246`), so the limit to this one
finding stands in the task, in the DOD-G-03 entry that step 5 asks for, and in what P-01 is told at G3.

**The finding goes away.** C020-T-016 has the revision as a precondition: it makes C020-REQ-113 modify `C004-REQ-310` "instead of
`C001-REQ-812`" (`20-plan/plan.md:1006` of CHG-020), which is in `_living/` after this archive. CHG-020 cannot close without it:
`sdd archive 020` is refused while the cited entry is absent (`src/archive/plan.ts:318-324`), and step 6 of C020-T-016 counts any
error in a file of CHG-020. The revision cannot come first either: until this archive has run, `C004-REQ-310` is not in
`_living/`, and the same rule would report it. So the order that Q-archive-01 chose needs an accepted finding in between.

**The steps can be carried out.** The archive is refused while a defect is open or G3 is not approved
(`src/archive/plan.ts:121-131`); the preconditions ask for both, so D-009 is closed before step 4. The lint of step 4 is the only
`sdd` command between the archive and the decision of step 5. The path to the questions log resolves from the task file as it
stands; after the archive it points into `_archive/`, where CHG-020 follows later. No lint rule reads it.

**Other statements on the archive agree.** C004-TC-196, the C004-M-10 row, migration step 7, `handoff.md:96`, `:184-191` and
`:199-201`, C004-RISK-028 and C004-RISK-034 say nothing about new lint findings that the changed steps contradict.

## What holds in the D-008 revision

**Inputs of the release check.** For `sdd-mcp-server` enforcement the check reads the regenerated package, the S-08 record, the
two corpora, the `sdd-mcp-server` replay report, the checklist and its record for 0.2.0, and the injection summary
(`scripts/release/check.ts:153-299`). Each one exists or is a target of C004-T-050; the `copilot-hooks` report is not read in this
mode and is made as for 0.1.1. The record's file name matches the search of `scripts/release/evidence.ts:130-137`.

**Copilot CLI pin.** The summary is compared with the S-08 value 1.0.98 (`check.ts:288-297`). `SDD_EVAL_COPILOT_BIN` replaces the
search on PATH (`copilot-cli.mjs:367-372`), and the runner turns auto-update off, passes `--no-auto-update` and uses a temporary
`COPILOT_HOME` and `LOCALAPPDATA` (`:461-469`, `:544`), so a session cannot move the side copy to another version. The version in
the summary is read under that same environment. Not checked: that npm still offers 1.0.98, and the path of the native executable
in a folder install.

**Spend stop of the runner.** The harness pool `copilot` stood at 15.34 USD of 30 after 0.1.1, and the ledger has no later Copilot
entry, so 24 sessions fit under it.

**Totals.** 21 S, 23 M and 9 L make 53 tasks and 51.5 days; the critical path has 7 S, 17 M and 8 L, 32 tasks and 36.5 days. The
table, the path list and the task's frontmatter all give M. No other plan file outside this report states the old totals. In 0.1.1
the same work was planned as an S and an M (C005-T-024, C005-T-018), so M for both is tight.

**Milestone, rollout, questions log.** The exit criterion of C004-M-09 and migration step 6 name the replay reports and the
checklist as C004-T-050 does. Round 15 gives both questions with their options, answers and correct code references.

**Not checked.** I did not compare the 27 checklist steps with the 0.2.0 texts one by one. One difference to put into the run
sheet: since 0.1.1 the conductor asks for a confirmation (`Revise` or `Keep approved`) before it reopens a phase
(`plugins/architect/targets/copilot/wiring/gate-protocol.md:40-47`, new in `git diff 2fec7a8 5cc22db9`), and VSC-31 of the
checklist does not mention that answer (`docs/checklists/vscode-copilot.md:739-741`).

## Why no further findings

**Focused re-review of the D-009 revision, 2026-12-29** (plan rubric, one finding). P1 and P4: the revision adds or drops no
requirement, scenario or test case. P2: targets, verification and done-checks still fit the changed steps; the DOD-G-03 entry that
step 5 describes has its target row and its done-check. P3: no dependency changed; the wait of CHG-020 for this task is stated on
the side of CHG-020. P5 and P6: CR-22 is the one disagreement; a search of the change folder for statements on a new lint finding
gave no other place than C004-T-052, C004-RISK-031, C004-RB-010 and D-009. P7: no open technical decision. Considered and not a
finding: step 5 names no action for an archive that brings no new finding at all; that needs the CHG-020 revision before this
archive, which the order of Q-archive-01 excludes.

The rest of this section is that of re-review 1 (2026-11-27).

**P1.** C004-REQ-107 (C004-IF-003 §4 items 2 and 3) is now implemented by C004-T-005 (`implements`, the `stateAt()` and
creation-time targets) and C004-T-006; TR-06 stays 58 / 58. The steps of C004-T-005 match the three rows of C004-TS-166 (change
003 created 09:22 by folder time only, change 001 not started, change 004 created 10:00), and the one `git log` call now
covers the gate commits and the commits that add a `change.md`, as C004-ADR-003 says. Nothing else in the changed text adds or
drops a requirement.

**P2.** Every changed task keeps targets, verification and done-checks. The split scenarios (C004-TS-413, C004-TS-332,
C004-TS-154) are claimed row by row and then whole by the second task, and the strategy, test plan and hand-off state the same
rule. C004-T-009 has its source choice, precondition and a done-check on the order; C004-T-008 carries the M-02 demo, whose
expected entries (09:00, 11:00 and 13:00, totals 300, 500 and 700; nothing appended on the second run) are those of C004-TS-126
and C004-TS-151. The eval tasks repeat rule 2 and the new rule 4; C004-T-031 counts five sessions; C004-T-045 and C004-T-046 run
the suite's real options (`suite.mjs:23-28`, `:146`). C004-T-048 runs only files that exist at the final implementation commit.
The `verified_by` lists of the twelve CR-7 tasks name test cases that name those tasks. The remaining gaps are items 2 and 3 of
CR-15.

**P3.** TR-11 is acyclic. C004-T-009 now depends on C004-T-002 and C004-T-053, and no task depends on C004-T-009, so the G0
wait holds no other task; the hand-off goes on with C004-T-016. The edges C004-T-022 → C004-T-024 and C004-T-027 → C004-T-041
add no cycle and do not lengthen the critical path. The totals add up: 22 S, 22 M and 9 L make 53 tasks and 51 days (0.5, 1
and 2 days), and with C004-T-005 at L in place of C004-T-004 the critical path keeps 32 tasks and takes 36 days. C004-M-02 and
C004-M-04 list their tasks consistently in the strategy, the flowchart, the table and the task frontmatter.

**P4.** TR-08 stays 150 / 150: C004-TS-208, whose `TS-714` case no longer runs, keeps the pair cases C004-TC-076 and C004-TC-077,
and C004-TS-166 gains C004-TC-197. The case counts add up: 107 CLI, 31 text, 17 unit, 23 eval, 5 review-record, 2 manual and 11
command make 196, that is 150 plus 46 supporting cases. The new C004-TC-197 names a file, data, environment and task that agree
with C004-T-005.

**P5.** The changed risks match the new order: C004-RISK-012 and C004-RISK-013 wait for C004-T-053 and read the backup when the
live folder has lost a file, C004-RISK-017 states the dependency that exists, C004-RISK-019 states the bounds of the release
tasks, C004-RISK-022 rests on C004-ADR-007, and C004-RISK-035 covers the regression evals that no task runs, with triggers and
covering cases that exist (§4.3 text cases, C004-TC-183, C004-TC-175, the pair). No hotspot file gained a task without a risk.

**P6.** Migration step 2 and C004-RB-003 follow the new order and the backup source. C004-RB-005 already covers a fault of the
gate-engine tasks C004-T-014 to C004-T-018 and C004-T-053. C004-RB-002, changed in the fix round, is item 1 of CR-15.

**P7.** C004-ADR-007 records the decision of Q-evalclass-01 with its options, outcome and consequences. Its reasons follow the
rule of C001-ADR-003 (G, S, I, R, D), its code citations hold (`src/gate/gate.ts:71-75`, `:96`, `:142-143`;
`src/hooks/guard-path.ts:1-4`), and its figures add up (21 sessions, 10.50 USD at the cap; 0.9³ ≈ 0.73). Its class of
C004-TS-206, a gate message, as standard is argued from the CLI summary and the ERR-CLI-012 refusal and is P-01's answer, not a
finding. The `history.ts` row of C004-ADR-003 now covers the creation time. C004-OA-004 cites C004-ADR-007, and C004-OA-005 names
the Claude Code plugin source with its reason. The leftover in the scope of C004-ADR-007 is item 3 of CR-15.
