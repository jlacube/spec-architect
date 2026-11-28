---
id: "C008-T-013"
title: "Report generator: summary and generated report parts"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-05"
status: todo
depends_on: [C008-T-012]
implements: [C008-REQ-401, C008-REQ-406, C008-REQ-407, C008-REQ-408, C008-REQ-409, C008-REQ-414, C008-REQ-419]
satisfies_ac: [C008-AC-401.2, C008-AC-406.1, C008-AC-407.1, C008-AC-408.1, C008-AC-409.1, C008-AC-414.1, C008-AC-419.1]
verified_by: [C008-TC-402, C008-TC-410, C008-TC-411, C008-TC-413, C008-TC-414, C008-TC-415, C008-TC-416, C008-TC-432, C008-TC-433]
components: [C008-COMP-011]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-013 — Report generator: summary and generated report parts

## Intent

Write the output half of the report generator: the assessment summary (C008-IF-008) and the generated parts of the
Markdown report in the order of C008-IF-009 §2 — conclusion with what partial moves, conditions table, measured inputs
with record paths and versions, differing cases with the failing guard test rows, the effort and authoring mode, the
generated lists of the limits and the records list (C008-REQ-401, C008-REQ-406 to C008-REQ-409, C008-REQ-414,
C008-REQ-419). Each generated part carries the HTML comment of C008-IF-009 §3 item 3; generating again from the same
records gives the same parts, and the written parts already in the report are kept.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/tools/report/render.ts` | summary writer and the generated parts; `stretch_reached` is `true` when the effort record holds `hours.mcp_server`, which C008-T-014 writes exactly when `stretch-step.md` states "completed" or "reached, not completed" (0 when no `mcp_server` session ran), and `false` otherwise; the generated limits list names the stretch step as not run only when `false` (C008-REQ-410); written parts (§5 tests and other estimates, §6, §7 prose) are placeholders on the first run and kept as written on later runs |
| add | `spikes/c008/tools/report/run.ts` | entry with the options of `10-strategy.md` §1 rule 12: load, check, decide, write `assessment-summary.json` and `assessment-report.md` into `--out`; with `--check-summary <file>`, validate that file against `assessment-summary.schema.json` with the validation of `tools/report/load.ts` (the repository's `ajv` 2020-12 build, schema read in place through `tools/lib/roots.ts`), write nothing, and end with exit 0 when valid or exit 1 with the validation errors on standard error |
| add | `spikes/c008/tools/test/report-render.test.ts` | generator tests of the TS IDs in `verified_by` on the fixture records of C008-T-012; tests named "check-summary" for a valid and an invalid summary; tests named "stretch_reached" for an effort record without `hours.mcp_server`, with a positive figure and with 0 |

## Preconditions

- C008-T-012 done.

## Step outline (no production code)

1. Write the summary writer; the summary lists every record read with its path and SHA-256 (C008-CON-10).
2. Write the generated parts; figures come from the summary only (C008-IF-009 §3 item 1); paths in the report are
   relative to `<repo>` (C008-IF-009 §1).
3. Keep written parts across runs: the generator replaces only the regions between its own markers.
4. Write the `--check-summary` mode; C008-T-033 runs it on the committed summary and C008-T-034 cites its output for
   C008-IF-008 in the interface review record (DOD-G-04).
5. Write the tests; C008-TS-402 checks that the report text states exactly one conclusion for each conclusion value.
6. Log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "C008-TS-4(02|1[0134-6]|3[23])|check-summary|stretch_reached" "spikes/c008/tools/test/**/*.test.ts"`
- Running the generator twice on the fixture records gives byte-equal summaries and generated parts

## Done when

- [ ] The generator tests of C008-TS-402, C008-TS-410, C008-TS-411, C008-TS-413 to C008-TS-416, C008-TS-432 and C008-TS-433 pass on REF-WIN
- [ ] Every summary the tests write is valid against C008-IF-008, and `--check-summary` ends with exit 1 on the invalid test summary
- [ ] `stretch_reached` is `true` exactly when the effort record holds `hours.mcp_server`
- [ ] Progress reported
