---
id: "C008-ADR-005"
artifact: plan/adr
change: "CHG-008"
phase: 20-plan
status: proposed
---
# C008-ADR-005 — Licence check from `cargo metadata` by a spike module

## Context and problem

C008-NFR-801 counts, per platform target, the linked crates of each Rust release build whose licence expression the
constitution's allowlist cannot satisfy; build-only crates are listed in the effort record and not counted
(C008-REQ-118; glossary delta, Linked crate, build-only crate). The check runs in each runner job (C008-COMP-008) and
its result and output go into the effort record (C008-IF-007, C008-COMP-010; C008-DOD-015). Architecture §10 item 5
asks for the licence-check tool and its version; a graph-wide checker counts build-only crates too, and a second tool
would be needed for the crate list.

## Considered options

Analysis: [C008-OA-007](OA-007-licence-check.md).

- B — `cargo metadata` and a spike module (4.40, recommended).
- C — `cargo tree` and a check script (3.85).
- A — `cargo-deny` (3.20).
- Rejected: D — listing tools with a manual judgement; E — manual review (both against constitution principle 2).

## Decision outcome

Chosen: **B**, because it counts exactly what C008-NFR-801 counts, per target, with nothing to install, and feeds the
effort record's crate list from the same code.

1. **Input.** `cargo metadata --format-version 1 --locked --filter-platform <target triple>`, run in
   `spikes/c008/rust/` with the cargo of the pinned toolchain (C008-ADR-006), after `cargo fetch --locked`.
2. **Split.** For each binary package (`c008-rust-guard`, and `c008-rust-sdd-mcp` if built): a crate is linked when
   it is reachable from that package by normal dependency edges (dependency kind null) for the target and is not a
   procedural-macro package; every other crate of the resolved graph that a build needs (reached through a build-script
   or procedural-macro edge) is build-only; development-only crates are left out. The spike's own packages are not
   counted.
3. **Evaluation.** The licence field is parsed as an SPDX expression (`OR`, `AND`, parentheses; a `/` read as `OR`, as
   older manifests write it). An expression is satisfied when one `OR` branch has every `AND` term in the allowlist.
   An expression with `WITH`, a crate with only a `license-file`, or a licence field that does not parse counts as
   outside the allowlist and is named, so that a person decides it; no crate of C008-ADR-004 is in that case.
4. **Output.** One JSON file per binary and target, `licence-<binary>-<platform target>.json`, in the job's records:
   tool string `c008-licence-check (cargo metadata, cargo <version>)`, linked crates with version and licence,
   build-only crates, the count outside the allowlist and their names (C008-IF-007 `licence_checks`, `output`). The
   job writes it and goes on to its other steps whatever the count, as it does for its other records (C008-COMP-008);
   the effort record and C008-DOD-015 read the count.
5. **Effort record.** The effort recorder calls the same module on the six target triples and merges the results into
   `crates` (linked or build-only, binaries) and `licence_checks`.
6. **Tests.** The evaluator's tool tests cover a table of expressions (single licence, `OR`, `AND`, nested parentheses,
   `/`, `WITH`, unknown identifiers) and a recorded `cargo metadata` document with a procedural-macro chain.

## Consequences

- Good: the count matches the glossary's definition per target, so the `windows-sys` family appears on the Windows
  targets only and a procedural-macro chain never counts; the six runners need no extra install; the crate list and
  the check cannot disagree.
- Bad: the SPDX evaluator is spike code, less proven than a published checker; its tests are the safeguard.
- Bad: treating every `WITH` expression as outside is stricter than needed; it surfaces such crates for a decision
  instead of judging them silently.
- Note: item 4 keeps a crate outside the allowlist from stopping the job's other records; C008-DOD-015 still asks for
  0 on each target, so such a crate would block that DoD item and come back to P-01 as a crate change or a waiver.
- Affected: C008-CON-10; C008-COMP-008, C008-COMP-010, C008-COMP-001, C008-COMP-013.
