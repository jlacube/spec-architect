---
id: "C008-T-035"
title: "Review records of the report"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-10"
status: todo
depends_on: [C008-T-033]
implements: [C008-REQ-401, C008-REQ-402, C008-REQ-403, C008-REQ-407, C008-REQ-409, C008-REQ-410, C008-REQ-411, C008-REQ-412, C008-REQ-413, C008-REQ-414, C008-REQ-419]
satisfies_ac: [C008-AC-401.2, C008-AC-402.1, C008-AC-407.1, C008-AC-409.1, C008-AC-410.1, C008-AC-411.1, C008-AC-412.1, C008-AC-413.1, C008-AC-414.1, C008-AC-419.1]
verified_by: [C008-TC-403, C008-TC-412, C008-TC-417, C008-TC-418, C008-TC-420, C008-TC-421, C008-TC-422, C008-TC-914]
components: [C008-COMP-011, C008-COMP-015]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-035 — Review records of the report

## Intent

Write the executed review records of the `@record` scenarios of the assessment report (C008-DOD-011: C008-TS-403,
C008-TS-412, C008-TS-417, C008-TS-418, C008-TS-420 to C008-TS-422) and the review record of C008-DOD-018, which compares
the guard test record of C008-DOD-001 with the report: each failing row listed as a differing decision of the Rust guard,
and, with one failing row or more, the Rust guard counted as not passing the safety gates; or, when the Rust guard did not
build on REF-WIN, the report stating that it has no guard test record and fails its parity gate on Windows x64.

**Authoring:** the reviewer is an agent session that did not write the report, or P-01; the record names the reviewer ·
**Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/reviews/` | review records of C008-TS-403, C008-TS-412, C008-TS-417, C008-TS-418, C008-TS-420 to C008-TS-422, and of C008-DOD-018 |
| modify | `spikes/c008/dod-evidence.md` | rows of C008-DOD-001 (test rows and record), C008-DOD-011, C008-DOD-018 |

## Preconditions

- C008-T-033 done.

## Step outline (no production code)

1. C008-TS-403: compare the dates of the records with the G2 approval in the Gate log of `change.md`; the criteria were
   fixed at G2, before any record.
2. C008-TS-412 and C008-TS-420: trace each figure of the report to its record and summary field; recount the inputs of the
   extrapolation at commit C with the commands the report gives.
3. C008-TS-421: rerun the report's `git grep` commands at commit C and compare the counts.
4. C008-TS-417, C008-TS-418, C008-TS-422: check the limits, the soft spots and packaging routes against C008-R-001,
   C008-R-002 and the build records, and the authoring mode against the effort record. For C008-TS-417, the Examples
   row follows `stretch-step.md`: "not reached" or "reached" (completed). When it states "reached, not completed", the
   reviewer checks the other Then steps as usual and records the last one ("probes not run") as "not passed: stretch
   step reached, not completed (Q-stretch-01)", after checking that the report names the OpenCode probes as not run
   (C008-T-033 step 3); that step is no defect of the report, since no wording passes it, and it goes to P-01 with the
   stretch items, C008-DOD-009, C008-DOD-011 and DOD-G-01, at the close (C008-T-036 step 5; `10-strategy.md` §1 rule 1,
   Stretch limit).
5. C008-DOD-018: compare the guard test record's failing rows with §4 and §2 of the report.
6. Any other Then step that fails is a defect of the report or the generator, reported to the conductor; the task stays
   `in-progress` until fixed. Fill the evidence rows; log the hours; commit by path.

## Verification

- Every review record lists the reviewer, the date, the report's path and commit, each recount with its command and output, and `passed` for each Then step, except the last Then step of C008-TS-417 when `stretch-step.md` states "reached, not completed" (step 4)
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/report/run.ts --records spikes/c008/records --out spikes/c008/out/check` regenerates generated parts equal to the committed ones

## Done when

- [ ] The review records of C008-TS-403, C008-TS-412, C008-TS-417, C008-TS-418, C008-TS-420 to C008-TS-422 and C008-DOD-018 are committed with `passed` per Then step; with "reached, not completed", the last Then step of C008-TS-417 is recorded "not passed" as step 4 states and the evidence row of C008-DOD-011 notes that it awaits P-01 with C008-DOD-009 and DOD-G-01 (C008-T-036)
- [ ] Progress reported
