---
id: "C004-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Hand-off to the implementer

CHG-004 measures what a change costs, cuts the review rounds, `sdd` calls and gates that the measurement showed as waste, and
makes the release 0.2.0 with the notes of CHG-004, CHG-006 and CHG-007. Start after G3 is approved. Paths below are relative to
the repository root.

## Reading order
1. `.sdd/_constitution/constitution.md`: Quality bar, Global DoD, Version control, Language & conventions.
2. `.sdd/004-cost-and-token-efficiency/10-spec/00-index.md` and the order it gives; first `10-context/` and
   `40-domain/glossary-delta.md`, whose terms every other file uses.
3. The capability that your task's requirements belong to, in `10-spec/20-capabilities/` (requirements, then the head of
   `acceptance.md`, then the scenarios that the task names), next to the contracts of `10-spec/50-interfaces/` that the task
   names (`usage-reading.md` for the usage engine).
4. `10-spec/30-nfr/nfr.md`, `10-spec/60-architecture/architecture.md` and `10-spec/70-dod.md`.
5. `.sdd/004-cost-and-token-efficiency/20-plan/10-strategy.md`: approach, paid runs, final implementation commit, milestones,
   demos and eval spend; then `40-work-breakdown.md`.
6. Your task file in `20-plan/50-tasks/`, the decisions it names in `20-plan/20-decisions/` (C004-ADR-001 to C004-ADR-007), its
   cases in `20-plan/60-test-plan.md` and its risks in `20-plan/70-risks.md`.
7. `20-plan/30-impact/`: `regression-set.md` for the tests that your files reach, `hotspots.md` §3 and `blast-radius.md` §3 and §4.
8. `20-plan/questions-log.md` with P-01's answers (Q-release-02, Q-pair-01, Q-idblock-01, Q-extraction-01, Q-g2order-01,
   Q-toyg3-01, Q-finalcommit-01, Q-evalclass-01); `20-plan/75-rollout.md` before a revert, before the release and before the archive.

## Rules

**Spec and plan**
- Do not change approved artifacts: nothing under `10-spec/`, and in `20-plan/` nothing but the report fields. A spec defect, or
  a plan step that cannot be done as written, is reported with `defect add` and the task set `blocked`; no workaround
  (`10-strategy.md` §1, "Spec defects"). Tick no box in a task file: the body is inside the approval hash (C004-RISK-028).
- Do not re-decide what an ADR decides.

**Order**
- Work in the order of the list below. While a task is `blocked`, go on with the next entry whose `depends_on` are all `done`.
  C004-T-009 starts only after C004-T-053 and then waits for P-01's G0 amendment; the list goes on with C004-T-016 meanwhile.
- Write the tests listed in a task's `verified_by` first, see them fail for the missing behaviour, then implement. A TS listed by
  several tasks has its test file written by the first task that can make every row pass, as its Step outline says; where the
  test plan splits its rows between two tasks, each task writes and passes the rows its done-check names (`10-strategy.md` §1,
  "Scenario tests"). A TC in `verified_by` is the task's own check in `60-test-plan.md`.
- Tasks that edit `src/cli/commands.ts`, `src/gate/gate.ts`, `tests/integration/cli/frontend.test.ts`,
  `tests/guards/writing-commands.test.ts` or `tests/guards/bash-corpus.json` run one after another, never in parallel
  (C004-RISK-002, C004-RISK-003, C004-RISK-007).
- A task whose Verification holds a demo run is finished only after it: the run gave its Expected result and its evidence is
  committed under `docs/demos/004-cost-and-token-efficiency/<T-ID>/`, with no secret and no transcript content.

**Usage reading and transcripts**
- Read no transcript before P-01's G0 approval of the `## Usage` row (C004-T-009). The constitution row is set only by that G0
  amendment, which the conductor runs; edit `.sdd/_constitution/constitution.md` in no other way.
- Commit no transcript, no backup archive and no clone of C004-T-048. The backup of C004-T-002 goes to the folder P-01 names
  outside the repository; record its date, name, file count and size only.
- Never edit `.sdd/usage.jsonl` by hand; C004-T-009 commits the baseline entries, which are never recomputed (C004-RB-003).

**Paid runs** (`10-strategy.md` §1, "Paid runs", and C004-NFR-104; nothing here loosens them)
- Start eval sessions only in the eval tasks, with the command of their Verification, `--auth subscription`, the task's label and
  `--task` (the routing suite takes the label only), after the pre-call check of the task allowed the call; never with another
  tier or auth mode than the task names, never with `--cap-exception`, and never at a session cap above 0.50 USD outside the
  planted-defect pair of C004-T-022 (C004-NFR-104).
- Extend the session table of `docs/chg004-evidence.md` after each call, before the next one. At a stop, commit the result files
  and the evidence before you set the task `blocked`. A failed run is not repeated, regraded or left out of the table to get
  round a stop.
- The first `toy-g3` session of the 0.1.1 pattern is not run (Q-toyg3-01), nor `TS-714` of CHG-001 (C004-T-031). The measured pair of C004-T-048 runs outside the runner
  and stops at 8.9 M (Architect) or 3 M (plain) tokens for P-01.
- "The working tree is clean" before a counted run means that this command prints nothing:
  `git status --porcelain -- src tests plugins scripts evals bench docs package.json .sdd/004-cost-and-token-efficiency`.

**Final implementation commit** (`10-strategy.md` §1; Q-finalcommit-01)
- The commit of C004-T-042 is the final implementation commit. Commits of the release tasks C004-T-044 to C004-T-051 do not move it.
- After C004-T-042, commit no change to a file outside `.sdd/` and `docs/` except in a release task or in a reopened task; a
  reopened task makes C004-T-042 and C004-T-043 run again on its new commit before any release task goes on (C004-RISK-024).
- DOD-G-02 runs again on the release commit of C004-T-049.

**Build and tests**
- A task that edits `src/` runs `npm run build` before any test that spawns the CLI and commits the rebuilt
  `plugins/architect/scripts/sdd.mjs` with its source (C004-RISK-001). After an interrupted `npm run check`, build again before you
  use or commit the bundle. A conflict in the bundle is solved by a build, never by merging text (C004-RB-001).
- A text task moves the line pins and host anchors its edit shifts in the same commit, and runs
  `npm run generate -- --target copilot --target opencode` and both structure checks before its commit (C004-RISK-005).
- `npm run check` passes at each task commit. Set-up: Node.js 22.22.3, `npm ci`, then `npm ci --prefix evals --omit=optional`.
- Keep at least 2 GB free on the drive of the temporary folder and remove leftover `sdd-*` folders (C004-RISK-029).

**Commits and reports**
- Commit once per task, with the task ID at the start of the message, naming the files that you commit. Commit nothing of
  another change, and not `.claude/agent-memory/`.
- After each `task set` and each `defect add`, commit the files under `.sdd/` that the CLI rewrote for it in a commit of their
  own (`CHG-004: C004-T-001 done (<short sha>)`), never in a task commit, so the tree is clean before a paid run.
- Run `sdd` only through the bundle of this repository, from its root: `node plugins/architect/scripts/sdd.mjs`, as last built
  and committed; not an installed plugin or another checkout. C004-T-048 alone runs that bundle from the root of its clone, by
  its absolute path. Run no `sdd` command while `npm run build` or `npm run check` runs.
- Every `--note`, `--reason` and `--summary` value, and every report field edited by hand, is a single line.
- Never push, tag, publish or open a pull request outside C004-T-051, and there only with P-01's go-ahead at each step. Approve no
  gate and run no `change revise`; `stale check 004` runs where a task says so, and `archive 004` only in C004-T-052, on P-01's
  go-ahead.

## Ordered task list
| # | Task | Title | File |
|---|---|---|---|
| 1 | C004-T-001 | Commit the measuring script and the baseline evidence | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-001-cost-and-token-efficiency.md` |
| 2 | C004-T-002 | Developer transcript backup script, run once before the extraction | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-002-transcript-backup.md` |
| 3 | C004-T-003 | Usage setting, transcript folder, usage record and `sdd usage` with reading off | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-003-usage-setting-and-record.md` |
| 4 | C004-T-004 | Transcript reader: chunked lines, facts only, unreadable counts | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-004-transcript-reader.md` |
| 5 | C004-T-005 | Gate history, state of a change at a time, and phase windows | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-005-history-and-windows.md` |
| 6 | C004-T-006 | Naming rule and turn rule, each behind one function with its own scenario table | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-006-naming-and-turn-rules.md` |
| 7 | C004-T-007 | Request assignment, measures and usage entries | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-007-assignment-measures-entries.md` |
| 8 | C004-T-008 | Baseline entries through `sdd usage` with reading on | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-008-baseline-entries.md` |
| 9 | C004-T-010 | `sdd id next --count` and the `--block` fix | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-010-id-next-count.md` |
| 10 | C004-T-011 | `sdd check` | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-011-check-command.md` |
| 11 | C004-T-012 | Change-set engine: changed and linked IDs, review baselines and `sdd changes` | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-012-change-set-engine.md` |
| 12 | C004-T-013 | Input packs: `sdd pack` | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-013-input-packs.md` |
| 13 | C004-T-014 | Revision kind: `--kind` on `change revise` and `gate record` | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-014-revision-kind.md` |
| 14 | C004-T-015 | Usage entries at gate events and the Usage cell | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-015-usage-at-gate-events.md` |
| 15 | C004-T-053 | CLI scenario tests of the assignment rule through gate events | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-053-assignment-cli-scenarios.md` |
| 16 | C004-T-009 | One-time extraction of the baseline entries of CHG-005 to CHG-007 | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-009-one-time-extraction.md` |
| 17 | C004-T-016 | Gate summary: correction check and impact of stale phases | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-016-gate-summary-change-lines.md` |
| 18 | C004-T-017 | Estimator and `sdd estimate` | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-017-estimator.md` |
| 19 | C004-T-018 | Gate summary: range, measured, target and quality lines | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-018-gate-summary-usage-lines.md` |
| 20 | C004-T-019 | Critic and critique rubrics: every re-review on the input pack | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-019-critic-scoped-re-review.md` |
| 21 | C004-T-020 | Author rules: IDs in one call per type and block, phase lint once at the end | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-020-author-ids-and-lint.md` |
| 22 | C004-T-021 | Planted-defect pair case file, cap exception rows and the task-spend script | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-021-pair-case-and-spend-script.md` |
| 23 | C004-T-022 | Planted-defect eval pair, three runs per brief (cap 8 USD, sessions 1.50 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-022-planted-defect-pair.md` |
| 24 | C004-T-023 | Conductor round rules: budget, batching, open findings, review baseline and packs in briefs | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-023-conductor-round-rules.md` |
| 25 | C004-T-024 | Replay of the critic reports and fix rounds of CHG-005 to CHG-007 | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-024-replay-chg005-to-chg007.md` |
| 26 | C004-T-025 | Audit by `sdd check`: phase steps, auditor agent and its evals | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-025-audit-by-check-command.md` |
| 27 | C004-T-026 | Correction path in the gate protocol and the revise command | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-026-correction-path.md` |
| 28 | C004-T-027 | Range rules in the conductor | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-027-range-rules.md` |
| 29 | C004-T-028 | Replay of the CHG-007 correction on the correction path | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-028-replay-chg007-correction.md` |
| 30 | C004-T-029 | One author for later fix rounds and alignments | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-029-single-author.md` |
| 31 | C004-T-040 | Docs: README usage reading, C004-NFR-101 in place of C001-NFR-106, plugin README | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-040-docs-usage-and-nfr.md` |
| 32 | C004-T-041 | README comparison with a plain session, sourced, and its review record | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-041-readme-comparison.md` |
| 33 | C004-T-030 | Round eval cases with their fixture and probes (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-030-round-eval-cases.md` |
| 34 | C004-T-031 | Range and auditor eval cases with probes, and `TS-715` once (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-031-range-and-auditor-eval-cases.md` |
| 35 | C004-T-032 | Counted runs: re-review after a fixed blocker or major, rows 1 to 3 (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-032-runs-re-review-a.md` |
| 36 | C004-T-033 | Counted runs: re-review row 4 and the budget after two re-reviews, rows 1 and 2 (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-033-runs-re-review-b.md` |
| 37 | C004-T-034 | Counted runs: budget after two re-reviews, rows 3 and 4, and the first minor-only row (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-034-runs-budget-and-minor.md` |
| 38 | C004-T-035 | Counted runs: minor-only and empty fix rounds, and a minor fixed once (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-035-runs-minor-rounds.md` |
| 39 | C004-T-036 | Counted runs: open findings at G2, one fix round per turn, review baseline before a critique (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-036-runs-gate-turn-baseline.md` |
| 40 | C004-T-037 | Counted runs: one author after the first fix round, three rows (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-037-runs-single-author.md` |
| 41 | C004-T-038 | Counted runs: range at the start of a phase and a correction, and the notice (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-038-runs-range.md` |
| 42 | C004-T-039 | Counted runs of the auditor case, and the reserve for one 10-run check (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-039-runs-auditor-and-reserve.md` |
| 43 | C004-T-042 | Final implementation commit: bundle, host packages, structure checks and benches | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-042-bundle-packages-checks.md` |
| 44 | C004-T-043 | Check run and DoD evidence on the final implementation commit | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-043-dod-evidence.md` |
| 45 | C004-T-044 | Release regression evals, one run each (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-044-release-regression-evals.md` |
| 46 | C004-T-045 | Routing suite, first 21 cases, one run each (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-045-routing-suite-first-half.md` |
| 47 | C004-T-046 | Routing suite, other 21 cases, one run each (cap 5 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-046-routing-suite-second-half.md` |
| 48 | C004-T-047 | Claude Code injection suite, 22 cases, one run each (cap 7.50 USD) | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-047-claude-code-injection-suite.md` |
| 49 | C004-T-048 | Measured pair: CHG-006 replayed to G3 in two clean clones | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-048-measured-pair.md` |
| 50 | C004-T-049 | Release commit 0.2.0: version, release notes, measured pair in the README | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-049-release-commit.md` |
| 51 | C004-T-050 | Copilot injection suite on the 0.2.0 package and the Copilot release check | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-050-copilot-injection-and-release-check.md` |
| 52 | C004-T-051 | Publish 0.2.0: npm, host packages, tag and GitHub release with P-01 | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-051-publish-release.md` |
| 53 | C004-T-052 | Archive CHG-004 into the living specs | `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-052-archive-chg004.md` |

## Reporting protocol

The first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.

```bash
npm install -g architect-sdd@0.1.1
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note "<summary>"
sdd task set <task-id> --status blocked --reason "<why>"
sdd defect add --ref <ID> --summary "<what is wrong>"
```

In this repository the install is not needed: `sdd` in the four other lines is `node plugins/architect/scripts/sdd.mjs`, the built
bundle (Rules, "Commits and reports").

**Frontmatter fallback** (when the CLI cannot be run, for example while a build of the bundle is broken): edit the task file's
frontmatter `status` and fill `report.commit`, `report.completed_at` and `report.notes`.

- **The G0 amendment:** C004-T-009 is set `blocked` with the reason "waiting for G0" until P-01's approval is recorded, then
  resumed with `--status in-progress`.
- **A stop of a paid run or of the measured pair:** the task is set `blocked` with the facts in one line; the details stand in
  `docs/chg004-evidence.md` or `docs/chg004-pair.md`. The conductor takes it to P-01; after the recorded answer the task is
  resumed with `--status in-progress`.
- **The single-author condition:** when C004-T-022 or C004-T-024 failed, C004-T-029 is set `blocked` and a defect is added on
  C004-REQ-209 (C004-ADR-001).
- **A correction** of a text, check or fixture reopens the task that owns it with `--status in-progress`, in a new commit of that
  task; after C004-T-042 it also reopens C004-T-042 and C004-T-043.
- **C004-T-042** reports the final implementation commit as its commit. **C004-T-049** reports the release commit.
- **C004-T-052** is set `in-progress` before the archive and keeps that status in the archive. Its final report names the process
  note of C004-RISK-034 (`75-rollout.md`, Communication) for the conductor to carry.

## Definition of change done
- Every task other than C004-T-052 is `done` before C004-T-052 runs the archive.
- `docs/chg004-evidence.md` holds the evidence of C004-DOD-001 to C004-DOD-016, C004-DOD-019 and C004-DOD-020 and of DOD-G-01 to
  DOD-G-05, taken on the final implementation commit of C004-T-042; `docs/release-0.2.0-evidence.md` holds C004-DOD-017,
  C004-DOD-018 and DOD-G-02 on the release commit of C004-T-049; DOD-G-03 and DOD-G-06 are recorded with the archive.
- The result part of DOD-G-05 for C004-NFR-101 to C004-NFR-103 and C004-NFR-301 has P-01's waiver (Q-waiver-01); a 2 of 3 result
  of C004-TS-208 has P-01's answer on the proposed waiver (C004-DOD-012).
- Every stop of a paid run and of the measured pair has P-01's answer with its date; the eval spend of the change stayed within
  the task limits and the 75 USD stop, or P-01 raised it.
- `docs/demos/004-cost-and-token-efficiency/` holds one folder per carrier task: C004-T-008, C004-T-013, C004-T-018, C004-T-024,
  C004-T-029, C004-T-039, C004-T-043 and C004-T-051.
- 0.2.0 is published with P-01: npm, the host packages, the marketplace entry, the tag `v0.2.0` and the GitHub release.
- No open defect of CHG-004 (DOD-G-07), and `20-plan` is approved immediately before the archive.
- The archive has moved the change to `.sdd/_archive/004-cost-and-token-efficiency/` and updated the living files and the
  glossary (DOD-G-06).
