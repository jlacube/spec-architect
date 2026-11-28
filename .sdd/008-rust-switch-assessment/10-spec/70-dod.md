---
id: "C008-SPEC-DOD"
artifact: spec/dod
change: "CHG-008"
phase: 10-spec
status: draft
---
# C008 — Definition of Done

Scenarios and their methods (untagged, `@record`, `@probe`): the head of each capability's `acceptance.md`. No scenario is
`@eval`. **Commit C** — the commit of the corpora that the assessment report uses (C008-REQ-113). **Final implementation
commit** — the last commit of a CHG-008 task; the evidence of every item is taken on it or on the records it holds. The
places of the records, the report and the test commands are set in 20-plan.

**Any conclusion meets this DoD.** The thresholds of the four conclusions are criteria of the assessment report
(C008-REQ-401 to C008-REQ-406), not NFRs (C008-CON-06). No item below asks for a given conclusion: a no-go, including one
reached because an arm fails the safety gates, meets every item whose scenarios pass.

**Finding scenarios** (Q-parity-01). The Rust guard's own scenarios, C008-TS-101 to C008-TS-120, C008-TS-149 and
C008-TS-153 to C008-TS-155, must run and have their results recorded, in the guard test record (C008-IF-011) or, for
C008-TS-105 and C008-TS-112, in the parity results. A failing case is a finding, not a failure of this DoD: the
assessment report lists it as a differing decision of the Rust guard, and it rules out a go for the Rust guard
(C008-DOD-001, C008-DOD-003, C008-DOD-018). When the Rust guard did not build on REF-WIN, none of them can run: its
REF-WIN build record "not-built" stands in place of their records, and the report shows the Rust guard failing its
parity gate (C008-TS-429), so a spike that stops before a Rust guard builds still closes the change (C008-CON-06;
Q-parity-01). Every other scenario must pass: those of the parity driver, the spike bench, the probes and the report,
and the Node reference must meet the fixed values of the comparing rows (C008-DOD-019).

## Feature DoD

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C008-DOD-001 | Every scenario of C008-REQ-101 to C008-REQ-105, C008-REQ-119, C008-REQ-120 and C008-REQ-420 other than C008-TS-105 and C008-TS-112 (C008-TS-101 to C008-TS-104, C008-TS-106 to C008-TS-111, C008-TS-113 to C008-TS-120, C008-TS-149 and C008-TS-153 to C008-TS-155) is an automated Rust guard test that carries its TS ID, with each Examples row a case of its own, and has run on REF-WIN against the release build of the Rust guard whose REF-WIN parity result the assessment report uses; the guard test record (C008-IF-011) of that run gives the result of each case. Or, when the Rust guard's REF-WIN build record has the outcome "not-built", the tests exist as above and that build record stands in place of the run and of the guard test record, the report showing the Rust guard with no guard test record and failing its parity gate on Windows x64 (C008-TS-429). A failing case is a finding (Q-parity-01) and does not fail this item | test-report | C008-REQ-101, C008-REQ-102, C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420 |
| C008-DOD-002 | Every untagged scenario of C008-REQ-106 to C008-REQ-112 and C008-REQ-121 (C008-TS-121 to C008-TS-140, C008-TS-150 to C008-TS-152 and C008-TS-156) is an automated driver test or parity run that carries its TS ID, with each Examples row a case of its own, and passes on REF-WIN | test-report | C008-REQ-106, C008-REQ-107, C008-REQ-108, C008-REQ-109, C008-REQ-110, C008-REQ-111, C008-REQ-112, C008-REQ-121 |
| C008-DOD-003 | C008-TS-105 and C008-TS-112 have run: the parity results of the Rust guard on REF-WIN at commit C exist, are valid against C008-IF-003, and the assessment report cites them with their numbers of applicable cases, differing decisions and false allows. Or, when the Rust guard's REF-WIN build record has the outcome "not-built", that build record stands in place of the two parity results, and the assessment report lists Windows x64 as not built in the Rust guard's parity gate (C008-TS-429). A number above 0 is a finding (Q-parity-01) that fails the Rust guard's parity gate, not this item | metric-snapshot | C008-REQ-101, C008-REQ-102, C008-REQ-112 |
| C008-DOD-004 | A review record of C008-TS-141, C008-TS-142 and C008-TS-143 gives, per Then step, the parity result read with its path and the result `passed` | review-record | C008-REQ-113, C008-REQ-114 |
| C008-DOD-005 | A review record of C008-TS-144 to C008-TS-148 gives, per Then step, the effort record's path and commit, each recount with the command and its output, and the result `passed` | review-record | C008-REQ-115, C008-REQ-116, C008-REQ-117, C008-REQ-118 |
| C008-DOD-006 | Every untagged scenario of C008-CAP-02 (C008-TS-207, C008-TS-208, C008-TS-210 to C008-TS-213, C008-TS-215, C008-TS-216, C008-TS-218, C008-TS-219, C008-TS-224 to C008-TS-229) is an automated bench test that carries its TS ID and passes on REF-WIN | test-report | C008-REQ-202, C008-REQ-203, C008-REQ-204, C008-REQ-205, C008-REQ-206, C008-REQ-207, C008-REQ-208, C008-REQ-213, C008-REQ-214 |
| C008-DOD-007 | A review record of each `@record` scenario of C008-CAP-02 (C008-TS-201 to C008-TS-206, C008-TS-209, C008-TS-214, C008-TS-217, C008-TS-220 to C008-TS-223) gives the records read with their paths, for a conditional scenario whether its Given occurred, and the result `passed` per Then step | review-record | C008-REQ-201, C008-REQ-202, C008-REQ-203, C008-REQ-206, C008-REQ-207, C008-REQ-209, C008-REQ-210, C008-REQ-211, C008-REQ-212 |
| C008-DOD-008 | An executed probe record exists for each Examples row of C008-TS-301, C008-TS-302, C008-TS-303, C008-TS-305, C008-TS-306, C008-TS-307, C008-TS-309 and C008-TS-310, or, for a row whose arm has no build to probe, the build record not built that stands in its place (C008-CAP-03 acceptance, Arm not built), and a review record of C008-TS-304, C008-TS-308 and C008-TS-311 to C008-TS-313 gives the result `passed` per Then step; every probe ran on REF-WIN in a probe repository | review-record | C008-REQ-301, C008-REQ-302, C008-REQ-303, C008-REQ-304, C008-REQ-305, C008-REQ-306, C008-REQ-307 |
| C008-DOD-009 | Either C008-TS-314 to C008-TS-316 pass as automated tests that carry their TS IDs and C008-TS-317 and C008-TS-318 have executed probe records, or a record states that the stretch step was not reached, with the hours of the guard spike against the time box that 20-plan sets (C008-CON-07) | test-report | C008-REQ-308, C008-REQ-309, C008-REQ-310, C008-REQ-311 |
| C008-DOD-010 | Every untagged scenario of C008-CAP-04 (C008-TS-401, C008-TS-402, C008-TS-404 to C008-TS-411, C008-TS-413 to C008-TS-416, C008-TS-419, C008-TS-429 to C008-TS-436) is an automated decision or generator test of the report generator (C008-COMP-011), or for C008-TS-436 a suite test of the Rust guard test suite (C008-COMP-015) with stub arms, that carries its TS ID, with each Examples row a case of its own, and passes on REF-WIN | test-report | C008-REQ-401, C008-REQ-402, C008-REQ-403, C008-REQ-404, C008-REQ-405, C008-REQ-406, C008-REQ-407, C008-REQ-408, C008-REQ-409, C008-REQ-412, C008-REQ-418, C008-REQ-419 |
| C008-DOD-011 | A review record of C008-TS-403, C008-TS-412, C008-TS-417, C008-TS-418 and C008-TS-420 to C008-TS-422 gives the assessment report's path and commit, each recount with its command and output, and the result `passed` per Then step; the report states exactly one conclusion | review-record | C008-REQ-401, C008-REQ-403, C008-REQ-407, C008-REQ-410, C008-REQ-411, C008-REQ-412, C008-REQ-413, C008-REQ-414 |
| C008-DOD-012 | A review record of C008-TS-423 to C008-TS-428 gives the go/no-go record's path, P-01's message that it cites with its date, and the result `passed` per Then step | review-record | C008-REQ-415, C008-REQ-416, C008-REQ-417 |
| C008-DOD-013 | The parity result of the Node arm without the compile cache on REF-WIN, with its `sdd.mjs` built from commit C, shows 0 differing decisions, error readings included, over every applicable case, and the in-process corpus tests pass at commit C | metric-snapshot | C008-NFR-301 |
| C008-DOD-014 | `git log --name-only` over the commits whose message starts with a C008 task ID, from the approval of 20-plan to the final implementation commit, lists no file under `src/`, `plugins/` or `scripts/` and not `package.json` | command-output | C008-NFR-401 |
| C008-DOD-015 | The licence check of C008-NFR-801 over the normal dependencies of each release build of the Rust guard, and of the Rust sdd-mcp server if built, reports 0 linked crates outside the constitution's allowlist on each platform target built, and the effort record gives its output per platform target | command-output | C008-NFR-801 |
| C008-DOD-016 | After the last parity run and the last cold run of the spike on REF-WIN, the operating system's temporary folder holds no fixture folder that the parity driver built and no fresh copy or cache folder that the spike bench made, as a listing taken then shows | command-output | C008-REQ-111, C008-REQ-208 |
| C008-DOD-017 | `git log --name-only` over the same commits as C008-DOD-014 lists no file under `tests/guards/` and no file under `bench/`: the two corpora, the in-process guard tests and the guard bench stay as they are (C008-CON-03; C008-COMP-004, C008-COMP-005) | command-output | global |
| C008-DOD-018 | A review record compares the guard test record (C008-IF-011) of C008-DOD-001 with the assessment report: each failing row of that record is listed in the report as a differing decision of the Rust guard, with its TS ID and Examples row, the outcome expected and the outcome observed, and when at least one row failed, the report counts the Rust guard as not passing the safety gates, so that the conditions of Rust go and of partial do not hold (Q-parity-01); a guard test record without a failing row passes with the review record that shows it. When the Rust guard's REF-WIN build record has the outcome "not-built", the review record shows instead that the report states that the Rust guard has no guard test record and fails its parity gate on Windows x64, so that Rust go and partial do not hold (C008-TS-429) | review-record | C008-REQ-402, C008-REQ-409, C008-REQ-419 |
| C008-DOD-019 | The guard test record of C008-DOD-001 holds no row with the outcome reference-miss (`reference_misses` 0): the Node reference built from commit C meets every value that a comparing row fixes (C008-TS-101, C008-TS-103, C008-TS-104, C008-TS-107, C008-TS-109). A reference miss is a defect of the row, or a change of the Node arm since the value was written, and is fixed through a revision of the row and a new run, never weighed as a finding (C008-ERR-014). When the Rust guard's REF-WIN build record has the outcome "not-built", that build record stands in place of the guard test record (C008-DOD-001) | metric-snapshot | C008-REQ-419 |

## Inherited global items

- **DOD-G-01** — applies to every scenario of the four capabilities. C008-DOD-001, C008-DOD-002, C008-DOD-006,
  C008-DOD-009 and C008-DOD-010 are its instances for the automated scenarios; C008-DOD-004, C008-DOD-005, C008-DOD-007,
  C008-DOD-008, C008-DOD-011 and C008-DOD-012 for the `@record` and `@probe` scenarios (manual, executed record). A
  conditional scenario whose Given did not occur passes with the record that shows it. For the finding scenarios
  (C008-TS-101 to C008-TS-120, C008-TS-149, C008-TS-153 to C008-TS-155), P-01's answer to Q-parity-01 decides that a
  failing case does not fail the change's DoD: it is recorded (C008-DOD-001, C008-DOD-003), or replaced by the build
  record "not-built" of a Rust guard that did not build on REF-WIN, and weighed in the report (C008-DOD-018); the Node
  reference must meet the fixed values of the comparing rows (C008-DOD-019). No scenario is
  `@eval`, so the eval floor does not apply: the probes observe how a host handles a hook command and use no eval runner.
- **DOD-G-02** — applies on the final implementation commit. The spike changes no file that `npm run check` builds or
  checks under `src/`, `plugins/`, `scripts/` or `package.json` (C008-DOD-014); the spike's own tests run by the command
  that 20-plan sets.
- **DOD-G-03** — applies to this repository's `.sdd/`.
- **DOD-G-04** — applies to the interfaces of CHG-008 in `50-interfaces/`, C008-IF-001 to C008-IF-011, and to the error
  codes C008-ERR-001 to C008-ERR-014 of `50-interfaces/errors.md`; the scenarios that name an error code are listed in
  the coverage tables of the four `acceptance.md`. The shipped public interfaces are not changed (C008-CON-01).
- **DOD-G-05** — applies to C008-NFR-301 (C008-DOD-013), C008-NFR-401 (C008-DOD-014) and C008-NFR-801 (C008-DOD-015).
  The thresholds of the four conclusions are not NFRs (C008-CON-06), so a no-go meets this item. The constitution's NFR
  defaults bind the shipped runtime, which the change does not alter; the assessment report cites two of them as
  references (`30-nfr/nfr.md`).
- **DOD-G-06** — applies as `sdd archive 008` defines it for ADDED requirements and `40-domain/glossary-delta.md`.
- **DOD-G-07** — applies to the defects of CHG-008 at the close of the change.
