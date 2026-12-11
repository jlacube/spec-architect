---
id: C010-OA-008
artifact: plan/option-analysis
change: CHG-010
phase: 20-plan
status: draft
title: "Module structure for old and new rules, and the order in which readers switch"
---

# C010-OA-008 — Module structure for old and new rules, and the order in which readers switch

## Problem

CHG-010 keeps two old rules beside two new ones: the reader of old reports beside the review files (C010-REQ-114), and hash rule 1 beside rule 2 (C010-CON-13). It also
replaces the approval checks, the waivers and the gate commit. The architecture names the components. It leaves open where the choice between old and new is made, and in which order the parts land, so
that `npm run check` is green at each commit and not only at the end (DOD-G-02).

Facts from the working tree:

- The two choices are independent. The hash rule belongs to a stored record (C010-IF-005 §5), the source of the findings to a change (C010-IF-004 §7). All four pairs occur: CHG-004
  approved again after the update has an old report and rule 2; in C010-TS-162 a review file stands beside phases without a rule number.
- Twelve test files and fixtures call the functions of `hash.ts` directly, for example `tests/integration/cap08/gate-fixture.ts:28`, `:31`.
- `tests/integration/cli/frontend.test.ts:25` › `PENDING_CODES` and its neighbours let a contract row wait for its task.

## Criteria

| Criterion | Weight |
|---|---|
| Green check at each commit | 30% |
| Old behaviour stays provable | 25% |
| One place per rule | 20% |
| Little rework of tests | 15% |
| Low effort | 10% |

## Candidates

- **A — Seams, then new parts beside, then one switch per reader:** first the places of choice are cut without a change of behaviour; new modules arrive unused; each reader switches in a commit of its own.
- **B — Growth in place:** `gate.ts`, `hash.ts` and `critic-parse.ts` get branches for old and new, requirement by requirement.
- **C — Second gate engine:** a new engine beside the old one, switched at the end; old-report changes keep the old engine.
- **D — One format version per change:** a change is "old" or "new", and that selects reader, hash rule and checks together.
- **E — One branch, merged when all is done:** no order inside the change.

## Scores

| Candidate | Green check | Old behaviour provable | One place per rule | Little rework | Low effort | Weighted |
|---|---|---|---|---|---|---|
| A — Seams, beside, switch | 5 | 5 | 5 | 4 | 3 | 4.65 |
| B — Growth in place | 3 | 2 | 2 | 4 | 5 | 2.90 |
| C — Second gate engine | 4 | 4 | 1 | 2 | 2 | 2.90 |
| D — One format version per change | 4 | 3 | 3 | 3 | 3 | 3.30 |
| E — One branch | 1 | 3 | 4 | 4 | 4 | 2.85 |

- **Old behaviour provable.** In A the functions of the old rules are not edited, so their golden values and the tests that call them stay as they are. In B every edit touches them.
- **One place per rule.** C has the eight approval checks twice, because an old-report change needs most of the new ones too (C010-IF-006 §3).
- **Little rework.** In A the tests of one reader change in the commit that switches it.

## Sensitivity

A has the best or an equal score on every criterion but the effort. B passes A only when the effort weighs more than about 52%.

## Presented

1. A — Seams, then new parts beside, then one switch per reader (Recommended)
2. B — Growth in place

## Recommendation

**A**, because each commit is either without a change of behaviour or changes one reader together with its tests. No near tie: A leads B by 1.75.

## Rejected

- C — Second gate engine: two copies of the approval checks, of which one would be forgotten in the next change.
- D — One format version per change: breaks C010-REQ-203, since the rule belongs to each stored hash; a phase of CHG-004 that is approved again needs rule 2 beside an old report.
- E — One branch: other sessions work in the same tree, and no commit before the last could be shown as green.
