---
id: "C004-SPEC-NFR"
artifact: spec/nfr
change: "CHG-004"
phase: 10-spec
status: draft
id_block: { NFR: "101-899 by category, as in CHG-001: 1xx performance and cost, 2xx security, 3xx reliability" }
---
# C004 — Non-functional requirements

The constitution's NFR defaults and the NFRs of the archived changes apply unchanged, except C001-NFR-106, which
C004-NFR-101 replaces. Those that bind this change without a threshold of their own here: skill and agent size
(C001-NFR-105; C004-CON-04), lint and hook times (C001-NFR-101 to C001-NFR-103), no network from the CLI (C001-NFR-202),
the usage cell of C001-NFR-701, and the eval session cap of C002-NFR-105 for every eval but those of C004-NFR-104. All
NFRs below are `Delta: ADDED`. Terms: `../40-domain/glossary-delta.md`.

C004-NFR-101 to C004-NFR-103 and C004-NFR-301 are measured on the next full change and the next lite change after CHG-004
is archived, from the usage record (Q-record-01), so they are no DoD item that CHG-004 itself can meet (DEC-004); the DoD
of CHG-004 proves the measuring path.

## 1. Performance and cost

### C004-NFR-101 — Tokens of a change, idea to approved plan
- **Category:** Performance efficiency / resource utilisation
- **Statement:** WHILE taking a change from ideation to its last G3 approval, THE suite SHALL consume no more tokens than the threshold.
- **Metric:** total (input + cache creation + output) of every phase window of the change, all revision kinds, main sessions and dispatches, by the assignment rule (C004-REQ-107 to C004-REQ-110); cache reads and output are shown beside it and not counted
- **Threshold:** ≤ 80 % of the profile baseline of the change's profile, whose baseline changes are fixed: full, CHG-007; lite, CHG-005 and CHG-006 (their mean); each as its baseline entries (C004-REQ-111), extracted once and committed to the usage record (Q-stats-01). Baseline entries of any other change count in ranges only (C004-REQ-112), never in the profile baseline. Indicative, from the windows of `docs/chg004-usage/baseline.md`: full 0.8 × 20.93 M = 16.7 M, lite 0.8 × 11.1 M = 8.9 M (OA-003)
- **Method:** the target line of the G3 gate summary (C004-REQ-117) at the last G3 approval of each of the two changes; one measurement per profile; the baseline figures are read from the usage record only
- **Environment:** this repository on REF-WIN, Claude Code, usage reading on in its constitution by a G0 amendment, a gate of its own, made when the plan task of the one-time extraction runs, before the release (Q-optin-01 as amended by Q-stats-02 "Opt in at the extraction"; `../10-context/scope.md` §1; C004-AS-05); until the release, only the CLI built in the implementation reads transcripts, and the installed 0.1.1 CLI ignores the row
- **Rationale:** Q-targetnum-01 ("80% tokens, 90% time"); DEC-003; DEC-005 item 2 (unit). **Replaces C001-NFR-106** (≤ 3,000,000 input + output tokens per medium feature, `.sdd/_archive/001-architect-agent-suite/10-spec/30-nfr/nfr.md:88`, E-87), out of reach in the measured unit (OA-003). NFRs are not merged into `_living/` and no living file cites it (E-89), so this is a new NFR, not a MODIFIED delta (DEC-003). The docs that cite it as in force (E-84, E-85) are updated to name this NFR; the 0.1.0 CHANGELOG entry and the archive of CHG-001 stay as history (E-86, E-87). The estimates of 19 to 29 % (OA-001, OA-002) reach 80 % only above their low end: a miss is possible (Q-targetnum-01; critic re-review point 8). Fixed baseline changes keep the threshold where P-01 set it whatever other change gets baseline entries (critic CR-3). Rests on C004-AS-01, C004-AS-02 and C004-AS-05
- **DoD:** C004-DOD-008, C004-DOD-009

### C004-NFR-102 — Working time of a change
- **Category:** Performance efficiency / time behaviour
- **Statement:** WHILE taking a change from ideation to its last G3 approval, THE suite SHALL keep the working time within the threshold.
- **Metric:** working time (elapsed time less waiting for P-01) summed over the phase windows of C004-NFR-101
- **Threshold:** ≤ 90 % of the profile baseline of working time of the change's profile, with the baseline changes of C004-NFR-101
- **Method:** as C004-NFR-101
- **Environment:** as C004-NFR-101
- **Rationale:** Q-targetnum-01; DEC-005 item 1; Q-speed-01 ("excluding waiting time for me"); C004-NG-06. Waiting for P-01 was 75 % of the elapsed baseline time (ideation §2). The levers are estimated at about 11 % (OA-001) and up to 10 % of agent time (OA-002)
- **DoD:** C004-DOD-008, C004-DOD-009

### C004-NFR-103 — Specialists' `sdd` calls of a change
- **Category:** Performance efficiency / time behaviour
- **Statement:** WHILE taking a change from ideation to its last G3 approval, THE suite SHALL keep the specialists' `sdd` calls within the threshold.
- **Metric:** count of specialists' `sdd` calls in the phase windows of C004-NFR-101
- **Threshold:** ≤ 50 % of the profile baseline, with the baseline changes of C004-NFR-101 (Q-calls-01): full ≤ 280, lite ≤ 174 per change, indicative. Baseline from Table 6 of `docs/chg004-usage/baseline.md` (E-107), by change: CHG-007 561 (full); CHG-005 404 and CHG-006 293, mean 348.5 (lite); recomputed as baseline entries (C004-REQ-111)
- **Method:** as C004-NFR-101
- **Environment:** as C004-NFR-101
- **Rationale:** G-3 ("with the number set in the spec"); DEC-002. The cause of about 13 s per call is not measured (E-104 to E-108; C004-AS-03), so the number of calls is the lever (DEC-002); OA-002 assumed that half of them go
- **DoD:** C004-DOD-008, C004-DOD-009

### C004-NFR-104 — Spend of the planted-defect eval pair
- **Category:** Performance efficiency / resource utilisation
- **Statement:** WHILE the plan task of the planted-defect eval pair runs, THE eval spend check SHALL keep the recorded spend of the task's eval sessions within the threshold.
- **Metric:** session cap (`caps.usd`) of each eval session, USD; sum of the recorded costs (`cost_usd`) of all eval sessions of the plan task, USD, failed and repeated sessions included
- **Threshold:** session cap 1.50 USD for each row of the planted-defect pair case file (the scoped-brief and whole-phase-brief rows); ≤ 8 USD for the one plan task that runs the pair on one fixture, three runs per brief (Q-evalspend-01); every other eval session of CHG-004 at most at the cap of C002-NFR-105 (0.50 USD; a lower cap of its case file stands, Q-ts219cap-01)
- **Method:** the eval spend check of C004-IF-007 §2 on `caps.usd` and `cost_usd` of each result file of the task under `evals/results/`, after each call of the runner
- **Environment:** REF-WIN, Claude Code with `--auth subscription` (notional cost)
- **Rationale:** Q-evalcap-01 ("1.50 USD cap"), which lifts the 0.50 USD per run of DEC-004 item 5 for these evals; Q-evalspend-01 ("One fixture, 8 USD task"): six sessions at the highest recorded cost of 1.13 USD (E-118) with room for one failed run. The runner applies a cap above 0.50 USD only with a cap exception row (E-119) and enforces no task total, so the check of the plan task is the subject (critic CR-5, CR-10)
- **DoD:** C004-DOD-010

## 2. Security

### C004-NFR-201 — Usage record holds totals only
- **Category:** Security / confidentiality
- **Statement:** WHEN the sdd CLI totals session transcripts, THE sdd CLI SHALL write no content of a transcript into any file.
- **Metric:** marker strings planted in the prompts, tool inputs, tool results and assistant texts of sample transcripts that appear in any file the usage verb writes; network connections opened by the usage verb
- **Threshold:** 0 marker strings; 0 connections
- **Method:** CLI test on sample transcripts with planted marker strings, searching every file written in the run; the network check of C001-NFR-202 over the usage verb
- **Environment:** REF-WIN, test suite
- **Rationale:** Q-usage-01 (totals only, nothing leaves the PC); DEC-003; G-5 ("nothing but totals is written"); C004-INV-01; C004-CON-02
- **DoD:** C004-DOD-011

## 3. Reliability

### C004-NFR-301 — Post-gate errors not above the baseline
- **Category:** Reliability / faultlessness of specs and plans
- **Statement:** WHILE taking a change from ideation to its archive, THE suite SHALL keep the post-gate error count of the change within the threshold.
- **Metric:** post-gate error count, by the counting rule of Q-quality-02 (each defect that a Revise row of the Gate log names counts; P-01's new values, scope decisions and re-approvals after a tool rule do not), read from the change's `change.md` (Gate log and defects)
- **Threshold:** ≤ the pass line of the change's profile (Q-quality-01: the highest count among the baseline changes of C004-NFR-101 of the same profile, and no other change; critic CR-3); by the counting rule of Q-quality-02 and evidence §6 (E-128 to E-130): lite ≤ 1 (CHG-005 1, CHG-006 1), full 0 (CHG-007 0)
- **Method:** the count at the archive of each of the two changes is the result; the G3 gate summary of each shows the count so far (C004-REQ-118; critic CR-10)
- **Environment:** this repository
- **Rationale:** G-7; Q-quality-01 ("Not more than before"; small counts are noisy, accepted); critic CR-3
- **DoD:** C004-DOD-008, C004-DOD-009

### C004-NFR-302 — Planted defects found by a scoped re-review
- **Category:** Reliability / faultlessness of specs and plans
- **Statement:** WHEN the critic reviews a planted-defect fixture with the scoped brief, THE critic SHALL find no fewer planted defects than with the whole-phase brief on the same fixture.
- **Metric:** planted defects that the report cites as a reference in a finding (grading of `evals/cap07/calibration.eval.mjs`, E-116), summed over the counted runs of each brief
- **Threshold:** scoped sum ≥ whole-phase sum on the fixture, over three counted runs per brief (Q-evalspend-01). This comparison (C004-TS-209) passes or fails on the two sums: it has no per-run result, so no 2 of 3 result, and a failed comparison fails C004-DOD-012 with the consequence that the rationale of C004-REQ-209 states. The 2 of 3 rule of Q-evalspend-01 applies to C004-TS-208 only, graded per run on the three runs of the scoped-brief row: a 2 of 3 result goes to P-01 as a proposed waiver at the gate in place of the ten-run check of DOD-G-01; the runs of the whole-phase-brief row count in the sum and have no result of their own
- **Method:** one planted-defect eval pair on one fixture in which a fix round changed IDs, with at least one defect in a changed ID and one in a linked ID of another file; scoped brief = re-review with the input pack (C004-REQ-405), whole-phase brief = review of the whole phase. No such pair exists today (E-117)
- **Environment:** REF-WIN, Claude Code eval runner, subscription, caps of C004-NFR-104
- **Rationale:** G-1, G-7; Q-quality-01 (second half of the pass line); DEC-002 ("one eval pair, pack against whole phase, decides before the pack is relied on"); DEC-004 item 5; ideation §9, risk 1
- **DoD:** C004-DOD-012
