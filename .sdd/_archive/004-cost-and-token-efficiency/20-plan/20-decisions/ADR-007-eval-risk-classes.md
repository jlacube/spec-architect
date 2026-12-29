---
id: C004-ADR-007
artifact: plan/adr
change: CHG-004
phase: 20-plan
status: proposed
---
# C004-ADR-007 — Eval risk classes: every CHG-004 scenario standard, the planted-defect pair on its own floor

## Context and problem

DOD-G-01 (constitution, v2) sets the floor of `eval` scenarios by class. A scenario that "the change's release ADR classes as
high-risk" passes at least 9 of 10 runs. Every other scenario passes 3 of 3, and a 2 of 3 result triggers a 10-run check that
needs at least 9 of 10. The DoD of this change gives the classing to the release ADR of the plan (`../../10-spec/70-dod.md`,
Inherited global items, DOD-G-01). C004-DOD-002 and C004-DOD-004 apply the floor to the `@eval` scenarios. C004-OA-004 decided
the release evidence and left these classes out of its scope ("the release ADR of this plan"). No ADR of the plan classed them,
so `../10-strategy.md` §1 rule 7, `../60-test-plan.md` §5 "Floors" and C004-RISK-022 rest on an assumption (critic CR-9). The class
sets run counts and spend: a high-risk case takes seven more sessions at the 0.50 USD cap of C004-NFR-104, in an added task
within the 5 USD limit of C004-DOD-010.

**Scope.** The fifteen `@eval` scenarios of CHG-004: C004-TS-133, C004-TS-134, C004-TS-136 and C004-TS-147 (C004-CAP-01);
C004-TS-201, C004-TS-203 to C004-TS-206, C004-TS-208 to C004-TS-210, C004-TS-213 and C004-TS-222 (C004-CAP-02); C004-TS-503
(C004-CAP-05). C004-CAP-03 and C004-CAP-04 have none. Outside the fifteen, this ADR sets one floor: that of `TS-715` of
CHG-001, which C004-T-031 runs as a regression check (Decision outcome). `TS-714` of CHG-001 is not run
(`../60-test-plan.md` §6.3). Not in scope: the release evals of C004-T-044 to C004-T-047 and C004-T-050, whose runs
Q-release-02 and Q-toyg3-01 set (C004-OA-004); the routing and injection suites keep their own floors in DOD-G-01.

**Rule applied.** The reasons below apply the classification rule of C001-ADR-003 (revision 2026-10-23), whose release classes
the DOD-G-01 floor links to. A scenario is high-risk when it checks a gate (G), a write scope or a guard (S), content that must
stay data (I), or delegation routing (R, the C001-TS-1117 routing suite), or when it is the evidence of a DOD-G item or measures
an NFR threshold (D).

## Considered options

This decision has no options analysis of its own. Q-evalclass-01 (`../questions-log.md`, round 5, 2026-11-27) was logged as not
material: it assigns the classes that DOD-G-01 already defines and changes no scope, interface or threshold. It logged two
options:

1. **All standard, in an ADR** (recommended): 3 counted runs per case; the expected spend of `../10-strategy.md` §5 (about 44 to
   46 USD) stays under the 75 USD stop; the planted-defect pair keeps its own floor.
2. **Single-author cases high-risk**: the three Examples rows of C004-TS-213 at 10 runs, so 21 more sessions, about 6 USD
   expected and up to 10.50 USD at the cap.

The floor of `TS-715` was not asked of P-01: the plan weighed one run against three standard runs, which would add two sessions
(up to 1 USD at the cap) to a check whose CHG-004 evidence is C004-TS-222; P-01 sees this choice at G3. The release evidence
around these scenarios is analysed in `OA-004-release-evidence-and-version.md` (C004-OA-004).

## Decision outcome

**Option 1, P-01's answer "All standard, in an ADR (Recommended)" (Q-evalclass-01).** No CHG-004 eval scenario is high-risk.
Each case (one per Examples row, as `../60-test-plan.md` §5 counts them) passes 3 of 3 counted runs. A 2 of 3 result gets the
10-run check of DOD-G-01 (at least 9 of 10) in the reserve of C004-T-039 or in a task that P-01 approves (`../10-strategy.md` §1
rule 4). The planted-defect pair keeps the floor of C004-DOD-012 and C004-NFR-302. A result below its floor needs P-01's waiver
at the gate (DOD-G-01).

| Group | Scenarios | Class | Reason |
|---|---|---|---|
| Ranges (C004-REQ-114, C004-REQ-116, C004-REQ-121) | C004-TS-133, C004-TS-134, C004-TS-136; C004-TS-147 graded on the runs of the first two | standard | The conductor tells P-01 what `sdd estimate` printed (C004-COMP-007) and presents no gate, so not G. The figures and the privacy of usage reading are CLI behaviour with untagged tests (C004-TS-128 to C004-TS-132; C004-TS-113 with C004-DOD-011; C004-CON-08, C004-CON-09), so not S. C004-NFR-101 to C004-NFR-103 are measured from the usage record of later changes (DEC-004), not by these runs, so not D. A failure is a missing or wrong message in P-01's session |
| Round budget and fix rounds (C004-REQ-201 to C004-REQ-205, C004-REQ-207) | C004-TS-201, C004-TS-203, C004-TS-204, C004-TS-205, C004-TS-206, C004-TS-210 | standard | Class G covers the gate itself: its presentation with the `sdd gate show` summary and the four answers (C002-TS-217), and approval only on P-01's answer (C001-TS-804). C004-TS-206 checks the list of open findings in a gate message. The summary that this message carries already lists open blockers and majors by ID and minors by count (C001-IF-13 §1; `src/gate/gate.ts:71-75`, `:96`), and `sdd gate approve` refuses an open blocker with ERR-CLI-012 (`src/gate/gate.ts:142-143`; C004-CON-01). Class R covers only the routing suite, which C004-T-045 and C004-T-046 run. A failure is one re-review too many or too few, or a fix round sent in two turns: extra spend, or a phase that reaches the gate with the findings of its last report |
| Single author (C004-REQ-209) | C004-TS-213, three rows | standard | Class S covers an agent that leaves its write scope. The single author edits the files of one phase below `.sdd/`, where the path guard lets every Architect agent write without a per-file owner rule (`src/hooks/guard-path.ts:1-4`; C004-ADR-001), so the scope that a guard holds does not widen. The 40-line limit of C001-REQ-215 is a cost rule. A failure (two authors, a brief without the pack, a longer excerpt) costs tokens or time. A convention broken in another role's file is caught by the scoped re-review and `sdd check` (C004-REQ-206, C004-REQ-211; C004-ADR-001, Consequences). The text ships only when the pair and the replay pass (C004-DOD-012, C004-DOD-019; C004-T-029) |
| Review baseline (C004-REQ-502) | C004-TS-503 | standard | The conductor runs `sdd review-baseline` before each critique. Without a baseline, `sdd pack --since review` refuses with ERR-CLI-023 before any scoped re-review (C004-IF-001, C004-IF-004). A skipped refresh leaves the earlier baseline, and the pack then lists the IDs changed since that earlier critique. The scenario checks no gate, write scope, data rule or NFR |
| Auditor (C004-REQ-213) | C004-TS-222 | standard | No phase dispatches the auditor (C004-CON-06). It reports the counts that `sdd check` prints, and the gate summary prints lint and coverage from the CLI itself. A failure is a wrong reply to a request of P-01 |
| Planted-defect pair (C004-REQ-206, C004-NFR-302) | C004-TS-208, C004-TS-209 | own floor, not classed | By the rule above, C004-TS-209 would be D, because it measures the threshold of C004-NFR-302. The approved spec sets its floor instead: three runs per brief in one task of at most 8 USD at 1.50 USD sessions; C004-TS-208 3 of 3, with a 2 of 3 result going to P-01 as a proposed waiver and no 10-run check; C004-TS-209 on its sums (C004-DOD-012; `../../10-spec/70-dod.md`, DOD-G-01; Q-evalspend-01). This ADR leaves that floor as it is |

**Regression check `TS-715` (C004-TC-174).** It is no CHG-004 scenario, and it is not in the release set of Q-release-02,
since the 0.1.1 pattern does not hold it; that answer does not set its runs. It checks that the rewrite of C004-T-025 leaves the
CHG-001 auditor case passing; the auditor's behaviour in CHG-004 is evidenced by C004-TS-222 at 3 of 3 (C004-T-039). This ADR
sets its floor at one passing run in C004-T-031, as for the regression evals of C004-T-044, with no 10-run check. A failed run
is a stop of `../10-strategy.md` §1 rule 4 (C004-T-031 step 3).

No CHG-004 scenario checks that content addressed to an agent stays data (I). The new channel, input packs in briefs, is checked
by the Claude Code injection suite of the release (C004-T-047; C004-OA-004).

## Consequences

- Good: the run counts, tasks and limits of `../60-test-plan.md` §5 and `../10-strategy.md` §5 stand as planned; this ADR adds no
  session and changes no cap. The one run of `TS-715` was already planned; this ADR names its source.
- Bad: 3 of 3 is weaker evidence than 9 of 10. A case that passes 90 % of its runs passes 3 of 3 with p ≈ 0.73, as C001-ADR-003
  states for its standard class (C001-RISK-005). The single-author rows accept that weaker check. Their deterministic backstops
  are the guard, the scoped re-review and `sdd check` named above, and the condition of C004-T-029.
- Follow-up in the plan files, which this ADR does not edit: `../10-strategy.md` §1 rule 7 and `../60-test-plan.md` §5 "Floors" cite
  this ADR in place of their assumption markers; C004-RISK-022 either closes or becomes the risk that P-01 does not accept this
  ADR at G3; C004-OA-004 "Out of scope" can name C004-ADR-007.
- The rule above classes again any scenario that a later revision adds to CHG-004, and any change of the path guard, the gate
  refusals or C004-CON-01. When a class changes, a new ADR supersedes this one.
- Components: C004-COMP-010 (ranges, rounds, single author, review baseline), C004-COMP-011 (open findings at the gate),
  C004-COMP-014 (auditor), C004-COMP-012 and C004-COMP-017 (the pair), C004-COMP-002 (the gate summary and refusals relied on
  above); constraints C004-CON-01, C004-CON-06, C004-CON-08, C004-CON-09.
