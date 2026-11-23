---
id: "C006-PLAN"
artifact: plan/lite
change: "CHG-006"
phase: 20-plan
status: draft
---
# CHG-006 — Plan (lite)

## Strategy

### Approach

CHG-006 changes two functions of the sdd CLI source, `liteMarked` (C006-REQ-101) and `changeProfile` (C006-REQ-108, the
fix of D-001), rebuilds the tracked bundle for each (C006-NFR-001), changes one sentence of the interview-protocol skill
(C006-REQ-107) and adds tests that pin behaviour whose code stays as it is (C006-REQ-102 to C006-REQ-105, C006-REQ-106
for the renderer, C006-REQ-109, C006-REQ-110, and C005-REQ-126 through C006-DOD-002). Scope:
`../00-ideation/ideation.md` §5. Blast radius, regression set R1 to R10, hotspots H1 to H22 and fixture reuse per
scenario: `evidence/impact.md` (R9, R10 and H13 to H22 in its section "Revision D-001", whose notes N1 to N11 correct
the earlier sections). Test runner: `node scripts/test.mjs <substring> …` (a positional argument is a substring
of the test file path; the runner does not rebuild the bundle). Every new test file is
`tests/integration/chg006/<TS-ID>.test.ts`, one file per scenario, each Examples row a test case of its own whose name
carries the TS ID (constitution, Language & conventions; C006-DOD-001).

Sequencing rules:

1. **Source first, with its bundle.** Two tasks change `src/`: C006-T-001 (`liteMarked`) and C006-T-010
   (`changeProfile`, rule 6). Each writes its tests first, changes its one function, runs `npm run build` before any
   test run, commits source, tests and rebuilt bundle in one commit, and then runs the byte check (H1, H13;
   C006-RISK-001). Every other task depends on C006-T-001, so every spawning test of a later task runs the committed
   bundle that holds C006-REQ-101; C006-T-005 runs on the committed bundle of C006-T-010. Between the two,
   C006-T-009 commits the test files whose rows all pass on the unchanged upgrade (C006-TS-121, C006-TS-122), so that
   the files of an upgrade without an override are pinned before the fix and guarded after it. The other eight files of
   C006-TS-120 to C006-TS-129 hold every row that fails first; they are written and run before the fix and committed
   with it, so no commit of this change holds a failing test. The one exception to the two tasks is a fix that R8 finds
   (C006-T-007, step 3): it is a further commit of the reopened owning task, and a fix under `src/` carries its rebuilt
   bundle in that same commit.
2. **Tests of unchanged code pin, they do not fix.** C006-T-002 to C006-T-006 and C006-T-009 change no file under
   `src/`, and in C006-T-010 the rows of C006-REQ-109 and C006-REQ-110 pin code that the fix does not touch. A failing
   row there is a departure of the code from the spec: the implementer opens a defect against the requirement, sets the
   task `blocked` and makes no code change beyond ideation §5 (C006-RISK-009, C006-RISK-013). For an override that the
   upgrade does not take, D-001 is that defect and no second one is opened (C006-T-010, step 4). C006-T-003 confirms the
   assumption Q-hashlf-01 of ideation §10 the same way (C006-RISK-005); C006-T-005, C006-T-009 and C006-T-010 confirm
   the assumption D-001 of that section.
3. **Fixture decision (H5, H6).** `tests/integration/cap09/archive-fixture.ts` gets only an optional marker-value
   parameter, used by the full rows (C006-T-002); without it the fixture writes its current bytes. Whole-line plan
   writing for the rows of C006-TS-101 to C006-TS-104 lives in a new helper `tests/integration/chg006/plan-lines.ts`
   (C006-T-001), which rewrites the task section after the shared fixture has built the workspace. The archive
   preconditions compare no hash (`src/archive/` holds no `phaseHash` or stale check), so that rewrite needs no new
   approval. The approval of a rewritten lite plan, which the hash rows need (H4), lives in
   `tests/integration/chg006/plan-approval.ts` (C006-T-003). The workspaces and override files of C006-TS-120 to
   C006-TS-129 come from one new helper, `tests/integration/chg006/upgrade-fixture.ts` (C006-T-009, H14 to H21), which
   builds through the bundle and changes no existing fixture.
4. **Test machinery rules.** Every builder runs inside the test's `try` block, or cleans its folder when it throws, so
   no temporary workspace outlives a failed case (H7; C006-RISK-004). L4 workspaces are built from `liteChange()`, not
   from `archivedChange()` (H8), with no `sdd status --write` once a second folder exists (H10; C006-RISK-008). Lint rows
   filter findings by code `LINT-TASK-005` (H9; C006-RISK-007). Regression groups run one after another, never in
   parallel (`scripts/test.mjs` rewrites its output folder). The runner transpiles tests without a type check, and
   `tsconfig.json` includes `tests/**/*.ts` in strict mode, so every task C006-T-001 to C006-T-006, C006-T-009 and
   C006-T-010 runs `npm run typecheck` before its commit; a strict-mode error then surfaces in the task that causes it,
   not in R8. Each row of C006-TS-120 to C006-TS-129 builds its own workspace and runs its own upgrade, rows that share
   a state included (H14), and every task commit names its files, so that no file that another task leaves uncommitted
   enters it (C006-RISK-015).
5. **Close.** C006-T-007 runs R8 on the final implementation commit and records the DoD evidence in
   `docs/chg006-evidence.md`. The final implementation commit is the commit that C006-T-007 reports (C006-NFR-001,
   Method): the head commit when it starts, that is the commit of the last of C006-T-001 to C006-T-006, C006-T-009 and
   C006-T-010. C006-T-007 commits only `docs/chg006-evidence.md`, so the checked code is unchanged by its own commit.
   C006-T-008 carries the archive-task marker and runs `sdd archive 006` when every other task is `done`. DOD-G-03 applies to `.sdd/` after
   the change (`../10-spec/dod.md`): C006-T-001 records the error-severity findings of the workspace lint as a
   baseline before its first edit, and C006-T-008 compares the lint after the archive with that baseline.
6. **Supply of the override folder.** `changeProfile` passes it: its call of the upgrade gives, as the template option
   for the `.sdd` folder, the `.sdd` folder of the workspace root, as `changeNew` in the same file gives it to
   `createChange`. `upgradeToFull` keeps its code and its signature, which accepts that option already, so
   C005-COMP-004 is the modified candidate component and C005-COMP-005 stays existing. The root is in scope at the only
   call site, nothing has to be inferred from the place of the change folder, and the upgrade stays usable with another
   folder or none (`evidence/impact.md`, "Facts that bear on where the override folder is supplied", 1 to 5). Deriving
   the folder in `upgradeToFull` as the parent of the change folder gives the same files for the one caller (fact 3); it
   is not used, and the implementer does not do both.
7. **Defect D-001.** C006-T-010 fixes it; C006-TS-116 (committed by C006-T-005) and C006-TS-120 (C006-T-010) show the
   fix (`../10-spec/dod.md`, DOD-G-07). The conductor closes it after C006-T-005 is `done` and before C006-T-007
   starts, with `sdd defect close D-001 --change 006 --resolution "<text>"`, the text being one line that names both
   commits; no task closes it. When a revert or a reopened task makes C006-TS-116 or C006-TS-120 fail again, the
   conductor reopens it with `sdd defect reopen D-001 --change 006`.

### Milestones

Lite plans give milestones no ID; tasks name their milestone by number.

| Milestone | Goal | Exit criterion (checkable) | Tasks |
|---|---|---|---|
| 1 — Marker rule | Both readers apply C006-REQ-101 and C006-REQ-102, and the bundle holds the new rule | C006-TS-101 to C006-TS-107 and C006-TS-119 pass; R1 and R2 pass; after `npm run build`, `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0 | C006-T-001, C006-T-002 |
| 2 — Contract tests and skill text | The hash and lookup contracts are pinned by tests, and the skill numbers rounds per log file | C006-TS-108 to C006-TS-114, C006-TS-117 and the row `full`, G2 of C005-TS-111 pass; R3, R4, R6 and R7 pass | C006-T-003, C006-T-004, C006-T-006 |
| 3 — Template overrides at the upgrade | `sdd change profile <NNN> full` uses the overrides of `.sdd/_templates/full/`, the bundle holds the fix, and the version key is pinned at both subcommands | C006-TS-115, C006-TS-116 and C006-TS-120 to C006-TS-129 pass; R5, R9 and R10 pass; after `npm run build`, `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0; D-001 is closed | C006-T-009, C006-T-010, C006-T-005 |
| 4 — Close | DoD evidence recorded and CHG-006 archived into the living specs | `docs/chg006-evidence.md` covers C006-DOD-001 to C006-DOD-005 and DOD-G-01 to DOD-G-07; `.sdd/_archive/006-0-1-1-interface-follow-ups/` exists | C006-T-007, C006-T-008 |

### Work breakdown

```mermaid
flowchart LR
  subgraph M1["1 — Marker rule"]
    C006_T_001["T-001 liteMarked + bundle"]
    C006_T_002["T-002 full marker tests"]
  end
  subgraph M2["2 — Contract tests and skill text"]
    C006_T_003["T-003 lite plan hash tests"]
    C006_T_004["T-004 lookup L4 tests"]
    C006_T_006["T-006 skill wording + C005-TS-111 row"]
  end
  subgraph M3["3 — Template overrides at the upgrade"]
    C006_T_009["T-009 upgrade fixture + guard tests"]
    C006_T_010["T-010 override folder + bundle"]
    C006_T_005["T-005 VERSION override tests"]
  end
  subgraph M4["4 — Close"]
    C006_T_007["T-007 R8 + DoD evidence"]
    C006_T_008["T-008 archive"]
  end
  C006_T_001 --> C006_T_002
  C006_T_001 --> C006_T_003
  C006_T_001 --> C006_T_004
  C006_T_001 --> C006_T_005
  C006_T_001 --> C006_T_006
  C006_T_001 --> C006_T_009
  C006_T_009 --> C006_T_010
  C006_T_010 --> C006_T_005
  C006_T_002 --> C006_T_007
  C006_T_003 --> C006_T_007
  C006_T_004 --> C006_T_007
  C006_T_005 --> C006_T_007
  C006_T_006 --> C006_T_007
  C006_T_009 --> C006_T_007
  C006_T_010 --> C006_T_007
  C006_T_007 --> C006_T_008
```

**Critical path** (S = ½ day, M = 1 day, L = 2 days; P-01 wait time excluded): C006-T-001 (M) → C006-T-009 (M) →
C006-T-010 (L) → C006-T-005 (S) → C006-T-007 (S) → C006-T-008 (S), about 5½ working days. C006-T-002, C006-T-003 (M),
C006-T-004 and C006-T-006 run beside it; one implementer working in hand-off order needs about 8 working days (one L,
three M and six S tasks). The five tasks that remain at this revision, C006-T-009, C006-T-010, C006-T-005, C006-T-007
and C006-T-008, form one chain of about 4½ working days.

### Rollout and rollback

No release (Q-release-01): the rule, the sentence and the overrides at the upgrade reach installed users with the next
release, CHG-003 or CHG-004. No feature flag and no migration; no stored approval hash changes (spec, Data and
deployment). For that release's notes: a repository that overrides a full template which the upgrade reads
(C006-REQ-108) gets its own frontmatter and title line at `sdd change profile <NNN> full`, where 0.1.1 wrote the shipped
ones without a message, and an override that changes the IDs or requirement texts of the change is refused with
ERR-CLI-016 (C006-REQ-110; C006-RISK-016). A change that is full already is not written again. Carrier of this note:
when C006-T-008 reports the archive, the conductor records the note, with a link to this section in the archive, as an
open question owned by the conductor in the `00-ideation` of both CHG-003 and CHG-004 (both not started at this
revision) until it is settled which makes the next release, then of that one; the final report of C006-T-008 names it.

Rollback: revert the commit of the faulty task and reopen the task with `sdd task set <T-ID> --status in-progress`. A
revert of C006-T-001 or C006-T-010 reverts source and bundle together; then run `npm run build` and check that
`git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0. When such a revert conflicts in
the bundle, rebuild it from the merged source, never merge text (C006-RISK-002). A revert of C006-T-010 takes its
eight test files with it and makes C006-TS-116 fail, so it goes together with a revert of C006-T-005, and D-001 is
reopened (rule 7); the two guard files of C006-T-009 keep passing. A change upgraded with overrides stays as it is
after a rollback. A failed DOD-G-03 comparison is undone before any commit of the archive (C006-T-008, step 5). After
the archive is committed, a fix goes into a new change.

### Observability

| NFR | Evidence | Implemented by |
|---|---|---|
| C006-NFR-001 | both outputs of the Method (`npm run build`, then the exit code of `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`) in a clean checkout of the final implementation commit, recorded in `docs/chg006-evidence.md` (C006-DOD-004); one build of that commit covers both code changes | C006-T-007; per commit in C006-T-001 and C006-T-010 |

The sdd CLI gets no new log, trace event or metric (spec, Cross-cutting concerns). At the upgrade the written files
themselves show whether an override was used, and a refusal shows as ERR-CLI-016 with exit code 3 (C006-REQ-110).

## Tasks

### C006-T-001 — Lite archive-task marker rule in `liteMarked`, with its tests and the rebuilt bundle
- **Status:** done
- **Milestone:** 1 — Marker rule
- **Depends on:** none
- **Implements:** C006-REQ-101, C006-NFR-001
- **Satisfies AC:** C006-AC-101.1
- **Verified by:** C006-TS-101 (C006-TC-001), C006-TS-102 (C006-TC-002), C006-TS-103 (C006-TC-003), C006-TS-104 (C006-TC-004)
- **Components:** C005-COMP-006, C005-COMP-011
- **Risk refs:** C006-RISK-001, C006-RISK-002, C006-RISK-004, C006-RISK-007, C006-RISK-010, C006-RISK-011, C006-RISK-012
- **Estimate:** M
- **Intent:** make `liteMarked` read the lite marker value by C006-REQ-101 (paired wrappers removed from the outside in, a trim after each removal, `true` in any letter case), so that the archive preconditions and LINT-TASK-005 count the same lite tasks as the rule states, and ship the rule in the rebuilt bundle (C006-NFR-001). The line and section reading of the shared field reader keeps its code (C006-REQ-101, Rationale).
- **Targets:**
  - add `tests/integration/chg006/plan-lines.ts`: replaces the lines of a named level-3 task section of a lite `20-plan/plan.md` with given whole lines (all lines after the heading line, or after its Status line), turns the lint fixture change 002 into a lite change with the task sections of C006-TS-103 (the pattern of `tests/integration/chg005/C005-TS-144.test.ts:34-49`), and asserts the LINT-TASK-005 finding or its absence on findings filtered by code
  - add `tests/integration/chg006/C006-TS-101.test.ts`, `C006-TS-102.test.ts`, `C006-TS-103.test.ts`, `C006-TS-104.test.ts`
  - modify `src/model/archive-task.ts` › `liteMarked()`, its doc comment (line 16) and the module header (lines 1-4)
  - modify `plugins/architect/scripts/sdd.mjs`: rebuilt bundle
  - add `docs/chg006-evidence.md`: only the DOD-G-03 baseline, the error-severity findings (code, path, ID) of the workspace lint before any CHG-006 edit; C006-T-007 and C006-T-008 fill the other entries
  - unchanged: `src/model/archive-task.ts` › `fullMarked()`, `src/archive/plan.ts`, `src/lint/spec.ts`, `tests/integration/cap09/archive-fixture.ts` (no lines parameter)
- **Preconditions:** none. At least 2 GB free on C: (C006-RISK-004).
- **Steps:**
  1. Before any edit, run `node plugins/architect/scripts/sdd.mjs lint --json` on the repository and write its error-severity findings (code, path, ID; the workspace already holds findings of CHG-003 and CHG-004 drafts) into the DOD-G-03 baseline section of `docs/chg006-evidence.md`, with the head commit and the date. Then write the helper and the four test files. C006-TS-101 and C006-TS-102 build change 004 with `archiveCase()` of `tests/integration/chg005/archive-cases.ts` on the lite form of the archive fixture (two `done` tasks, then `C004-T-003` "Archive CHG-004 into living specs" at Status `todo`, as `C005-TS-139.test.ts:8`), then let the helper replace every line after the Status line of `C004-T-003` with the row's lines; the assertions are those of the scenario (exit code, folders, Status kept; ERR-CLI-009 naming the task as in `C005-TS-140.test.ts:15-17`). C006-TS-103 and C006-TS-104 use `change002()` and `lint()` of `tests/integration/chg005/lint-fixture.ts`: `C002-T-003` holds `- **Archive task:** true` and `C002-T-005` is its heading line followed by exactly the row's lines. Each Examples row is a test case of its own; each builder runs inside the case's `try` block with cleanup in `finally` (H7).
  2. Run the four files once on the unchanged code, after `npm run build` (the bundle equals `src/` at this point). Expected failures, by E-01, five rows per file: in C006-TS-101 and C006-TS-103 the three underscore rows (`_true_`, `__true__`, `___true___`) and the two rows with an underscore inside asterisks (`**_True_**`, `** _true_ **`); in C006-TS-102 and C006-TS-104 the unpaired and stray rows that 0.1.1 counts as marked (`**true*`, `` `true ``, `tr*ue`, `` tr`ue ``, `*tr*ue*`). Every other row passes. Record which rows failed in the commit message.
  3. Change `liteMarked` to apply the value part of C006-REQ-101: trim; while the value has two or more characters whose first and last are the same one of `*`, `_` and backtick, remove both and trim; then compare with `true` in any letter case. It stays a pure function of the value (C001-CON-13), with no new import. Rewrite the doc comment and the module header to state the rule by reference to C006-REQ-101 in place of the replaced clause of C005-IF-002 (E-65). Add no plugin-path form to any string (H11).
  4. Run `npm run build`, then the four files: every row passes. Then run R1, R2 and `C005-TS-131` (plugin-path scan of the bundle), one group after another, and `npm run typecheck` (Strategy rule 4): exit code 0.
  5. Commit source, helper, tests, rebuilt bundle and the evidence file with its baseline in one commit whose message starts with C006-T-001. Then run `npm run build` once more and `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`: exit code 0.
- **Verification:**
  - `npm run build`
  - `node scripts/test.mjs C006-TS-101 C006-TS-102 C006-TS-103 C006-TS-104`
  - R1: `node scripts/test.mjs C005-TS-134 C005-TS-135 C005-TS-136 C005-TS-137 C005-TS-138 C005-TS-139 C005-TS-140 cap09/TS-914 cap09/TS-915 cap09/TS-916 cap09/TS-917 cap09/TS-918 cap09/TS-919 cap09/TS-920 cap09/TS-921 cap09/TS-922 cap09/TC-1131`
  - R2: `node scripts/test.mjs C005-TS-144 C005-TS-145 unit/lint/spec-facts`, then `node scripts/check.mjs --steps fixtures`
  - `node scripts/test.mjs C005-TS-131`
  - `npm run typecheck` (exit code 0, before the commit)
  - after the commit: `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0
- **Done when:**
  - [ ] The DOD-G-03 baseline in `docs/chg006-evidence.md` lists the error-severity findings of the lint run before the first edit
  - [ ] Every Examples row of C006-TS-101 to C006-TS-104 is a test case of its own and passes on the rebuilt bundle
  - [ ] R1, R2 and C005-TS-131 pass with no test edited, `C005-TS-144` (`` `**TRUE**` ``) included
  - [ ] `npm run typecheck` exits 0 on the committed tree
  - [ ] `tests/integration/cap09/archive-fixture.ts` is unchanged by this task
  - [ ] Source, helper, tests, bundle and baseline are in one commit, and the byte check exits 0
- **Completed at:** 2026-11-23
- **Commit:** a607915
- **Notes:** liteMarked applies C006-REQ-101; C006-TS-101 to 104 (78 rows), R1, R2, C005-TS-131, typecheck and byte check pass; DOD-G-03 baseline of 26 findings in docs/chg006-evidence.md

### C006-T-002 — Full archive-task marker value tests and the marker-value parameter of the archive fixture
- **Status:** done
- **Milestone:** 1 — Marker rule
- **Depends on:** C006-T-001
- **Implements:** C006-REQ-102
- **Satisfies AC:** C006-AC-102.1
- **Verified by:** C006-TS-105 (C006-TC-005), C006-TS-106 (C006-TC-006), C006-TS-107 (C006-TC-007), C006-TS-119 (C006-TC-018)
- **Components:** C005-COMP-011
- **Risk refs:** C006-RISK-003, C006-RISK-004, C006-RISK-007, C006-RISK-009
- **Estimate:** S
- **Intent:** pin the full-profile marker of C006-REQ-102 (only the YAML 1.2 boolean true marks a task file) for both readers, with the one fixture change that ideation §5 allows: an optional marker-value parameter in the shared archive fixture.
- **Targets:**
  - modify `tests/integration/cap09/archive-fixture.ts` › `TaskSpec`, `archiveWorkspace()`: optional marker value for a marked task; the full form writes the frontmatter line `archive_task:` followed by one space and the value, or `archive_task:` alone for an empty value; without the parameter both forms write their current bytes (`- **Archive task:** true`, `archive_task: true`)
  - add `tests/integration/chg006/C006-TS-105.test.ts`, `C006-TS-106.test.ts`, `C006-TS-107.test.ts`, `C006-TS-119.test.ts`
  - unchanged: `src/model/archive-task.ts` › `fullMarked()` (ideation §4.2 item 4)
- **Preconditions:** C006-T-001 done (R1 runs on its committed bundle).
- **Steps:**
  1. Add the optional parameter (H5). The scenarios name change 003; the fixture builds change 004, so the tests use the IDs of change 004, as `archive-cases.ts` explains for C005-TS-134 to C005-TS-140.
  2. Write C006-TS-105 and C006-TS-106 with `archiveCase()` (two `done` task files, then the third task file at status `todo` with the row's frontmatter line), and C006-TS-107 and C006-TS-119 with `change002()` and `lint()` on the full fixture (the pattern of `C005-TS-144.test.ts:20-32`: `C002-T-003` with `archive_task: true`, `C002-T-005` with the row's line inserted before the closing `---`), findings filtered by code. Builders inside `try`, cleanup in `finally`.
  3. Run the four files and R1, one after the other, then `npm run typecheck`. A failing row means the code departs from C006-REQ-102: open a defect (`sdd defect add --ref C006-REQ-102 …`), set this task `blocked`, change no file under `src/` (C006-RISK-009).
  4. Commit fixture and tests in one commit whose message starts with C006-T-002.
- **Verification:**
  - `node scripts/test.mjs C006-TS-105 C006-TS-106 C006-TS-107 C006-TS-119`
  - R1: `node scripts/test.mjs C005-TS-134 C005-TS-135 C005-TS-136 C005-TS-137 C005-TS-138 C005-TS-139 C005-TS-140 cap09/TS-914 cap09/TS-915 cap09/TS-916 cap09/TS-917 cap09/TS-918 cap09/TS-919 cap09/TS-920 cap09/TS-921 cap09/TS-922 cap09/TC-1131`
  - `npm run typecheck` (exit code 0, before the commit)
- **Done when:**
  - [ ] Every Examples row of C006-TS-105, C006-TS-106, C006-TS-107 and C006-TS-119 is a test case of its own and passes
  - [ ] The 17 test files of R1, the consumers of the archive fixture, pass unchanged
  - [ ] `npm run typecheck` exits 0 on the committed tree
  - [ ] No file under `src/` changed
- **Completed at:** 2026-11-23
- **Commit:** 6ed7317
- **Notes:** Optional markerValue in archive-fixture.ts; C006-TS-105, 106, 107, 119 (19 rows), R1 (17 files) and typecheck pass; no src change

### C006-T-003 — Lite plan hash tests: report fields at the end of a file and in other forms
- **Status:** done
- **Milestone:** 2 — Contract tests and skill text
- **Depends on:** C006-T-001
- **Implements:** C006-REQ-103, C006-REQ-104
- **Satisfies AC:** C006-AC-103.1, C006-AC-104.1
- **Verified by:** C006-TS-108 (C006-TC-008), C006-TS-109 (C006-TC-009), C006-TS-110 (C006-TC-010), C006-TS-111 (C006-TC-011)
- **Components:** C005-COMP-009, C005-COMP-011
- **Risk refs:** C006-RISK-004, C006-RISK-005, C006-RISK-006, C006-RISK-009
- **Estimate:** M
- **Intent:** pin the result of the unchanged lite plan hash when report-field lines end a `plan.md` without a final line terminator (C006-REQ-103) and when a report field stands in another form (C006-REQ-104), and so confirm the assumption Q-hashlf-01 of ideation §10 by execution.
- **Targets:**
  - add `tests/integration/chg006/plan-approval.ts`: writes a given text as the `20-plan/plan.md` of the lite change of `liteChange()` and records the `20-plan` approval of that text, as `liteChange()` does (`tests/integration/chg005/lite-fixture.ts:107-128`: hash, `change.md` line, `recordApproval`); builds the plan of C006-TS-108 (the plan of `litePlan()` up to the heading of `C004-T-002`, then the scenario's section lines and tail, joined with line feeds, with or without a final line feed)
  - add `tests/integration/chg006/C006-TS-108.test.ts`, `C006-TS-109.test.ts`, `C006-TS-110.test.ts`, `C006-TS-111.test.ts`
  - unchanged: `src/gate/hash.ts` (Q-hashlf-01; ideation §4.2 item 2)
- **Preconditions:** C006-T-001 done.
- **Steps:**
  1. Write the helper. Every row records the approval of its own rewritten plan before the step under test, because `liteChange()` stores the approval of the default plan (H4).
  2. Write C006-TS-108 first: per row, the approval, then `sdd task set C004-T-002 --status done --commit a1b2c3d` through the bundle, then the last line and the file ending, `sdd hash 004 20-plan` against `approvals.json`, and `sdd stale check 004`. Run it. If a row of the no-terminator kind fails on the hash or the stale check, the assumption Q-hashlf-01 is wrong: open a defect (`sdd defect add --ref C006-REQ-103 …`) with the row and the output, set this task `blocked`, and change no file under `src/` (C006-RISK-005).
  3. Write C006-TS-109 (lines appended by hand after the approval, the last one without a line terminator; the last row ends the plan with the lines `## Risks` and `No CSV risk found.`), C006-TS-110 (the task section `C004-T-001` followed by `## Test mapping`, as `placementCase(…, "mapping")` of `tests/integration/chg005/report-placement.ts` writes it, then approved by the helper; the row's line inserted directly before the heading line) and C006-TS-111 (the asterisk row of C006-TS-110, then `sdd stale check 004` and the `20-plan` status in `change.md`, as `C005-TS-170.test.ts`). Builders inside `try`, cleanup in `finally`.
  4. Run the four files, then R3, then `npm run typecheck`. A failing row of C006-TS-110 or C006-TS-111 is a departure from C006-REQ-104: defect, `blocked`, no `src/` change (C006-RISK-009).
  5. Commit helper and tests in one commit whose message starts with C006-T-003.
- **Verification:**
  - `node scripts/test.mjs C006-TS-108 C006-TS-109 C006-TS-110 C006-TS-111`
  - R3: `node scripts/test.mjs C005-TS-167 C005-TS-168 C005-TS-169 C005-TS-170 C005-TS-171 C005-TS-176 C005-TS-177 C005-TS-178 C005-TS-179 cap08/TS-805 cap08/TS-806 cap08/TS-807 cap08/TS-816`
  - `npm run typecheck` (exit code 0, before the commit)
- **Done when:**
  - [ ] Every Examples row of C006-TS-108, C006-TS-109 and C006-TS-110, and C006-TS-111, is a test case of its own and passes
  - [ ] R3 passes unchanged, the golden hash of `C005-TS-169` included
  - [ ] `npm run typecheck` exits 0 on the committed tree
  - [ ] `src/gate/hash.ts` is unchanged
- **Completed at:** 2026-11-23
- **Commit:** 805f3a4
- **Notes:** C006-TS-108 to 111 (20 cases) and R3 pass; Q-hashlf-01 confirmed by execution; src/gate/hash.ts unchanged

### C006-T-004 — Lookup rule L4 tests: one number carried by more than one folder
- **Status:** done
- **Milestone:** 2 — Contract tests and skill text
- **Depends on:** C006-T-001
- **Implements:** C006-REQ-105
- **Satisfies AC:** C006-AC-105.1
- **Verified by:** C006-TS-112 (C006-TC-012), C006-TS-113 (C006-TC-013), C006-TS-114 (C006-TC-014)
- **Components:** C005-COMP-004, C005-COMP-006, C005-COMP-011
- **Risk refs:** C006-RISK-004, C006-RISK-008, C006-RISK-009
- **Estimate:** S
- **Intent:** pin rule L4 of C005-IF-001 as C006-REQ-105 states it: two active folders with one number, or two archived ones with none active, give ERR-CLI-002 with exit code 2 in the change lookup and in the lint's own selection, and one active folder decides over archived ones.
- **Targets:**
  - add `tests/integration/chg006/C006-TS-112.test.ts`, `C006-TS-113.test.ts`, `C006-TS-114.test.ts`
  - unchanged: `src/cli/commands.ts` lookup, `src/lint/engine.ts` selection
- **Preconditions:** C006-T-001 done.
- **Steps:**
  1. Build each workspace from `liteChange()` (its change 004 has `C004-T-001` at Status `todo`; H8), then copy its folder to the folder names of the scenario: `.sdd/004-csv-export` and `.sdd/004-csv-import` (C006-TS-112), the same two names under `.sdd/_archive/` with no `.sdd/004-*` left (C006-TS-113), or `.sdd/004-csv-export` alone, its `sdd hash 004 10-spec` taken as H, then `.sdd/_archive/004-old-export` and `.sdd/_archive/004-old-import` added (C006-TS-114). Remove the original `.sdd/004-x` in every case.
  2. Check, before the assertions are written, that no builder step runs `sdd status --write` or another registry rebuild once a second folder of the number exists (H10, unverified behaviour; C006-RISK-008). Each case runs only the command of its row.
  3. Write the eight rows of C006-TS-112 and of C006-TS-113 (exit code 2, standard error starting with `ERR-CLI-002`, the assertion of `C005-TS-148.test.ts:12`) and C006-TS-114 (exit code 0, the hash H, no `ERR-CLI-002`). Builders inside `try`, cleanup in `finally`.
  4. Run the three files and R4, then `npm run typecheck`. A row that ends with another exit code or another error is a departure from C006-REQ-105: record the output, open a defect (`sdd defect add --ref C006-REQ-105 …`), set this task `blocked`, change no file under `src/` and do not loosen the assertion (C006-RISK-008, C006-RISK-009).
  5. Commit the tests in one commit whose message starts with C006-T-004.
- **Verification:**
  - `node scripts/test.mjs C006-TS-112 C006-TS-113 C006-TS-114`
  - R4: `node scripts/test.mjs C005-TS-146 C005-TS-147 C005-TS-148 C005-TS-149 C005-TS-150 C005-TS-166`
  - `npm run typecheck` (exit code 0, before the commit)
- **Done when:**
  - [ ] Every Examples row of C006-TS-112 and C006-TS-113, and C006-TS-114, is a test case of its own and passes
  - [ ] No builder calls `sdd status --write` after the second folder exists
  - [ ] R4 passes unchanged
  - [ ] `npm run typecheck` exits 0 on the committed tree
- **Completed at:** 2026-11-23
- **Commit:** 6826bfc
- **Notes:** C006-TS-112 to 114 (17 cases), R4 and typecheck pass; no src change, no registry rebuild after the second folder

### C006-T-005 — Version key tests through a template override
- **Status:** done
- **Milestone:** 3 — Template overrides at the upgrade
- **Depends on:** C006-T-001, C006-T-010
- **Implements:** C006-REQ-106
- **Satisfies AC:** C006-AC-106.1
- **Verified by:** C006-TS-115 (C006-TC-015), C006-TS-116 (C006-TC-016)
- **Components:** C005-COMP-005, C005-COMP-011
- **Risk refs:** C006-RISK-004, C006-RISK-009, C006-RISK-013, C006-RISK-015
- **Estimate:** S
- **Intent:** pin C006-REQ-106 for `change new` of either profile and for `change profile <NNN> full` through a `.sdd/_templates/` override (Q-version-01), with the shipped templates and the contract unchanged. The task found D-001 and waits for its fix (C006-T-010); its two test files exist uncommitted, and it is resumed on them.
- **Targets:**
  - add `tests/integration/chg006/C006-TS-115.test.ts`, `C006-TS-116.test.ts`
  - unchanged: `src/workspace/templates.ts`, `src/workspace/change.ts`, `src/workspace/upgrade.ts`, `src/cli/commands.ts` (changed by C006-T-010), `plugins/architect/templates/`
- **Preconditions:** C006-T-001 and C006-T-010 done (this task runs on the committed bundle of C006-T-010). `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0, so the tests run the committed code. When it exits 1 and `git status --porcelain -- src` lists a file, that is another change's uncommitted work: report it to the conductor and start when it is gone. When it lists none, the committed bundle is out of step with `src/` (C006-RISK-001): reopen C006-T-010 if its commit is the last one that changed `src/`, otherwise report it to the conductor.
- **Steps:** (1 and 2 were carried out before D-001; when the files are in the working tree, read them against 1 and 2 and go to 3; a missing file is written again by them)
  1. Per row, build an initialised repository with `makeWorkspace` and `sdd init` through the bundle; take V from `sdd --version` through the bundle. Write the override as a copy of the shipped template with the row's edit (the file writer of `tests/integration/cli/template.test.ts:21`, copied, since it is local to that file).
  2. C006-TS-115: `sdd change new "Export to CSV" --profile <profile> --kind brownfield`, then the line of the row in `.sdd/001-*/change.md` and no `{{VERSION}}`. C006-TS-116: `change new` with the lite profile, the line `CSV export context.` added to the Context section of `10-spec/spec.md`, the override of `.sdd/_templates/full/10-spec/10-context/problem-and-goals.md`, then `sdd change profile 001 full` (as `tests/integration/cap01/TS-125.test.ts:60-73`), then the row's result and no `{{VERSION}}`. Builders inside `try`, cleanup in `finally`.
  3. Run the two files and R5, then `npm run typecheck`. Expected: three rows of C006-TS-115 and two of C006-TS-116 pass. On a failing row, run the two commands of the preconditions once more before it is read. A failing row of C006-TS-116 that passed in step 4 of C006-T-010 then means that the commit of that task differs from what it tested: reopen C006-T-010 (its step 5 names the files). Any other failing row is a departure from C006-REQ-106: defect, `blocked`, no `src/` change (C006-RISK-009).
  4. Commit the two test files, by name, in one commit whose message starts with C006-T-005.
  5. Report this task `done`, which tells the conductor to close D-001 (Strategy rule 7).
- **Verification:**
  - `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` (exit code 0)
  - `node scripts/test.mjs C006-TS-115 C006-TS-116`
  - R5: `node scripts/test.mjs C005-TS-114 C005-TS-115 C005-TS-117 C005-TS-118 C005-TS-119 cli/template.test unit/workspace/templates cap01/TS-125 cap01/TS-126`
  - `npm run typecheck` (exit code 0, before the commit)
- **Done when:**
  - [ ] Every Examples row of C006-TS-115 and C006-TS-116 is a test case of its own and passes on the committed bundle of C006-T-010
  - [ ] R5 passes unchanged; no shipped template changed and no file under `src/` changed by this task
  - [ ] `npm run typecheck` exits 0 on the committed tree
- **Completed at:** 2026-11-23
- **Notes:** C006-TS-115 (3) and C006-TS-116 (2) pass on the committed bundle of C006-T-010; R5 21/21, typecheck and byte check pass; D-001 ready to be closed by the conductor
- **Commit:** a3c02a7

### C006-T-006 — Round numbering per log file in the interview-protocol skill, and the full G2 row of C005-TS-111
- **Status:** done
- **Milestone:** 2 — Contract tests and skill text
- **Depends on:** C006-T-001
- **Implements:** C006-REQ-107
- **Satisfies AC:** C006-AC-107.1
- **Verified by:** C006-TS-117 (C006-TC-017), C005-TS-111 (C006-TC-019)
- **Components:** C005-COMP-002, C005-COMP-011
- **Risk refs:** C006-RISK-004, C006-RISK-009, C006-RISK-010
- **Estimate:** S
- **Intent:** give the interview-protocol skill the words of C005-IF-004 item 4 (C006-REQ-107), pinned by a text test, and add the row profile `full`, gate G2, phase `20-plan` to the test of C005-TS-111 (gap d; C006-DOD-002).
- **Targets:**
  - add `tests/integration/chg006/C006-TS-117.test.ts`: reads the source skill through `repoRoot()` of `tests/helpers.ts`, in the style of `tests/integration/chg005/plugin-text.ts:34-45`, with the three assertions of the scenario
  - modify `plugins/architect/skills/interview-protocol/SKILL.md:89`: "numbered from 1 per phase" becomes "numbered from 1 per log file", in the same line
  - modify `tests/integration/chg005/C005-TS-111.test.ts` › `ROWS`: one added row for profile `full`, gate G2, phase `20-plan`; nothing else in the file changes
  - unchanged: the fatigue-guard sentence "Count rounds per phase" (line 121; ideation §4.2 item 3), `dist/`
- **Preconditions:** C006-T-001 done.
- **Steps:**
  1. Write C006-TS-117 and add the row to C005-TS-111. Run both: C006-TS-117 fails on the current sentence; the added row is expected to pass (C005-REQ-126). A failing added row is a departure of the code from C005-REQ-126: open a defect with `--ref C006-DOD-002` whose summary names C005-REQ-126 and the row's output, set this task `blocked`, change no file under `src/` (C006-RISK-009).
  2. Change line 89 of the skill in place; the line count stays the same, so no pinned line moves (H12).
  3. Run C006-TS-117, R6 and R7, one group after another, then `npm run typecheck`. Note the body size of the skill that the `structure` step reports, for C006-DOD-005 (at most 24,000 characters).
  4. Commit the skill line and both test files in one commit whose message starts with C006-T-006.
- **Verification:**
  - `node scripts/test.mjs C006-TS-117`
  - R6: `node scripts/test.mjs C005-TS-111 C005-TS-175`
  - R7: `node scripts/test.mjs cap01/wiring cap01/constructs cap06/structure-checks cap02/skills-portability cap02/TS-219 cap02/question-variants cap11/TS-1126 unit/evals/questions C005-TS-131 C005-TS-132 C005-TS-133`, then `node scripts/check.mjs --steps structure,targets`
  - `npm run typecheck` (exit code 0, before the commit)
- **Done when:**
  - [ ] C006-TS-117 passes; the source skill holds "numbered from 1 per log file" and still holds "Count rounds per phase"
  - [ ] `C005-TS-111.test.ts` has four rows, and all four pass
  - [ ] R6 and R7 pass with no pinned line moved
  - [ ] `npm run typecheck` exits 0 on the committed tree
- **Completed at:** 2026-11-23
- **Commit:** 40947a9
- **Notes:** SKILL.md:89 says per log file; C006-TS-117, C005-TS-111 (4 rows), R6, R7 and typecheck pass; skill body 8,138 of 24,000 characters

### C006-T-009 — Upgrade test fixture, and the guard tests of an upgrade that uses shipped templates
- **Status:** done
- **Milestone:** 3 — Template overrides at the upgrade
- **Depends on:** C006-T-001
- **Implements:** C006-REQ-108
- **Satisfies AC:** C006-AC-108.1
- **Verified by:** C006-TS-121 (C006-TC-021), C006-TS-122 (C006-TC-022)
- **Components:** C005-COMP-005, C005-COMP-011
- **Risk refs:** C006-RISK-004, C006-RISK-009, C006-RISK-013, C006-RISK-014, C006-RISK-015
- **Estimate:** M
- **Intent:** build the one fixture helper that the scenarios C006-TS-120 to C006-TS-129 share, and pin, before any code change, the files of an upgrade that must keep the shipped templates (no override, an override of another file, an override path that holds no usable template). All 31 rows pass on the unchanged upgrade; they guard C006-T-010 and confirm the no-override half of the assumption D-001 of ideation §10.
- **Targets:**
  - add `tests/integration/chg006/upgrade-fixture.ts`: helper described in step 1
  - add `tests/integration/chg006/C006-TS-121.test.ts`, `C006-TS-122.test.ts`
  - unchanged: every file under `src/`, `plugins/architect/templates/`, the fixtures of `tests/integration/cli/` and `tests/integration/chg005/`
- **Preconditions:** C006-T-001 done; at least 2 GB free on C: (C006-RISK-004). `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0, so the tests run the committed code. `C006-TS-116.test.ts` is in the working tree (step 1 takes its line edits as a pattern); the rule for a missing file is in the preconditions of C006-T-010.
- **Steps:**
  1. Write the helper, in the scope that `evidence/impact.md` § "Fixtures, helpers and gaps per scenario" and H14 to H21 give. It holds: a builder of an initialised repository with the lite change "Export to CSV" created by the bundle (`makeWorkspace`, `init`, `change new "Export to CSV" --profile lite --kind brownfield`, and `createdChange()` for the folder) that removes its folder when a step throws (H7); editors of the lite files, as line-array edits of the kind in `C006-TS-116.test.ts:45-49` (Context section lines, whole frontmatter `status:` line, the plan line between the title and `## Strategy`, appended sections; H19, H21); a writer of an override at `.sdd/_templates/full/<path>`, either a copy of the shipped template, split on `/\r?\n/`, with one edit of it (title line, line before the closing fence, `status:` line, line that begins with `id:`, appended line) or a text given as lines and ending (LF, CRLF, after a byte order mark written in the source as the escape `"\uFEFF"`, in which case the writer asserts that the first three bytes of the file it wrote are EF BB BF; H17), where `<path>` keeps the literal folder name `CAP-{{NN}}-{{SLUG}}` (H16); a folder link by `symlinkSync` with the type `junction`, its target absolute and existing, its parent folder made, its own path not yet there, an outside target inside the temporary root (H15); the run of `change profile 001 full`; and a reader of a written file that gives its frontmatter lines and its first line after the frontmatter that begins with `# `.
  2. Write C006-TS-121 (27 rows: an override of `20-plan/10-strategy.md` only, or no file, each asserting one written file) and C006-TS-122 (4 rows: the house template in the `lite` folder, a folder at the override path, a link to a folder outside `.sdd/_templates/full/`, and the house template under the change's own folder name `CAP-01-export-to-csv`). The expected lines are those of the scenario tables. Builders inside `try`, cleanup in `finally` (Strategy rule 4).
  3. Run the two files. Expected: 31 rows pass, none fails, as `evidence/impact.md` § "What fails first" states. Before a failing row is called a departure, compare its workspace with the scenario text (H15, H16, H19). If the row is right, the code departs from C006-REQ-108 for an upgrade without overrides: open a defect (`sdd defect add --ref C006-REQ-108 …`), set this task `blocked`, change no file under `src/` (C006-RISK-009).
  4. Run `npm run typecheck`, and commit the helper and the two files, by name, in one commit whose message starts with C006-T-009. Do not add the two uncommitted files of C006-T-005.
- **Verification:**
  - `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` (exit code 0)
  - `node scripts/test.mjs C006-TS-121 C006-TS-122`
  - `npm run typecheck` (exit code 0, before the commit)
- **Done when:**
  - [ ] Every Examples row of C006-TS-121 and C006-TS-122 is a test case of its own and passes on the unchanged bundle
  - [ ] Each row of C006-TS-122 that names a link or a folder holds that link or folder, not a file that makes the row pass for another reason
  - [ ] The commit holds only the helper and the two test files; no file under `src/` changed, and the two files of C006-T-005 stay uncommitted
  - [ ] `npm run typecheck` exits 0 on the committed tree
- **Completed at:** 2026-11-23
- **Commit:** 93c78ab
- **Notes:** upgrade-fixture.ts and tests in a2e532a, C006-TC-022 precheck of rows 1 and 4 in 93c78ab; C006-TS-121 (27) and C006-TS-122 (4) pass; typecheck and byte check 0; no src change

### C006-T-010 — Override folder of the workspace at the upgrade to full, with its tests and the rebuilt bundle
- **Status:** done
- **Milestone:** 3 — Template overrides at the upgrade
- **Depends on:** C006-T-009
- **Implements:** C006-REQ-108, C006-REQ-109, C006-REQ-110, C006-NFR-001
- **Satisfies AC:** C006-AC-108.1, C006-AC-109.1, C006-AC-110.1
- **Verified by:** C006-TS-120 (C006-TC-020), C006-TS-123 (C006-TC-023), C006-TS-124 (C006-TC-024), C006-TS-125 (C006-TC-025), C006-TS-126 (C006-TC-026), C006-TS-127 (C006-TC-027), C006-TS-128 (C006-TC-028), C006-TS-129 (C006-TC-029)
- **Components:** C005-COMP-004, C005-COMP-005, C005-COMP-011
- **Risk refs:** C006-RISK-001, C006-RISK-002, C006-RISK-004, C006-RISK-009, C006-RISK-010, C006-RISK-013, C006-RISK-014, C006-RISK-015, C006-RISK-016
- **Estimate:** L
- **Intent:** fix D-001: the upgrade takes each full template that it reads from its override where one is usable (C006-REQ-108), by the one-function change of Strategy rule 6, shipped in the rebuilt bundle (C006-NFR-001). The tests of the parts taken (C006-REQ-109) and of the refusal (C006-REQ-110) pin code that the fix does not touch; only with the fix does an override reach that code.
- **Targets:**
  - add `tests/integration/chg006/C006-TS-120.test.ts`, `C006-TS-123.test.ts`, `C006-TS-124.test.ts`, `C006-TS-125.test.ts`, `C006-TS-126.test.ts`, `C006-TS-127.test.ts`, `C006-TS-128.test.ts`, `C006-TS-129.test.ts`
  - modify `tests/integration/chg006/upgrade-fixture.ts`: only what the eight files still need (the unchanged-files snapshot of H18 among them)
  - modify `src/cli/commands.ts` › `changeProfile()`: its call of the upgrade (Strategy rule 6)
  - modify `plugins/architect/scripts/sdd.mjs`: rebuilt bundle
  - unchanged: `src/workspace/upgrade.ts`, `src/workspace/templates.ts`, `src/workspace/change.ts`, `src/model/`, `src/cli/errors.ts`, every other function of `src/cli/commands.ts` (ideation §5, §4.2 items 6 and 7)
- **Preconditions:** C006-T-009 done; `git status --porcelain -- src/cli/commands.ts plugins/architect/scripts/sdd.mjs` prints nothing, so that no uncommitted work of another change is in them; at least 2 GB free on C: (C006-RISK-004). `C006-TS-115.test.ts` and `C006-TS-116.test.ts` are in `tests/integration/chg006/`, uncommitted; a missing one is written first by steps 1 and 2 of C006-T-005, which need no result of C006-T-009 or of this task, and stays uncommitted until C006-T-005 commits it (C006-RISK-015).
- **Steps:**
  1. Run `npm run build` and check that `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0: the bundle equals `src/` before the edit.
  2. Write the eight files on the helper, one case per row, with the expected lines, statuses and errors of the scenario tables. C006-TS-120 writes the line "CSV export plan." into the plan (H19) and its link row makes `.sdd/_templates/full/10-spec/10-context` a link to a folder inside the override folder (H15). C006-TS-123 covers the eleven forms of the lite `status:` line and of the template (H21). C006-TS-124 and C006-TS-125 hold the CRLF and byte-order-mark rows (H17; only `10-spec/spec.md` of the lite files may be CRLF). C006-TS-127 compares the files of the change folder and their lines before and after the run, through a snapshot that lists no folder, with `10-spec/80-traceability.md` and `10-spec/30-nfr/nfr.md` written first (H18). C006-TS-129 is the refusal of row 1 of C006-TS-127, then the same override without the ID (H20). Rows of `stories.md` and `requirements.md` use the template folder name with its keys (H16).
  3. Run `node scripts/test.mjs C006-TS-12` and then `node scripts/test.mjs C006-TS-116`, both on the unchanged code; the second runs two cases, so a run that selects no file does not count as their failure (preconditions). Expected (`evidence/impact.md` § "What fails first", by scenario): 55 of the 98 cases fail and 43 pass, the 31 of C006-T-009 among the passing ones; both rows of C006-TS-116 fail. Fails: C006-TS-120 15, C006-TS-123 1 (row 8), C006-TS-124 13, C006-TS-125 2 (rows 1 and 2), C006-TS-126 1, C006-TS-127 13, C006-TS-128 9 (all but row 7), C006-TS-129 1. The table was read from the code, not run. With other counts, record them by row and find the cause before going on; do not loosen a row. A stale bundle or a wrong fixture (H15 to H21) is corrected and this step run again; when the row and its workspace match the scenario text, the table was wrong for it, the third cause that `evidence/impact.md` names after the table. Whatever the cause, and as `impact.md` asks, report the counts, the rows and the cause to the conductor before the edit of step 4; without another channel during the task, by `sdd task set C006-T-010 --status blocked --reason "<one line>"`, and the conductor has the task resumed once the report is read. The report asks for no approval: the table is inference, and step 4 decides whether a row passes. Record the counts, and the rows and causes that differ from the table, in the commit message.
  4. Change `changeProfile` as Strategy rule 6 states; no other line of `src/` changes. Run `npm run build`, then R10, R9, R5 and `C005-TS-131` (plugin-path scan of the rebuilt bundle, H11), one group after another, then `npm run typecheck`. All 98 cases of R10, the two rows of C006-TS-116 and every other test of these groups pass. For each case that fails, take the first route that applies:
     - **Own work.** Check that the call gives the folder of Strategy rule 6 and that no other line of `src/` changed, that `npm run build` ran after the last edit of `src/`, and that the row and its workspace match the scenario text (C006-RISK-014). Correct what is wrong and run this step again from the build; that is no departure, and no defect is opened. The routes below apply only when all three hold.
     - **Not caused by the fix.** An existing test that fails with the two files restored too, or whose output names a finding in `.sdd/` (the workspace lint of `tests/integration/cli/frontend.test.ts`): open a defect as C006-T-007 step 3 does when there is no owning task (`--ref C006-DOD-001`, naming the test, the file and the commit that `git log -1 -- <path>` prints), report the output to the conductor and fix nothing in a CHG-006 commit. This task restarts at step 1 once that defect is closed.
     - **D-001 not fixed.** Every failing row of C006-TS-116, and a row of R10 whose written file holds the shipped lines in place of those of a usable override (for C006-TS-127 and C006-TS-129: the run exits 0 and writes the shipped lines): open no second defect. D-001 stays open (Strategy rule 7 if it was closed), and the rows and their output go to the conductor (ideation §10, assumption D-001).
     - **Departure of unchanged code.** Any other case: open a defect against its requirement (C006-REQ-108 for C006-TS-120 to C006-TS-122, C006-REQ-109 for C006-TS-123 to C006-TS-126, C006-REQ-110 for C006-TS-127 to C006-TS-129, C006-REQ-106 for C006-TS-115, C006-REQ-108 for an existing test that the fix breaks).
     - **In each of the last three routes** restore the two files (`git restore --source=HEAD -- src/cli/commands.ts plugins/architect/scripts/sdd.mjs`), commit nothing, keep the test files uncommitted and set this task `blocked` with a reason naming the defect. Do not change the upgrade, the templates or the graph to make a case pass; whether the scope of ideation §5 is widened is P-01's decision (assumption D-001; C006-RISK-013).
  5. Commit by name `src/cli/commands.ts`, the bundle, the helper and the eight test files in one commit whose message starts with C006-T-010; the two files of C006-T-005 stay uncommitted. Then run `npm run build` once more and `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`: exit code 0. Report this task `done`; C006-T-005 is next.
- **Verification:**
  - `npm run build`
  - R10: `node scripts/test.mjs C006-TS-12` (the substring selects C006-TS-120 to C006-TS-129 and nothing else)
  - R9: `node scripts/test.mjs cap01/TS-125 cap01/TS-126 C005-TS-149 cli/frontend C006-TS-115 C006-TS-116` (the first two are the upgrade without overrides; C006-TS-115 and C006-TS-116 are read from the working tree)
  - R5: `node scripts/test.mjs C005-TS-114 C005-TS-115 C005-TS-117 C005-TS-118 C005-TS-119 cli/template.test unit/workspace/templates cap01/TS-125 cap01/TS-126`
  - `node scripts/test.mjs C005-TS-131`
  - `npm run typecheck` (exit code 0, before the commit)
  - after the commit: `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0
- **Done when:**
  - [ ] The commit message records the first-run counts of step 3; counts that differ from the table were reported to the conductor before the edit of step 4
  - [ ] Every Examples row of C006-TS-120 and C006-TS-123 to C006-TS-129 is a test case of its own, and all 98 cases of R10 and the two rows of C006-TS-116 pass on the rebuilt bundle
  - [ ] R9, R5 and C005-TS-131 pass with no existing test edited
  - [ ] The diff of `src/` is limited to `changeProfile` in `src/cli/commands.ts`
  - [ ] Source, helper, tests and bundle are in one commit, the two files of C006-T-005 are not in it, and the byte check exits 0
  - [ ] `npm run typecheck` exits 0 on the committed tree
- **Completed at:** 2026-11-23
- **Commit:** 8573cd7
- **Notes:** changeProfile passes the workspace .sdd folder; R10 98/98 (first run 55 fail, 43 pass as planned), R9, R5, C005-TS-131, typecheck and byte check pass

### C006-T-007 — R8 on the final implementation commit and DoD evidence
- **Status:** done
- **Milestone:** 4 — Close
- **Depends on:** C006-T-002, C006-T-003, C006-T-004, C006-T-005, C006-T-006, C006-T-009, C006-T-010
- **Implements:** C006-NFR-001
- **Satisfies AC:** C006-AC-101.1, C006-AC-102.1, C006-AC-103.1, C006-AC-104.1, C006-AC-105.1, C006-AC-106.1, C006-AC-107.1, C006-AC-108.1, C006-AC-109.1, C006-AC-110.1
- **Verified by:** C006-TS-101 (C006-TC-001), C006-TS-102 (C006-TC-002), C006-TS-103 (C006-TC-003), C006-TS-104 (C006-TC-004), C006-TS-105 (C006-TC-005), C006-TS-106 (C006-TC-006), C006-TS-107 (C006-TC-007), C006-TS-108 (C006-TC-008), C006-TS-109 (C006-TC-009), C006-TS-110 (C006-TC-010), C006-TS-111 (C006-TC-011), C006-TS-112 (C006-TC-012), C006-TS-113 (C006-TC-013), C006-TS-114 (C006-TC-014), C006-TS-115 (C006-TC-015), C006-TS-116 (C006-TC-016), C006-TS-117 (C006-TC-017), C006-TS-119 (C006-TC-018), C006-TS-120 (C006-TC-020), C006-TS-121 (C006-TC-021), C006-TS-122 (C006-TC-022), C006-TS-123 (C006-TC-023), C006-TS-124 (C006-TC-024), C006-TS-125 (C006-TC-025), C006-TS-126 (C006-TC-026), C006-TS-127 (C006-TC-027), C006-TS-128 (C006-TC-028), C006-TS-129 (C006-TC-029), C005-TS-111 (C006-TC-019)
- **Components:** C005-COMP-011
- **Risk refs:** C006-RISK-001, C006-RISK-002, C006-RISK-004, C006-RISK-015
- **Estimate:** S
- **Intent:** run the regression set R8 and the Method of C006-NFR-001 on the final implementation commit, and record the evidence of C006-DOD-001 to C006-DOD-005 and of the global DoD items in `docs/chg006-evidence.md`.
- **Targets:**
  - modify `docs/chg006-evidence.md` (created by C006-T-001 with the DOD-G-03 baseline): one entry per item C006-DOD-001 to C006-DOD-005 and DOD-G-01 to DOD-G-07; DOD-G-03 and DOD-G-06 are filled by C006-T-008
- **Preconditions:** C006-T-001 to C006-T-006, C006-T-009 and C006-T-010 done; D-001 closed by the conductor (Strategy rule 7) and no other open defect of CHG-006; at least 2 GB free on C: (C006-RISK-004); Node.js 22 on REF-WIN for the run of step 2 (C006-DOD-003).
- **Steps:**
  1. Note the head commit X: the commit of the last of C006-T-001 to C006-T-006, C006-T-009 and C006-T-010. X is the final implementation commit (Strategy rule 5). Check that `git status --porcelain -- src tests plugins scripts` shows no uncommitted file of CHG-006 (C006-RISK-015).
  2. In a clean checkout of X outside the repository folder (for example a `git worktree` in a temporary folder, removed afterwards), check that `node --version` prints a v22 version: on Node 20 the coverage step of `npm run check` is skipped and counts as passed (`scripts/check.mjs:52`), so C006-DOD-003 would have no figures. Run `npm ci`, then R8 in this order: `npm run build`; `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`; `npm run check`. Keep the outputs with the `node --version` line.
  3. If a step of R8 fails: keep its output and set this task `blocked` with a reason naming the step. Find the owning task, the CHG-006 task whose commit last changed the failing file (`git log -- <path>`, commits whose message starts with `C006-T-`). When the failure is a row of code that stays as it is, it is a departure from the spec: open a defect against the requirement (Strategy rule 2) and stop. Otherwise reopen the owning task with `sdd task set <T-ID> --status in-progress`, fix it in a new commit of that task (a fix under `src/` carries its rebuilt bundle in the same commit, followed by the byte check; Strategy rule 1), rerun its Verification, and report it `done` with the new commit. Then restart this task at step 1 with the new head as X. When there is no owning task, because no CHG-006 commit changed the failing file (the fault comes from another change's commit) or the failing step names no file (coverage below 85.00% lines or 75.00% branches, E-92): keep this task `blocked`, open a defect (`sdd defect add --ref C006-DOD-003 …` for the coverage figures; otherwise `--ref C006-DOD-001 …` naming the step, the file and the commit that `git log -1 -- <path>` prints), report the output to the conductor, and fix nothing in a CHG-006 commit. The conductor owns that defect and takes it to P-01, who decides between a fix by the change that owns the fault and a waiver of the DoD item (constitution, Global DoD); this task restarts at step 1 once the defect is closed.
  4. Write `docs/chg006-evidence.md`: C006-DOD-001 (test report of `npm run check`: every TS of C006-TS-101 to C006-TS-117 and C006-TS-119 to C006-TS-129 with its rows), C006-DOD-002 (the row `full`, G2 of C005-TS-111), C006-DOD-003 (coverage figures against 85.00% lines and 75.00% branches, E-92, with the Node version of the run), C006-DOD-004 (both outputs of step 2's build and comparison, with the exit code), C006-DOD-005 (body size of the interview-protocol skill on X), DOD-G-01 and DOD-G-02 (the same run), DOD-G-04 (a review record of the implementation against the contracts that `../10-spec/dod.md` names under DOD-G-04), DOD-G-05 (C006-DOD-003 to C006-DOD-005 and the no-network result of the run), DOD-G-07 (no open defect; D-001 closed, with its resolution, and C006-TS-116 and C006-TS-120 in the test report). DOD-G-03 stays for C006-T-008, since it applies to `.sdd/` after the change (`../10-spec/dod.md`).
  5. Check that no `sdd-*` folder of the run is left under `%TEMP%`; remove leftovers (C006-RISK-004).
  6. Commit only `docs/chg006-evidence.md`, in one commit whose message starts with C006-T-007 and names X. Report this task `done` with `--commit` X and a one-line note naming the evidence commit; X is the commit that C006-NFR-001 calls the commit the last task before the archive task reports.
- **Verification:**
  - in the clean checkout of X: `node --version` (v22), `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` (exit code 0), then `npm run check`
  - `node plugins/architect/scripts/sdd.mjs status`
- **Done when:**
  - [ ] `npm run check` passes on X after `npm run build`, and the byte comparison exits 0
  - [ ] The summary of that run prints `PASS` for the coverage step with line and branch figures, not `SKIP`, and the Node version is recorded
  - [ ] Every DoD item other than DOD-G-03 and DOD-G-06 has its evidence in `docs/chg006-evidence.md`
  - [ ] The evidence commit changes no file outside `docs/chg006-evidence.md`
  - [ ] No open defect of CHG-006, D-001 among the closed ones
- **Completed at:** 2026-11-23
- **Notes:** R8 run 2 exit 0 on X 93c78ab, Node v22.22.3, 10 PASS, 238 CHG-006 cases, coverage 95.82% lines and 83.39% branches, byte check 0; run 1 not valid by its environment; evidence commit 7c4fca4
- **Commit:** 93c78ab

### C006-T-008 — Archive CHG-006 into living specs
- **Status:** in-progress
- **Archive task:** true
- **Milestone:** 4 — Close
- **Depends on:** C006-T-007
- **Implements:** C006-REQ-101
- **Satisfies AC:** C006-AC-101.1
- **Verified by:** C006-TS-101 (C006-TC-001)
- **Components:** C005-COMP-007
- **Risk refs:** C006-RISK-004
- **Estimate:** S
- **Intent:** run `sdd archive 006`. This task carries the archive-task marker, so its own status does not block the archive (C005-REQ-112); its marker is the live case of the row "no wrapper" of C006-TS-101.
- **Targets:**
  - add `.sdd/_living/CAP-0-1-1-fixes.md` entries C006-REQ-101 to C006-REQ-110 with their acceptance (ADDED); modify `.sdd/_constitution/glossary.md` (the row "Archive-task marker", from `10-spec/40-domain/glossary-delta.md`); move `.sdd/006-0-1-1-interface-follow-ups/` to `.sdd/_archive/006-0-1-1-interface-follow-ups/`, all written by `sdd archive`
  - modify `docs/chg006-evidence.md`: DOD-G-03 and DOD-G-06 entries
  - commit before the archive: the uncommitted state of `.sdd/006-0-1-1-interface-follow-ups/` (report fields, generated files), so that an undo by git restores it (step 3)
- **Preconditions:** every other task `done`; no open defect (D-001 closed); the evidence file complete except DOD-G-03 and DOD-G-06.
- **Steps:**
  1. Set this task `in-progress`; it keeps that status in the archive, since a writing subcommand refuses an archived change (C005-REQ-117).
  2. Run `node plugins/architect/scripts/sdd.mjs stale check 006`; `20-plan` is approved.
  3. Run `node plugins/architect/scripts/sdd.mjs archive 006 --dry-run`; the preview lists no blocking task, the ten ADDED requirements C006-REQ-101 to C006-REQ-110 for `_living/CAP-0-1-1-fixes.md`, no replaced living entry and the one glossary row (DOD-G-06). P-01 confirms. Keep the list of paths that the preview's operations write: the archive path set of step 5, which includes `.sdd/registry.json`, `.sdd/SDD.md`, `.sdd/_living/CAP-0-1-1-fixes.md`, `.sdd/_constitution/glossary.md` and the change folder. Then commit every uncommitted file under `.sdd/006-0-1-1-interface-follow-ups/` (the report fields of C006-T-007 and of this task, the generated files) in one commit whose message starts with C006-T-008, and check that `git status --porcelain -- .sdd/006-0-1-1-interface-follow-ups .sdd/_living/CAP-0-1-1-fixes.md .sdd/_constitution/glossary.md` prints nothing. Tell the conductor that the archive starts: from here until the commit of step 6 or the undo of step 5, no gate commit of another change runs, because such a commit takes `.sdd/SDD.md` and `.sdd/registry.json` (constitution, Version control).
  4. Run `node plugins/architect/scripts/sdd.mjs archive 006`, then `node plugins/architect/scripts/sdd.mjs lint --json` and `node plugins/architect/scripts/sdd.mjs status`.
  5. DOD-G-03, read as P-01 answered Q-dod-01 (`20-plan/questions-log.md`, round 1, 2026-11-23: only the findings that CHG-006 brings in count). Compare the error-severity findings of step 4's lint with the baseline of C006-T-001 by code, path and ID; a finding absent from the baseline is new. List every new finding in the DOD-G-03 entry with its origin.
     - **Counts** (DOD-G-03 fails) when (1) its path is in the archive path set of step 3: the archive wrote it and it is not yet committed, so it is CHG-006's whatever `git log` prints; (2) its code is LINT-TASK-005, the rule that C006-REQ-101 changes; or (3) its path is outside that set and `git log -1 --format="%h %s" -- <path>` names a CHG-006 commit (message starting with `C006-` or `CHG-006:`).
     - **Does not count** otherwise: a path whose last commit belongs to another change is listed with that commit; a path outside the set that `git status --porcelain -- <path>` shows changed holds another change's uncommitted work, since step 3 committed all of CHG-006's state, and is listed as such. The lint names no change, so it skips the archived CHG-006 folder (C001-REQ-701); the archive moves that folder as step 3 committed it, with only the status in its `change.md` set to `archived`.
     - **On a failure**, undo the archive at once, before any other `sdd` command and any commit: (i) move `.sdd/_archive/006-0-1-1-interface-follow-ups/` back to `.sdd/006-0-1-1-interface-follow-ups/`; (ii) run `git restore --source=HEAD -- <path> …` with every path of the archive path set that exists at HEAD (the change folder, `.sdd/_living/CAP-0-1-1-fixes.md`, `.sdd/_constitution/glossary.md`, `.sdd/registry.json`, `.sdd/SDD.md`), which brings back the change folder as step 3 committed it (`change.md` status `active`, the report fields); (iii) run `node plugins/architect/scripts/sdd.mjs status --write` and `node plugins/architect/scripts/sdd.mjs trace 006 --write`, which rebuild the root files and the generated files from the current state; (iv) check that `.sdd/_archive/006-0-1-1-interface-follow-ups/` no longer exists, that `git diff --exit-code HEAD -- .sdd/006-0-1-1-interface-follow-ups .sdd/_living/CAP-0-1-1-fixes.md .sdd/_constitution/glossary.md` exits 0 and that `sdd status` lists CHG-006 as active. Keep the lint output and the comparison outside the repository. CHG-006 is active again, so the CLI accepts its writes (C005-REQ-117, C001-REQ-908): set this task `blocked` with a reason naming the finding, open `sdd defect add --ref C006-T-008 --summary "DOD-G-03: <code> <path> <ID>"` and report to the conductor. Commit nothing.
     - **P-01's choice** is recorded by the conductor in the resolution of that defect (`sdd defect close <D-id> --change 006 --resolution "<P-01's decision and date>"`) and quoted with the defect ID in the DOD-G-03 entry; the questions log of the approved `20-plan` is not edited outside a revision. A fix in CHG-006 follows Strategy rule 2 or the reopen route of C006-T-007 step 3, and this task restarts at step 1 after the defect is closed. A fix in a new change archives CHG-006 with DOD-G-03 unmet, a DoD waiver in substance: the conductor records it as a waiver, the resolution starting with "Waiver of DOD-G-03 by P-01" and naming the new change (the CLI records waivers only through `sdd gate approve --waive`, and G3 is approved by then); this task then restarts at step 1, and step 5 lists the finding as waived.
  6. Record the comparison in the DOD-G-03 entry and the archive output in the DOD-G-06 entry of `docs/chg006-evidence.md`; commit the archive and the evidence in one commit whose message starts with C006-T-008.
- **Verification:**
  - `node plugins/architect/scripts/sdd.mjs archive 006 --dry-run` exits 0 before step 4
  - `git status --porcelain -- .sdd/006-0-1-1-interface-follow-ups .sdd/_living/CAP-0-1-1-fixes.md .sdd/_constitution/glossary.md` prints nothing before step 4
  - `node plugins/architect/scripts/sdd.mjs lint --json` after the archive, compared with the DOD-G-03 baseline
  - `node plugins/architect/scripts/sdd.mjs status` lists CHG-006 as archived
- **Done when:**
  - [ ] `.sdd/_archive/006-0-1-1-interface-follow-ups/` exists and `_living/CAP-0-1-1-fixes.md` holds C006-REQ-101 to C006-REQ-110
  - [ ] The glossary row "Archive-task marker" names C006-REQ-101 and C006-REQ-102
  - [ ] DOD-G-03 has its evidence in `docs/chg006-evidence.md`: the post-archive lint compared with the baseline, every new finding listed with its origin, and no finding that counts by step 5 unless a waiver of P-01 is recorded by step 5
  - [ ] DOD-G-06 has its evidence in `docs/chg006-evidence.md`
  - [ ] No archive was left uncommitted in the working tree: the commit of step 6 holds it, or the undo of step 5 ran
- **Completed at:** —

## Test mapping
| TC | TS | Level | Location | Test data | Environment | Runs | Executor |
|---|---|---|---|---|---|---|---|
| C006-TC-001 | C006-TS-101 | integration | `tests/integration/chg006/C006-TS-101.test.ts` | 21 Examples rows, one case each; lite change 004 of `archiveCase()` (`tests/integration/chg005/archive-cases.ts`) over the lite form of `tests/integration/cap09/archive-fixture.ts`, unchanged: `C004-T-001` and `C004-T-002` at Status `done`, `C004-T-003` "Archive CHG-004 into living specs" at Status `todo`, the lines after its Status line replaced with the row's lines by `tests/integration/chg006/plan-lines.ts`; asserts exit code 0, `archivedExists()`, not `activeExists()`, `status("C004-T-003", true)` is `todo` | check (bundle) | C006-T-001; R8 in C006-T-007; live case of row "no wrapper" in C006-T-008 | implementer |
| C006-TC-002 | C006-TS-102 | integration | `tests/integration/chg006/C006-TS-102.test.ts` | 18 Examples rows, one case each; workspace of C006-TC-001 with the row's lines; ERR-CLI-009 naming `C004-T-003` asserted as in `tests/integration/chg005/C005-TS-140.test.ts:15-17`, `activeExists()` and not `archivedExists()` | check (bundle) | C006-T-001; R8 | implementer |
| C006-TC-003 | C006-TS-103 | integration | `tests/integration/chg006/C006-TS-103.test.ts` | 21 Examples rows, one case each; `change002()` and `lint()` of `tests/integration/chg005/lint-fixture.ts`, turned lite by `plan-lines.ts` (pattern of `C005-TS-144.test.ts:34-49`): `C002-T-003` holds `- **Archive task:** true`, `C002-T-005` is its heading line and the row's lines; findings filtered by code `LINT-TASK-005`; one error-severity finding naming both tasks, `lint()` exit code 1 | check (in process) | C006-T-001; R8 | implementer |
| C006-TC-004 | C006-TS-104 | integration | `tests/integration/chg006/C006-TS-104.test.ts` | 18 Examples rows, one case each; workspace of C006-TC-003 with the row's lines; no finding of code `LINT-TASK-005` | check (in process) | C006-T-001; R8 | implementer |
| C006-TC-005 | C006-TS-105 | integration | `tests/integration/chg006/C006-TS-105.test.ts` | 3 Examples rows (`true`, `True`, `TRUE`); full change 004 of `archiveCase()` (the scenario's 003 restated as 004, as `archive-cases.ts` states): task files `C004-T-001`, `C004-T-002` at `done`, `C004-T-003` at `todo` with the frontmatter line `archive_task: <value>` written through the marker-value parameter of `archive-fixture.ts` (C006-T-002) | check (bundle) | C006-T-002; R8 | implementer |
| C006-TC-006 | C006-TS-106 | integration | `tests/integration/chg006/C006-TS-106.test.ts` | 7 Examples rows (`false`, `"true"`, `'true'`, `yes`, `tRUE`, `1`, no value: the line `archive_task:` alone); workspace of C006-TC-005; ERR-CLI-009 naming `C004-T-003`, change folder still active | check (bundle) | C006-T-002; R8 | implementer |
| C006-TC-007 | C006-TS-107 | integration | `tests/integration/chg006/C006-TS-107.test.ts` | 7 Examples rows (the values of C006-TC-006); full `change002()` and `lint()`: `C002-T-003` with `archive_task: true`, `C002-T-005` with the row's line inserted before its closing `---` (pattern of `C005-TS-144.test.ts:20-32`); no finding of code `LINT-TASK-005` | check (in process) | C006-T-002; R8 | implementer |
| C006-TC-008 | C006-TS-108 | integration | `tests/integration/chg006/C006-TS-108.test.ts` | 5 Examples rows (tail × ending); lite change 004 of `liteChange()` (`tests/integration/chg005/lite-fixture.ts`) whose plan is rewritten by `tests/integration/chg006/plan-approval.ts`: `litePlan()` up to the heading of `C004-T-002`, the scenario's four section lines, the row's tail, with or without a final line feed, and the `20-plan` approval of that text; then `sdd task set C004-T-002 --status done --commit a1b2c3d`, `sdd hash 004 20-plan` against `approvedHash()`, `sdd stale check 004` | check (bundle) | C006-T-003 (first of its four); R8 | implementer |
| C006-TC-009 | C006-TS-109 | integration | `tests/integration/chg006/C006-TS-109.test.ts` | 5 Examples rows; rows 1 to 4: the plan of C006-TC-008 ending with `  - [ ] CSV rows written` and no line terminator; row 5: a plan ending with `## Risks` and `No CSV risk found.` and no line terminator; each approved by `plan-approval.ts`, then the row's lines appended, each after a line feed, the last one without; `sdd hash 004 20-plan` against `approvedHash()` | check (bundle) | C006-T-003; R8 | implementer |
| C006-TC-010 | C006-TS-110 | integration | `tests/integration/chg006/C006-TS-110.test.ts` | 9 Examples rows; lite change 004 of `liteChange()` with `placementCase(…, "mapping")` of `tests/integration/chg005/report-placement.ts` (`C004-T-001` followed by `## Test mapping`), approved by `plan-approval.ts`; the row's line inserted directly before `## Test mapping`; `sdd hash 004 20-plan` against `approvedHash()` | check (bundle) | C006-T-003; R8 | implementer |
| C006-TC-011 | C006-TS-111 | integration | `tests/integration/chg006/C006-TS-111.test.ts` | one case; workspace of C006-TC-010 with `* **Status:** done` inserted; `sdd stale check 004` output and `phaseStatus()` of `lite-fixture.ts` reading `change.md`, as `C005-TS-170.test.ts` | check (bundle) | C006-T-003; R8 | implementer |
| C006-TC-012 | C006-TS-112 | integration | `tests/integration/chg006/C006-TS-112.test.ts` | 8 Examples rows (commands); `liteChange()`, then `.sdd/004-x` copied with `cpSync` to `.sdd/004-csv-export` and `.sdd/004-csv-import` and removed; no `sdd status --write` after the copy; exit code 2 and the `^ERR-CLI-002` assertion of `C005-TS-148.test.ts:12` | check (bundle) | C006-T-004; R8 | implementer |
| C006-TC-013 | C006-TS-113 | integration | `tests/integration/chg006/C006-TS-113.test.ts` | 8 Examples rows (commands); as C006-TC-012 with both copies under `.sdd/_archive/` and no `.sdd/004-*` | check (bundle) | C006-T-004; R8 | implementer |
| C006-TC-014 | C006-TS-114 | integration | `tests/integration/chg006/C006-TS-114.test.ts` | one case; `.sdd/004-csv-export` from `liteChange()`, H from `sdd hash 004 10-spec`, then copies `.sdd/_archive/004-old-export` and `.sdd/_archive/004-old-import`; exit code 0, standard output H, no `ERR-CLI-002` | check (bundle) | C006-T-004; R8 | implementer |
| C006-TC-015 | C006-TS-115 | integration | `tests/integration/chg006/C006-TS-115.test.ts` | 3 Examples rows (profile × line); `makeWorkspace` of `tests/integration/cli/helpers.ts` and `sdd init`; V from `sdd --version`; override `.sdd/_templates/<profile>/change.md`, a copy of `plugins/architect/templates/<profile>/change.md` with the row's line after its title line, written by a copy of `put()` of `tests/integration/cli/template.test.ts:21`; the line of the row, and no `{{VERSION}}`, in the `change.md` of `createdChange()` (`tests/integration/chg005/handoff-section.ts`) | check (bundle) | R9 in C006-T-010, from the working tree; C006-T-005, on the committed bundle of C006-T-010; R8 in C006-T-007 | implementer |
| C006-TC-016 | C006-TS-116 | integration | `tests/integration/chg006/C006-TS-116.test.ts` | 2 Examples rows (edit); `change new "Export to CSV" --profile lite --kind brownfield`, the line `CSV export context.` in the Context section of `10-spec/spec.md`, the override `.sdd/_templates/full/10-spec/10-context/problem-and-goals.md` copied from the shipped file with the row's edit, then `sdd change profile 001 full` (as `tests/integration/cap01/TS-125.test.ts:60-73`); V from `sdd --version`; the result of the row, and no `{{VERSION}}`, in the written `10-spec/10-context/problem-and-goals.md` | check (bundle) | C006-T-010, from the working tree: step 3 before the fix (both rows fail) and step 4 and R9 after it; C006-T-005, on the committed bundle of C006-T-010; R8 in C006-T-007 | implementer |
| C006-TC-017 | C006-TS-117 | integration | `tests/integration/chg006/C006-TS-117.test.ts` | one case; `plugins/architect/skills/interview-protocol/SKILL.md` read through `repoRoot()` of `tests/helpers.ts` and split into lines (style of `tests/integration/chg005/plugin-text.ts:34-45`); the scenario's three line assertions | check (static text) | C006-T-006; R8 | implementer |
| C006-TC-018 | C006-TS-119 | integration | `tests/integration/chg006/C006-TS-119.test.ts` | 2 Examples rows (`archive_task: true`, `archive_task: TRUE`); workspace of C006-TC-007; one error-severity `LINT-TASK-005` finding naming `C002-T-003` and `C002-T-005`, `lint()` exit code 1 | check (in process) | C006-T-002; R8 | implementer |
| C006-TC-019 | C005-TS-111 | integration | `tests/integration/chg005/C005-TS-111.test.ts` | the added `ROWS` entry `["full", "G2", "20-plan"]`: change 003 of `prePhaseChange("full", "G2")` and the log `prePhaseLog("20-plan", "G2")` of `tests/integration/chg005/prephase-fixture.ts`; lint findings equal with and without the log, `sdd stale check 003` reports no stale phase | check (in process; stale check through the bundle) | C006-T-006 and R6; R8 | implementer |
| C006-TC-020 | C006-TS-120 | integration | `tests/integration/chg006/C006-TS-120.test.ts` | 15 Examples rows, one case each; lite change 001 "Export to CSV" of the builder of `tests/integration/chg006/upgrade-fixture.ts` (C006-T-009), its scaffold kept apart from the added line `CSV export plan.` between the title line of `20-plan/plan.md` and `## Strategy` (H19); override `.sdd/_templates/full/<path>` written by the helper: the shipped template with the line `house_style: csv` before the closing fence and the title line `# House title`; the three capability rows keep the folder name `CAP-{{NN}}-{{SLUG}}` in `<path>` (H16); in row 15 the override lies in `.sdd/_templates/full/house-context/` and `.sdd/_templates/full/10-spec/10-context` is a junction to that folder (H15); `sdd change profile 001 full`: exit code 0, then both lines through the helper's reader of the written file | check (bundle) | C006-T-010, steps 3 (before the fix) and 4 (R10); R8 in C006-T-007 | implementer |
| C006-TC-021 | C006-TS-121 | integration | `tests/integration/chg006/C006-TS-121.test.ts` | 27 Examples rows, one case and one workspace each; change of C006-TC-020; rows 1 to 13: only the override of `20-plan/10-strategy.md` of C006-TC-020, rows 14 to 27: no file under `.sdd/_templates/`; exit code 0, then in the one file of the row its `artifact:` line, no line `house_style: csv` and the title end, through the reader of `upgrade-fixture.ts` | check (bundle) | C006-T-009, on the unchanged bundle; R10 in C006-T-010; R8 in C006-T-007 | implementer |
| C006-TC-022 | C006-TS-122 | integration | `tests/integration/chg006/C006-TS-122.test.ts` | 4 Examples rows, one case each; lite change 001 of the builder of `upgrade-fixture.ts`; house template of the four lines of the scenario, written by the helper at the place of the row: row 1 under `.sdd/_templates/lite/`; row 2 a folder without a file at the override path; row 3 a junction at `.sdd/_templates/full/10-spec/10-context` to a folder inside the temporary root and outside `.sdd/_templates/full/` (H15); row 4 under the folder name `CAP-01-export-to-csv` (H16). Before the run, rows 1, 3 and 4 assert that the house template can be read at its place (row 3: through the junction) and row 2 that the path is a folder; exit code 0, then the `artifact:` line, no line `house_style: csv` and the title end | check (bundle) | C006-T-009, on the unchanged bundle; R10 in C006-T-010; R8 in C006-T-007 | implementer |
| C006-TC-023 | C006-TS-123 | integration | `tests/integration/chg006/C006-TS-123.test.ts` | 11 Examples rows, one case each; lite change 001 of the builder of `upgrade-fixture.ts`, the frontmatter line `status: draft` of the row's lite file (`10-spec/spec.md`, `10-spec/dod.md` or `20-plan/plan.md`) replaced or removed by the helper's line edit (H21: plain, quoted, empty, no line, the number 3); rows 1 to 10: override of the row's file, the shipped template with the row's text in place of its line `status: draft`; row 11: no file under `.sdd/_templates/`; exit code 0, then the frontmatter lines that begin with `status:`, compared as a list | check (bundle) | C006-T-010, steps 3 and 4 (R10); R8 in C006-T-007 | implementer |
| C006-TC-024 | C006-TS-124 | integration | `tests/integration/chg006/C006-TS-124.test.ts` | 13 Examples rows, one case each; lite change 001 of the builder of `upgrade-fixture.ts` with `status: in-review` and the one Context line `CSV export context.` in `10-spec/spec.md`; override `.sdd/_templates/full/10-spec/10-context/problem-and-goals.md` written from the row's lines and ending (LF; row 6 an empty file; row 12 CRLF; row 13 after a byte order mark, written as an escape; H17); exit code 0, then the non-blank lines of the written file, split on line feeds only so that a carriage return or a byte order mark left in it fails the row, compared as a list | check (bundle) | C006-T-010, steps 3 and 4 (R10); R8 in C006-T-007 | implementer |
| C006-TC-025 | C006-TS-125 | integration | `tests/integration/chg006/C006-TS-125.test.ts` | 3 Examples rows, one case each; lite change 001 of the builder of `upgrade-fixture.ts` whose Context section in `10-spec/spec.md` is the scenario's eight lines, the fourth one empty; row 2 writes that whole file, and no other lite file, with CRLF (H17); rows 1 and 2: override of the five lines of the row at `.sdd/_templates/full/10-spec/10-context/problem-and-goals.md`, row 3: no file under `.sdd/_templates/`; exit code 0, then the written file, split on line feeds only: its last eight lines before the blank lines at its end are the eight lines, `{{VERSION}}` unreplaced, and its first title line is the row's | check (bundle) | C006-T-010, steps 3 and 4 (R10); R8 in C006-T-007 | implementer |
| C006-TC-026 | C006-TS-126 | integration | `tests/integration/chg006/C006-TS-126.test.ts` | one case; lite change 001 of the builder of `upgrade-fixture.ts`, the sections `## Glossary` and `## Appendix` with their lines appended to `10-spec/spec.md`; override `.sdd/_templates/full/10-spec/00-index.md` of the scenario's six lines; exit code 0, then in the written `10-spec/00-index.md` each of the scenario's six lines exactly once and in that order, and no line `House body text.` | check (bundle) | C006-T-010, steps 3 and 4 (R10); R8 in C006-T-007 | implementer |
| C006-TC-027 | C006-TS-127 | integration | `tests/integration/chg006/C006-TS-127.test.ts` | 13 Examples rows, one case each; lite change 001 of the builder of `upgrade-fixture.ts` whose Context section in `10-spec/spec.md` is exactly the scenario's five lines (backticks, double quotes and fence lines included); `10-spec/80-traceability.md` and `10-spec/30-nfr/nfr.md` (its folder made first) written with LF and a final line feed; override of the row: the shipped template with a title line, a frontmatter line before the closing fence, or its line that begins with `id:`, the `stories.md` and `requirements.md` rows under `CAP-{{NN}}-{{SLUG}}` (H16); snapshot of the files of `.sdd/001-export-to-csv/` right before the run, without folders (H18; pattern: `snapshot()` of `tests/integration/chg005/archived-fixture.ts:55`); exit code 3, standard error begins with `ERR-CLI-016` and contains the ID of the row (row 5: one of its two), then the same file list with the same lines | check (bundle) | C006-T-010, steps 3 and 4 (R10); R8 in C006-T-007 | implementer |
| C006-TC-028 | C006-TS-128 | integration | `tests/integration/chg006/C006-TS-128.test.ts` | 10 Examples rows, one case each; lite change 001 of the builder of `upgrade-fixture.ts` with the one Context line of the scenario in `10-spec/spec.md`; the scaffold's IDs are read, not written: the case asserts before the run that the change folder holds neither of the two new IDs of the scenario; override `.sdd/_templates/full/10-spec/10-context/problem-and-goals.md`, the shipped template with the row's edit (title line, frontmatter line, `id:` line, or a line added at its end); exit code 0, then the line or lines of the row in the written file, whole lines, or for row 7 the absence of the ID | check (bundle) | C006-T-010, steps 3 and 4 (R10); R8 in C006-T-007 | implementer |
| C006-TC-029 | C006-TS-129 | integration | `tests/integration/chg006/C006-TS-129.test.ts` | one case, two runs of the command in one workspace (H20); workspace and override of row 1 of C006-TC-027; first run: exit code 3 and `ERR-CLI-016`, asserted as the Given; then the title line of the override rewritten to `# House title`; second run: exit code 0, the line `# House title` in the written `10-spec/10-context/problem-and-goals.md`, and `profile` is `full` in `change.md` (`splitFrontmatter`, as `tests/integration/cap01/TS-125.test.ts:89`) | check (bundle) | C006-T-010, steps 3 and 4 (R10); R8 in C006-T-007 | implementer |
<!-- Guidance: one row per test case, defining every TC that a task lists under Verified by; Level is unit, integration, e2e, eval or manual. -->

Environment **check**: Node.js 20 or later on REF-WIN for `node:test` through `node scripts/test.mjs <substring>` in
the task that writes the case; Node.js 22 for `npm run check` in R8 (C006-T-007), because on Node 20 its coverage step
is skipped and counts as passed (`scripts/check.mjs:52`), which leaves C006-DOD-003 without figures. Each case builds its workspace in a temporary folder
(`sdd-cli-*` or `sdd-c005-lint-*`) inside its `try` block, removes it in `finally` and opens no network connection; at
least 2 GB free on C: before a run (C006-RISK-004). "Bundle": the case spawns `plugins/architect/scripts/sdd.mjs`
through `runBundled()` of `tests/integration/cli/helpers.ts`, and the runner does not rebuild it, so `npm run build`
comes first after any `src/` change; "in process": the case runs `src/` through `runInProcess()`. Groups run one after
another, never in parallel. In all, 239 cases, counted by reading the Examples tables: the 140 Examples rows and single
scenarios of C006-TS-101 to C006-TS-117 and C006-TS-119, the 98 of C006-TS-120 to C006-TS-129, and the added row of
C005-TS-111. Each case of C006-TC-020 to C006-TC-029 builds its own workspace, rows that share a state included (Strategy
rule 4), and spawns the bundle three times (`init`, `change new`, `change profile`), C006-TC-029 four times: 295 processes
by that count, not timed (H14). Folder links are junctions, which need no privilege on Windows (H15).

Test data notes: the scenarios of C006-TS-105 and C006-TS-106 name change 003 and are run on change 004 with its IDs,
as for C005-TS-134 to C005-TS-140. The `20-plan` approval that C006-TS-108 states as a `sdd gate approve` run is
recorded by `plan-approval.ts` with `phaseHash` of `src/` and `recordApproval`, as `liteChange()` does; after
`npm run build` the bundle computes the same hash (C006-NFR-001), and the step under test, the hash and the stale check
run through the bundle. C006-TC-019 names C005-TS-111 because the case is the row that C006-DOD-002 adds to that
scenario's test.

Upgrade cases (C006-TC-020 to C006-TC-029): the fixture facts are H14 to H21 of `evidence/impact.md`, and the helper is
the one that C006-T-009 writes and C006-T-010 completes; the change number 001 and the folder `001-export-to-csv` are
those of the scenarios. Every fixture file has LF line endings and no byte order mark except in row 12 and row 13 of
C006-TC-024 and row 2 of C006-TC-025. First run on the code without the fix, by scenario: `evidence/impact.md` § "What
fails first on the current code, per scenario"; its totals, 55 of the 98 cases failing and 43 passing (the 31 of
C006-TC-021 and C006-TC-022 among the passing ones), are read from the code, not run, and so is the pass of every row
after the fix. Of the two version-key cases the result before the fix was run: C006-TC-015 passes 3 of 3 and C006-TC-016
fails 2 of 2 (Notes of C006-T-005). C006-T-005 commits both files after C006-T-010, so until then C006-T-010 runs them
from the working tree.

## Risks
| ID | Risk | Likelihood | Impact | Mitigation | Trigger | Owner | Refs |
|---|---|---|---|---|---|---|---|
| C006-RISK-001 | The bundle is out of step with `src/`: the change of `liteMarked` or of `changeProfile` is committed without the rebuilt bundle, spawning tests run before the build (archive rows fail or pass on old code while lint rows run `src/`, and all rows of C006-TS-116 and C006-TS-120 to C006-TS-129 run old code), or a coverage run stopped mid-way leaves a source-mapped bundle in the tree (H1, H2, H13; C005-RISK-002 pattern; ideation §9 row 2) | medium | high | C006-T-001 and C006-T-010 build before any test run and commit source, tests and bundle in one commit, then run the byte check; never commit a bundle after an interrupted `npm run check` without `npm run build`; C006-T-007 runs R8 in a clean checkout (C006-NFR-001) | `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 1 after `npm run build` | implementer | C006-T-001, C006-T-010, C006-T-007, C005-COMP-011 |
| C006-RISK-002 | A merge or rebase with CHG-003, CHG-004 or CHG-007, which may change `src/` too, conflicts in the bundle or in `src/cli/commands.ts`, the file with the most commits among those the upgrade can change (H3, H22) | medium | medium | Resolve a conflict in `plugins/architect/scripts/sdd.mjs` by `npm run build` on the merged source, never by merging text; a conflict in `commands.ts` keeps the folder that `changeProfile` passes (Strategy rule 6); rerun the byte check, R9, R10 and R8 | git reports a conflict in the bundle or in `src/cli/commands.ts` | implementer | C006-T-001, C006-T-010, C006-T-007, C005-COMP-004 |
| C006-RISK-003 | The marker-value parameter changes what the archive fixture writes for its 18 importers, the 17 test files of R1 and the helper `tests/integration/chg005/archive-cases.ts` (H5) | low | medium | C006-T-002: optional parameter; without it the fixture writes `- **Archive task:** true` and `archive_task: true` byte for byte; R1 runs after the edit | an R1 file fails after the fixture edit | implementer | C006-T-002 |
| C006-RISK-004 | About 239 temporary workspaces per run, and about 300 further bundle processes for the 98 new upgrade cases, and builders that throw before the test's `try`, leave folders under `%TEMP%`, fill C: and lengthen the test run (H7, H14; P-01's incident of 2026-10-22) | medium | medium | Builders inside `try` with cleanup in `finally`, the builder of the upgrade helper included; at least 2 GB free before long runs; C006-T-007 removes leftover `sdd-*` folders after R8 | free space on C: below 2 GB, or `sdd-cli-*` or `sdd-c005-lint-*` folders left after a run | implementer | C006-T-001, C006-T-002, C006-T-003, C006-T-004, C006-T-005, C006-T-006, C006-T-009, C006-T-010, C006-T-007, C006-T-008 |
| C006-RISK-005 | The assumption Q-hashlf-01 of ideation §10 fails: after `sdd task set` at the end of a plan without a final line terminator, the approval hash changes | low | medium | C006-T-003 runs C006-TS-108 first; on failure a defect against C006-REQ-103, the task `blocked`, no edit of `src/gate/hash.ts` (ideation §4.2 item 2); P-01 reopens Q-hashlf-01 with the result | a no-terminator row of C006-TS-108 fails on `sdd hash` or `sdd stale check` | implementer, then conductor | C006-T-003, C005-COMP-009 |
| C006-RISK-006 | A rewritten plan is compared with the approval of the default plan of `liteChange()` (H4), so the hash rows fail for the fixture, not for the code | medium | low | C006-T-003: `plan-approval.ts` records the approval of each rewritten plan before the step under test | an "equal to" row of C006-TS-109 or C006-TS-110 fails | implementer | C006-T-003 |
| C006-RISK-007 | Lint rows on the copied full fixture run with a stale registry after the lite rewrite (H9), so findings of other codes appear | medium | low | C006-T-001 and C006-T-002 filter findings by code `LINT-TASK-005`, as `C005-TS-144` does | a lint row fails on a finding of another code | implementer | C006-T-001, C006-T-002 |
| C006-RISK-008 | With two folders of one number, a registry rebuild or a registry read before the lookup behaves in a way not yet run (H10, E-101), so a row fails for another reason than rule L4 | low | medium | C006-T-004 copies the folders after the workspace is built and runs no `sdd status --write`; a row ending with another code or error is recorded and becomes a defect against C006-REQ-105, with the assertion kept | a row of C006-TS-112 or C006-TS-113 exits with a code other than 2 or another error | implementer | C006-T-004, C005-COMP-004 |
| C006-RISK-009 | A test of code that stays as it is (C006-REQ-102, C006-REQ-104 to C006-REQ-106, C006-REQ-108 in the rows without an override, C005-REQ-126) fails, so the code departs from the spec, and the scope allows no `src/` change other than `liteMarked` and the upgrade's override folder (ideation §5) | low | medium | The task opens a defect against the requirement and is set `blocked`; the conductor takes it to P-01 for a spec revision or a new change | a row of C006-TS-105 to C006-TS-107, C006-TS-110 to C006-TS-116, C006-TS-119, C006-TS-121, C006-TS-122 or the added row of C005-TS-111 fails on the committed bundle | implementer, then conductor | C006-T-002, C006-T-003, C006-T-004, C006-T-005, C006-T-006, C006-T-009, C006-T-010 |
| C006-RISK-010 | The skill edit moves a pinned line, or the rebuilt bundle gains a plugin-path form that C005-TS-131 rejects (H11, H12) | low | low | C006-T-006 changes line 89 in place; C006-T-001 and C006-T-010 add no path string and run C005-TS-131; R7 in C006-T-006 | an R7 test or C005-TS-131 fails | implementer | C006-T-001, C006-T-006, C006-T-010, C005-COMP-002 |
| C006-RISK-011 | The rule of C006-REQ-101 unmarks a value that 0.1.1 counts as marked (a stray `*` or backtick) in a plan outside this repository (ideation §9 row 1, §10 row 3) | low | low | Fail safe: the task then blocks its own archive (C005-IF-002 item 3); C006-T-001 covers such values in C006-TS-102 and C006-TS-104; accepted at G1 (ideation §9) | after the next release, an archive refused with ERR-CLI-009 that names an archive task | P-01 | C006-T-001 |
| C006-RISK-012 | Installed 0.1.1 CLIs keep the old marker rule until the next release (ideation §9 row 4) | high | low | Accepted by P-01 (Q-release-01): the rule ships with CHG-003 or CHG-004, and the departure is fail safe | a user reports a stray-marker or underscore value read the old way | P-01 | C006-T-001 |
| C006-RISK-013 | The assumption D-001 of ideation §10 fails: with the override folder supplied, C006-TS-116 or a row of C006-REQ-109 or C006-REQ-110 that rests on code read but not run still fails (`evidence/impact.md`, "Rows whose pass after the fix rests on code read, not run"), or an upgrade without overrides writes other files than today, so the fix is larger than ideation §5 allows | low | high | C006-T-009 pins the no-override files before the fix; C006-T-010 runs every row before its commit and, on a row that still fails after its own edit, build and fixture are checked, restores the source and the bundle, opens a defect (none for an override that is not taken: D-001 stays open) and is set `blocked` (step 4); P-01 reopens the scope question (ideation §10) | a row of R10 or C006-TS-116 fails in step 4 of C006-T-010, or a row of C006-TS-121 or C006-TS-122 fails after it | implementer, then conductor | C006-T-005, C006-T-009, C006-T-010, C005-COMP-005 |
| C006-RISK-014 | A fixture of the upgrade scenarios differs from its row, so the row passes or fails for another reason: a link that Windows does not make, an override under the folder name of the change instead of the template's, a CRLF or byte order mark that the writer drops, a snapshot that lists folders, a lite plan rewritten from scratch (H15 to H21) | medium | medium | One helper, built and read against H14 to H21 in C006-T-009; a failing row is compared with the scenario text before it is called a departure; first-run counts of C006-T-010 compared with the table of `evidence/impact.md`, a difference recorded and reported before the fix (C006-T-010, step 3) | the first-run counts of C006-T-010 differ from 55 failing and 43 passing rows | implementer | C006-T-009, C006-T-010 |
| C006-RISK-015 | Until C006-T-010 is committed, C006-TS-116, and during its steps 2 to 4 the new files too, fail in the working tree: `npm run check` of another change run there is red, and a commit with all files would take the two uncommitted files of C006-T-005; `git clean`, `git stash -u` or a separate worktree loses those two files, which C006-T-010 runs | medium | low | C006-T-009, C006-T-010 and C006-T-005 follow each other without another task; each commit names its files; a missing file is written again before C006-T-010 starts (its preconditions); C006-T-007 runs R8 in a clean checkout of X and checks that no CHG-006 file is left uncommitted | a commit of another task holds `C006-TS-115.test.ts` or `C006-TS-116.test.ts`, or a check run outside CHG-006 fails on C006-TS-116 | implementer, conductor | C006-T-005, C006-T-009, C006-T-010, C006-T-007 |
| C006-RISK-016 | Overrides now show at the upgrade: one that brings or takes away an ID is refused with ERR-CLI-016 "Internal error", one without frontmatter, title or `status:` line gives a file without them, and one with `{{DATE}}`, `{{KIND}}`, `{{TITLE}}` or `{{NAME}}` renders an empty or slug value; an override of `stories.md` with another `id` or none can leave the capability undefined, and an `id` that is already defined gives a duplicate, which the next lint reports as TR-12 and TR-13 errors that block the next gate until the file is corrected; installed 0.1.1 CLIs ignore overrides until the next release (ideation §9 rows 5 to 8, at the highest likelihood and impact among them: high in row 8, medium in the exception of row 5) | high | medium | Accepted by P-01 at G1 (ideation §9): on a refusal the files are restored and the detail names an ID (C006-REQ-110, C006-TS-127, C006-TS-129); the parts taken are stated by C006-REQ-109; the moved text stays intact (C006-TS-125); the notes of the next release name the change, and the conductor carries that note (Rollout) | after the next release, a user reports a refused upgrade, a file without the parts of a template, or a TR-12 or TR-13 finding after an upgrade with an override | P-01 | C006-T-010 |
