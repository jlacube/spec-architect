---
id: "C008-OA-007"
artifact: plan/option-analysis
change: "CHG-008"
phase: 20-plan
status: draft
title: "Licence check of the linked crates"
---

# C008-OA-007 — Licence check of the linked crates

## Problem

Decide which tool checks the licences of the linked crates of each Rust release build per platform target
(C008-NFR-801, C008-DOD-015) and produces the crate list of the effort record (C008-REQ-118). Architecture §10 item 5
names "the licence-check tool" among the versions to set; the NFR's method says `cargo metadata` for the platform
target, normal dependencies, "for example with `cargo-deny`".

Binding: the metric counts linked crates only, a crate compiled into the binary; build-script and procedural-macro
dependencies are build-only and listed, not counted (glossary delta, Linked crate, build-only crate); the allowlist is
MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0, 0BSD (constitution, Forbidden technologies); the check runs per
platform target on the runners (C008-COMP-008) and its output is kept with the effort record (C008-IF-007
`licence_checks`); the tools are TypeScript on Node (C008-ADR-002); the crates are those of C008-ADR-004.

Out of scope: which crates the guard uses (C008-OA-006).

## Criteria

| Criterion | Weight |
|---|---|
| Counts exactly the linked crates per platform target, build-only apart | 30% |
| One source for the licence check and the effort record's crate list | 20% |
| No extra tool to install on six runners | 20% |
| Correct SPDX evaluation (OR, AND, WITH, parentheses, the legacy `/`) | 15% |
| Maturity and reviewer trust | 15% |

## Candidates

- **A — cargo-deny:** `cargo deny --target <triple> check licenses` with an allowlist in a `deny.toml`.
- **B — cargo metadata and a spike module:** `cargo metadata --format-version 1 --filter-platform <triple>` read by a
  TypeScript module that splits linked from build-only crates by dependency kinds and procedural-macro targets and
  evaluates each licence expression against the allowlist; the effort recorder reuses it.
- **C — cargo tree and a check script:** `cargo tree -e normal,no-proc-macro --target <triple> --format "{p} {l}"`
  parsed by a small script that evaluates the expressions.
- **D — Listing tools:** `cargo-about` or `cargo-license` lists the crates and licences; a person checks the list.
- **E — Manual review:** read the licences of `Cargo.lock`'s crates by hand.

## Scores

| Candidate | Exact linked set | One source | No extra tool | SPDX evaluation | Maturity | Weighted |
|---|---|---|---|---|---|---|
| A — cargo-deny | 3 | 2 | 2 | 5 | 5 | 3.20 |
| B — cargo metadata and a spike module | 5 | 5 | 5 | 3 | 3 | 4.40 |
| C — cargo tree and a check script | 4 | 3 | 5 | 3 | 4 | 3.85 |
| D — Listing tools | 3 | 2 | 2 | 3 | 3 | 2.60 |
| E — Manual review | 2 | 1 | 5 | 2 | 1 | 2.25 |

- **A.** Mature SPDX handling (5, 5), but it checks the whole resolved graph, build and procedural-macro dependencies
  included, so a build-only crate outside the allowlist needs a per-crate exception to match the glossary (3); the
  effort record needs a second listing (2); it must be installed or downloaded on each of six runners (2).
- **B.** The dependency kinds and target kinds of `cargo metadata` give the glossary's split exactly, per target; one
  module serves the check and the crate list; `cargo` of the pinned toolchain is enough. The evaluator is spike code
  with its own tests (3), less proven than a published tool (3).
- **C.** `-e normal,no-proc-macro` drops build-script and procedural-macro edges (4); parsing text output twice or
  sharing a parser with the effort recorder (3); nothing to install.
- **D.** Listing only; the judgement against the allowlist stays manual, against constitution principle 2.
- **E.** Not repeatable per target and per run; against constitution principle 2 and C008-CON-10.

## Sensitivity

B leads C by 0.55 and A by 1.20. A passes B only if SPDX evaluation and maturity together weigh more than about 55% (30% each, the other three at 20%, 10% and 10%: A 4.00, B 3.80),
which would make the glossary's split and the six-runner install secondary, contrary to the NFR's metric. C passes B
only if the one-source criterion is dropped (its weight moved to exactness) and C's exactness is scored 5 (C 4.55, B
4.40); the effort record needs the same crate list as the check (C008-REQ-118), so dropping that criterion is not
plausible.

## Presented

1. B — cargo metadata and a spike module (Recommended)
2. C — cargo tree and a check script
3. A — cargo-deny

## Recommendation

**B**, because it counts exactly what C008-NFR-801 counts, per target, with nothing to install, and gives the effort
record its crate list from the same code.

## Rejected

- D — Listing tools: the allowlist judgement stays manual (constitution principle 2).
- E — Manual review: not repeatable per target; against constitution principle 2 and C008-CON-10.
