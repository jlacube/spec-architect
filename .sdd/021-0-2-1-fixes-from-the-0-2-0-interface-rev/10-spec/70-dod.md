---
id: "C021-SPEC-DOD"
artifact: spec/dod
change: "CHG-021"
phase: 10-spec
status: draft
---
# C021 — Definition of Done

**Release commit:** the commit from which the packages of 0.2.1 are built. The evidence of every item is taken on it, after
`npm run build`, unless the item says otherwise. An untagged scenario is an automated test; a `@review` scenario needs an executed
record.

## Feature DoD

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C021-DOD-001 | Every scenario of C021-CAP-01 passes in the `npm run check` run on REF-WIN, in a test that carries its TS ID (C021-TS-115 to C021-TS-120 excepted), with each Examples row a case of its own; C021-TS-115 to C021-TS-120 are run by the unchanged tests that `20-capabilities/CAP-01-gates/acceptance.md` names; the report maps each of them to its test | test-report | C021-REQ-101, C021-REQ-102, C021-REQ-103, C021-REQ-104, C021-REQ-105, C021-REQ-106 |
| C021-DOD-002 | Every scenario of C021-CAP-02 passes in the run and in the form of C021-DOD-001 | test-report | C021-REQ-201, C021-REQ-202 |
| C021-DOD-003 | Every scenario of C021-CAP-03 passes in the run and in the form of C021-DOD-001, and its tests follow the containment rule of that `acceptance.md` | test-report | C021-REQ-301, C021-REQ-302 |
| C021-DOD-004 | Every untagged scenario of C021-CAP-04 passes in the run and in the form of C021-DOD-001 | test-report | C021-REQ-401, C021-REQ-402, C021-REQ-403, C021-REQ-404, C021-REQ-405 |
| C021-DOD-005 | A record for each of C021-TS-402 and C021-TS-407 names the reviewer, who did not write the text, the date and the commit, and gives the result per item; every result is `passed` | review-record | C021-REQ-401, C021-REQ-405 |
| C021-DOD-006 | For each of D1 to D4 (ideation §1), the output of its first test against the code before the fix is on record and shows the failure that the survey read from the code (C021-AS-01); the D1 run left no file outside its temporary folder | command-output | C021-REQ-101, C021-REQ-102, C021-REQ-104, C021-REQ-105, C021-REQ-301 |
| C021-DOD-007 | The benchmark of C021-NFR-001, run on REF-WIN, meets its threshold for `sdd estimate` and for `sdd gate show`; the result file under `bench/results/` holds both series of times | benchmark-report | C021-NFR-001 |
| C021-DOD-009 | After `npm run build`, `git status --porcelain plugins/architect/scripts` prints nothing, and `sdd --version` of the tracked bundle prints `0.2.1` | command-output | global |
| C021-DOD-010 | The release checks that the plan sets for each package of C021-REQ-406 are recorded as passed on the files to be published, before P-01 is asked for a go-ahead | test-report | C021-REQ-406 |
| C021-DOD-011 | P-01 has published 0.2.1: the release evidence links the tag `v0.2.1`, the GitHub release and the npm version, quotes P-01's go-ahead for each publication, and holds the record of C021-TS-408 with the result `passed` | link | C021-REQ-406 |
| C021-DOD-012 | A review record confirms that `50-interfaces/README.md` §3 is complete and has been handed to the revision of CHG-010 | review-record | global |

C021-DOD-011 records P-01's step and does not start it (C021-CON-06).

## Inherited global items

- **DOD-G-01** — applies to every scenario of the four capabilities, through C021-DOD-001 to C021-DOD-005 and C021-DOD-011. CAP-02 to
  CAP-04 have no scenario at level `eval`.
- **DOD-G-02** — applies on the release commit.
- **DOD-G-03** — applies to this repository's `.sdd/`, CHG-010 included.
- **DOD-G-04** — applies to the interface files of `50-interfaces/`; the review covers W1 to W3 and is the check of C021-GOAL-06.
- **DOD-G-05** — applies through C021-DOD-007; the inherited limits named in `30-nfr/nfr.md` stay in force.
- **DOD-G-06** — applies: `sdd archive 021` replaces C004-REQ-122 and C020-REQ-113 and adds the ADDED requirements.
- **DOD-G-07** — applies to the defects of CHG-021 at the close of the change.
