---
id: C010-OA-004
artifact: plan/option-analysis
change: CHG-010
phase: 20-plan
status: draft
title: "Order of CHG-010 and the conclusion of CHG-008"
---

# C010-OA-004 — Order of CHG-010 and the conclusion of CHG-008

## Problem

CHG-008 assesses a switch of the shipped runtime to Rust. One of its possible conclusions is a full rewrite of the sdd CLI, the hook guards and the
sdd MCP server (C008-DEC-001), the code that CHG-010 extends. Ideation §9 and §11 leave the order to P-01, before G3. Fixed already: CHG-010 is built after
CHG-004 and CHG-013 (C010-CON-01).

Facts:

- CHG-008 has 37 tasks, none started. Its longest chain is 19 days by estimate (`.sdd/008-rust-switch-assessment/20-plan/40-work-breakdown.md`), a
  figure for a person; agent sessions were faster so far. It also needs a push that P-01 approves (C008-T-027).
- CHG-008 compares the guards at one frozen commit, after C004-T-013 and CHG-013. A commit after the freeze does not invalidate its records
  (`10-strategy.md` there, item 3). So the freeze, not the conclusion, has to come before CHG-010 changes the guards.
- A "Rust go" only starts a further change, the rewrite itself, with its own ideation, spec and plan.
- Of CHG-010 a rewrite would keep the spec, the formats, the corpus, the plugin texts and the evals. It would port the code of the CLI and the guards and
  the tests that call `src/` directly.
- CHG-011 and CHG-012 build on CHG-010.

## Criteria

| Criterion | Weight |
|---|---|
| Benefit early: P-01 gets gates he can trust and fewer manual steps | 35% |
| Little work done twice | 25% |
| CHG-008 stays comparable | 15% |
| CHG-011 and CHG-012 are not held up | 15% |
| Simple to run beside other sessions | 10% |

## Candidates

- **A — Freeze first, then build:** CHG-008's comparison commit is cut before the first task of CHG-010 that changes a guard. CHG-010 does not wait for the conclusion.
- **B — Wait for the conclusion:** CHG-010 starts after C008-T-036. On "Rust go" P-01 decides then whether CHG-010 is built in TypeScript or in the rewrite.
- **C — Texts first:** plugin texts, agents and formats now; CLI and guard code after the conclusion.
- **D — Build without regard to CHG-008:** no order between the freeze and the guard tasks.
- **E — Stop CHG-008:** no rewrite is assessed.

## Scores

| Candidate | Benefit early | Little done twice | CHG-008 comparable | Others not held up | Simple | Weighted |
|---|---|---|---|---|---|---|
| A — Freeze first, then build | 5 | 3 | 5 | 5 | 4 | 4.40 |
| B — Wait for the conclusion | 2 | 5 | 5 | 2 | 4 | 3.40 |
| C — Texts first | 2 | 4 | 5 | 2 | 2 | 2.95 |
| D — Build without regard | 5 | 3 | 1 | 5 | 4 | 3.80 |
| E — Stop CHG-008 | 5 | 5 | 1 | 5 | 5 | 4.40 |

- **Benefit early.** B delays every benefit by the length of CHG-008, and on "Rust go" by the length of the rewrite, unless CHG-010 is then built in TypeScript
  after all. In C the texts name commands that do not exist yet, so almost nothing can be used.
- **Little done twice.** Under A a rewrite ports more code. The part that costs most to find out, the rules and their cases, is reused.
- **CHG-008 comparable.** Under D the guard that the Rust spike copies could change in the middle of the spike.

## Sensitivity

A and E tie. E undoes decisions that P-01 took (C008-DEC-001, C008-DEC-002) to save a possible port, so it is not presented. A stays ahead of B unless "little
done twice" weighs more than 50%, which would mean that a Rust go is taken as certain.

## Presented

1. A — Freeze first, then build (Recommended)
2. B — Wait for the conclusion

## Recommendation

**A**, because only the freeze and not the conclusion depends on CHG-010, and because a rewrite would reuse the spec and the cases of CHG-010 as its reference.

- The first guard task of CHG-010 has the precondition that the freeze of C008-T-023 is done, or that P-01 has released it. Tasks before it do not wait.
- If CHG-008 concludes "Rust go" before CHG-010 is finished, the conductor asks P-01 again.

## Rejected

- C — Texts first: the texts name commands that do not exist until the code is there.
- D — Build without regard: the reference of the spike could move while it is measured.
- E — Stop CHG-008: undoes two decisions of P-01 without need.
