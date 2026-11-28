---
id: "C008-T-012"
title: "Report generator: record checks, conditions and conclusion"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-05"
status: todo
depends_on: [C008-T-002]
implements: [C008-REQ-401, C008-REQ-402, C008-REQ-403, C008-REQ-404, C008-REQ-405, C008-REQ-412, C008-REQ-418]
satisfies_ac: [C008-AC-401.1, C008-AC-402.1, C008-AC-403.1, C008-AC-404.1, C008-AC-405.1, C008-AC-412.1, C008-AC-418.1]
verified_by: [C008-TC-401, C008-TC-404, C008-TC-405, C008-TC-406, C008-TC-407, C008-TC-408, C008-TC-409, C008-TC-419, C008-TC-429, C008-TC-430, C008-TC-431, C008-TC-434, C008-TC-435]
components: [C008-COMP-011]
risk_refs: [C008-RISK-003]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-012 — Report generator: record checks, conditions and conclusion

## Intent

Write the computing half of the report generator (flow F10): read the records, validate each against its schema
(C008-ERR-010), check completeness, the single unchanged REF-WIN bench session with a measured reference, the commits and
the guard test record (C008-ERR-011 to C008-ERR-014), compute the 13 conditions by `10-spec/40-domain/state-machines.md`
§3.1 to §3.3, the extrapolated effort or its absence, and the conclusion by first match (C008-REQ-401 to C008-REQ-405,
C008-REQ-412, C008-REQ-418; C008-CON-11). Findings change the conditions, never whether the summary is written
(C008-INV-37). Rendering follows in C008-T-013.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/tools/report/load.ts` | record discovery under `--records` (the `.json` files of the kind sub-folders `parity/`, `guard-tests/`, `timing/`, `build/`, `probes/`, `effort/`; the files at the folder's top and the probe evidence are not records), SHA-256 per file, validation with the repository's `ajv` 2020-12 build against the schemas read in place from `10-spec/50-interfaces/` of the change folder that `tools/lib/roots.ts` finds (live or archived, C008-T-002; C008-ADR-002 item 4); C008-ERR-010 |
| add | `spikes/c008/tools/report/checks.ts` | completeness with the build records "not-built" that stand in place of the records they rule out (C008-ERR-011), one unchanged session and a measured reference (C008-ERR-012), commits (C008-ERR-013), reference misses (C008-ERR-014) |
| add | `spikes/c008/tools/report/decide.ts` | the conditions per arm (parity per platform target with targets not built and failing guard test rows, launch, fail-safe, speed with refused records, effort), the effort formula of C008-REQ-412 with 40-hour maintainer-weeks and the no-figure case of C008-REQ-418, first match in the order of C008-REQ-401 |
| add | `spikes/c008/tools/test/report-decide.test.ts` | decision tests with the base inputs of C008-CAP-04 acceptance; generator tests of the stopping rows |
| add | `spikes/c008/tools/test/fixtures/records/` | fixture records valid against their schemas: one complete set of the base inputs, varied per row by the tests |

## Preconditions

- C008-T-002 done (record reader, named roots).

## Step outline (no production code)

1. Build the fixture record set of the base inputs first and check that each file is valid against its schema.
2. Write the loader and the checks; every stop writes one line `<code>: <message>` on standard error and no summary.
3. Write the decision step as a pure function from the loaded records to the conditions and the conclusion; the
   assessment summary (C008-IF-008) is its output shape.
4. Write the decision and generator tests, one case per Examples row, names starting with the TS ID.
5. Log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "C008-TS-4(0[1456789]|19|29|3[0145])" "spikes/c008/tools/test/**/*.test.ts"`

## Done when

- [ ] The decision and generator tests of C008-TS-401, C008-TS-404 to C008-TS-409, C008-TS-419, C008-TS-429 to C008-TS-431, C008-TS-434 and C008-TS-435 pass on REF-WIN, each Examples row a case
- [ ] Progress reported
