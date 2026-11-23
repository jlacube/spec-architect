---
id: "C006-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-006"
phase: 20-plan
status: draft
---
# CHG-006 — Hand-off to the implementer

## Reading order
1. `.sdd/_constitution/constitution.md`: Global DoD, Version control, Language & conventions.
2. `.sdd/006-0-1-1-interface-follow-ups/10-spec/spec.md`: Context, then the requirement and the scenarios your task
   names, then Interfaces and Architecture notes (Constraints).
3. `.sdd/006-0-1-1-interface-follow-ups/10-spec/dod.md`.
4. `.sdd/006-0-1-1-interface-follow-ups/20-plan/evidence/impact.md`: regression set R1 to R10, hotspots H1 to H22,
   fixture reuse per scenario. For C006-T-009, C006-T-010 and C006-T-005 read its section "Revision D-001
   (2026-11-23)" first; its notes N1 to N11 correct the sections above it.
5. `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md`: Strategy, then your task section.
6. When your task cites them: `.sdd/006-0-1-1-interface-follow-ups/00-ideation/ideation.md` §5 (scope) and the E-nn
   entries: E-01 to E-45 and E-108 to E-150 in
   `.sdd/006-0-1-1-interface-follow-ups/00-ideation/evidence/baseline-survey.md`, E-46 to E-70 in
   `.sdd/006-0-1-1-interface-follow-ups/10-spec/evidence/spec-evidence.md`, and E-71 to E-107 and E-151 to E-177 in the
   `impact.md` of item 4. Defect D-001: `.sdd/006-0-1-1-interface-follow-ups/change.md`.

## Rules
- Do not change approved spec artifacts; report a spec defect instead.
- Write the tests listed in a task's `verified_by` first, then implement.
- Commit once per task with the task ID in the message, naming the files you commit; the two test files of C006-T-005
  stay uncommitted until that task commits them (C006-RISK-015).
- Only C006-T-001 and C006-T-010 change `src/`, each one function: `liteMarked` and `changeProfile` (ideation §5;
  `plan.md`, Strategy rules 1 and 6). Each runs `npm run build` before any test run and commits the rebuilt
  `plugins/architect/scripts/sdd.mjs` in the same commit, followed by the byte check (C006-RISK-001). A failing test of
  code that stays as it is is a spec defect: `defect add`, set the task `blocked`, change no file under `src/`
  (C006-RISK-009). In C006-T-010, check your own edit, build and fixture first, then take the routes of its step 4:
  restore the source and the bundle, make no code change beyond ideation §5 (C006-RISK-013), and open no second defect
  for an override that is not taken, which is D-001.
- Before C006-T-009 and C006-T-010, check that the two test files of C006-T-005 are in the working tree; a missing one
  is written again first (C006-T-010, preconditions).
- In C006-T-010, run the new tests before the fix: 55 of the 98 cases are expected to fail first and 43 to
  pass. With other counts, look for a stale bundle or a wrong fixture, and record and report the counts, the rows and
  the cause before the fix (C006-T-010, step 3; C006-RISK-014).
- Do not close D-001: the conductor closes it after C006-T-005 and before C006-T-007 (`plan.md`, Strategy rule 7).
- Run `npm run build` before tests that spawn the sdd CLI whenever `src/` differs from the last build. Run the test
  groups one after another, never in parallel: `scripts/test.mjs` rewrites its output folder on each run.
- Run `npm run typecheck` before every task commit: the test runner does not type-check, and `tsconfig.json` checks
  `tests/` in strict mode (`plan.md`, Strategy rule 4).
- Run R8 (C006-T-007) on Node.js 22: on Node 20 the coverage step of `npm run check` is skipped and C006-DOD-003 gets
  no figures.
- Keep at least 2 GB free on C: before long runs, and remove leftover `%TEMP%\sdd-*` folders (C006-RISK-004).
- Every `--note` and `--reason` value, and every report field edited by hand, is a single line; a second line would
  stay inside the approval hash of `20-plan` and make it stale (C005-IF-005 §2).
- Write nothing under `.sdd/` by hand except the report fields of a task section through the fallback below, and the
  git undo of a failed archive (C006-T-008, step 5).
- Never push without P-01 (constitution, Language & conventions).

## Reporting protocol

The first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.

```bash
npm install -g architect-sdd@0.1.1
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note "<summary>"
sdd task set <task-id> --status blocked --reason "<why>"
sdd defect add --ref <ID> --summary "<what is wrong>"
```

**Frontmatter fallback** (when the CLI cannot be run): edit the task file's frontmatter `status`
and fill `report.commit`, `report.completed_at` and `report.notes`.

CHG-006 is a lite change: its tasks are sections of `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md`, with no
task file and no frontmatter. The fallback there is to edit the report fields of the task section in the exact form
that `sdd task set` writes: `- **Status:** <status>`, `- **Commit:** <sha>`, `- **Completed at:** <YYYY-MM-DD>` and,
for a note or a blocked reason, `- **Notes:** <text>`, each on one line, after the task's Done when checkboxes. Lines
in that form stay outside the approval hash (C005-IF-005); a line in another form makes `20-plan` stale
(C006-REQ-104).

C006-T-005 is `blocked` since the first implementation round (D-001). After C006-T-010 is `done`, it is resumed with
`sdd task set C006-T-005 --status in-progress`; its test files are in the working tree already, and it starts with the
byte check of its preconditions. Its `done` report is the signal for the conductor to close D-001.

C006-T-007 reports, as its commit, the final implementation commit that it checked, and names its own evidence commit
in the note (`plan.md`, Strategy rule 5). When a step of R8 fails, C006-T-007 is set `blocked`, and the owning task is
reopened with `sdd task set <task-id> --status in-progress` and fixed in a new commit, or a defect is opened with
`sdd defect add` when code that stays as it is departs from the spec; C006-T-007 then restarts with the new head
(C006-T-007, step 3). When no CHG-006 task owns the failure (a file that no CHG-006 commit changed, or coverage figures
below the threshold), C006-T-007 stays `blocked`, a defect is opened with `sdd defect add`, the conductor is told, and
nothing is fixed in a CHG-006 commit.

C006-T-008 is set `in-progress` before `sdd archive 006` runs and keeps that status in the archive. Before the archive
it commits the uncommitted files of the change folder, and the conductor holds every gate commit of another change
until the archive is committed or undone (C006-T-008, step 3). If the DOD-G-03 comparison fails, the archive is undone
with git at once, nothing is committed, C006-T-008 is set `blocked`, a defect is opened and the conductor is told; the
conductor records P-01's choice in the defect resolution, and a fix in a new change is recorded there as a waiver of
DOD-G-03 (C006-T-008, step 5). When the archive is committed, the final report of C006-T-008 names the note for the
next release (`plan.md`, Rollout and rollback; C006-RISK-016) and reminds the conductor to record it in CHG-003 and
CHG-004, or only in the one that makes that release once that is settled.

## Definition of change done
- Every task other than C006-T-008 is `done` before C006-T-008 runs `sdd archive 006`.
- `docs/chg006-evidence.md` holds the evidence of C006-DOD-001 to C006-DOD-005 and DOD-G-01 to DOD-G-07; DOD-G-03
  (the lint after the archive compared with the baseline that C006-T-001 recorded, counting only the findings that
  CHG-006 brings in, as P-01 answered Q-dod-01) and DOD-G-06 are recorded with the archive.
- No open defect of CHG-006 (DOD-G-07): D-001 is closed by the conductor, its resolution naming the commits of
  C006-T-010 and C006-T-005.
- `sdd stale check 006` reports `20-plan` approved immediately before the archive.
- `sdd archive 006` has moved the change to `.sdd/_archive/006-0-1-1-interface-follow-ups/`, appended C006-REQ-101 to
  C006-REQ-110 to `.sdd/_living/CAP-0-1-1-fixes.md` and merged the glossary delta (DOD-G-06).

## Ordered task list
| # | Task | Title | File |
|---|---|---|---|
| 1 | C006-T-001 | Lite archive-task marker rule in `liteMarked`, with its tests and the rebuilt bundle | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 2 | C006-T-002 | Full archive-task marker value tests and the marker-value parameter of the archive fixture | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 3 | C006-T-003 | Lite plan hash tests: report fields at the end of a file and in other forms | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 4 | C006-T-004 | Lookup rule L4 tests: one number carried by more than one folder | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 5 | C006-T-006 | Round numbering per log file in the interview-protocol skill, and the full G2 row of C005-TS-111 | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 6 | C006-T-009 | Upgrade test fixture, and the guard tests of an upgrade that uses shipped templates | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 7 | C006-T-010 | Override folder of the workspace at the upgrade to full, with its tests and the rebuilt bundle | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 8 | C006-T-005 | Version key tests through a template override | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 9 | C006-T-007 | R8 on the final implementation commit and DoD evidence | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
| 10 | C006-T-008 | Archive CHG-006 into living specs | `.sdd/006-0-1-1-interface-follow-ups/20-plan/plan.md` |
