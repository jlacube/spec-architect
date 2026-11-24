---
id: "C007-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Hand-off to the implementer

CHG-007 makes the planner cut a change into milestones that each show a result, has the lint report a milestone without a demo, and has the critic
judge the demos. Start after G3 is approved. Paths below are relative to the repository root.

## Reading order
1. `.sdd/_constitution/constitution.md`: Quality bar, Global DoD, Version control, Language & conventions.
2. `.sdd/007-earliest-testable-planning/10-spec/00-index.md` and the order it gives. First `10-context/` and `40-domain/glossary-delta.md`, whose
   terms every other file uses.
3. The capability that your task's requirements belong to, in `10-spec/20-capabilities/` (requirements, then the head of
   `acceptance.md`, then the scenarios that the task names), next to `10-spec/50-interfaces/plan-demos.md` (C007-IF-01), `errors.md` and `README.md` there.
4. `10-spec/30-nfr/nfr.md`, `10-spec/60-architecture/` and `10-spec/70-dod.md`.
5. `.sdd/007-earliest-testable-planning/20-plan/10-strategy.md`: approach, paid runs, milestones and the demo table; then `40-work-breakdown.md`.
6. Your task file in `20-plan/50-tasks/`, the decisions that it names in `20-plan/20-decisions/` (C007-ADR-001 to C007-ADR-007), its cases in
   `20-plan/60-test-plan.md` and its risks in `20-plan/70-risks.md`.
7. `20-plan/30-impact/`: `regression-set.md` for the tests that your files reach, `hotspots.md` §3, `blast-radius.md` when a task names it.
8. `20-plan/questions-log.md`: Q-evalstop-01, Q-reviewer-01, Q-testrunner-01 and Q-reviewmech-01, with P-01's answers. `20-plan/75-rollout.md` before a revert and before the archive.

## Rules

**Spec and plan**
- Do not change approved artifacts: nothing under `10-spec/`, and in `20-plan/` nothing but the report fields. A spec defect, or a plan step
  that cannot be done as written, is reported with `defect add` and the task set `blocked`; no workaround (`10-strategy.md` §1, "Spec
  defects"). Tick no box in a task file: the body is inside the approval hash (C007-RISK-019).
- Leave the files of `10-strategy.md` §1, "Unchanged on purpose", as they are, `.claude/skills/sdd-implement/` among them.
- Do not re-decide what an ADR decides, and write no second reading of a demo row (C007-ADR-001).

**Order**
- Work in the order of the list below, which starts with C007-T-021: no test file is added before it. While a task is `blocked`, go on with the next
  entry whose `depends_on` are all `done`.
- Write the tests listed in a task's `verified_by` first, see them fail for the missing behaviour, then implement. The scenario tests follow
  C007-ADR-003 and C007-ADR-004.
- A task whose Verification holds a demo run is finished only after it: the demo run gave its Expected result and its evidence is committed
  with the task. Evidence holds no secret (C007-RISK-021). The demo run is the last item of the list and is made **before** the task commit, with the
  checks that need no commit; an item that says "after the commit" is made after it, and only then is the task reported `done`. When
  the check after the commit fails, the fix goes into a further commit of the task, the demo run is repeated if the fix touches it, and that commit is reported.

**Paid runs** (`10-strategy.md` §1, "Paid runs", and C007-NFR-101; nothing here loosens them)
- Start a session of the eval runner in C007-T-012, C007-T-013 and C007-T-014 only, each of its own case, with the command of its Verification:
  one session per call, with `--auth subscription`, and never with `--cap-exception`, another tier or another auth mode.
- The first call of run F is the probe: call it alone, read its result and its cost, record them, then decide by the stop rule.
- After a failed run, start no further session of that case until P-01's answer is recorded with its date in
  `docs/chg007-evidence.md`. The same holds after the other stops of the rule (a first run of F above 1.00 USD; a sum of the case that has
  reached 3.00 USD). A run that failed is not repeated, graded anew or left out of the table to get round a stop; a regraded plan is
  material for P-01's answer only.
- Extend the session table after each call, before the next one. At a stop, commit the result files, the saved plans, the ledger
  `evals/results/spend-chg002.json` and the evidence document before you set the task `blocked`, in a commit that starts with the task ID.
- "The working tree is clean" before a first call means that this command prints nothing:
  `git status --porcelain -- src tests plugins scripts evals bench docs package.json .sdd/007-earliest-testable-planning`.
  Uncommitted work of other changes elsewhere is left alone.
- Start no other eval case, no toy chain and no routing suite. The sweeps of C007-T-011, C007-T-018 and C007-T-019 and the reviewers of
  C007-T-017 use no session of the eval runner. Each reviewer is a headless Claude Code process that C007-T-017 starts with its packet as the only
  input, without tools, in an empty folder (Q-reviewmech-01); start one nowhere else; a failed one again by its step 7 only.
- The stop rule is read after the last session of a case too: a sum that has reached 3.00 USD then goes to P-01 before the task is `done`.

**Build and tests**
- A task that edits `src/` runs `npm run build` before any test that spawns the CLI and commits the rebuilt `plugins/architect/scripts/sdd.mjs`
  with its source (C007-RISK-001). After an interrupted `npm run check`, build again before you use or commit the bundle. A conflict in
  the bundle is solved by a build, never by merging text (C007-RB-002).
- `npm run check` passes at each task commit. No test gets a waiver, a rule filter or another plan status because of the new rule (C007-DOD-006).
- Set-up of `npm run check` in this plan: Node.js 22.22.3 (`node --version` prints `v22.22.3`; on v22.13.0 the coverage step fails, on Node 20 it is skipped),
  `npm ci`, then `npm ci --prefix evals --omit=optional`. The clean checkout of C007-T-019 lies at a short path (`docs/chg006-evidence.md`, R8).
- `scripts/check/coverage-raw.mjs` gets absolute paths of the test files and `node --test` relative ones (C007-T-021); edit no other script of the runner.
- Keep at least 2 GB free on the drive of the temporary folder and remove leftover `sdd-*` folders (C007-RISK-018).

**Commits and reports**
- Commit once per task, with the task ID at the start of the message, naming the files that you commit; the demo evidence is in that
  commit. Commit nothing of another change, and not `.claude/agent-memory/`.
- Commit the plan report files too: after each `task set` and each `defect add`, the files under `.sdd/` that the CLI rewrote for it
  (the task file or `change.md`, the generated files of this change, `.sdd/registry.json`, `.sdd/SDD.md`) go into a commit of their own,
  with a message such as `CHG-007: C007-T-001 done (<short sha>)`, never into a task commit. So the tree is clean before a paid run.
- Run `sdd` only through the bundle of this repository, from its root: `node plugins/architect/scripts/sdd.mjs`, as last built and committed.
  Do not use an `sdd` on the path, an installed plugin or another checkout: 0.1.1 lacks the new rule. Run no `sdd` command while
  `npm run build` or `npm run check` runs. The Steps of a demo row are exempt from "its root": they call the same bundle by its full path, in the
  folder that the row names (demos of C007-M-02 and C007-M-03).
- Every `--note`, `--reason` and `--summary` value, and every report field edited by hand, is a single line. Long output goes into
  `docs/chg007-evidence.md` or the commit message.
- Write nothing else under `.sdd/` by hand, except the undo of a failed archive (C007-T-020, step 5).
- Never push, tag, publish or open a pull request. Approve no gate and run no `change revise`; `stale check 007` and `archive 007` run in
  C007-T-020 only, the archive on P-01's go-ahead.

## Reporting protocol

The first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.

```bash
npm install -g architect-sdd@0.1.1
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note "<summary>"
sdd task set <task-id> --status blocked --reason "<why>"
sdd defect add --ref <ID> --summary "<what is wrong>"
```

In this repository the install is not needed: `sdd` in the four other lines is `node plugins/architect/scripts/sdd.mjs`, the built bundle
(Rules, "Commits and reports").

**Frontmatter fallback** (when the CLI cannot be run, for example while a build of the bundle is broken): edit the task file's frontmatter `status`
and fill `report.commit`, `report.completed_at` and `report.notes`.

- **A stop of a paid run:** C007-T-012, C007-T-013 or C007-T-014 is set `blocked` with the failure in one line. The failure texts, the cost and the
  path of the saved plan stand in `docs/chg007-evidence.md`. The conductor takes it to P-01. After the recorded answer the task is
  resumed with `--status in-progress`.
- **A correction** of a text, check or fixture reopens the task that owns it with `--status in-progress`, in a new commit of that task.
- **C007-T-014** reports the one commit that holds its results and its demo evidence; commits of stops are named in the note. C007-T-012 and
  C007-T-013 do the same with their last commit.
- **A stop of the review:** C007-T-017 is set `blocked` with the packet, the attempts and what each process ended with (its step 7). The conductor answers,
  or takes it to P-01 when another mechanism is asked for.
- **C007-T-019** reports the final implementation commit that it checked as its commit, and names its own evidence commit in the note. When a
  step fails, its step 3 applies.
- **C007-T-020** is set `in-progress` before the archive and keeps that status in the archive. Its final report names the note for the
  next release (`75-rollout.md`, Communication) and reminds the conductor to record it in CHG-003 and CHG-004, or only in the one that
  makes that release once that is settled.

## Definition of change done
- Every task other than C007-T-020 is `done` before C007-T-020 runs the archive.
- `docs/chg007-evidence.md` holds the evidence of C007-DOD-001 to C007-DOD-013 and DOD-G-01 to DOD-G-07, taken on the final implementation
  commit; DOD-G-03 (the lint after the archive compared with the baseline of C007-T-001) and DOD-G-06 are recorded with the archive.
- Every stop of a paid run has P-01's answer with its date; a pass rule below the floor of DOD-G-01 has its waiver.
- `docs/demos/007-earliest-testable-planning/` holds one folder per carrier task: C007-T-001, C007-T-004, C007-T-007, C007-T-012, C007-T-014,
  C007-T-017 and C007-T-019.
- No open defect of CHG-007 (DOD-G-07), and `20-plan` is approved immediately before the archive.
- The archive has moved the change to `.sdd/_archive/007-earliest-testable-planning/` and updated the living files and the glossary
  (DOD-G-06). Nothing was pushed or published.

## Ordered task list
| # | Task | Title | File |
|---|---|---|---|
| 1 | C007-T-021 | Test runner passes relative paths, so the test command stays below the Windows limit | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-021-test-runner-paths.md` |
| 2 | C007-T-001 | LINT-DEMO-001 for full plans, with its fixtures and the rebuilt bundle | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-001-demo-rule-full.md` |
| 3 | C007-T-002 | Every form of a demo row in a full plan | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-002-full-row-forms.md` |
| 4 | C007-T-003 | LINT-DEMO-001 for lite plans, with the repaired lite fixtures | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-003-demo-rule-lite.md` |
| 5 | C007-T-004 | Open plan statuses, stale plans and the gate | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-004-open-plans-and-gate.md` |
| 6 | C007-T-005 | Plan templates with the demo table and the Try it line | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-005-plan-templates.md` |
| 7 | C007-T-006 | Demo evidence outside the approval hash, through the archive | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-006-evidence-and-hash.md` |
| 8 | C007-T-007 | Upgrade carries the checkpoint table | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-007-upgrade-checkpoints.md` |
| 9 | C007-T-008 | Planning skill and planner agent | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-008-planning-skill.md` |
| 10 | C007-T-009 | Phase-plan skill, steps 4 and 6 | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-009-phase-plan-skill.md` |
| 11 | C007-T-010 | Plan checks of the planner runs on the one reader | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-010-plan-checks.md` |
| 12 | C007-T-011 | Planner eval cases F, L and R with their cap rows, and the fixture sweep | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-011-planner-eval-cases.md` |
| 13 | C007-T-012 | Planner eval case F, three runs | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-012-run-f.md` |
| 14 | C007-T-013 | Planner eval case L, three runs | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-013-run-l.md` |
| 15 | C007-T-014 | Planner eval case R, three runs | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-014-run-r.md` |
| 16 | C007-T-015 | Plan rubric items on demos, and the check that no scenario test is missing | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-015-plan-rubric.md` |
| 17 | C007-T-016 | Blind review packets and their comparison | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-016-review-packets.md` |
| 18 | C007-T-017 | Blind review of the 81 rows | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-017-blind-review.md` |
| 19 | C007-T-018 | Eval fixture sweep, benches and host packages | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-018-sweep-benches-packages.md` |
| 20 | C007-T-019 | Check run and DoD evidence on the final implementation commit | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-019-dod-evidence.md` |
| 21 | C007-T-020 | Archive CHG-007 into the living specs | `.sdd/007-earliest-testable-planning/20-plan/50-tasks/T-020-archive-chg007.md` |
