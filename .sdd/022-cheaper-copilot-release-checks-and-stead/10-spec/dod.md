---
id: "C022-SPEC-DOD"
artifact: spec/dod
change: "CHG-022"
phase: 10-spec
status: draft
---
# CHG-022 — Definition of Done (lite)

"The final commit" is the last implementation commit of CHG-022. An automated scenario "passes" when its test passes on REF-WIN at the final commit,
every Examples row included. "Recorded" means in `docs/chg022-evidence.md`, with date, commit and result, and without a user name. Scenarios,
contracts and terms are in `spec.md`.

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C022-DOD-001 | C022-TS-101 to C022-TS-105 are automated and pass. The tests of C001-TS-1118, C001-TS-1120 and C002-TS-601 pass, and CHG-022 changes no expectation in them | test-report | C022-REQ-101, C022-REQ-102, C022-REQ-103 |
| C022-DOD-002 | C022-TS-106 is automated and passes | test-report | C022-REQ-104 |
| C022-DOD-003 | C022-TS-107, C022-TS-108, C022-TS-111 and C022-TS-112 are automated and pass | test-report | C022-REQ-105 |
| C022-DOD-004 | `docs/unsteady-tests.md` holds the stability record of `output-caps` and that of `C001-TS-705`. A reviewer who wrote neither has found for each: the ending follows from its series; a stated cause is supported by its evidence; the field on P-01's decision is right for that cause, and a fault in the test or the product that is not fixed names the defect or change that tracks it; the lines on other work say what ran during each series; no private data, which means no user name, no absolute path and no process that does not belong to the run. C022-TS-110 is reviewed with the same result. Each test whose ending is open has been reported to P-01 as open | review-record | C022-REQ-105, C022-REQ-106 |
| C022-DOD-005 | C022-TS-114 and C022-TS-115 are automated and pass | test-report | C022-REQ-106 |
| C022-DOD-006 | C022-TS-116 and C022-TS-117 are automated and pass. `tests/unit/check/coverage.test.ts` passes, and CHG-022 changes no threshold and no expectation in it | test-report | C022-REQ-107 |
| C022-DOD-007 | C022-TS-118 is done at the final commit, both rows, and recorded with the readings of `git status --porcelain` and the hashes of both bundles | command-output | C022-REQ-107 |
| C022-DOD-008 | C022-TS-119, C022-TS-120, C022-TS-122 to C022-TS-124 and C022-TS-126 to C022-TS-129 are automated and pass. `tests/unit/check/test-runner.test.ts` passes, and CHG-022 changes no expectation in it | test-report | C022-REQ-108, C022-REQ-109, C022-REQ-110 |
| C022-DOD-009 | C022-TS-113 and C022-TS-125 are done by hand on REF-WIN, every row, and recorded with the output of the commands | command-output | C022-REQ-105, C022-REQ-108, C022-REQ-109 |
| C022-DOD-010 | Two daily checks and one full check have run one after the other on REF-WIN with Node 22 at the final commit, with nothing else running and no standby gap, and each has passed. Their three time reports are recorded side by side, and `whole check` of each daily check is at most 20 min 0 s. If one is longer, the list of slowest test files has gone to P-01, and P-01's decision is recorded with its date. In all three outputs a progress line comes once per 60 s while test files run | benchmark-report | C022-NFR-001, C022-REQ-101, C022-REQ-102, C022-REQ-108 |
| C022-DOD-011 | `npm run check` passes on REF-WIN at the final commit with all ten steps, `coverage` not skipped. Its time report and result lines are recorded. The full check of C022-DOD-010 counts; a daily check does not | command-output | global |
| C022-DOD-012 | After the commit that records `sdd archive 022`, `.sdd/_constitution/glossary.md` holds every row of "Domain terms" and "System names" of `spec.md` with its definition or component. The archive of a lite change carries none of them (`spec.md`, Domain notes), so they are written in that same commit, after `sdd archive 022` has run. A reviewer has held each row against `spec.md` | review-record | global |
| C022-DOD-013 | A reviewer who did not write them has found that the comments at the head of `scripts/check.mjs` and `scripts/test.mjs` and the text of `docs/nfr-results.md` §4 that describes today's method agree with the change: no text says that a coverage run rewrites the shipped bundles or that they have to be restored after it. Results with an earlier date stay as they are | review-record | global |

## Inherited global items

- **DOD-G-01** — applies to all 27 scenarios: 23 automated (C022-DOD-001 to C022-DOD-003, C022-DOD-005, C022-DOD-006, C022-DOD-008), four with an
  executed record (C022-DOD-004, C022-DOD-007, C022-DOD-009). No scenario is an eval.
- **DOD-G-02** — applies through C022-DOD-011.
- **DOD-G-03** — applies to this repository's `.sdd/`.
- **DOD-G-04** — applies to C022-IF-001 to C022-IF-003 in `spec.md`, which stand in for `50-interfaces/` in a lite change.
- **DOD-G-05** — applies to C022-NFR-001 through C022-DOD-010.
- **DOD-G-06** — applies: after `sdd archive 022` the ten requirements stand in `_living/` as added.
- **DOD-G-07** — applies.
