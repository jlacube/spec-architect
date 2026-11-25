---
id: "C007-PLAN-ROLLOUT"
artifact: plan/rollout
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Rollout and rollback

CHG-007 has no release of its own (C007-DEC-005, C007-NG-03). It is committed in this repository and reaches users with the next release, which
CHG-003 or CHG-004 makes. No task publishes, tags, pushes or changes a version. C007-T-018 generates the host packages as a check;
they are not tracked and are not shared.

## Migration steps

No data is migrated and no stored approval hash changes (C007-CON-07).

| Step | What | Task |
|---|---|---|
| 1 | Plans and fixtures of the tests and evals that the rule reaches get their rows in the commit that makes it reach them | C007-T-001, C007-T-003; further ones C007-T-011, C007-T-018 |
| 2 | Plans of this repository: none needs an edit. CHG-003 and CHG-004 have no plan yet, archived plans are not open, and the plan of CHG-007 has its rows (`10-strategy.md` §4) | C007-T-020 compares the lint with the baseline |
| 3 | Plans of adopters, at the next release: an approved plan stays without a finding. An open one, and one that is reopened or goes stale later, states its rows before its next G3, or P-01 of that workspace waives the finding; its tasks need no new cut (C007-IF-01 §12) | release of CHG-003 or CHG-004 |
| 4 | Template overrides in `.sdd/_templates/` stay valid; the planner writes the table without them (C007-IF-01 §10) | none |

## Feature flags

None. The rule has no switch; a finding can be waived at G3 like every other one.

## Rollback

Before the archive, a rollback is the revert of the faulty task's commit (or of the part of it that the table names), followed by `sdd task set <task-id> --status in-progress` for that task
and by the Verification of the tasks that depend on it. A revert leaves the files under `docs/demos/` and `evals/results/` and the rows of
the session table: they are records of what ran.

| ID | Trigger | Steps | Linked to |
|---|---|---|---|
| C007-RB-001 | `LINT-DEMO-001` reports wrongly, or stops the lint, a hook or a gate | While only C007-T-001 to C007-T-004 are committed: revert the faulty commit and the later ones of these four, the last first, with the bundle (C007-RB-002). Once later tasks build on the reader, correct the rule in a new commit of the reopened task instead. To take the rule out altogether contradicts C007-REQ-122 to C007-REQ-124: open a defect. Until P-01 decides, a commit of C007-T-001 can drop the rule's entry and module, its fixture pair and the tests that expect a finding; the reader and the repaired rows stay, because the checks of C007-T-010 use the reader and a row disturbs no other rule | C007-T-001, C007-T-002, C007-T-003, C007-T-004 |
| C007-RB-002 | A revert or a merge conflicts in `plugins/architect/scripts/sdd.mjs`, or leaves it out of step | Take either side, run `npm run build` on the resulting source, commit the bundle with it, never merge its text; `git status --porcelain plugins/architect/scripts` prints nothing after one more build | C007-T-001, C007-T-002, C007-T-003, C007-T-018 |
| C007-RB-003 | The planner writes worse plans with the new texts | Revert C007-T-009, then C007-T-008; `review-points.test.ts` keeps the cases that C007-T-015 added. The counted runs of F, L and R then rest on a text that is gone: the case goes to P-01 by the stop rule before any further session | C007-T-008, C007-T-009, C007-M-04, C007-M-05 |
| C007-RB-004 | A new plan from the changed templates breaks | Restore the template files of C007-T-005 (its helper `text-rule.ts` stays, the tests of C007-T-008 and C007-T-009 use it). The scenarios of C007-T-005, the tests of C007-T-007 that scaffold `### Checkpoints`, and the demo of C007-M-03 fail until the repair, so both tasks are reopened. Plans that were scaffolded in between stay valid | C007-T-005, C007-T-007 |
| C007-RB-005 | The critic reports falsely with the new rubric items | Revert the rubric section of C007-T-015 and reopen it; the packets and the records of C007-T-016 and C007-T-017 then name a rubric that is gone, so both tasks are reopened too | C007-T-015, C007-T-016, C007-T-017 |
| C007-RB-008 | The test runner with relative paths finds no test file, or loses a coverage batch | Revert C007-T-021 and reopen it while the plan has added few test files (before C007-T-007 the old command still starts on REF-WIN). Later correct it in a new commit: with the absolute paths no test would run. No task but C007-T-021 goes on until `npm run check` passes again | C007-T-021 |
| C007-RB-006 | A planner eval case or its cap row is wrong | Set the task that runs the case `blocked`, start no session, and correct C007-T-010 or C007-T-011 in a new commit; or revert C007-T-011 with its three rows, case files and pinned test together. A fixture or brief that changed starts new counted runs (C007-NFR-101) | C007-T-010, C007-T-011, C007-T-012, C007-T-013, C007-T-014 |
| C007-RB-007 | The lint after the archive has a new error-severity finding | Undo the archive by git before any commit and any other `sdd` command, as C007-T-020 step 5 says. Once the archive is committed, a fix or a withdrawal is a new change | C007-T-020, C007-M-07 |

## Communication

- **During the implementation:** a stop of the paid runs reaches P-01 through the conductor (`10-strategy.md` §1, rule 2). Each demo run leaves its
  evidence under `docs/demos/007-earliest-testable-planning/`, which P-01 opens when P-01 chooses.
- **At the archive:** the conductor holds gate commits of other changes (C007-T-020 step 3).
- **Note for the next release**, for its release notes:
  1. `sdd lint` and G3 ask each milestone of an open full plan for a demo or a demo exception, and an open lite plan for one complete
     checkpoint row (`LINT-DEMO-001`, an error that can be waived at G3). Approved and archived plans are not reported. A plan that is
     reopened or goes stale is.
  2. The planner and the plan rubric of the critic carry the new rules on all three hosts, and the plan templates have the section Demos,
     the checkpoint table and an optional `Try it` line. An override of a plan template need not change.
  3. The implementer records demo evidence under `docs/demos/<NNN>-<slug>/<T-ID>/`, without secrets, or in the folder that the plan names.
- **Carrier of the note:** when C007-T-020 reports the archive, the conductor records the note, with a link to this section in the archive, as
  an open question in the `00-ideation` of CHG-003 and of CHG-004, beside the one carried from CHG-006 there, or only in the change that
  makes the next release once that is settled. The final report of C007-T-020 names it.
