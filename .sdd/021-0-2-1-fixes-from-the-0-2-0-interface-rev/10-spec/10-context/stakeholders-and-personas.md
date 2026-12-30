---
id: "C021-SPEC-CTX-02"
artifact: spec/context/personas
change: "CHG-021"
phase: 10-spec
status: draft
---
# Stakeholders and personas

Persona numbers keep the meaning they have in CHG-001
(`.sdd/_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`); the base description stays there.
Each section below records only what CHG-021 adds.

## P-01 — Spec owner (primary)

| Attribute | Value |
|---|---|
| Base | CHG-001 P-01: spec owner, sole approver of gates, waivers, profile and scope |
| In CHG-021 | Reads the figures at a gate during a correction (D2); stops a change (D3, D4); archives a change while another active change cites the same requirement (C021-DEC-001); publishes 0.2.1 (C021-DEC-003) |
| Goals | Records that show what was decided; an overlap seen while the order of the archives and the texts can still be planned |
| Frustrations | An overlap found only after the archive had written its files (D-009 of CHG-004) |

## P-03 — Adopter

| Attribute | Value |
|---|---|
| Base | CHG-001 P-03, on one of the hosts of CHG-002 |
| In CHG-021 | Runs 0.2.0 from one of its published packages, each of which has D1 (Q-release-01); reads the changelog and the install notes |
| Goals | The fixes in the package already in use; release texts that match the release and the host |
| Constraints | The existing 0.2.0 workspace has to go on working (C021-CON-02) |

## P-05 — Workspace agent

| Attribute | Value |
|---|---|
| Base | CHG-001 P-05: any agent session that opens a repository with `.sdd/`, the Architect agents included |
| In CHG-021 | Runs `sdd pack` and `sdd changes`, and the shipped Stop procedure of two commands (survey E-08, E-22). No story is written for it; C021-US-301 and C021-US-102 change what it gets back |

## P-02 — Implementer and P-04 — Validator

Unchanged (CHG-001 file). No CHG-021 story is written for them.

## Stakeholder map

| Stakeholder | Interest | Influence | Engagement |
|---|---|---|---|
| P-01 | Contracts and code agree; a small release | Decides | Gates G2 and G3; the go-ahead for each publication |
| P-03 | The D1 fix, correct notes | Medium (users of 0.2.0) | Changelog, install notes, packages of 0.2.1 |
| P-05 | Clear errors | None (system persona) | CLI and command texts of 0.2.1 |
| CHG-010 (active change) | Shares contracts with this change | Medium | The contract check of ideation §5; notes for its revision |
