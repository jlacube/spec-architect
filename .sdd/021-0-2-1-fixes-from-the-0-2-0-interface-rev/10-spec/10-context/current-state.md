---
id: "C021-SPEC-CTX-04"
artifact: spec/context/current-state
change: "CHG-021"
phase: 10-spec
status: draft
---
# Current state

## Repository baseline (2026-12-30)

Survey at commit `f0f2234`: [`00-ideation/evidence/baseline-survey.md`](../../00-ideation/evidence/baseline-survey.md) (E-01 to
E-40; read, not executed). Evidence for the Deltas: [`evidence/spec-evidence.md`](../evidence/spec-evidence.md).

| Area | Evidence | Capability |
|---|---|---|
| D2: open and suspended windows during a correction | survey §2 | C021-CAP-01 |
| D3: the two stop routes | survey §3 | C021-CAP-01 |
| D4: commands on a stopped change | survey §4 | C021-CAP-01 |
| Archive preview, and where Deltas of other changes can be read | survey §5 | C021-CAP-01, C021-CAP-02 |
| D1: phase values and written paths | survey §1 | C021-CAP-03 |
| Release texts and versions | survey §6 | C021-CAP-04 |
| W1 to W3 | `docs/chg004-evidence.md`, section DOD-G-04 | `50-interfaces/` |

## Implications for the spec

**Living requirements**, checked against the evidence for the Deltas. The reason for each row stands in the Rationale of the
requirement named in it:

| Living requirement | Result | Capability |
|---|---|---|
| C020-REQ-113 Revise command (D4) | modified by C021-REQ-103 | C021-CAP-01 |
| C004-REQ-122 Release notes of three changes | modified by C021-REQ-401 | C021-CAP-04 |
| D1: C004-REQ-402, C004-REQ-404, C004-REQ-405, C004-REQ-406 | unchanged; C021-REQ-301 and C021-REQ-302 are added | C021-CAP-03 |
| D2: C004-REQ-116, C004-REQ-117, C004-REQ-313 | unchanged, the code departs from them; C021-REQ-101 is added | C021-CAP-01 |
| D3: C004-REQ-104 | unchanged; C021-REQ-102 is added | C021-CAP-01 |
| C001-REQ-815 Stopping a change (D4) | unchanged; C021-REQ-105 is added | C021-CAP-01 |
| C001-REQ-801 Gate summary command | unchanged (C021-CON-05); C021-REQ-106 is added | C021-CAP-01 |
| C002-REQ-304 with C002-TS-306, and C002-TS-329 | unchanged (Q-copilot-02); C021-REQ-404 is added | C021-CAP-04 |

- **Living file.** A MODIFIED requirement replaces the cited entry in the living file that holds it
  (`src/archive/plan.ts:329-336`); the capability folder decides the file for ADDED requirements only.
- **CHG-010.** It is the only active change with modifying Deltas (survey §5). Of the living requirements that the table names by
  ID, it cites C001-REQ-801 only. The contracts to compare are listed in ideation §5.
- **Tests tied to the texts.** Survey E-27 (Stop procedure), E-34 (list of code catalogues), E-38 (Copilot install notes) and
  E-39 (changelog entry of the current version).
