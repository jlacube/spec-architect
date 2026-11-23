---
artifact: critic-report
change: CHG-006
phase: 20-plan
reviewed_ids: [C006-T-001, C006-T-002, C006-T-003, C006-T-004, C006-T-005, C006-T-006, C006-T-007, C006-T-008, C006-REQ-101, C006-NFR-001, C006-TS-101, C006-TS-102, C006-TS-103, C006-TS-104, C006-TS-117, C006-TC-019, C006-DOD-001, C006-DOD-003, C006-DOD-004, DOD-G-02, DOD-G-03, DOD-G-06, DOD-G-07, C006-RISK-001, C006-RISK-003, C006-RISK-004, C006-RISK-009]
---
# Critic report — CHG-006 20-plan

**Focused re-review (step 7, 2026-11-23).** This pass reviews the fixes for CR-19 … CR-25 and everything they touched:
Strategy rules 1, 4 and 5; Verification and Done when of C006-T-001 … C006-T-006; the preconditions and steps 2-3 of
C006-T-007; steps 4-6 of C006-T-008; the Test mapping environment and total; C006-RISK-003 and C006-RISK-004; the
hand-off (Rules, reading order item 6, Reporting protocol, Definition of change done); and `evidence/impact.md` (H5, H7,
order paragraph). The first-review text of CR-19 … CR-25 is kept below, and each Status gives the re-review result. New
findings start at CR-26. The `reviewed_ids` list holds the reviewed set.

I re-ran these myself. `sdd lint 006 --phase 20-plan --json`: 0 errors, 0 warnings, 0 info, now with the plan rules
running. `change.md:11` reads "  20-plan: { status: draft, approved_hash: null, approved_at: null, approved_by: null }", so
`planStarted` is true (`src/lint/spec-facts.ts:76`). `sdd trace 006`: TR-01 … TR-05 at 100 %, TR-06 7/7, TR-07 8/8,
TR-08 18/18, "TR-11 Task DAG acyclic, dependencies resolve: yes", and 3 open items (the ideation §10 markers).
`sdd lint --quiet` on the workspace: 26 error findings, 13 in each of `.sdd/003-opencode-release/10-spec/spec.md` and
`.sdd/004-cost-and-token-efficiency/10-spec/spec.md`. The LINT-REG-001 finding quoted in CR-21 is gone. To judge the new
rules I read `src/archive/apply.ts`, `src/archive/plan.ts:399-407`, `src/lint/engine.ts`, `scripts/check.mjs`,
`scripts/check/coverage.mjs` and `package.json`, plus the living entries C005-REQ-112, C005-REQ-117, C001-REQ-701 and
C001-REQ-908.

*First review (kept for reference).* Step 7 review of the lite plan (`20-plan/plan.md`, `20-plan/handoff.md`,
`20-plan/evidence/impact.md`) against the approved spec (`10-spec/spec.md`, `10-spec/dod.md`, G2 2026-11-23), ideation
§4.2 and §5, the constitution and the accepted lite plan form of CHG-005
(`.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md`). Repository code and fixtures were read only to confirm claims; the
list of files is in the section "Checked, not findings (first review)". Finding IDs continue after the spec report's
CR-18, as CHG-005 did.

## Summary
Open findings after the re-review:

| blocker | major | minor |
|---|---|---|
| 1 | 0 | 5 |

| Prior finding | Severity | Re-review status |
|---|---|---|
| CR-19 | major | resolved; a residual gap in the new route is CR-30 |
| CR-20 | minor | resolved |
| CR-21 | minor | resolved; the two rules added with the fix raise CR-26, CR-27, CR-28 and CR-31 |
| CR-22 | minor | resolved |
| CR-23 | minor | resolved; the rewritten paragraph raises CR-29 |
| CR-24 | minor | resolved |
| CR-25 | minor | resolved |

## Findings

### CR-19 — No task before C006-T-007 runs the type check, so a strict-mode error in `liteMarked` or in a new test file first fails in R8, after six tasks are `done`; C006-T-007 has no route for a failed R8
- **Severity:** major
- **Refs:** C006-T-001, C006-T-002, C006-T-003, C006-T-004, C006-T-005, C006-T-006, C006-T-007, C006-DOD-001
- **Evidence:** (first review) T-001 verified with test runs only, "  - `npm run build`" / "  - `node scripts/test.mjs C006-TS-101 C006-TS-102 C006-TS-103 C006-TS-104`", and the same in every task. "// Transpiles tests/**/*.test.ts with esbuild into build/tests/ and runs them with `node --test`" — `scripts/test.mjs:1`; ""include": ["src/**/*.ts", "tests/**/*.ts", "scripts/generate/**/*.ts", "scripts/release/**/*.ts"]" — `tsconfig.json:20`; "typecheck: { title: "typecheck (tsc)", …" — `scripts/check.mjs:26`. T-007 had no branch for a failure.
- **Why it matters:** a strict-mode error passed every per-task run and first failed in the clean checkout of C006-T-007, when C006-T-001 … C006-T-006 were already `done`, and C006-T-007 gave no instruction for that case.
- **Suggested fix:** add `npm run typecheck` before the commit of C006-T-001 … C006-T-006, and a failed-R8 route to C006-T-007.
- **Status:** resolved (re-review). `npm run typecheck` is `"typecheck": "tsc -p tsconfig.json --noEmit",` (`package.json:13`), the same command as the check step. It now runs before the commit in the Steps, Verification and Done when of every task: C006-T-001 `20-plan/plan.md:143`, `:151`, `:157`; C006-T-002 `:180`, `:185`, `:189`; C006-T-003 `:212`, `:217`, `:221`; C006-T-004 `:243`, `:248`, `:253`; C006-T-005 `:273`, `:278`, `:282`; C006-T-006 `:304`, `:310`, `:315`. Strategy rule 4 gives the reason (`:45-47`), and the hand-off repeats it (`20-plan/handoff.md:33-34`). C006-T-007 step 3 routes a failed R8 step (`:334`), Strategy rule 1 states the exception for the fix commit (`:28-29`), and the hand-off repeats the route (`handoff.md:65-69`). A residual gap in that route is CR-30.

### CR-20 — The coverage evidence of C006-DOD-003 needs Node 22, but the plan allows Node 20, on which the coverage step is skipped and counts as passed
- **Severity:** minor
- **Refs:** C006-DOD-003, C006-T-007, C006-TC-001
- **Evidence:** (first review) "Environment **check**: Node.js 20 or later on REF-WIN"; "      // F-7: on Node 20 neither the coverage mode nor the threshold check runs; the step counts as passed." — `scripts/check.mjs:52`.
- **Why it matters:** on Node 20, `npm run check` exits 0 with "SKIP coverage", so C006-DOD-003 has no figures.
- **Suggested fix:** require Node 22 for R8, record `node --version`, and add a done-check that the coverage step passed, not skipped.
- **Status:** resolved (re-review). The precondition reads "Node.js 22 on REF-WIN for the run of step 2 (C006-DOD-003)." (`:330`). Step 2 checks `node --version` and gives the reason (`:333`). The done-check reads "  - [ ] The summary of that run prints `PASS` for the coverage step with line and branch figures, not `SKIP`, and the Node version is recorded" (`:343`). The environment note names Node 22 for R8 (`:405-407`), and the hand-off repeats it (`handoff.md:35-36`). `coverageSkip` returns null for every major version other than 20 (`scripts/check/coverage.mjs:29`), so the coverage step measures on REF-WIN's v22.13.0.

### CR-21 — DOD-G-03 evidence has no baseline, and it is taken before the archive, although `dod.md` applies it to `.sdd/` after the change
- **Severity:** minor
- **Refs:** C006-T-007, C006-T-008, DOD-G-03
- **Evidence:** (first review) "DOD-G-03 (`node plugins/architect/scripts/sdd.mjs lint` shows no new error-severity finding)" in C006-T-007; "- **DOD-G-03** — applies to this repository's `.sdd/` after the change." — `10-spec/dod.md:27`; the workspace then printed 27 error findings, among them "error LINT-REG-001 .sdd/registry.json — changes[5].implementation.tasks.total: stored `1`, expected `8`".
- **Why it matters:** "no new" could not be decided without a recorded starting list, and the post-archive state was never checked.
- **Suggested fix:** record a baseline at the start of C006-T-001 and compare the post-archive lint with it in C006-T-008, with a done-check.
- **Status:** resolved as asked (re-review). The baseline is recorded before the first edit (`:140`; target `:136`; done-check `:154`). The comparison runs after the archive (`:368-369`), its result goes into the DOD-G-03 entry (`:370`), and a done-check covers it (`:378`). Strategy rule 5 (`:52-54`) and the hand-off (`handoff.md:74-76`) agree. The two rules added with the fix are judged in the section "Judgement on the planner's rules (a) and (b)": CR-26, CR-27, CR-28 and CR-31.

### CR-22 — Four figures of the plan do not match their sources: the one-implementer duration, the case count, the R1 file count and the tests-first failure list
- **Severity:** minor
- **Refs:** C006-T-001, C006-T-002, C006-TC-001, C006-TC-003
- **Evidence:** (first review) "about 4½ working days"; "In all, 140 cases"; "The 18 consumers of the archive fixture (R1)"; the tests-first list with four rows per file.
- **Why it matters:** the duration feeds P-01's estimates, the case count bounds C006-RISK-004, and the failure list is the tests-first record.
- **Suggested fix:** 5 days; 141 cases; 17 test files; five rows per file.
- **Status:** resolved (re-review). The plan now reads "one implementer working in hand-off order needs about 5 working days (two M and six S tasks)." (`:99`), "In all, 141 cases: the 140 Examples rows and single scenarios of C006-TS-101 to C006-TS-117" (`:412`), "  - [ ] The 17 test files of R1, the consumers of the archive fixture, pass unchanged" (`:188`), and "Expected failures, by E-01, five rows per file" (`:141`). C006-RISK-003 (`:427`), C006-RISK-004 (`:428`) and H5 and H7 of `evidence/impact.md` (`:108`, `:110`) follow.

### CR-23 — `impact.md` says R1 and R2 fail first, which contradicts the spec and the done-check of C006-T-001; the hand-off sends the implementer to that file
- **Severity:** minor
- **Refs:** C006-T-001, C006-REQ-101, C006-RISK-001
- **Evidence:** (first review) "Order for the implementer: R1, R2 and the new `tests/integration/chg006/` files fail first on a stale bundle (R1 and the" — `20-plan/evidence/impact.md:89` (old text).
- **Why it matters:** a real R1 or R2 failure would have looked expected.
- **Suggested fix:** state that R1 and R2 pass before and after C006-T-001 and only the new rows fail first.
- **Status:** resolved (re-review). The paragraph now reads "Order for the implementer: R1 to R7 pass before and after the change of `liteMarked` with no test edited, because no existing" and "failure in R1 or R2 is therefore a real fault (a stale bundle, a fixture edit, C006-RISK-001), not an expected failure:" (`evidence/impact.md:89`, `:91`). The new last sentence of the paragraph raises CR-29.

### CR-24 — The hand-off sends E-nn lookups only to the baseline survey (E-01 … E-45), but the plan cites E-65, which is in the spec evidence
- **Severity:** minor
- **Refs:** C006-T-001, C006-REQ-101
- **Evidence:** (first review) item 6 named only `00-ideation/evidence/baseline-survey.md`; E-65 is at `10-spec/evidence/spec-evidence.md:168`.
- **Why it matters:** the implementer of C006-T-001 could not find E-65 by the reading order.
- **Suggested fix:** add the spec evidence (E-46 … E-70) and say where E-71 … E-103 are.
- **Status:** resolved (re-review). Item 6 now names "E-01 to E-45 in `.sdd/006-0-1-1-interface-follow-ups/00-ideation/evidence/baseline-survey.md`, E-46 to" / "E-70 in `.sdd/006-0-1-1-interface-follow-ups/10-spec/evidence/spec-evidence.md`, and E-71 to E-103 in the" — `handoff.md:19-20`.

### CR-25 — The plan was linted while `20-plan` is `not-started`, so no plan rule ran; the first real plan lint will be the gate's own (owner: conductor)
- **Severity:** minor
- **Refs:** C006-T-001, C006-TC-001, C006-RISK-001
- **Evidence:** (first review) "  20-plan: { status: not-started, approved_hash: null, approved_at: null, approved_by: null }" — `change.md:11` (old text); "      if (!c.spec.planStarted) continue;" — `src/lint/rules/task-001.ts:34`.
- **Why it matters:** "0 errors" checked nothing for `20-plan`.
- **Suggested fix:** set `20-plan` to `draft`, run `sdd status --write`, and rerun lint and trace.
- **Status:** resolved (re-review). `change.md:11` now reads `status: draft`. My rerun of lint (0/0/0 with plan rules) and trace (TR-06 … TR-08 at 100 %, TR-11 acyclic) is reported in the introduction.

### CR-26 — Rule (a) of C006-T-008 narrows DOD-G-03: neither `dod.md` nor the constitution states it, so P-01 must adopt it
- **Severity:** blocker (an open blocking question, Q-dod-01; P-01's answer resolves it, and no plan edit is needed if P-01 adopts the rule)
- **Refs:** C006-T-008, C006-T-001, DOD-G-03
- **Evidence:** "DOD-G-03 fails when such a finding lies in a path that CHG-006 writes (`.sdd/_archive/006-0-1-1-interface-follow-ups/`, `.sdd/_living/CAP-0-1-1-fixes.md`, `.sdd/_constitution/glossary.md`), has code LINT-TASK-005 (the rule that C006-REQ-101 changes), or comes from a CHG-006 commit; a finding brought in by a commit of another change is listed with that commit and does not count." — `20-plan/plan.md:369`. The global item: "| DOD-G-03 | No new error-severity finding from `sdd lint` on this repository's `.sdd/` | command-output |" — `.sdd/_constitution/constitution.md:59`. The spec: "- **DOD-G-03** — applies to this repository's `.sdd/` after the change." — `10-spec/dod.md:27`. CHG-005 applied the item with no exemption: "  2. DOD-G-03: `node plugins/architect/scripts/sdd.mjs lint` shows no new error-severity finding." — `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:1056`. The workspace today holds 26 error findings of other changes, for example "error TR-12 .sdd/004-cost-and-token-efficiency/10-spec/spec.md:21 [C004-CAP-01] — C004-CAP-01 is neither defined nor tombstoned." (`sdd lint --quiet`).
- **Why it matters:** read literally, a finding that is absent from the baseline and present after the archive is a new error-severity finding on `.sdd/`, whichever commit brought it. `dod.md` applies the item to the whole `.sdd/` and says nothing about who caused a finding. Rule (a) exempts one class of findings, those brought in by another change's commit, so it changes when a global DoD item passes. The rule fits the purpose of a change's DoD: CHG-006 answers for what CHG-006 does. Read literally, the item would make CHG-006's archive wait on drafts of CHG-003, CHG-004 or CHG-007 that CHG-006 may not edit. Still, a plan cannot narrow an approved DoD item on its own. The global DoD is P-01's (G0, `constitution.md:111-112`), and this reading becomes the precedent for every later change in this shared workspace.
- **Suggested fix:** P-01 answers Q-dod-01 (returned with this report). If P-01 adopts the reading (recommended), log the answer in the `20-plan` questions log and cite it in C006-T-008 step 5; no spec revision is needed. If P-01 wants the reading to hold for every change, the constitution's DOD-G-03 can state it at a G0 amendment. Fix CR-27 in either case.
- **Status:** open

### CR-27 — Rule (a)'s path list leaves out `registry.json` and `SDD.md`, which `sdd archive` regenerates and the post-archive lint reads, but includes the archived folder, which that lint never reads; and the commit test runs before C006-T-008 commits
- **Severity:** minor
- **Refs:** C006-T-008, DOD-G-03
- **Evidence:** the path list "(`.sdd/_archive/006-0-1-1-interface-follow-ups/`, `.sdd/_living/CAP-0-1-1-fixes.md`, `.sdd/_constitution/glossary.md`)" and "List every finding absent from the baseline with the commit that last changed its path (`git log -1 -- <path>`)." — `20-plan/plan.md:369`. The commit comes one step later: "commit the archive and the evidence in one commit whose message starts with C006-T-008." — `:370`. The archive writes both root files: "// to `.sdd/_archive/` and regenerates registry.json and the SDD.md status block." — `src/archive/apply.ts:2`; "  ops.push({ file: ".sdd/registry.json, .sdd/SDD.md", op: "regenerate", id: change });" — `src/archive/plan.ts:407`. The lint of step 4 has no change argument: "// Scope (C001-REQ-701): a named change; or every non-archived change plus the workspace root files" / "// (SDD.md, registry.json, _living/) when none is named; optionally restricted to one phase, where" — `src/lint/engine.ts:4-5`. Gate commits of other changes write the same two files: "which commits only the change folder," / "`.sdd/SDD.md` and `.sdd/registry.json`" — `constitution.md:92-93`.
- **Why it matters:** at step 5 the archive is not yet committed. For `registry.json` and `SDD.md`, `git log -1` therefore names the last commit that wrote them, often a gate commit of another change. A finding there caused by the archive would be listed as brought in by another change and would not count. This workspace already held a LINT-REG-001 error on `registry.json` at the first review (CR-21). The opposite gap: the first listed path can never yield a finding, because `sdd lint` with no change named skips archived changes. After the move, no lint checks CHG-006's own folder, although its last edits (C006-T-007's report, C006-T-008's `in-progress`) were made just before. The mapping "reading a baseline path under `.sdd/006-0-1-1-interface-follow-ups/` as the same path under `.sdd/_archive/`" never applies.
- **Suggested fix:** take the CHG-006 path set from the operations that `sdd archive 006 --dry-run` lists in step 3 (they include `.sdd/registry.json, .sdd/SDD.md`). Count every new finding in those paths, and apply the `git log` test only to the other paths. Either drop the archived folder from the list, or add `node plugins/architect/scripts/sdd.mjs lint 006 --json` after the archive: the lint selects an archived change by its number (`src/lint/engine.ts:125`).
- **Status:** open

### CR-28 — Rule (b) leaves an uncommitted archive in the working tree while P-01 decides, and does not say how CHG-006 ends under either option
- **Severity:** minor
- **Refs:** C006-T-008, DOD-G-03, DOD-G-07
- **Evidence:** "On a failure, commit nothing and report the finding to the conductor, since no task or defect can be set on an archived change (C005-REQ-112); P-01 decides between undoing the uncommitted archive with git and a fix in a new change." — `20-plan/plan.md:369`. The done-check: "  - [ ] DOD-G-03 has its evidence in `docs/chg006-evidence.md`: the post-archive lint compared with the baseline, and no new error-severity finding that counts by step 5" — `:378`. The archive also sets `change.md` to archived and regenerates the root files: "    writes.push([changeMd, setTopLevel(readFileSync(changeMd, "utf8"), "status", "archived")]);" — `src/archive/plan.ts:402`; "  writeStatus(join(root, ".sdd"));" — `src/archive/apply.ts:26`. The only waiver record is a gate option: "usage: '<NNN> <phase> --note "<text>" [--waive <item>]… [--by <name>] [--usage "<text>"] [--commit]'" — `src/cli/commands.ts:566`. Gate commits: `constitution.md:92-93`, quoted in CR-27.
- **Why it matters:** (1) If P-01 chooses "a fix in a new change", CHG-006 is archived with a global DoD item unmet and the done-check of C006-T-008 unchecked. That is a waiver in substance. But `gate approve … --waive` cannot run on an archived change, and the plan does not say where P-01's decision is recorded. (2) While P-01 decides, the working tree holds the moved folder (its `change.md` set to `archived`), the living and glossary edits, and the regenerated `registry.json` and `SDD.md`. A `gate approve … --commit` of another change made during that time commits those two files, so another change's commit records CHG-006 as archived. A later undo would then have to revert part of that commit. (3) "undoing … with git" names no paths. Restoring the change folder from HEAD keeps the task report fields only if they were committed, which the plan does not require.
- **Suggested fix:** in step 5, on a failure: run no other writing `sdd` command and no gate commit until P-01 decides. For the undo, move `.sdd/_archive/006-0-1-1-interface-follow-ups/` back (it holds the report fields), set its `change.md` status back to `active`, restore every other path that the dry-run of step 3 listed from HEAD, and run `sdd status --write`. CHG-006 is then active again, and Strategy rule 2 or the reopen route of C006-T-007 step 3 applies. For a fix in a new change, write P-01's words into the DOD-G-03 entry of `docs/chg006-evidence.md` before the C006-T-008 commit. Alternative: rehearse the archive and the lint in a temporary `git worktree` of the head commit before step 4. A failure then leaves the real workspace untouched. This needs the task reports committed, as CHG-005 did ("85750b0 CHG-005: C005-T-022 reported done").
- **Status:** open

### CR-29 — The rewritten order paragraph of `impact.md` says that only the marker rows fail first, but C006-TS-117 also fails until C006-T-006 changes the skill
- **Severity:** minor
- **Refs:** C006-TS-117, C006-T-006
- **Evidence:** "investigate it, and do not edit a test row. Only the new `tests/integration/chg006/` rows fail first, on the old rule at" — `20-plan/evidence/impact.md:92`; "(`**true*`, `` `true ``, `tr*ue`, ``tr`ue``, `*tr*ue*`). Every other new row passes before and after. R8 runs last." — `:95`. Against: "Run both: C006-TS-117 fails on the current sentence; the added row is expected to pass (C005-REQ-126)." — `20-plan/plan.md:302`; "  Then a line of the file contains "numbered from 1 per log file"" — `10-spec/spec.md:560`; and the skill today: "- Rounds are numbered from 1 per phase; the date is today's date." — `plugins/architect/skills/interview-protocol/SKILL.md:89`. The hand-off sends every implementer to the paragraph: "4. `.sdd/006-0-1-1-interface-follow-ups/20-plan/evidence/impact.md`: regression set R1 to R8, hotspots H1 to H12," — `handoff.md:15`.
- **Why it matters:** the sentence is false for the one tests-first case outside the marker rule. The task step of C006-T-006 is right, so the risk is small. But this is the paragraph that CR-23 corrected to set the implementer's expectations, and it should not overstate them again.
- **Suggested fix:** "Every other new row passes before and after, except C006-TS-117, which fails until C006-T-006 changes line 89 of the skill."
- **Status:** open

### CR-30 — C006-T-007 step 3 finds the owner of an R8 failure only through the last CHG-006 commit of the failing file; a failure in a file that no CHG-006 task changed, or in a step that names no file, has no route
- **Severity:** minor
- **Refs:** C006-T-007, C006-NFR-001, DOD-G-02
- **Evidence:** "Find the owning task, the CHG-006 task whose commit last changed the failing file (`git log -- <path>`)." — `20-plan/plan.md:334`. X is the head of `main`: "the head commit when it starts, that is the commit of the last of C006-T-001 to C006-T-006." — `:50`. Other changes commit between CHG-006 commits (`git log --oneline`): "3f72832 CHG-004: seed speed and performance analysis (P-01 decision 2026-11-22)" and "96e3621 CHG-007: G1 (ideation) approved by Jerome LACUBE" lie between "b897028 CHG-006: G1 (ideation) approved by Jerome LACUBE" and "0be4891 CHG-006: G2 (spec) approved by Jerome LACUBE". R8 runs ten steps ("steps: typecheck, validate, build, tests, fixtures, encoding, structure, targets, tarball, coverage" — `evidence/impact.md:87`), and the coverage step fails on a figure, not on a file: "// line coverage; exits 1 below 85.00% lines or 75.00% branches." — `scripts/check/coverage.mjs:6`.
- **Why it matters:** a test or check failure caused by another change's commit, or a coverage figure below the threshold, names no CHG-006 owner. The step then leaves C006-T-007 `blocked` without saying who acts next. An implementer may also pick the last CHG-006 task that touched a shared file (the bundle, for example) and fix another change's fault in a CHG-006 commit.
- **Suggested fix:** add to step 3: "If no CHG-006 task changed the failing file, or the failing step names no file (the coverage figures), keep this task `blocked` and report the output to the conductor; do not fix it in a CHG-006 commit."
- **Status:** open

### CR-31 — C006-T-008 cites C005-REQ-112 for "no task or defect can be set on an archived change"; that rule is C005-REQ-117 (and C001-REQ-908 for `defect add`)
- **Severity:** minor
- **Refs:** C006-T-008
- **Evidence:** "since no task or defect can be set on an archived change (C005-REQ-112)" — `20-plan/plan.md:369`; "it keeps that status in the archive, since no task can be set on an archived change (C005-REQ-112)." — `:365`. C005-REQ-112 is the archive precondition: "- **Statement:** IF `sdd archive <change>` is requested while gate G3 is not approved, a task without the archive-task marker has a status other than `done` or `dropped`, or a defect is open, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-009` listing every unmet precondition." — `.sdd/_living/CAP-tracking-archive.md:277`. The write refusal is "### C005-REQ-117 — Writing subcommands refuse an archived change" — `.sdd/_living/CAP-0-1-1-fixes.md:814`; for defects, "- **Statement:** IF the `--ref` value of `sdd defect add` is not an ID defined in a non-archived change, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-008`." — `.sdd/_living/CAP-tracking-archive.md:192`.
- **Why it matters:** rule (b) rests on this claim. An implementer or P-01 who checks it at the cited ID finds a different rule.
- **Suggested fix:** cite C005-REQ-117 and C001-REQ-908 at `:365` and `:369`. Keep C005-REQ-112 at `:359`, where it is correct ("its own status does not block the archive").
- **Status:** open

## Judgement on the planner's rules (a) and (b)

**Rule (a)** is the counting rule for DOD-G-03 (`20-plan/plan.md:369`). It departs from the letter of DOD-G-03
(`constitution.md:59`) and of `10-spec/dod.md:27`, which apply the item to the whole `.sdd/` and say nothing about who
caused a finding. It agrees with their purpose. It needs P-01's decision, because it changes when a global DoD item passes
and sets the reading for later changes. Recommended answer: adopt it, logged in `20-plan` and cited by C006-T-008, with
the path set of CR-27. See question Q-dod-01 and finding CR-26.

**Rule (b)** covers a failed comparison: commit nothing and let P-01 choose between a git undo and a fix in a new change
(`:369`). It does not depart from `dod.md` or the global DoD. Neither says what follows a DoD failure after the archive.
The plan's rollback already sends post-archive fixes to a new change ("After the archive, a fix goes into a new change."
— `:108`). The choice goes to P-01, who owns DoD waivers ("a result below the floor needs a P-01 waiver at the gate" —
`constitution.md:57`). P-01 does not need to decide anything now. If P-01 later chooses "a fix in a new change", CHG-006
closes with DOD-G-03 unmet, which is a waiver in substance. The plan must therefore say where that choice is recorded and
how the undo is done (CR-28). The requirement it cites is wrong (CR-31).

## Rubric
Applied to the reviewed set only (frontmatter `reviewed_ids`).

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: `sdd trace 006` TR-06 7/7 and TR-07 8/8. C006-REQ-101 stays implemented by C006-T-001 and C006-T-008, and C006-NFR-001 by C006-T-001 and C006-T-007 |
| plan | P2 Each task has targets, verification and done-checks | CR-26, CR-27, CR-28, CR-30, CR-31. Every reviewed task keeps Targets, Verification and Done when. The typecheck appears in all three for C006-T-001 … C006-T-006 (CR-19), the Node 22 check in C006-T-007 (CR-20), and the baseline and comparison in C006-T-001 and C006-T-008 (CR-21) |
| plan | P3 Dependency graph acyclic, milestones coherent | pass: TR-11 "yes". The duration of 5 days for one implementer matches 2 × M + 6 × S, and the critical path stays 3 days. Milestone 3's exit criterion matches C006-T-007 and C006-T-008 |
| plan | P4 Every scenario maps to a planned test | pass: TR-08 18/18. The 141 cases equal the TC rows (140 Examples rows and single scenarios, plus C006-TC-019) |
| plan | P5 Risks cover the hotspots touched | CR-29 (tests-first expectations in `impact.md`). C006-RISK-003 and C006-RISK-004 carry the corrected figures (17 test files and one helper; 141 workspaces) |
| plan | P6 Rollout and rollback stated | CR-28 (rollback after a failed post-archive comparison). Task-level rollback is unchanged and stated (`:106-108`) |
| plan | P7 ADRs for every remaining technical decision | pass: rule (a) reads a DoD item and is not a technical decision with alternatives for an ADR. It goes to P-01 as Q-dod-01 (CR-26) |
| DoD (plan evidence steps) | O2 Evidence types fit the statements | CR-26 (what counts for DOD-G-03). C006-DOD-003's coverage-report now requires a measured run (PASS, not SKIP), and C006-DOD-004's command-output records both outputs: pass |
| DoD (plan evidence steps) | O3 Global items referenced | pass: DOD-G-01, DOD-G-02, DOD-G-04, DOD-G-05 and DOD-G-07 have evidence in C006-T-007 step 4, and DOD-G-03 and DOD-G-06 in C006-T-008 steps 5-6 |

## Checked, not findings (re-review)
- **Typecheck command.** `npm run typecheck` runs `tsc -p tsconfig.json --noEmit` (`package.json:13`), the same command
  as the check step (`scripts/check.mjs:26`), so a task that passes it before its commit will not fail that step of R8 for
  a reason that the task introduced.
- **Coverage done-check wording.** The summary line prints only "PASS  coverage (C001-NFR-502)"
  (`scripts/check.mjs:87`), and the figures come from `scripts/check/coverage.mjs` in the step's output (its header,
  `:5-6`). The done-check at `:343` asks for both: a PASS, not a SKIP, and figures. Its meaning is clear, so this is not a
  finding.
- **Other SKIP-able step.** `claude plugin validate` also reports SKIP and counts as passed, when neither
  `CLAUDE_CODE_EXECPATH` nor a `claude` on PATH resolves (`scripts/check.mjs:21`, `:32`, `:84`). The done-check of
  C006-T-007 rules out SKIP for coverage only. Residual, not a finding: the conductor may widen it to "no step prints SKIP".
- **"Commit once per task".** `handoff.md:26` reads "- Commit once per task with the task ID in the message.", but a
  reopened task makes a further commit (`plan.md:28-29`, `:334`). The hand-off states that exception in its own Reporting
  protocol (`:65-69`), and the constitution's rule is "one task per commit" (`constitution.md:104`), which a second commit
  of the same task meets. Not a finding.
- **Bundle of the baseline.** The baseline lint runs the bundle at HEAD (old rule), and the post-archive lint runs the
  rebuilt bundle. The LINT-TASK-005 clause of rule (a) catches that rule change in any change's plan, as it should.
- **Comparison key.** Code, path and ID merge repeated findings into one key, such as the six LINT-COV-002 findings at
  `.sdd/003-opencode-release/10-spec/spec.md:47 [C003-REQ-101]`. Under rule (a) this matters only for other changes'
  paths, where such findings do not count. Not a finding.
- **Cross-change links.** A grep of `.sdd/` outside the change for `006-0-1-1-interface-follow-ups` and `C006-` finds
  only `registry.json:3603`, so the archive move breaks no link in another change.
- **Commit practice for report fields.** CHG-005 committed each task report in a conductor commit ("85750b0 CHG-005:
  C005-T-022 reported done", "f8af30b CHG-005: C005-T-023 in progress (archive preview: 49 operations)"). If CHG-006
  follows that practice, a git undo under rule (b) keeps the reports. The plan does not say so (CR-28).

## Checked, not findings (first review)
Code and fixtures read in the first review: `src/model/archive-task.ts`, `src/archive/plan.ts`, `src/cli/commands.ts`,
`src/gate/gate.ts`, `src/gate/stale.ts`, `src/lint/spec-facts.ts`, `src/lint/rules/task-001.ts`, `task-004.ts`,
`task-005.ts`, `hand-002.ts`, `roll-001.ts`, `src/trace/matrix.ts`, `src/trace/write.ts`, `src/workspace/change.ts`,
`src/workspace/upgrade.ts`, `scripts/test.mjs`, `scripts/check.mjs`, `scripts/check/coverage.mjs`, `scripts/build.mjs`,
`tsconfig.json`, `package.json`, `tests/integration/cap09/archive-fixture.ts`, `tests/integration/chg005/archive-cases.ts`,
`lite-fixture.ts`, `lint-fixture.ts`, `report-placement.ts`, `prephase-fixture.ts`, `plugin-text.ts`,
`C005-TS-111/139/140/144/148/170/171.test.ts`, `tests/integration/cli/helpers.ts`, `template.test.ts`,
`tests/integration/cap01/TS-125.test.ts` and `plugins/architect/skills/interview-protocol/SKILL.md:84-123`.

- **C006-TS-105 and C006-TS-106 on change 004: acceptable test data.** The archive fixture fixes the number:
  "".sdd/004-x/change.md": changeMd({" / "nnn: "004"," (`tests/integration/cap09/archive-fixture.ts:96-97`). Ideation
  §5 allows only "at most a marker-value parameter" (`00-ideation/ideation.md:99`), so a number parameter would leave the
  scope. C006-REQ-102 is about the value of `archive_task`, not the change number. The renaming is uniform (folder, task
  IDs, the ERR-CLI-009 text). It follows the archived precedent "the scenarios name change 003 for the full profile; the
  fixture uses change 004, and the IDs follow it" (`tests/integration/chg005/archive-cases.ts:1-2`, C005-TS-134 …
  C005-TS-140), and the plan records it (`20-plan/plan.md:415-416`). Residual, no finding: the full task file's title
  comes from `taskMd`, not "Archive CHG-003 into living specs". No behaviour depends on it.
- **C006-TS-108 approval recorded by `plan-approval.ts`: acceptable test data.** `sdd gate approve` stores the
  approval through `recordApproval` (`src/gate/gate.ts:159`) and sets `approved_hash: record.hash` in `change.md`
  (`:162`). The helper writes the same two records with the same function, as `liteChange()` does
  (`tests/integration/chg005/lite-fixture.ts:107-128`). `stale check` compares `approved_hash` with `phaseHash`
  (`src/gate/stale.ts:30-33`), so the precondition state is the same. What `gate approve` adds is its refusal checks
  (`src/gate/gate.ts:129-143`) and a Gate log row. The scenario does not test them, and on the scenario's minimal section
  ("### C004-T-002 — CSV download" with Status and Done when only) LINT-TASK-004 would refuse it without `--waive`
  (`src/lint/rules/task-004.ts:10`, `:55`). "Built from the final implementation commit" holds, because the in-process
  hash is the `src/` of that commit and the bundle is rebuilt from it (C006-NFR-001). A stale bundle would make the
  "equal" rows fail, which is fail safe. The step under test, `sdd hash` and `sdd stale check` run through the bundle.
  The precedent is C005-TS-167 ("approved with the sdd CLI 0.1.1"), built on `liteChange()`. The plan records it at
  `20-plan/plan.md:416-420`.
- **Scope and non-goals.** Only C006-T-001 changes `src/` (`src/model/archive-task.ts:1-4`, `:16-19`, as cited). The
  new helpers `plan-lines.ts` and `plan-approval.ts` are under `tests/integration/chg006/`. The archive fixture gets only
  the optional marker value (C006-T-002) and is unchanged by C006-T-001 (`20-plan/plan.md:137`, `:158`). C005-TS-111 gets
  one row. The skill changes line 89 in place and keeps line 121 "Count rounds per phase" (both read). `src/gate/hash.ts`
  stays unchanged (`20-plan/plan.md:206`, `:222`), and no task is a release task.
- **Bundle discipline (C005-RISK-002 pattern).** C006-T-001 builds before its tests-first run, rebuilds before the
  green run, commits source, helper, tests and bundle together, and runs the byte check after the commit
  (`20-plan/plan.md:141-144`). `npm run build` writes one tracked file, `plugins/architect/scripts/sdd.mjs`; the MCP
  bundle and the notices go to `build/npm/` (`scripts/build.mjs:22-23`, `:72`, `:79`).
- **Code claims confirmed.** The archive preconditions read only the `20-plan` status, with no hash
  (`src/archive/plan.ts:124-125`), so rewriting a task section after `archiveCase()` needs no new approval (Strategy
  rule 3). The lookup is by folder name (`src/cli/commands.ts:236-242`), as the L4 rows assume. `defect add --ref
  C006-DOD-002` is accepted because the DoD row is a graph node (`src/cli/commands.ts:279`; `sdd trace 006 --json`).
  `change new --profile lite` writes the lite scaffold (`src/workspace/change.ts:82`), and `change profile … full` reads
  overrides (`src/workspace/upgrade.ts:120`). Every substring filter of R1 … R7 matches an existing test file (glob). This
  matters because `scripts/test.mjs:38-44` stops only when no filter matches at all.
- **Tests-first expectations.** Under `src/model/archive-task.ts:18`, five rows each of C006-TS-101 and C006-TS-103
  fail today (the three underscore rows and the two with an underscore inside asterisks), and five rows each of
  C006-TS-102 and C006-TS-104 fail (`**true*`, `` `true ``, `tr*ue`, `` tr`ue ``, `*tr*ue*`). Every other row of those
  four scenarios passes before and after.
- **Final implementation commit X.** Strategy rule 5 equates "the head commit when it starts" with "the commit of the
  last of C006-T-001 to C006-T-006" (`20-plan/plan.md:50`). Other changes commit to `main` between CHG-006 commits, so
  the two can differ. Either reading meets the Method of C006-NFR-001, because C006-T-007 reports the commit it checked
  (`:337`). No finding.
- **Spec report CR-18.** The approved statement now names the opening heading (`10-spec/spec.md:159`), and
  `plan-lines.ts` writes level-3 full-ID headings. `10-spec/90-critic-report.md:184` still says `open`, which is
  bookkeeping for the conductor.

## Verdict
**needs-clarification.** CR-19 … CR-25 are resolved. One blocker remains, CR-26: rule (a) narrows the global DOD-G-03,
and P-01 resolves it by answering Q-dod-01. If P-01 adopts the rule, the plan needs no edit for CR-26. CR-27 … CR-31 are
minor and do not block G3. Fix CR-27 together with the answer, since the adopted rule counts by its path set.
