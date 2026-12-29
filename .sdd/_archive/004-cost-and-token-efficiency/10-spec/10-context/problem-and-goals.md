---
id: "C004-SPEC-CTX-01"
artifact: spec/context/problem-and-goals
change: "CHG-004"
phase: 10-spec
status: draft
traces_to: [ideation §2, ideation §4]
---
# Problem and goals

## 1. Problem statement

Source: [ideation §2](../../00-ideation/ideation.md) (approved at G1), with the figures of `docs/chg004-usage/baseline.md`.
Normative statement for this spec:

> Taking a change from idea to approved plan costs far more tokens and working time than the archived limit allows, mostly
> in specialists that reload content, in review rounds without a limit and in corrections that take the full path. Nobody
> learns beforehand what a phase will likely cost, and nothing records what it did cost.

## 2. Goals

The goals and their checks are in [ideation §4.1](../../00-ideation/ideation.md) and are not repeated here. G-1 … G-9 map
in order to C004-GOAL-01 … 09.

| ID | Goal | Measured by |
|---|---|---|
| C004-GOAL-01 | Bounded rework (G-1) | C004-US-201 to C004-US-203; the replay of the reports of CHG-005 to CHG-007 finds no blocker or major in a re-review that the round budget drops, and no finding of a kept re-review outside its scoped set (critic re-review point 7: kept re-reviews, not the first critique), recorded by C004-DOD-019; C004-NFR-302 |
| C004-GOAL-02 | Proportionate corrections (G-2) | C004-US-301 to C004-US-303; the one-value correction of CHG-007 (E-130) replayed, recorded by C004-DOD-020; the limits of the path (C004-US-302) |
| C004-GOAL-03 | Fewer and scoped reads (G-3) | C004-US-204, C004-US-401 to C004-US-403, C004-US-501, C004-US-502; C004-NFR-103; the eval pair of C004-NFR-302 (input pack against whole phase) |
| C004-GOAL-04 | Known cost beforehand (G-4) | C004-US-104; C004-REQ-313 (estimate beside the actual at each gate) |
| C004-GOAL-05 | Recorded cost (G-5) | C004-US-101 to C004-US-103, C004-US-304; C004-NFR-201 |
| C004-GOAL-06 | Reachable targets (G-6) | C004-NFR-101, C004-NFR-102, which replace C001-NFR-106; C004-US-105 |
| C004-GOAL-07 | Quality kept (G-7) | C004-NFR-301, C004-NFR-302; C004-US-105 |
| C004-GOAL-08 | Comparison (G-8) | C004-US-106 |
| C004-GOAL-09 | Release (G-9) | C004-US-107; the release evidence of OQ-5 (20-plan) |

## 3. Success criteria

The check stated with each goal in ideation §4.1 is that goal's success criterion; this spec turns it into acceptance
criteria, NFRs and DoD items. The ideation gives no separate success criteria, so no SC ID is defined.

## 4. Non-goals

Ideation §4.2 items 1 to 6 map in order to C004-NG-01 … 06; C004-NG-07 is from ideation §5 (out of scope).

- C004-NG-01: Cutting the first drafts: fewer authoring roles, smaller artifacts or cheaper models (Q-ambition-01). Batched IDs and one lint at the end apply to first drafts (C004-US-502); their number and content stay.
- C004-NG-02: The cfg-bare toy run, the cfg-bare part of C001-NFR-304 and the untimed documentation walkthroughs (Q-scope-01).
- C004-NG-03: A hard token budget that stops a phase (OA-003 D), and a formula that predicts tokens from requirement counts (OA-003 E).
- C004-NG-04: Resuming specialists with a longer cache, and lower effort for fixes (OA-002 D, E).
- C004-NG-05: Changing who decides: every gate stays P-01's, and lint and trace stay complete (C004-CON-01).
- C004-NG-06: A token or time limit on P-01's answers; waiting for P-01 never counts as working time.
- C004-NG-07: A change to the implementer skill `sdd-implement`, and the implementation session's own cost.
