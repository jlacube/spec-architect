---
id: "C008-T-034"
title: "Review records of the measures"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-10"
status: todo
depends_on: [C008-T-033]
implements: [C008-REQ-113, C008-REQ-114, C008-REQ-115, C008-REQ-116, C008-REQ-117, C008-REQ-118, C008-REQ-201, C008-REQ-202, C008-REQ-209, C008-REQ-212, C008-REQ-301, C008-REQ-302, C008-REQ-305, C008-REQ-307]
satisfies_ac: [C008-AC-113.1, C008-AC-114.1, C008-AC-115.1, C008-AC-116.1, C008-AC-117.1, C008-AC-118.1, C008-AC-201.1, C008-AC-202.1, C008-AC-209.1, C008-AC-212.1, C008-AC-302.1, C008-AC-305.1, C008-AC-307.1]
verified_by: [C008-TC-141, C008-TC-142, C008-TC-143, C008-TC-144, C008-TC-145, C008-TC-146, C008-TC-147, C008-TC-148, C008-TC-201, C008-TC-202, C008-TC-203, C008-TC-204, C008-TC-205, C008-TC-206, C008-TC-209, C008-TC-214, C008-TC-217, C008-TC-220, C008-TC-221, C008-TC-222, C008-TC-223, C008-TC-304, C008-TC-308, C008-TC-311, C008-TC-312, C008-TC-313, C008-TC-915]
components: [C008-COMP-006, C008-COMP-007, C008-COMP-008, C008-COMP-009, C008-COMP-010]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-034 — Review records of the measures

## Intent

Write the executed review records of the `@record` scenarios that inspect the measured records, and collect the
metric-snapshot and command-output evidence of the measures: C008-DOD-003, C008-DOD-004, C008-DOD-005, C008-DOD-007,
C008-DOD-008 (reviews and the probe-record presence), C008-DOD-013, C008-DOD-015, C008-DOD-016 and C008-DOD-019. Each
review record names the reviewer, the date, the path and commit of each record read, each recount with its command and
output, and the result of each Then step (C008-CAP-01 to C008-CAP-03 acceptance, `@record`). It also writes the
interface review record of DOD-G-04 (C008-TC-915), whose evidence row C008-T-036 fills.

**Authoring:** the reviewer is an agent session that did not produce the record under review, or P-01; the record names
the reviewer · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/reviews/` | one review record per scenario group: C008-TS-141 to C008-TS-143; C008-TS-144 to C008-TS-148; the `@record` scenarios of C008-CAP-02 (C008-TS-201 to C008-TS-206, C008-TS-209, C008-TS-214, C008-TS-217, C008-TS-220 to C008-TS-223); C008-TS-304, C008-TS-308 and C008-TS-311 to C008-TS-313; and the interface review record of DOD-G-04 |
| modify | `spikes/c008/dod-evidence.md` | rows of C008-DOD-003 to C008-DOD-005, C008-DOD-007, C008-DOD-008, C008-DOD-013, C008-DOD-015, C008-DOD-016, C008-DOD-019 |

## Preconditions

- C008-T-033 done: the report cites the parity results that C008-TS-141 inspects.

## Step outline (no production code)

1. For each scenario, open the records it names at their committed paths and commit, apply each Then step, and write the
   result; a conditional scenario states whether its Given occurred (C008-CAP-02 acceptance, `@record`).
2. Recount the effort record's lines at commit C with the Grep count of the pattern "." and write each command and its
   output (C008-TS-145, C008-TS-146); compare the crate lists with `cargo metadata` of each target built, the server's only when it built (C008-TS-148).
   For C008-TS-144, read the Examples row that `stretch-step.md` selects: "reached" when it states "completed" or
   "reached, not completed", "not reached" otherwise; in the "reached" row the effort record's `mcp_server` is the third
   figure, 0 when P-01 stopped the step before its first session. Recount from the hours log the box count of the
   end-of-port line and, when reached, the stretch figure of `stretch-step.md`, and check each against its limit plus
   the stated overrun of the last session, or against P-01's words for an earlier stop (`10-strategy.md` §1 rule 1,
   Taking a limit).
3. Check the probe records against the Examples rows of C008-TS-301 to C008-TS-303, C008-TS-305 to C008-TS-307,
   C008-TS-309 and C008-TS-310 for C008-DOD-008.
4. Write the interface review record of DOD-G-04 (C008-TC-915), one line per item with its evidence and the result:
   for C008-IF-003 to C008-IF-007, C008-IF-010 and C008-IF-011, the run of the report generator on the committed
   records (C008-T-033) that ended without C008-ERR-010, with the records' paths and commit C; for C008-IF-008, the
   reviewer's own run of
   `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/report/run.ts --check-summary spikes/c008/records/assessment-summary.json`
   on the committed summary, with the summary's commit, the command and its output (exit 0; C008-T-013, C008-T-033),
   since the loader does not read the summary; for C008-IF-002, the
   parity results of commit C, which the driver writes only after its corpus check passed (no C008-ERR-003); for the
   report conventions of C008-IF-009 §1 to §3, the generator tests of C008-TS-402, C008-TS-411 and C008-TS-413 in the
   test report of C008-T-024 and the report files that the run of C008-T-033 wrote; for C008-IF-001, the guard test record of commit C, its failing rows read as findings
   and not as contract breaches (Q-parity-01; C008-DOD-018), or the build record "not-built" that stands in its place
   (C008-DOD-001); for each of C008-ERR-001 to C008-ERR-014, the scenario test that shows the code, by its TS ID and the
   test report of C008-T-024; and for the shipped interfaces, C008-DOD-014 (C008-CON-01). The go/no-go form of
   C008-IF-009 §4 is reviewed by the review record of C008-TS-423 to C008-TS-428 in C008-T-036.
5. A Then step that fails is not a finding of the arm: it is an error of a record or a tool; report it to the conductor
   with the record path, and the task stays `in-progress` until the record is redone.
6. Fill the evidence rows; log the hours; commit by path.

## Verification

- Every review record lists the reviewer, the date, the records with paths and commit, and `passed` for each Then step
- The interface review record gives, for C008-IF-008, the `--check-summary` command on `spikes/c008/records/assessment-summary.json` with its output and exit 0
- `spikes/c008/dod-evidence.md` names evidence for C008-DOD-003 to C008-DOD-005, C008-DOD-007, C008-DOD-008, C008-DOD-013, C008-DOD-015, C008-DOD-016 and C008-DOD-019

## Done when

- [ ] The review records of the scenarios in `verified_by` are committed with `passed` per Then step
- [ ] The interface review record of DOD-G-04 names evidence and a result for C008-IF-001 to C008-IF-011 and for C008-ERR-001 to C008-ERR-014, C008-IF-008 by the `--check-summary` validation of the committed summary
- [ ] The evidence rows of the measures are filled
- [ ] Progress reported
