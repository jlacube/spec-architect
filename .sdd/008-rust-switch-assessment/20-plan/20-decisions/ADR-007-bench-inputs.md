---
id: "C008-ADR-007"
artifact: plan/adr
change: "CHG-008"
phase: 20-plan
status: proposed
---
# C008-ADR-007 — Bench inputs: a readable copy checked against the module at the comparison commit

## Context and problem

The spike bench times every configuration with the eight hook inputs of `bench/guards.mjs`, in rotation, with the
method of the existing guard bench (C008-REQ-204; spec evidence E-33). The inputs are a constant private to the module
(`bench/guards.mjs:10`), and no file under `bench/` may change (C008-DOD-017; C008-COMP-005). The timing record names
the source, the commit and the count of the inputs (C008-IF-004), and the error catalogue has no code for inputs that
differ from the commit. Architecture §10 item 2 asks for the form of the copy and how it is checked.

## Considered options

Analysis: [C008-OA-009](OA-009-bench-inputs.md).

- A — Copy and check (4.45, recommended).
- B — Load hook at run time (4.10).
- D — Data copy with a hash pin and a refusal (4.05).
- Rejected: C — text extraction at run time (fragile); E — hand copy without a check (no evidence of equality).

## Decision outcome

Chosen: **A — copy and check**, because measured runs stay on plain code while a test against the module at the
comparison commit shows the equality, with `bench/` and the error catalogue unchanged.

1. **Copy.** `spikes/c008/tools/bench/inputs.ts` exports the eight `[guard form, hook input]` pairs in the order of
   `bench/guards.mjs:11-19`, built by the same `at` and `hook` shapes (lines 8-9) from the repository root of the run,
   which is also the working folder of every run (C008-IF-004 `working_folder`). The bench uses input 0 for the warm-up
   and input `i mod 8` for timed run `i`, as `bench/guards.mjs:32-33` does.
2. **Check.** A bench test in `spikes/c008/tools/test/` (C008-DOD-006) imports `bench/guards.mjs` in its own process
   through a module load hook that appends `export { INPUTS };` to the module's source, asserts that the file's blob
   equals the blob at the comparison commit (`git rev-parse <commit>:bench/guards.mjs` against `git hash-object`), and
   asserts deep equality of `INPUTS` with the copy for the same root. The load hook lives in that test only; no
   measured run loads it.
3. **When.** The check runs in the measurement worktree before the REF-WIN bench session (C008-ADR-001), so the
   session's timing records name a commit at which the copy is shown equal; the runner jobs check out the same commit
   (C008-ADR-006).

## Consequences

- Good: `bench/` unchanged (C008-DOD-017); no new error code; the inputs are readable in the spike, and the measured
  runs use no experimental API.
- Bad: the equality is shown by a test at the comparison commit, not by each run; a bench run in a checkout whose
  `bench/guards.mjs` differs would not notice. The measurement worktree and the runner checkout are both at the
  comparison commit, which closes that gap in practice.
- Affected: C008-CON-10; C008-COMP-007, C008-COMP-005 (read, unchanged).
