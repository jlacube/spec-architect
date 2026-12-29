---
id: "C004-PLAN-ROLLOUT"
artifact: plan/rollout
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Rollout and rollback

CHG-004 makes the release 0.2.0 (Q-release-02, C004-OA-004) with the changes of CHG-004, CHG-006 and CHG-007 (DEC-004 item 4,
C004-REQ-122). Until that release, the work is committed in this repository only, and sessions here keep loading the installed
0.1.1 plugin texts (`30-impact/blast-radius.md` §3 item 9); only the CLI built in the implementation reads transcripts here, after
the G0 amendment of C004-T-009. The release evidence, its order and its caps: `10-strategy.md` §1 and §5, C004-M-09. Nothing is
pushed, tagged or published without P-01's go-ahead at each step (C004-T-051).

## Migration steps

No stored approval hash changes and no existing file is rewritten by the upgrade. Usage reading is opt-in: an adopter who does
nothing keeps 0.1.1 behaviour at every gate (C004-REQ-102).

| Step | What | Task |
|---|---|---|
| 1 | Evidence and copy first: the measuring script and the baseline documents are committed, and the developer backup of this repository's transcripts lies in P-01's folder before any transcript is read | C004-T-001, C004-T-002 |
| 2 | This repository opts in, after the CLI tests of the assignment rule (C004-T-053), and after a rollback of C004-RB-002 only when those tests pass again on the tasks done again: the G0 amendment sets `Read session usage` to `yes` in `.sdd/_constitution/constitution.md` (Q-stats-02), a gate of its own; then the built CLI records the baseline entries of CHG-005, CHG-006 and CHG-007 once in `.sdd/usage.jsonl`, from the live transcript folder or, when it lost a file, from the extracted backup of C004-T-002; the record is committed and never recomputed (Q-baseline-01). From then on each gate event of this repository appends its own entries | C004-T-009, C004-M-04 |
| 3 | New workspaces of adopters: `sdd init` writes the constitution template with the `## Usage` section and the value `no` (C004-REQ-101); the tarball staging copies the template | C004-T-003, C004-T-051 |
| 4 | Existing workspaces of adopters: no section, no row or any value but `yes` reads as off (C004-IF-003 §1 item 2). To opt in, the adopter adds the section of C004-IF-003 §1 item 4 with `yes`, by a G0 amendment of that workspace; nothing else is needed. `.sdd/usage.jsonl` appears at the first gate event after that, outside every change folder, so no gate commit holds it (C004-IF-003 §9) | C004-T-040 (README text) |
| 5 | Gate log readers: a Revise row now reads `**Revise** (revision)` or `**Revise** (correction)`; old rows stay as they are | C004-T-014 |
| 6 | Release 0.2.0: version carriers, CHANGELOG entry, README pair section and release evidence in the release commit; DOD-G-02 again on it; the Copilot injection suite on the 0.2.0 package, its replay reports and the VS Code checklist; then npm, the host packages, the marketplace entry, the tag `v0.2.0` and the GitHub release, each with P-01's go-ahead | C004-T-049, C004-T-050, C004-T-051 |
| 7 | Archive after the publish: `sdd archive 004` merges the requirements and the glossary into the living specs (DOD-G-06) | C004-T-052 |

## Feature flags

| Flag | Where | Default | Effect when on | Task |
|---|---|---|---|---|
| `Read session usage` | `## Usage` table of `.sdd/_constitution/constitution.md` | `no` (template); off when the file, the section or the row is missing (C004-IF-003 §1) | gate events, `sdd usage`, `sdd estimate` and `sdd gate show` read the local transcripts of the repository and append totals to `.sdd/usage.jsonl`; the gate summary shows the Measured, Target and Quality lines (C004-IF-005 §1) | C004-T-003, C004-T-015, C004-T-018 |

No other switch: the round budget, the scoped re-review, the correction path, `sdd check` and the single author take effect with
the plugin texts of 0.2.0 on all three hosts. The range rules carry the mark "measured on Claude Code" on OpenCode and Copilot
(C004-REQ-115).

## Rollback

Before the archive, a rollback is the revert of the faulty task's commit, followed by
`sdd task set <task-id> --status in-progress` for that task and by the Verification of the tasks that depend on it. A revert
leaves the records of what ran: `evals/results/`, the rows of the session table in `docs/chg004-evidence.md`, the release
records under `docs/releases/`, and the baseline entries in `.sdd/usage.jsonl`.

| ID | Trigger | Steps | Linked to |
|---|---|---|---|
| C004-RB-001 | A revert or a merge conflicts in `plugins/architect/scripts/sdd.mjs`, or leaves it out of step with `src/` | Take either side, run `npm run build` on the resulting source and commit the bundle with it; never merge its text; `git status --porcelain plugins/architect/scripts` prints nothing after one more build (C004-RISK-001) | C004-T-003, C004-T-015, C004-T-042, C004-T-049 |
| C004-RB-002 | A task of the usage engine (C004-T-003 to C004-T-008) is faulty before the extraction | While no text task (C004-T-019 or later) is committed: revert the faulty task's commit and every task commit after it, the last first, with the bundle (C004-RB-001). These are the later ones of C004-T-003 to C004-T-008 and every one of C004-T-010 to C004-T-018 and C004-T-053 that is done, since they edit the same files or call `src/usage/` (C004-T-015, C004-T-017, C004-T-053); the report commits under `.sdd/` stay. Reopen every reverted task and do them again in the order of `handoff.md`. A fault that the CLI tests of C004-T-053 find, or a fault found after a text task is committed, is fixed forward instead: a new commit of the reopened faulty task with a new table row (C004-T-053 step 3), and no revert. Either way C004-T-009 does not start until C004-M-02's stage tables and the CLI tests of C004-T-053 pass again on the committed bundle | C004-T-003, C004-T-004, C004-T-005, C004-T-006, C004-T-007, C004-T-008, C004-T-015, C004-T-017, C004-T-053, C004-T-009, C004-M-02 |
| C004-RB-003 | The baseline entries of C004-T-009 prove wrong after they were committed | Leave `.sdd/usage.jsonl` as it is: entries are never recomputed (Q-baseline-01). Open a defect on C004-REQ-111; the conductor takes it to P-01, and a recomputation from the backup of C004-T-002 (`CLAUDE_CONFIG_DIR` on the extracted copy) happens only in a revision that P-01 approves (C004-ADR-003, C004-ADR-006 item 4) | C004-T-009, C004-T-002 |
| C004-RB-004 | Usage reading in this repository makes a gate event fail or slow after the G0 amendment | The conductor proposes a G0 amendment that sets the row back to `no`; with the row off, no transcript is opened and gate events run as in 0.1.1 (C004-REQ-102). The entries already recorded stay. Then the faulty task is reopened | C004-T-009, C004-T-015, C004-T-018 |
| C004-RB-005 | A gate-engine change breaks approvals, Revise rows or the gate summary with usage reading off | Revert the faulty one of C004-T-014 to C004-T-018 and C004-T-053, and the later ones that build on it, the last first, with the bundle; reopen them; run the gate-event set of `30-impact/regression-set.md` §4.2 | C004-T-014, C004-T-015, C004-T-016, C004-T-017, C004-T-018, C004-T-053 |
| C004-RB-006 | A workspace verb is faulty (`id next --count`, `check`, `changes`, `review-baseline`, `pack`) | Before C004-T-019 no text names it: revert the task and the later ones of C004-T-010 to C004-T-013, the last first, with the bundle. After C004-T-019 a text calls it: correct the verb in a new commit of the reopened task instead, since a revert would leave texts that name a missing verb | C004-T-010, C004-T-011, C004-T-012, C004-T-013, C004-M-03 |
| C004-RB-007 | A plugin text task breaks a pin, a host package or a scenario test | Revert the text, its moved pins and its anchors together, in one revert of the task's commit; reopen the task; a text change after counted runs starts new counted runs of every case that reads it (`10-strategy.md` §1 rule 6) | C004-T-019, C004-T-020, C004-T-023, C004-T-025, C004-T-026, C004-T-027, C004-T-029, C004-M-06 |
| C004-RB-008 | The single-author condition fails after C004-T-029 was committed, or the single-author text proves faulty | Revert C004-T-029, open a defect on C004-REQ-209 and set C004-T-029 `blocked`; the conductor takes the spec into revision before the release (C004-ADR-001); the counted runs of C004-T-037 then rest on a text that is gone and go to P-01 | C004-T-029, C004-T-037, C004-T-022, C004-T-024 |
| C004-RB-009 | An eval case, its fixture or a cap row is wrong | Set the task that runs the case `blocked`, start no session, and correct C004-T-021, C004-T-030 or C004-T-031 in a new commit; or revert C004-T-021 with its two rows, its case file and the pinned test together (C004-RISK-004) | C004-T-021, C004-T-022, C004-T-030, C004-T-031 |
| C004-RB-010 | The release fails before or after the publish, or the lint after the archive has a new error-severity finding other than the one that C004-T-052 step 4 expects (D-009) | Before the npm publish: revert the release commit of C004-T-049 and reopen it; carriers go back to 0.1.1 with the bundle rebuilt. After the npm publish: no unpublish and no reuse of 0.2.0; P-01 deprecates the version if needed and a fix goes out as 0.2.1 in a new change (C004-RISK-026). Archive: undo by git before any commit and any other `sdd` command, as C004-T-052 says; once the archive is committed, a fix is a new change (C004-RISK-031) | C004-T-049, C004-T-051, C004-T-052, C004-M-09, C004-M-10 |

## Communication

- **During the implementation:** stops of the paid runs, the token stops of the measured pair and the G0 amendment reach P-01
  through the conductor (`10-strategy.md` §1, rules 4 and 5; C004-T-009; C004-T-048). Evidence lies in `docs/chg004-evidence.md`,
  `docs/release-0.2.0-evidence.md` and `docs/demos/004-cost-and-token-efficiency/`.
- **Release notes of 0.2.0** (the CHANGELOG entry of C004-T-049, checked by C004-TS-148 and the review of C004-TS-149), one part
  per change:
  1. **CHG-004.** Usage reading is opt-in per workspace and off by default: with `Read session usage` set to `yes`, the CLI reads
     the local Claude Code transcripts of the repository and writes only totals to `.sdd/usage.jsonl`; nothing leaves the machine
     (C004-REQ-103). New verbs `sdd check`, `sdd changes`, `sdd review-baseline`, `sdd pack`, `sdd usage`, `sdd estimate`; new
     options `sdd id next … --count` and `--kind` on `change revise` and `gate record`; `--block` of `id next` now keeps to its
     block. The gate summary shows the correction check, the impact of stale phases and, with usage reading on, the range,
     measured, target and quality lines; a Revise row names its kind. The conductor keeps a round budget, re-reviews on an input
     pack, takes a correction through one gate for all affected phases, runs `sdd check` in place of the auditor dispatch and lets
     one author do later fix rounds; the auditor agent stays in every package. C001-NFR-106 is replaced by C004-NFR-101, whose
     result is measured on the next full and lite change. The README gives the measured pair as one example, not a general ratio.
  2. **CHG-006**, from the rollout and rollback section of `.sdd/_archive/006-0-1-1-interface-follow-ups/20-plan/plan.md`: a
     repository that overrides a full template which the upgrade reads gets its own frontmatter and title line at
     `sdd change profile <NNN> full`; an override that changes the IDs or requirement texts of the change is refused with
     ERR-CLI-016.
  3. **CHG-007**, from the communication section of `.sdd/_archive/007-earliest-testable-planning/20-plan/75-rollout.md`: lint and
     G3 ask each milestone of an open full plan for a demo or a demo exception and an open lite plan for one complete checkpoint
     row (`LINT-DEMO-001`, an error that can be waived at G3); approved and archived plans are not reported; the planner, the plan
     rubric and the plan templates carry the demo rules on all three hosts; demo evidence goes under
     `docs/demos/<NNN>-<slug>/<T-ID>/`.
  4. **Release evidence**, as `docs/release-0.2.0-evidence.md` records it: the 0.1.1 pattern without the first `toy-g3` session
     (Q-toyg3-01), the routing suite and the Claude Code injection suite once each, the Copilot injection suite, and the measured
     pair.
- **To adopters, in the README** (C004-T-040): what usage reading reads and writes, that it reads local files only and sends
  nothing, and that it stays off until the constitution says `yes` (C004-REQ-103).
- **Carrier of the process note** of C004-RISK-034: when C004-T-052 reports the archive, its final report names the note, and the
  conductor records it, with a link to C004-RISK-034 in the archive, as an open question in the `00-ideation` of the next change
  that touches the lint engine or the gate order, or of CHG-003 if none is open.
