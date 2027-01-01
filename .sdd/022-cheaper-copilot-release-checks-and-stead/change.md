---
id: "CHG-022"
title: "Cheaper Copilot release checks and steadier tests"
kind: "brownfield"
profile: "lite"
status: active
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:ba1291d8b6f25464e234b6f5cfc68830cc8e48122f4c7f6a607249a629c8080b", approved_at: 2027-01-01, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:bbf74468372331dae92482ed34b83ba5645cf58ff247c270c0d5edd5e6907a41", approved_at: 2027-01-01, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:ac6538819e85c59c78bbebd830e08f68894349cdf82bfb3b55303f26aeb3d5db", approved_at: 2027-01-01, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects: []
waivers: []
---
# CHG-022 — Cheaper Copilot release checks and steadier tests

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Inherited scope (conductor's seed for ideation; settled since)

**Settled on 2026-12-31:** the Copilot part is dropped (C022-DEC-002). The change covers a faster project check, the two unsteady tests and the
coverage step; the scope that counts is `00-ideation/ideation.md`. The text below is the seed as first written.

Created on 2026-12-30 as number 1 of the order that P-01 agreed ("Order is fine. Let's get going"), from I-05 and I-06 of
`.sdd/_notes/CHANGES-AND-IDEAS.md`. P-01 chose "Lite (Recommended)" and "brownfield (Recommended)".

- **Release checks:** each release repeats the full Copilot evidence, about 10.1 USD in credits and up to about 10 hours elapsed by the
  figures of 0.2.0 (`docs/release-0.2.0-evidence.md`). C021-OA-003 found that a shorter checklist saves little under the rule of today,
  because nearly every step is repeated when the CLI copy changes.
- **Tests:** two flaky tests (EBUSY and `TS-705`), and the coverage step that leaves a modified `sdd.mjs` when it is killed. The causes are not
  known yet.
- **To settle in ideation:** how much can be saved without weaker safety evidence, and which releases the lighter rule covers.
- **Order:** CHG-021 changes `scripts/test.mjs` first (C021-T-013).
- **Measurements:** the first lite change started after the archive of CHG-004, so it supplies the lite values of C021-ADR-003.

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|
| 2026-12-31 | G1 (ideation) | **Approved** | "Approve" | none | total 923,636 · cache reads 10,521,157 · output 163,370 · working time 1 h 01 min |
| 2027-01-01 | G1 (ideation) | **Revise** (revision) | "Q-progress-01: P-01 adds a progress line and a stop for hanging test files to the scope (Add it here (Recommended))" | none | unavailable |
| 2027-01-01 | G1 (ideation) | **Approved** | "Approve" | none | total 72,453 · cache reads 2,181,362 · output 14,975 · working time 13 min |
| 2027-01-01 | G2 (spec) | **Approved** | "Approve" | none | total 7,883,229 · cache reads 98,172,713 · output 1,112,020 · working time 6 h 14 min |
| 2027-01-01 | G3 (plan) | **Approved** | "Approve" | none | total 349,786 · cache reads 15,034,781 · output 54,924 · working time 1 h 06 min |
