---
id: "C008-T-009"
title: "Licence check from cargo metadata"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-04"
status: todo
depends_on: [C008-T-002]
implements: [C008-REQ-118, C008-NFR-801]
satisfies_ac: [C008-AC-118.1]
verified_by: [C008-TC-148, C008-TC-908]
components: [C008-COMP-008, C008-COMP-010]
risk_refs: [C008-RISK-020]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-009 — Licence check from cargo metadata

## Intent

Write the spike module of C008-ADR-005: from `cargo metadata --format-version 1 --locked --filter-platform <triple>` it
splits the crates of one binary package into linked and build-only crates for one platform target, evaluates each linked
crate's SPDX expression against the constitution's allowlist, and writes `licence-<binary>-<platform target>.json`
(C008-NFR-801; C008-REQ-118). The runner jobs (C008-T-010) and the effort recorder (C008-T-014) call it; a crate outside
the allowlist is counted and named, and the job goes on (C008-ADR-005 item 4).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/tools/licence/spdx.ts` | SPDX expression parser and evaluator: `OR`, `AND`, parentheses, `/` read as `OR`; `WITH`, `license-file` only and unparsable fields count as outside and are named (C008-ADR-005 item 3) |
| add | `spikes/c008/tools/licence/graph.ts` | linked and build-only split from the resolved graph: normal edges for the target, procedural-macro packages and build-script edges as build-only, development-only crates left out, the spike's own packages not counted (item 2) |
| add | `spikes/c008/tools/licence/run.ts` | options of `10-strategy.md` §1 rule 12; runs `cargo fetch --locked` and `cargo metadata` in `spikes/c008/rust/`, writes the output file with the tool string `c008-licence-check (cargo metadata, cargo <version>)` (item 4) |
| add | `spikes/c008/tools/test/licence.test.ts` | the expression table of item 6 and a recorded `cargo metadata` document with a procedural-macro chain, kept under `spikes/c008/tools/test/fixtures/` |

## Preconditions

- C008-T-002 done. The allowlist is MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0, 0BSD (C008-NFR-801).

## Step outline (no production code)

1. Write the evaluator and its expression table first.
2. Write the graph split; test it on the recorded metadata document, a small document in the format of
   `cargo metadata --format-version 1` with one normal chain, one build-script chain and one procedural-macro chain.
3. Write the entry; it needs no crate to be tested. Once C008-T-016 has created the workspace, it is run on the six
   triples of C008-ADR-006 by C008-T-010 and C008-T-014.
4. Log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "licence" "spikes/c008/tools/test/**/*.test.ts"`

## Done when

- [ ] The licence tests pass on REF-WIN: every row of the expression table and the build-only split of the procedural-macro chain
- [ ] Progress reported
