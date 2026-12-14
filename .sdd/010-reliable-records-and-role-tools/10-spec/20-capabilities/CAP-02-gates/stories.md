---
id: "C010-CAP-02"
artifact: spec/stories
change: "CHG-010"
phase: 10-spec
status: draft
capability: "gates"
id_block: { US: 201-299, REQ: 201-299, TS: 201-299 }
---
# C010-CAP-02 — gates: user stories

What an approval covers, when a gate refuses, what it shows, and the constitution gate (ideation §5, items 2, 3 and 9). Terms:
`../../40-domain/glossary-delta.md`.

### C010-US-201 — An approval that covers text and links
- **As a** P-01 spec owner
- **I want** my approval to end when the text or a link between tasks, requirements and tests changes, and to outlast a logged answer or review
- **So that** "approved" means that implementers build from what I approved
- **Value / outcome:** C010-GOAL-03
- **Priority:** Must · **Size hint:** M · **Capability:** C010-CAP-02
- **Context & notes:** C010-DEC-003; survey E-08 to E-10. The lists of changed IDs of CHG-004 also name a task whose links changed, so the hash of an ID and the hash of its phase follow one rule (E-141, E-142). By decision, a changed task title or estimate does not end an approval.
- **Out of scope:** a research note added after G1 still makes the ideation stale (C010-DEC-003, Consequences)
- **Requirements:** C010-REQ-201, C010-REQ-202
- **Traces to:** ideation §5 (item 2); Q-approval-01

### C010-US-202 — Approvals already given stay valid
- **As a** P-01 spec owner
- **I want** an approval that I gave before the update to be checked by the rule it was given under until I next approve that phase
- **So that** the update reopens no gate
- **Value / outcome:** C010-GOAL-03
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-02
- **Context & notes:** C010-DEC-003 (numbered rule) and its consequences: the stale check names each phase whose links are not protected yet, and the release notes warn users of an older sdd CLI. Lists of changed IDs compare both sides by the rule of the stored record, or every task reads as changed once (C010-OA-003, Recommendation; E-141).
- **Out of scope:** archived changes, which the stale check skips (survey, Blast-radius preview)
- **Requirements:** C010-REQ-202, C010-REQ-203, C010-REQ-204, C010-REQ-218
- **Traces to:** ideation §4.1 (goal 3), §5 (item 2); Q-approval-01

### C010-US-203 — A gate that can be approved when I see it
- **As a** P-01 spec owner
- **I want** each phase judged by its own rules, and every cause of a refusal found before the gate is shown to me
- **So that** I am not asked for an approval that the sdd CLI then refuses, and no plan is edited to get its specification approved
- **Value / outcome:** C010-GOAL-02
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-02
- **Context & notes:** two later-phase rules refuse a specification gate once the plan has started (survey E-12 to E-16; `C-07`). What they report still has to be settled at the gate of their own phase.
- **Out of scope:** batch re-approval of unchanged phases (C010-NG-02)
- **Requirements:** C010-REQ-205, C010-REQ-206, C010-REQ-207, C010-REQ-208
- **Traces to:** ideation §5 (item 3)

### C010-US-204 — A summary that shows what needs my decision
- **As a** P-01 spec owner
- **I want** the gate summary to show what changed, what is open and since when, the real coverage and the waivers that are proposed
- **So that** I decide on differences and open points instead of file names
- **Value / outcome:** C010-GOAL-02
- **Priority:** Must · **Size hint:** M · **Capability:** C010-CAP-02
- **Context & notes:** today the waiver line is a constant, two coverage figures share one label, and every file is listed (survey E-17 to E-19 and Details 4; `C-10`, `D-11`). The lines that CHG-004 adds stay (C004-IF-005 §1). The points to confirm are C010-US-205. What a later review finds in an approved phase shows at the next gate (Q-laterblocker-01).
- **Out of scope:** usage figures and target lines (C010-NG-03)
- **Requirements:** C010-REQ-208, C010-REQ-209
- **Traces to:** ideation §4.1 (goal 2), §5 (item 3)

### C010-US-205 — My word on each open major
- **As a** P-01 spec owner
- **I want** an approval to need my acceptance of each open major by name, and of the majors that are not re-checked as one group
- **So that** I approve a phase knowing what is still wrong in it
- **Value / outcome:** C010-GOAL-02
- **Priority:** Must · **Size hint:** M · **Capability:** C010-CAP-02
- **Context & notes:** C010-DEC-004 (what is recorded, how long it holds, what stays with blockers, minors and assumptions, and why old reports are excepted). The gate says in plain words that nobody re-checked the group. The gate of a correction approves several phases with one answer (C004-REQ-309), so the rule meets each of them. P-01's answer names the majors in a list that he ticks, or, where the host keeps the text form, by their numbers in plain text, with or without a typed choice (C010-REQ-211), before the gate question (Q-gateanswer-01). The same list holds the proposed waivers, and it lets him revise or stop without accepting anything. What he does not accept is fixed or checked once, not asked again (Q-notticked-01).
- **Out of scope:** the number of re-reviews (C004-REQ-202 stays as it is, the fix check on P-01's word apart)
- **Requirements:** C010-REQ-107, C010-REQ-210, C010-REQ-211, C010-REQ-212, C010-REQ-217
- **Traces to:** ideation §5 (item 3); Q-majors-01, Q-fixedmajors-01, Q-notticked-01

### C010-US-206 — My words apart from the conductor's reasons
- **As a** P-01 spec owner
- **I want** the Gate log to keep my words apart from the text that the conductor wrote
- **So that** a reader of the log knows what I said
- **Value / outcome:** C010-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-02
- **Context & notes:** approval and revise rows share one column (survey E-21, E-22; `C-11`). The Gate log keeps its one-line form, and the full words stay in the state log (ideation §8). CHG-004 fixes six columns with the usage cell last (C004-IF-005 §2; E-139). What I order outside a gate, for example with `/architect:revise`, counts as my words too. Where a revision is confirmed through the question tool, my answer to that question is my words, and the text of the request is never recorded as the conductor's reason (C010-REQ-214).
- **Out of scope:** rows written before the update, which stay as they are (C010-CON-05)
- **Requirements:** C010-REQ-117, C010-REQ-213, C010-REQ-214
- **Traces to:** ideation §5 (item 3), §8

### C010-US-207 — The constitution gate recorded by the sdd CLI
- **As a** P-01 spec owner
- **I want** the sdd CLI to record my decision on the constitution, an approval or another, as it records my decision on a phase
- **So that** G0 has its date and my words without a hand edit
- **Value / outcome:** C010-GOAL-02
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-02
- **Context & notes:** the gate commands take only the three phases, and the gate protocol edits the constitution by hand (survey E-50; `A-20`). The refusal to start an ideation before G0 stays (C001-REQ-127).
- **Out of scope:** the content of the interview for the constitution
- **Requirements:** C010-REQ-214, C010-REQ-215
- **Traces to:** ideation §5 (item 3)

### C010-US-208 — A constitution that allows record commits
- **As a** P-01 spec owner
- **I want** the constitution to allow record commits outside gate approvals, and to count a rejected blocker as settled
- **So that** the new commands stay within rules that I approved
- **Value / outcome:** C010-GOAL-04, C010-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-02
- **Context & notes:** Q-constitution-01: named files under `.sdd/` only, never code, never a push. P-01 approves the exact text at G0 during the implementation, and decides there on the wording for rejected blockers (C010-DEC-001, Consequences). Today one row and one sentence name the gate commit only (survey E-55; E-145). What the commit verb does under an approved constitution without the new rule is settled with C010-US-404.
- **Out of scope:** any other change to the constitution
- **Requirements:** C010-REQ-216, C010-REQ-219
- **Traces to:** ideation §5 (item 9); Q-constitution-01
