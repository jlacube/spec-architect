---
id: "C008-SPEC-CTX-01"
artifact: spec/context/problem-and-goals
change: "CHG-008"
phase: 10-spec
status: draft
traces_to: [ideation §2, ideation §4]
---
# Problem and goals

## 1. Problem statement

Source: [ideation §2](../../00-ideation/ideation.md) (approved at G1, commit 5cde1b1), with the current state of
[`current-state.md`](current-state.md). Normative statement for this spec:

> Architect's shipped runtime needs Node on the user's machine and starts a Node process for every guarded tool call.
> Nobody has measured, on this runtime, what a Rust rewrite or the same TypeScript compiled into one executable would
> gain in start time, packaging and safety, or what the rewrite would cost one maintainer. CHG-008 measures it on a
> spike of the guard and decides on the figures.

## 2. Goals

The goals and their checks are in [ideation §4.1](../../00-ideation/ideation.md) and are not repeated here. Items 1 to 6
of ideation §4.1 map in order to C008-GOAL-01 … C008-GOAL-06.

| ID | Goal | Measured by |
|---|---|---|
| C008-GOAL-01 | Decision on evidence (ideation §4.1 item 1) | C008-US-401, C008-US-402, C008-US-404: the report reaches one of the four conclusions by the criteria of C008-US-401 (C008-CON-06); C008-US-201 supplies the single-executable arm |
| C008-GOAL-02 | Measured speed (item 2) | C008-US-101, C008-US-201, C008-US-202, C008-US-203, C008-US-205 |
| C008-GOAL-03 | Parity (item 3) | C008-US-101, C008-US-102, C008-US-103 |
| C008-GOAL-04 | Packaging and launch facts (item 4) | C008-US-101, C008-US-204, C008-US-301, C008-US-303; for OpenCode C008-US-304 and C008-US-305, only when the stretch step is reached (C008-CON-07) |
| C008-GOAL-05 | Port cost (item 5) | C008-US-104, C008-US-403 |
| C008-GOAL-06 | Fail-safe start (item 6) | C008-US-302, C008-US-303, weighed by the criteria of C008-US-401; C008-US-305 for OpenCode, only with the stretch step |

## 3. Success criteria

The check stated with each goal in ideation §4.1 is that goal's success criterion; the requirements, NFRs and DoD items of
this phase turn them into acceptance criteria. The ideation gives no separate success criteria, so no SC ID is defined.

The thresholds of the four conclusions are criteria of the assessment report, not success criteria of the change: any
conclusion reached by them, no-go included, completes C008-GOAL-01 (C008-CON-06).

## 4. Non-goals

Items 1 to 5 of ideation §4.2 map in order to C008-NG-01 … C008-NG-05.

- C008-NG-01: The migration itself: porting the CLI, the lint rules or the full sdd-mcp server is a later change (Q-outcome-01).
- C008-NG-02: Porting the eval harness or `scripts/`: they stay in JavaScript (Q-scope-01).
- C008-NG-03: Shipping a Rust binary to users, or changing the plugins, `hooks.json` or the npm package in a release.
- C008-NG-04: Choosing or buying a code-signing certificate (Q-signing-01).
- C008-NG-05: Amending the constitution: a go amends it in the migration change.
