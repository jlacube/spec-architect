---
id: "C024-SPEC-DOD"
artifact: spec/dod
change: "CHG-024"
phase: 10-spec
status: draft
---
# CHG-024 — Definition of Done (lite)

"The final commit" is the last implementation commit of CHG-024. A scenario "passes" when its test passes on REF-WIN at the final commit, every
Examples row included. Scenarios, contracts and "Domain terms" are in `spec.md`.

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C024-DOD-001 | C024-TS-101 to C024-TS-117 and C024-TS-143 are automated and pass. The tests of C001-TS-124, C001-TS-906 and C005-TS-175 pass, and CHG-024 changes no expectation in them | test-report | C024-REQ-101, C024-REQ-102, C024-REQ-103 |
| C024-DOD-002 | C024-TS-118 to C024-TS-122 are automated and pass. A test fails when a row of the list of writing commands (`src/cli/writing-commands.ts`) states no treatment of a change at rest, or another one than the table "Change at rest" of C024-IF-001 | test-report | C024-REQ-104 |
| C024-DOD-003 | C024-TS-123 to C024-TS-134 are automated and pass | test-report | C024-REQ-105, C024-REQ-106, C024-REQ-107, C024-REQ-108, C024-REQ-109 |
| C024-DOD-004 | C024-TS-135 to C024-TS-138 are automated and pass. The test of C001-TS-704 passes, and CHG-024 changes no expectation in it | test-report | C024-REQ-110 |
| C024-DOD-005 | C024-TS-139 to C024-TS-142 are automated and pass | test-report | C024-REQ-111 |
| C024-DOD-006 | The eval runs that the plan names for the changed skill, agent and command texts (C001-ADR-003; ideation §9) are recorded, meet the floor of DOD-G-01 and stay within the spend that P-01 approved | test-report | C024-REQ-111 |
| C024-DOD-007 | On REF-WIN at the final commit, the benchmarks of the full lint, the quick lint and the session-start brief (`bench/lint.mjs`, `bench/lint-quick.mjs`, `bench/session-start.mjs`) meet the limits of C001-NFR-101, C001-NFR-102 and C001-NFR-104, on a fixture that holds at least one lite change with untouched templates | benchmark-report | C024-REQ-101, C024-REQ-103 |
| C024-DOD-008 | At the final commit, `git diff` against the commit before the first commit of CHG-024 shows no change under `plugins/architect/templates/lite/`. `npm run build` leaves `plugins/architect/scripts/sdd.mjs` unchanged in `git status --porcelain`, and writing the Copilot and OpenCode packages reports no `ERR-GEN-` error | command-output | global |
| C024-DOD-009 | In this repository, after one run of `sdd status --write` with the bundle of the final commit, `sdd lint` reports no `LINT-REG-001` (C024-REQ-103, "Open items") | command-output | C024-REQ-103 |
| C024-DOD-010 | A reviewer who did not write them has found: the help of `status`, `lint`, `trace`, `check` and `defect add` gives the usage lines and the option order of C024-IF-001; `plugins/architect/README.md` contradicts none of C024-IF-001; `CHANGELOG.md` names the refusals of C024-REQ-104, `sdd status <NNN>`, the help after a command group, `--change` of `sdd defect add` and `--report` | review-record | global |
| C024-DOD-011 | After the commit that records `sdd archive 024`, `.sdd/_constitution/glossary.md` holds the three rows of "Domain terms" (Untouched template, Command group, Report option) with their definitions. The archive of a lite change carries none of them (`spec.md`, Domain notes), so they are written in that same commit, after `sdd archive 024` has run. A reviewer has held each row against `spec.md` | review-record | global |

## Inherited global items

- **DOD-G-01** — applies to all 43 scenarios, which are integration tests (C024-DOD-001 to C024-DOD-005); its eval floor applies to the runs of
  C024-DOD-006.
- **DOD-G-02** — applies at the final commit.
- **DOD-G-03** — applies to this repository's `.sdd/`, after the run of C024-DOD-009.
- **DOD-G-04** — applies to C024-IF-001 to C024-IF-003 in `spec.md`, which stand in for `50-interfaces/` in a lite change.
- **DOD-G-05** — applies to the inherited limits of C024-DOD-007; this change has no NFR of its own.
- **DOD-G-06** — applies: after `sdd archive 024`, C024-REQ-101, C024-REQ-103 and C024-REQ-110 stand in `_living/` in place of C001-REQ-118,
  C001-REQ-905 and C001-REQ-704, with C024-TS-107, C024-TS-115 and C024-TS-135, which carry over C001-TS-124, C001-TS-906 and C001-TS-704.
- **DOD-G-07** — applies.
