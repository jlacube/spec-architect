---
id: "C006-SPEC-DOD"
artifact: spec/dod
change: "CHG-006"
phase: 10-spec
status: draft
---
# CHG-006 — Definition of Done (lite)

Scenarios: `spec.md` § Acceptance; every one is untagged (no `@eval`, `@manual-vscode` or `@review` scenario). "Final
implementation commit" has the meaning of the Method of C006-NFR-001 (`spec.md` § NFRs).

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C006-DOD-001 | Every scenario of `spec.md` § Acceptance (C006-TS-101 to C006-TS-117 and C006-TS-119 to C006-TS-129; C006-TS-118 is retired) is an automated unit or integration test that carries its TS ID, with each Examples row a case of its own, and passes in the `npm run check` run on REF-WIN of the final implementation commit, run after `npm run build` has rebuilt the tracked bundle that the spawning tests run | test-report | C006-REQ-101, C006-REQ-102, C006-REQ-103, C006-REQ-104, C006-REQ-105, C006-REQ-106, C006-REQ-107, C006-REQ-108, C006-REQ-109, C006-REQ-110, DOD-G-01 |
| C006-DOD-002 | The test of C005-TS-111 (`tests/integration/chg005/C005-TS-111.test.ts`) holds the row profile `full`, gate G2, phase `20-plan` beside its three rows lite G1, lite G2 and full G1, and that row passes in the `npm run check` run of C006-DOD-001; it verifies C005-REQ-126 for a full change at G2 (gap d; ideation §5, §8 Tests; `spec.md` § Requirements, Gap d) | test-report | C006-CAP-01 |
| C006-DOD-003 | The line and branch coverage of the CLI source in the `npm run check` run of C006-DOD-001 meets the thresholds of C001-NFR-502 | coverage-report | C006-REQ-101, C006-REQ-108, DOD-G-05 |
| C006-DOD-004 | The Method of C006-NFR-001 is run in its Environment, both outputs are recorded, and the recorded exit code of the comparison meets its Threshold | command-output | C006-NFR-001, DOD-G-05 |
| C006-DOD-005 | On the final implementation commit, the body of `plugins/architect/skills/interview-protocol/SKILL.md` has at most 24,000 characters (constitution, NFR defaults, Skill size) | command-output | C006-REQ-107, DOD-G-05 |

## Inherited global items

- **DOD-G-01** — applies to every scenario of the change; C006-DOD-001 is its instance. No scenario is verified at
  level `eval`, so the eval floor does not apply.
- **DOD-G-02** — `npm run check` passes on REF-WIN on the final implementation commit: the first half of goal G-5
  (`spec.md` § Requirements, Goal coverage).
- **DOD-G-03** — applies to this repository's `.sdd/` after the change.
- **DOD-G-04** — applies to the CLI contracts that this change states or pins: the lite marker value of C005-IF-002 as
  C006-REQ-101 states it, step 2a of C005-IF-005 as C006-REQ-103 states it, rule L4 of C005-IF-001, §2 of
  C005-IF-003 for template overrides at `sdd change profile <NNN> full` too (C006-REQ-106, C006-REQ-108 to
  C006-REQ-110) and item 4 of C005-IF-004, each read with the Interfaces section of `spec.md`.
- **DOD-G-05** — applies to C006-NFR-001 (C006-DOD-004) and to the inherited NFR defaults named in `spec.md` § NFRs:
  the skill size limit (C006-DOD-005), C001-NFR-502 (C006-DOD-003) and 0 network connections from the CLI during the
  test suite.
- **DOD-G-06** — applies: `sdd archive 006` appends C006-REQ-101 to C006-REQ-110 with their acceptance to
  `_living/CAP-0-1-1-fixes.md` (`spec.md` § Context, Living home); no living entry is replaced. It merges
  `40-domain/glossary-delta.md` into `_constitution/glossary.md`, which replaces the one row "Archive-task marker"
  and adds no other term (`spec.md` § Domain notes, Glossary delta).
- **DOD-G-07** — applies to the defects of CHG-006 at the close of the change, D-001 among them; the tests of
  C006-TS-116 and C006-TS-120 show its fix (C006-DOD-001).
