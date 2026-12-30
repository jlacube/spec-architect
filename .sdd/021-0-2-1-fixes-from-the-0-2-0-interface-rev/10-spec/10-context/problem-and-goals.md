---
id: "C021-SPEC-CTX-01"
artifact: spec/context/problem-and-goals
change: "CHG-021"
phase: 10-spec
status: draft
traces_to: [ideation §2, ideation §4]
---
# Problem and goals

## 1. Problem statement

Source: [ideation §2](../../00-ideation/ideation.md), approved at G1; D1 to D4 and W1 to W3 are named there (§1). Normative
statement for this spec:

> Release 0.2.0 departs from its own interface contracts in four places (D1 to D4), one of which lets a command write outside
> the change folder. `sdd archive` does not show that another active change alters the same requirement, and some release texts
> are wrong.

## 2. Goals

The goals and their checks are in [ideation §4.1](../../00-ideation/ideation.md) and are not repeated here. G-1 to G-7 map in
order to C021-GOAL-01 to C021-GOAL-07.

| ID | Goal | Measured by |
|---|---|---|
| C021-GOAL-01 | No unchecked phase (G-1) | C021-US-301 |
| C021-GOAL-02 | Figures during a correction (G-2) | C021-US-101 |
| C021-GOAL-03 | The right phase for a Stop (G-3) | C021-US-102 |
| C021-GOAL-04 | A stopped change stays stopped (G-4) | C021-US-102 |
| C021-GOAL-05 | Overlaps are shown (G-5) | C021-US-103 (gates), C021-US-201 (archive) |
| C021-GOAL-06 | Contracts match the output (G-6) | the interface files of `50-interfaces/`; the review of DOD-G-04. No story: no output changes for it (Q-wording-01) |
| C021-GOAL-07 | Correct release texts and a 0.2.1 release (G-7) | C021-US-401, C021-US-402 |

## 3. Success criteria

The check stated with each goal in ideation §4.1 is that goal's success criterion. The ideation gives no separate success
criteria, so no SC ID is defined.

## 4. Non-goals

Ideation §4.2 items 1 to 6 map in order to C021-NG-01 to C021-NG-06.

- C021-NG-01: A command to resume a stopped change (C021-DEC-002).
- C021-NG-02: Refusing an archive because of an overlap, and merging two versions of a requirement automatically (C021-DEC-001).
- C021-NG-03: A change to the lint engine, `C004-RISK-034` included (Q-scope-01).
- C021-NG-04: Work on the flaky tests or on the coverage check (C021-DEC-003).
- C021-NG-05: A stopped-change check in the other writing commands of survey §4, such as `task set` and the defect commands.
- C021-NG-06: Suspended windows in the output of `sdd usage`, which keeps showing the active window only (survey E-14).
