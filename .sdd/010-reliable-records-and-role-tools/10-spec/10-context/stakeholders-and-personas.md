---
id: "C010-SPEC-CTX-02"
artifact: spec/context/personas
change: "CHG-010"
phase: 10-spec
status: draft
---
# Stakeholders and personas

Persona numbers keep the meaning they have in CHG-001
(`.sdd/_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`); the base description stays there.
Each section below records only what CHG-010 adds. Finding IDs in backticks are those of the feedback (ideation §12).

## P-01 — Spec owner (primary)

| Attribute | Value |
|---|---|
| Base | CHG-001 P-01: spec owner, sole approver of gates, waivers, profile and scope |
| In CHG-010 | Reads the gate summary and the overview page; accepts open majors one by one and fixed ones as a group (C010-DEC-004); gives his word before a revision on a suspected cause (C010-DEC-005); approves the amended constitution at G0 (Q-constitution-01); keeps every push |
| Goals | Gates he can trust, fewer manual steps, a record of who decided what (Q-outcome-01) |
| Frustrations | A critic line that was wrong so long that he learned to ignore it (`C-02`, `D-11`); 24 typed commands in one session (`A-06`); times that ran hours ahead (`A-05`); decisions in his name that he did not make (`C-26`) |
| Constraints | One person for two sessions, the conductor's and the implementer's, in one working tree |

## P-02 — Implementer

| Attribute | Value |
|---|---|
| Base | CHG-001 P-02: any executor of the hand-off, possibly without the plugin |
| In CHG-010 | Reports tasks and defects through the sdd CLI in an unguarded session, so the hand-off text, not a guard, tells it to give free text by file |
| Goals | Records that can be corrected and completed without a change of status (`B-10`, `C-30`) |
| Constraints | The parts of the implementation phase stay out (C010-NG-01) |

## P-05 — Workspace agent

| Attribute | Value |
|---|---|
| Base | CHG-001 P-05: any agent session that opens a repository with `.sdd/`, the Architect agents included |
| In CHG-010 | The conductor gets a clock, record commits and the pull request view (C010-DEC-002); the critic writes one review file per review (C010-DEC-001); the critic, the auditor, the researcher and the options analyst get tools that match their duties |
| Goals | No workaround in prose for a missing command; a refusal that says what to change |
| Constraints | Bound by the path guard and the bash guard, on hosts with different means (C010-CON-03) |

## P-03 — Adopter and P-04 — Validator

Unchanged (CHG-001 file); no CHG-010 story is written for them. An adopter who updates in the middle of a change gets what
C010-US-106 and C010-US-202 give P-01. A validator finds the failing run of C010-US-302 in the task report.

## Stakeholder map

| Stakeholder | Interest | Influence | Engagement |
|---|---|---|---|
| P-01 | All seven goals | Decides | G2, G3, G0 for the constitution; the questions of this phase |
| P-02 | Free text that arrives, records that can be corrected | Indirect | Hand-off templates; the CHG-004 session as today's example |
| P-03 | No repeated gate and no conversion after an update | Low | Release notes (C010-DEC-003, Consequences) |
| P-05 | Commands that exist for every duty | None (system persona) | Agent definitions, skills and CLI verbs of the release |
| CHG-011 and CHG-012 | A state log and gates to build on; room for a delegated decision in an entry (ideation §8) | Their seeds name what they take | Their ideations, after this specification |
| GitHub (`gh`) | None directly | Constraint: its sign-in, aliases and flags (C010-R-001, Q3) | C010-US-501 |
