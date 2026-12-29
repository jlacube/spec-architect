---
id: C004-OA-001
artifact: ideation/option-analysis
change: CHG-004
phase: 00-ideation
status: draft
title: "Rework and review policy"
---

# C004-OA-001 — Rework and review policy

## Problem

Decide how critique, fix and re-review rounds run, and which short path a small correction takes after a
Revise or at a gate. Today the phase skills say "re-run until" clean, with no round limit, and a revision
repeats author, auditor, critic and gate (`evidence/baseline-survey.md` §2, E-21 to E-26). In CHG-007 the
work after the first critique cost 6,005,079 of 10,783,879 subagent tokens in the spec (D120 to D140) and
2,066,867 of 6,904,308 in the plan (D151 to D160): 45.6 % of both; one value changed in three places cost
882,902 (D161 to D165). Constraints: spec and plan quality must not fall; Q-scope-01 (a, b, d) and
Q-outcome-01 "Measure, then fix"; Claude Code first. Out of scope: how inputs reach a specialist (OA-002).

Observations tested (baseline = `docs/chg004-usage/baseline.md`):

- (1) "57.4 % later" holds, but "later" is not "waste". It includes applying P-01's answers (D114 to D117,
  1,207,279), the critic's own re-reviews, and three revision windows (8,315,927, 21.4 % of all subagent
  tokens). Rework caused by critique is the 45.6 % above, measured on CHG-007 only.
- (5) Holds: 597,828 of 882,902 is 67.7 %. But CHG-007's first critiques are 1,366,125 tokens, its
  re-reviews 2,303,891; only the second part is a rework cost.
- (6) Counts hold; severities (both CHG-007 `90-critic-report.md`) sharpen it. Spec: 9 majors and 10 minors;
  1 blocker, 1 major, 8 minors; 1 major, 3 minors; 4 minors. Plan: 1 blocker, 4 majors, 7 minors; 4 minors;
  none. Revision: 1 minor. So the last round of each phase (390,284 and 258,980 tokens) found no blocker or
  major, but the second and the third spec rounds did.
- The rule "re-review changed and linked IDs only" exists (E-15), yet D129, D135 and D155 made 45 to 69
  Read calls: the rule alone does not bound the reading.

## Criteria

| Criterion | Weight |
|---|---|
| Token saving | 25% |
| Short working time | 15% |
| Spec and plan quality kept | 30% |
| Proportionate to the correction | 10% |
| Low build and eval effort | 10% |
| Holds on Copilot and OpenCode | 10% |

Scales. Token saving, share of the 18,571,089 subagent tokens of CHG-007 spec, plan and revision: 1 below
2 %, 2 to 8 %, 3 to 16 %, 4 to 24 %, 5 above. Short working time, share of the 366 minutes in which main
model, tools or subagents worked in these three windows (table 5, P-01's waiting excluded): 1 below 3 %,
2 to 8 %, 3 to 14 %, 4 to 20 %, 5 above.

## Candidates

- **A — Keep:** rounds repeat until no finding blocks; every correction is a full revision.
- **B — Cap and severity trigger:** a re-review only after a blocker or major was fixed; at most two per
  phase; minors are fixed once without re-review or stay open; what is open then goes to P-01 at the gate.
- **C — B, scoped re-review, correction path:** the re-review gets the changed text and the findings in its
  brief and reads linked IDs only; a correction of a value or wording (no ID added or removed, no new
  behaviour, the value given by P-01) gets one author, a search for the old value over all phases, lint and
  trace, the diff at the gate, and no critic.
- **D — C and one author for small rounds:** findings and answers are batched once per round; the first fix
  round keeps the owners in parallel; leftovers and every later round go to one author who may edit all
  files of the phase (cartographer only for new code facts).
- **E — One review only:** one critique per phase, fixes checked by lint and trace, never a re-review.

Estimates, a replay of CHG-007 (tokens; minutes of working time):

- B: without D140 and D160: 649,264 (3.5 %); 19.8 min (5 %).
- C: B + (D129 + D135 + D155 = 1,654,627, minus 3 × 258,980, the cheapest measured re-review = 877,687) +
  (882,902 − 125,405 for D161 alone = 757,497) = 2,284,448 (12.3 %); 19.8 + 30.4 + 16.2 = 66 min (18 %).
- D: C + one author at "largest dispatch + output of the others" for five groups: leftovers D124 to D127
  535,374, spec fix 2 558,935, spec fix 3 417,585, plan corrections D146 to D148 248,861, plan fix 2 145,734 =
  1,906,489; counted at 50 to 100 %: 3.24 to 4.19 M (17 to 23 %). Working time falls by about 40 min (11 %),
  less than C, because one author is slower than parallel owners (+26 min); agent time falls more.
- E: without D129 to D140, D155 to D160 and D164: 4,995,954 (26.9 %); about 104 min (28 %).
- Weakness: one full change; the revision share is one event; the re-review price assumes that supplied text
  stops wide reading, and the single author that no reading is added; both untested. Table 5 of other
  windows was not replayed.

## Scores

| Candidate | Token saving | Short working time | Spec and plan quality kept | Proportionate to the correction | Low build and eval effort | Holds on Copilot and OpenCode | Weighted |
|---|---|---|---|---|---|---|---|
| A — Keep | 1 | 1 | 5 | 1 | 5 | 5 | 3.00 |
| B — Cap and severity trigger | 2 | 2 | 4 | 2 | 4 | 5 | 3.10 |
| C — B, scoped re-review, correction path | 3 | 4 | 4 | 4 | 3 | 4 | 3.65 |
| D — C and one author for small rounds | 4 | 3 | 4 | 5 | 2 | 4 | 3.75 |
| E — One review only | 5 | 5 | 1 | 4 | 4 | 5 | 3.60 |

- **Quality.** Replay on CHG-007: B, C and D lose no blocker or major (both rounds they drop had none); 4
  stays below 5 because another change could need a third re-review. E loses 1 blocker (CR-20) and 2 majors
  (CR-21, CR-30). D: several findings of late rounds are leftovers between files (spec CR-29, CR-33, CR-37; plan
  CR-13, CR-16), which one author may avoid, but that author lacks the other roles' skills. How to show it:
  the same replay on the CHG-005 and CHG-006 reports, the planted-defect critic evals (`evals/cap07`) run with
  a scoped brief, and a count of blockers and majors found after the gate in the next changes.
- **Effort.** B: skill text of three phase skills and gate protocol. C: plus `commands/revise.md`, critic
  rules, a changed-IDs verb (missing today, survey §5) and evals `cap07`, `cap08`. D: plus a dispatch rule
  or agent with several skills (preload limit, E-66). **Hosts.** Text rules and CLI verbs carry over;
  generated size limits (`TGT-SIZE-001`) bind C and D. No Claude-only mechanism is needed.

## Sensitivity

- D leads C by 0.10. Five points moved from token saving to effort make a tie (3.65); quality of D at 3
  instead of 4 gives 3.45, behind C. Both are plausible: the single author is the untested part.
- A first pass used one combined saving criterion (30/30/15/15/10); it was split because the single author
  saves tokens but adds working time. With those weights D 3.85, C 3.55, E 3.50, A and B 3.20: same leader.
- One author in all rounds, answers included, would save up to 4.36 M instead of 1.91 M, but add about 47 min
  of working time; it costs speed (Q-scope-01 b) and is not proposed.

## Presented

1. D — C and one author for small rounds (Recommended)
2. C — B, scoped re-review, correction path
3. B — Cap and severity trigger

## Recommendation

**D**, because it bounds rounds by severity, makes a re-review and a correction cost what they change, and
removes the parallel-owner dispatches of late rounds (estimated 17 to 23 % of CHG-007's subagent tokens).
Near tie (3.75 against C 3.65): D is favoured by proportion, since late rounds had 4 to 10 findings and
still 3 or 4 authors each; it is reversible, as dropping the single author leaves C. Build C first and add
D's author rule only after the replay and the evals pass.

## Rejected

- A — Keep: leaves 45.6 % of CHG-007's spec and plan tokens in rounds without a limit; Q-outcome-01 asks for a change.
- E — One review only: violates the quality constraint; it would have missed one blocker and two majors of CHG-007.
