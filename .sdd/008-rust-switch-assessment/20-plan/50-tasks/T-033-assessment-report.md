---
id: "C008-T-033"
title: "Assessment summary and report"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-10"
status: todo
depends_on: [C008-T-026, C008-T-028, C008-T-029, C008-T-030, C008-T-031, C008-T-032]
implements: [C008-REQ-401, C008-REQ-402, C008-REQ-403, C008-REQ-404, C008-REQ-405, C008-REQ-406, C008-REQ-407, C008-REQ-408, C008-REQ-409, C008-REQ-410, C008-REQ-411, C008-REQ-412, C008-REQ-413, C008-REQ-414, C008-REQ-418, C008-REQ-419]
satisfies_ac: [C008-AC-401.2, C008-AC-407.1, C008-AC-410.1, C008-AC-411.1, C008-AC-412.1, C008-AC-413.1, C008-AC-414.1]
verified_by: [C008-TC-403, C008-TC-412, C008-TC-417, C008-TC-418, C008-TC-420, C008-TC-421, C008-TC-422]
components: [C008-COMP-011]
risk_refs: [C008-RISK-003, C008-RISK-005]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-033 — Assessment summary and report

## Intent

Run the report generator on the committed records to write the assessment summary and the generated parts of the report
(C008-REQ-401 to C008-REQ-409, C008-REQ-412, C008-REQ-414, C008-REQ-418, C008-REQ-419; C008-CON-10, C008-CON-11), then
write the written parts: the tests that do not carry over with their counts at commit C and the searches that counted them
(C008-REQ-413), the Rust soft spots of C008-R-002 and of the spike and the packaging routes of C008-R-001 that the
measured sizes allow (C008-REQ-411), and the limits (C008-REQ-410), including the deny-message differences after the rule
code (C008-IF-009 §2 row 7). No computed value is typed by hand.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike` (after the effort record)

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/assessment-summary.json` | written by the generator |
| add | `spikes/c008/records/assessment-report.md` | generated parts by the generator; written parts §5 (tests, other estimates), §6 and §7 by the implementer |
| modify | `spikes/c008/dod-evidence.md` | rows of C008-DOD-010 (generator tests in the test report of C008-T-024) and C008-DOD-011 (report path and commit) |

## Preconditions

- C008-T-026, C008-T-028 to C008-T-031 and C008-T-032 done: every record of the summary is committed.

## Step outline (no production code)

1. Run the generator on `spikes/c008/records/`. A stop is not a finding: C008-ERR-010 or C008-ERR-013 means a record to
   correct or rerun; C008-ERR-011 a missing record; C008-ERR-012 a bench session to redo (C008-T-026 reopened);
   C008-ERR-014 a reference miss, which is a spec defect (`10-strategy.md` §1 rule 5).
2. Write §5's test lists: count, at commit C, the test files that import `src/` or call `runCli` and the test files that
   spawn the bundle, with the exact `git grep` commands in the report so that a reviewer can recount (C008-TS-421).
3. Write §6 from C008-R-002, C008-R-001 §C and §D and the sizes of the build records; write §7's limits, each in its own
   paragraph, beside the generated list of Bun failures and targets not built (C008-TS-417). When `stretch-step.md`
   states "reached, not completed", one paragraph states that the stretch step was reached but not completed at its
   limit, with the stretch figure, which of C008-TS-314 to C008-TS-316 pass, and that its OpenCode probes C008-TS-317
   and C008-TS-318 were not run (summary `stretch_reached` stays `true`, C008-T-013); C008-T-035 records the effect on
   C008-TS-417 and C008-T-036 brings it to P-01 (`10-strategy.md` §1 rule 1, Stretch limit).
4. Run the generator again; the generated parts must be unchanged and the written parts kept (C008-IF-009 §3).
5. Check the report for absolute paths of REF-WIN's profile folder; none may remain (C008-IF-009 §1). Log the hours;
   commit by path.
6. Validate the committed summary with the report tool's `--check-summary` mode (`10-strategy.md` §1 rule 12;
   C008-T-013; command under Verification); exit 1 is a defect of the generator, reported to the conductor, and the
   task stays `in-progress` until a regenerated summary is valid.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/report/run.ts --records spikes/c008/records --out spikes/c008/records` ends with exit 0
- The report text states exactly one conclusion, and a second generator run leaves `git diff --stat` empty
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/report/run.ts --check-summary spikes/c008/records/assessment-summary.json` ends with exit 0 on the committed summary (C008-IF-008)

## Done when

- [ ] The summary and the report are committed; the report states one conclusion and every section of C008-IF-009 §2
- [ ] The committed summary is valid against C008-IF-008 by `--check-summary`; the task report notes the command and its output
- [ ] Each written part cites figures by summary field or record path only (C008-IF-009 §3 item 2)
- [ ] Progress reported
