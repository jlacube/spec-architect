---
id: "C008-OA-009"
artifact: plan/option-analysis
change: "CHG-008"
phase: 20-plan
status: draft
title: "How the spike bench takes the eight bench inputs"
---

# C008-OA-009 — How the spike bench takes the eight bench inputs

## Problem

Decide how the spike bench (C008-COMP-007) obtains the eight hook inputs of `bench/guards.mjs` that it times in
rotation (C008-REQ-204; spec evidence E-33), and how their equality with the module at the comparison commit is shown.
Architecture §10 item 2 asks for the form of the copy and its check.

Binding: the inputs are a constant private to the module (`bench/guards.mjs:10`, `const INPUTS`), built from the
helpers `at` and `hook` (lines 8-9) and the repository root `ROOT` of `bench/lib.mjs` (line 10); no file under `bench/`
changes (C008-DOD-017; C008-COMP-005), so exporting the constant is excluded; the timing record names the source, the
commit, the count of 8 and the working folder `<repo>` of the inputs (C008-IF-004 `inputs`); the error catalogue has no
code for a bench whose inputs differ from the commit (`../../10-spec/50-interfaces/errors.md`), so a check that stops
the bench would need a spec revision; the bench is TypeScript on Node (C008-ADR-002) and runs in the measurement
worktree of the comparison commit on REF-WIN (C008-ADR-001) and in the runner checkout (C008-ADR-006). Facts read by the
architect on 2026-11-28: `bench/lib.mjs` imports `../tests/fixtures/gen-large.mjs` (line 8), whose only top-level
action is guarded by a main-module check (line 124), and `bench/guards.mjs` runs its bench only as the main module
(line 38), so importing the module times nothing.

Out of scope: the timing method itself (C008-REQ-204 to C008-REQ-208).

## Criteria

| Criterion | Weight |
|---|---|
| Exact equality with the inputs at the comparison commit, shown by evidence (C008-REQ-204, C008-CON-10) | 35% |
| `bench/` and the spec unchanged (C008-DOD-017; no new error code) | 20% |
| Simplicity: little code | 20% |
| Robustness on REF-WIN and six runners, with no experimental API in a measured run | 15% |
| Reviewability: a reviewer sees the inputs | 10% |

## Candidates

- **A — Copy and check:** the eight inputs as a TypeScript constant of the spike bench, built with the same `at` and
  `hook` shapes from the root of the run; a bench test loads the module's `INPUTS` at the comparison commit and asserts
  deep equality with the copy.
- **B — Load hook at run time:** the spike bench imports `bench/guards.mjs` through a module load hook that appends
  `export { INPUTS }` to its source; no copy.
- **C — Text extraction at run time:** the bench reads `git show <commit>:bench/guards.mjs`, slices the `INPUTS`
  literal and the two helpers, and evaluates them with `node:vm`.
- **D — Data copy with a hash pin:** the inputs as a JSON file with `<repo>` roots and the SHA-256 of
  `bench/guards.mjs` at the comparison commit; the bench refuses to start when the hash differs.
- **E — Hand copy without a check:** the inputs copied once into the spike bench, no check.

## Scores

| Candidate | Exact equality shown | bench/ and spec unchanged | Simplicity | Robustness | Reviewability | Weighted |
|---|---|---|---|---|---|---|
| A — Copy and check | 4 | 5 | 4 | 5 | 5 | 4.45 |
| B — Load hook at run time | 5 | 5 | 3 | 3 | 3 | 4.10 |
| C — Text extraction at run time | 4 | 5 | 3 | 4 | 3 | 3.90 |
| D — Data copy with a hash pin | 4 | 3 | 4 | 5 | 5 | 4.05 |
| E — Hand copy without a check | 2 | 5 | 5 | 5 | 5 | 3.95 |

- **A.** Equality is shown by a test that passes at the comparison commit, not at each run (4); measured runs use plain
  code; the inputs are readable in the spike.
- **B.** The constant itself is used (5), but the hook adds an API under development (`module.register`) to every
  measured run (3); the inputs are seen only in `bench/guards.mjs` (3).
- **C.** Slicing a literal from source text is fragile against any reformatting, though pinned to one commit;
  `node:vm` evaluation is plain (4).
- **D.** A refusal on a hash mismatch is a new run error with no catalogue code (3); otherwise as A.
- **E.** Nothing shows that the copy equals the module (2).

## Sensitivity

A leads B by 0.35. B passes A if the weight of exact equality rises to about 50% at the expense of simplicity and
robustness (equality 50%, simplicity 10%, robustness 10%: A 4.40, B 4.40, a tie); a check that runs before each bench
session closes most of that gap for A. D passes A only if a hash refusal were in the catalogue, which a spec revision
would have to add.

## Presented

1. A — Copy and check (Recommended)
2. B — Load hook at run time
3. D — Data copy with a hash pin

## Recommendation

**A**, because a readable copy keeps every measured run on plain code, while a test against the module at the
comparison commit shows the equality that C008-REQ-204 needs without touching `bench/` or the error catalogue.

## Rejected

- C — Text extraction at run time: slicing a literal out of source text is fragile and hard to review.
- E — Hand copy without a check: nothing shows that the copy equals the module.
