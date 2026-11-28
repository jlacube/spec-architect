---
id: "C008-OA-003"
artifact: plan/option-analysis
change: "CHG-008"
phase: 20-plan
status: draft
title: "Spike folder and crate layout"
---

# C008-OA-003 — Spike folder and crate layout

## Problem

Decide where the spike's files live: the Rust crate (C008-COMP-001, later C008-COMP-013), the tools (C008-COMP-006,
-007, -008, -010, -011, -015), the probe kit (C008-COMP-009), the runner workflow, and the one committed folder that
holds the records, the assessment summary and the report (C008-IF-009 §1). Architecture §10 item 1 leaves the spike
folder, the records folder and the workflow file name to this phase.

Binding: C008-CON-02 (crate in its own folder), C008-CON-08 and C008-NFR-401 (nothing under `src/`, `plugins/`,
`scripts/` or in `package.json`; executables written outside `plugins/`), C008-DOD-017 (nothing under `tests/guards/`
or `bench/`), DOD-G-02 (`npm run check` stays as it is). Facts read by the architect on 2026-11-28: `scripts/test.mjs`
collects every `*.test.ts` under `tests/` except `tests/replay/` and `fixtures` folders (`findTests`, lines 26-32), and
`tsconfig.json` includes `src/**`, `tests/**`, `scripts/generate/**` and `scripts/release/**` only (line 20). Earlier
spikes keep their notes and probe files under `docs/spikes/` (spec evidence E-36, E-38).

Out of scope: the language of the tools (C008-OA-004), the crates (C008-OA-006), the workflow content (C008-OA-008).

## Criteria

| Criterion | Weight |
|---|---|
| Guarded paths untouched by construction (C008-CON-08, C008-DOD-017; no coupling with `npm run check`) | 30% |
| Isolation: one folder to remove, no root-level Cargo or tool configuration | 20% |
| Discoverability: one place and one README for the implementer and the reviewer | 20% |
| Records, summary and report in one committed folder with stable paths (C008-IF-009 §1) | 15% |
| Fit with repository conventions | 15% |

## Candidates

- **A — One spike folder:** `spikes/c008/` holds the Cargo workspace, the tools, the probe kit and the records; the
  workflow is `.github/workflows/c008-spike.yml`; the go/no-go record stays in the change folder.
- **B — Split by kind:** a Cargo workspace at the repository root (`Cargo.toml`, `crates/`), the tools in
  `tools/c008/`, the records in `docs/spikes/c008/`.
- **C — Under the spike notes:** everything in `docs/spikes/c008/`, beside the earlier spike notes and probe files.
- **D — Beside the corpora:** everything in `tests/c008-spike/`, next to the corpora and the fixture builder.
- **E — Apart from main:** a long-lived branch `spike/c008` (or a separate repository) holding the spike.

## Scores

| Candidate | Guarded paths untouched | Isolation | Discoverability | Records in one folder | Conventions | Weighted |
|---|---|---|---|---|---|---|
| A — One spike folder | 5 | 5 | 5 | 5 | 3 | 4.70 |
| B — Split by kind | 5 | 2 | 3 | 5 | 4 | 3.85 |
| C — Under the spike notes | 5 | 4 | 4 | 5 | 3 | 4.30 |
| D — Beside the corpora | 2 | 3 | 4 | 4 | 4 | 3.20 |
| E — Apart from main | 5 | 5 | 2 | 2 | 2 | 3.50 |

- **A.** No file in a guarded path; nothing at the root changes, and removing the spike is removing one folder (plus
  the workflow file). One README names every command. Conventions 3: a new top-level folder without precedent.
- **B.** A root `Cargo.toml` makes the whole repository a Cargo workspace root, and `target/` at the root needs a root
  `.gitignore` entry; three places to look. Records under `docs/spikes/` follow the precedent.
- **C.** Follows the `docs/spikes/` precedent for records and probe files, but a Cargo workspace and a set of
  TypeScript tools under `docs/` stretch it; one folder still holds everything.
- **D.** `scripts/test.mjs` would pick up the spike's `*.test.ts` files in `npm test` and `npm run check` (a Rust build
  would become part of DOD-G-02), and `tsconfig.json` would typecheck them; files sit one folder away from
  `tests/guards/`, which C008-DOD-017 freezes.
- **E.** Strong isolation, but the records, the report and the go/no-go evidence would not be on main where CHG-008 is
  reviewed and archived, and every tool still reads `tests/guards/` and `bench/` of main's commits.

## Sensitivity

A leads C by 0.40, all of it from isolation and discoverability (one point each at 20%). C would need a higher
conventions score than A (for example 5 against 3, if the `docs/spikes/` precedent were taken to cover code) and a
conventions weight above 20% to pass A; neither is plausible for a folder that holds a crate and a toolset. No
plausible weight change brings B, D or E within reach.

## Presented

1. A — One spike folder (Recommended)
2. C — Under the spike notes
3. B — Split by kind

## Recommendation

**A**, because one folder outside every guarded path keeps C008-CON-08 and C008-DOD-017 true by construction, keeps
the spike out of `npm run check`, and gives the implementer and the reviewer one place and one README.

## Rejected

- D — Beside the corpora: `npm test` and the root typecheck would pick up the spike, coupling DOD-G-02 with a Rust
  build.
- E — Apart from main: records, report and go/no-go evidence would live off the branch where the change is reviewed
  and archived.
