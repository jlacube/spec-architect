---
id: "C004-CAP-01"
artifact: spec/stories
change: "CHG-004"
phase: 10-spec
status: draft
capability: "cost-and-token-efficiency"
id_block: { US: 101-199, REQ: 101-199, TS: 101-199 }
---
# C004-CAP-01 — cost-and-token-efficiency: user stories

Known and recorded cost of a change, the targets that replace C001-NFR-106, the comparison with a plain session, and the
release. Terms: `../../40-domain/glossary-delta.md`.

### C004-US-101 — Opt in to usage reading
- **As a** P-03 adopter
- **I want** transcript reading to stay off until my constitution switches it on, and to know what it reads
- **So that** nothing of my sessions is read without my consent
- **Value / outcome:** C004-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-01
- **Context & notes:** Q-usage-01; setting in the pattern of the Version control section (E-115). The comment names working time and kind as well as token totals (critic re-review point 3). This repository's setting: Q-optin-01.
- **Requirements:** C004-REQ-101, C004-REQ-102, C004-REQ-103
- **Traces to:** ideation §4.1 (G-5), §9 (transcript risk); DEC-003

### C004-US-102 — Recorded cost at each gate
- **As a** P-01 spec owner
- **I want** each gate event to record the totals, cache reads, output, working time and `sdd` calls of the phase, the tokens and calls also by role
- **So that** estimates, targets and the quality check rest on measured figures, not on `unavailable`
- **Value / outcome:** C004-GOAL-05, C004-GOAL-06
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-01
- **Context & notes:** Q-record-01; DEC-005 items 1 and 2; DEC-003 (by token type, role and phase); output is shown too (critic re-review point 2). Today nothing outside `change.md` records usage (E-98).
- **Out of scope:** the Gate log Usage cell and the gate summary lines (C004-US-304)
- **Requirements:** C004-REQ-104, C004-REQ-105, C004-REQ-106
- **Traces to:** ideation §4.1 (G-5); DEC-003; DEC-005

### C004-US-103 — One rule assigns every request
- **As a** P-01 spec owner
- **I want** one written rule to give each request a change, a phase window and a kind, the same for the baseline
- **So that** a phase's figures, its range and the target compare like with like
- **Value / outcome:** C004-GOAL-05, C004-GOAL-06
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-01
- **Context & notes:** OQ-8; ideation critique CR-8. Sessions hold several changes and 2.9 % of the baseline lay in no window (ideation §6); the baseline windows were hard-coded (E-111). A change named in passing moves no turn, and baseline Revise events also come from the gate commands of main sessions (critic CR-3, CR-7). The baseline entries of CHG-005 to CHG-007 are extracted once and committed (Q-stats-01).
- **Requirements:** C004-REQ-107, C004-REQ-108, C004-REQ-109, C004-REQ-110, C004-REQ-111
- **Traces to:** ideation §8 (Assignment rule), §9 (wrong assignment)

### C004-US-104 — A range before each phase
- **As a** P-01 spec owner
- **I want** a range of tokens and working time before a phase, with the number of changes behind it, and one notice when the top is passed
- **So that** I know the likely cost before I start and hear once when it runs over
- **Value / outcome:** C004-GOAL-04
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-01
- **Context & notes:** DEC-003; OA-003 (lowest to highest of the same phase and profile; kinds apart; "few data" below three changes). Without usage reading no actual exists, so no notice is given (G-4).
- **Requirements:** C004-REQ-112, C004-REQ-113, C004-REQ-114, C004-REQ-115, C004-REQ-116
- **Traces to:** ideation §4.1 (G-4); DEC-003; DEC-005

### C004-US-105 — Targets and quality shown at G3
- **As a** P-01 spec owner
- **I want** the G3 gate summary of each change to show its total, working time and `sdd` calls against the targets, and its post-gate errors against the pass line
- **So that** the next full and the next lite change show whether CHG-004 worked
- **Value / outcome:** C004-GOAL-06, C004-GOAL-07
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-01
- **Context & notes:** Q-record-01 ("the next change's G3 shows whether the targets were met"); Q-targetnum-01; Q-quality-01. CHG-004 cannot show them itself (DEC-004).
- **Requirements:** C004-REQ-117, C004-REQ-118
- **Traces to:** ideation §4.1 (G-6, G-7)

### C004-US-106 — Cost against a plain session
- **As a** P-03 adopter
- **I want** the README and the range to say what planning with Architect costs against a plain session
- **So that** I can weigh the cost before I adopt it
- **Value / outcome:** C004-GOAL-08
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-01
- **Context & notes:** Q-compare-01 ("1 + 2"); DEC-005 item 3; P-01's words of 2026-11-22 ("versus not using the harness"). The pair is one example (ideation §9); which change, rule and spend: OQ-10.
- **Requirements:** C004-REQ-119, C004-REQ-120, C004-REQ-121
- **Traces to:** ideation §4.1 (G-8)

### C004-US-107 — The next release carries three changes
- **As a** P-03 adopter
- **I want** the next release to carry CHG-004, CHG-006 and CHG-007 with their notes
- **So that** I get the cost levers and the two earlier changes in one update
- **Value / outcome:** C004-GOAL-09
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-01
- **Context & notes:** Q-release-01; DEC-004 item 4. Version, release evals and spend: OQ-5 (20-plan).
- **Requirements:** C004-REQ-122
- **Traces to:** ideation §4.1 (G-9); OQ-1, OQ-2
