---
id: C021-T-012
title: "Record the waived results of CHG-004, hand over to CHG-010 and archive CHG-021"
change: CHG-021
phase: 20-plan
artifact: plan/task
archive_task: true
milestone: C021-M-07
status: todo
depends_on: [C021-T-011]
implements: [C021-REQ-103, C021-REQ-401]
satisfies_ac: [C021-AC-103.1, C021-AC-401.1]
verified_by: [C021-TS-114, C021-TS-401, C021-TC-075, C021-TC-076]
components: [C021-COMP-003]
risk_refs: [C021-RISK-004, C021-RISK-005, C021-RISK-006]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C021-T-012 — Record the waived results of CHG-004, hand over to CHG-010 and archive CHG-021

## Intent

Close the change: write the full values of the four results that CHG-004 left open (C021-ADR-003), give the revision of CHG-010 its list
(C021-DOD-012), and archive CHG-021 into the living specs, where C021-REQ-103 replaces C020-REQ-113 and C021-REQ-401 replaces C004-REQ-122.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `docs/nfr-results.md` | the four rows of §9 |
| modify | `docs/chg021-evidence.md` | C021-DOD-012, DOD-G-03, DOD-G-06, DOD-G-07 |
| modify | `.sdd/_living/`, `.sdd/_constitution/glossary.md` | written by `sdd archive`; then by hand the prose that names the replaced C020-REQ-113, and missing glossary rows |
| rename | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/` | to `.sdd/_archive/021-0-2-1-fixes-from-the-0-2-0-interface-rev/`, by `sdd archive` |

## Preconditions

- C021-T-011 done; no defect open (DOD-G-07); P-01's go-ahead for the archive.

## Step outline (no production code)

1. Set this task `in-progress`; it keeps that status in the archive.
2. Run `sdd gate show 021 20-plan` and read the lines `Target total`, `Target working time`, `Target sdd calls` and `Quality`. The first three
   are those after the last G3 approval. Write each value with its limit, its verdict and the number of entries it rests on into the four rows
   of `docs/nfr-results.md` §9, as the value of the full change. A missed limit is recorded as missed. Do not use `sdd usage` for this: it
   can append entries.
3. The lite value of each row stays `pending`, waiting for the next lite change to start. The record names CHG-020 as left out, with its 6
   errors after a gate against a limit of 1 (Q-litechange-01).
4. Ask the conductor for the reviewer of C021-DOD-012, whom the conductor then appoints: never the author of the list or of the code. The
   reviewer confirms that the nine items of `10-spec/50-interfaces/README.md` §3 are complete against the code as released and against the
   files of CHG-010, which are not edited. The record names the archived path of the list, and the conductor confirms in it that the
   revision of CHG-010 will take the list as its input (C021-DOD-012).
5. Run `sdd stale check 021`, then `sdd lint` on the workspace and keep its error list. Run `sdd archive 021 --dry-run`: any WARN-CLI-007 is shown
   to P-01 first, then the operations. **P-01** confirms the preview.
6. Commit the state of the change folder. Run `sdd archive 021`, then the lint again, and compare the error lists (DOD-G-03).
7. In the living files, correct the prose that names C020-REQ-113 as in force: the row "Revision request" of the glossary and the Domain
   note in `CAP-conductor.md` (`30-impact/regression-set.md` §6). Check that the six terms of the glossary delta arrived, add a
   missing one by hand, and have these edits reviewed.
8. Write the evidence entries and commit the archive with them in one commit. With a new error finding, commit nothing, leave the
   files as they are, run no further `sdd` command and tell the conductor: `sdd task set` refuses an archived change (ERR-CLI-014).
9. Run `npm run check` once with the change folder in the archive.

## Verification

- `sdd archive 021 --dry-run`: exit 0 before step 6
- `change.md` in the archived folder has `status: archived`, and `sdd status` no longer lists CHG-021
- `npm run check`: exit 0 after the archive commit
- Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-012/`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive.

## Done when

- [ ] The four rows of `docs/nfr-results.md` §9 hold the full value with its number of entries, and the lite value as `pending` with the note on CHG-020
- [ ] The record of C021-DOD-012 names its reviewer and the nine items
- [ ] `.sdd/_archive/021-0-2-1-fixes-from-the-0-2-0-interface-rev/` exists, and DOD-G-03, DOD-G-06 and DOD-G-07 have their evidence
- [ ] No living text names C020-REQ-113 or C004-REQ-122 as the requirement in force
- [ ] Demo run, when made, gave its Expected result; evidence is in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-012/`; not required when P-01 archives the change by /architect:archive
