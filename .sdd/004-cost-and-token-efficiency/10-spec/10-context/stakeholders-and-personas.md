---
id: "C004-SPEC-CTX-02"
artifact: spec/context/personas
change: "CHG-004"
phase: 10-spec
status: draft
---
# Stakeholders and personas

Persona numbers keep the meaning they have in CHG-001
(`.sdd/_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`); the base description stays
there. Each section below records only what CHG-004 adds.

## P-01 — Spec owner (primary)

| Attribute | Value |
|---|---|
| Base | CHG-001 P-01: spec owner, sole approver of gates, waivers, profile and scope |
| In CHG-004 | Pays every change in tokens and time (ideation §2); sees a range before each phase and the actual at each gate (DEC-003); approves a correction across phases with one answer (Q-downstream-01); decides whether this repository reads its transcripts (Q-optin-01); keeps the transcripts of CHG-005 to CHG-007 until their one-time extraction by raising `cleanupPeriodDays` (Q-retention-01, C004-AS-05) |
| Goals | Fewer tokens and less working time per change without worse specs and plans (G-6, G-7) |
| Frustrations | Actions "feel a bit slow"; review rounds and corrections that cost as much as a phase (`change.md`, 2026-11-22; DEC-001) |
| Constraints | Plan limits of the Claude Max subscription; eval spend caps (C004-NFR-104) |

## P-03 — Adopter

| Attribute | Value |
|---|---|
| Base | CHG-001 P-03, on one of the hosts of CHG-002 |
| In CHG-004 | Learns from the README what Architect costs against a plain session (DEC-005) and what usage reading does; decides the setting for the own workspace (Q-usage-01) |
| Goals | No surprise in cost; no transcript read without consent |
| Constraints | On OpenCode and Copilot VS Code no transcript is read: the actual stays `unavailable` and a range is marked as measured on Claude Code (DEC-003) |

## P-05 — Workspace agent

| Attribute | Value |
|---|---|
| Base | CHG-001 P-05: any agent session that opens a repository with `.sdd/`, the Architect agents included |
| In CHG-004 | The specialists get scoped input packs, allocate IDs in one call and lint once at the end (DEC-002); the conductor runs the check command itself (Q-auditor-01) |

## P-02 — Implementer and P-04 — Validator

Unchanged (CHG-001 file). No CHG-004 story is written for them (C004-NG-07).

## Stakeholder map

| Stakeholder | Interest | Influence | Engagement |
|---|---|---|---|
| P-01 | Cost and time down, quality kept, every gate still own | Decides | Gates G2 and G3, G0 for the setting (Q-optin-01), the next full and lite change that measure the targets |
| P-03 | Known cost, consent for transcript reading | Medium (future users) | README and the next release (DEC-004) |
| P-05 | Smaller inputs, fewer CLI calls | None (system persona) | Skills, agents and CLI verbs of the next release |
