---
id: "C008-CAP-04"
artifact: spec/stories
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Assessment report and decision"
id_block: { US: 401-499, REQ: 401-499, TS: 401-499 }
---
# C008-CAP-04 — Assessment report and decision: user stories

The criteria that turn the measures into one of four conclusions, the report that applies them, the extrapolated cost of
a full port, and P-01's recorded decision. Scope: `../../10-context/scope.md`; current code and evidence references:
`../../10-context/current-state.md`.

### C008-US-401 — Decision criteria set before the measures
- **As a** P-01 spec owner and maintainer
- **I want** this spec to state, for each of the four conclusions (Rust go, single-executable go, partial, no-go), the measured conditions that lead to it, the order in which they are tested, and what partial covers
- **So that** the conclusion follows from the figures, not from a reading made after them
- **Value / outcome:** C008-GOAL-01, C008-GOAL-06
- **Priority:** Must · **Size hint:** S · **Capability:** C008-CAP-04
- **Context & notes:** Q-outcome-02 (the four conclusions); ideation §11 (thresholds and partial are set in 10-spec). The criteria belong to the report, not to the NFRs of the change (C008-CON-06). Inputs they can use: parity (C008-US-103), timings (C008-US-202, C008-US-203), sizes (C008-US-204), launch, fail-safe and Windows security facts (C008-US-301 to C008-US-303), the port cost (C008-US-403). Settled by Q-thresholds-01 (conditions and order), Q-effort-01 with Q-effort-03 (effort limit) and Q-partial-01 (what partial moves); one maintainer-week is 40 hours (Q-effort-04, C008-REQ-412). The parity gate needs a parity result on every platform target, so an arm that does not build for one fails it (Q-gates-01), and a failing case of the Rust guard tests rules out a go for the Rust guard (Q-parity-01).
- **Requirements:** C008-REQ-401, C008-REQ-402, C008-REQ-403, C008-REQ-404, C008-REQ-405, C008-REQ-406
- **Traces to:** ideation §4.1 items 1 and 6, §11; Q-outcome-02

### C008-US-402 — One assessment report with the inputs and the conclusion
- **As a** P-01 spec owner and maintainer
- **I want** one assessment report that gives the measured inputs of each arm, applies the criteria of C008-US-401 to them and states the one conclusion they reach
- **So that** I decide on one document whose figures trace back to their runs
- **Value / outcome:** C008-GOAL-01
- **Priority:** Must · **Size hint:** M · **Capability:** C008-CAP-04
- **Context & notes:** Content named by ideation §8 (last bullet): the measures per arm, the extrapolated port cost (C008-US-403), the soft spots of the Rust ecosystem (C008-R-002: the deprecated YAML crate, Mermaid validation, regular expressions without look-around) and the packaging route (C008-R-001). The report also states its limits: the guard exercises no Markdown, YAML or lint code (ideation §9 row 5); the coverage of the corpora (C008-AS-01); how far REF-WIN represents users (C008-AS-02); the parity cases that still differ (C008-US-103), with the failing cases of the Rust guard tests (Q-parity-01); the Bun failures found (C008-US-201); the probes not run (C008-US-301, C008-US-305). The implementer writes it (ideation §5, hand-over); its location is set in the plan.
- **Requirements:** C008-REQ-401, C008-REQ-407, C008-REQ-408, C008-REQ-409, C008-REQ-410, C008-REQ-411, C008-REQ-419
- **Traces to:** ideation §4.1 item 1, §5, §8, §9

### C008-US-403 — The cost of a full port, extrapolated
- **As a** P-01 spec owner and maintainer
- **I want** the report to extrapolate the effort of a full port of the shipped runtime from the spike's hours and lines over the module sizes of the ideation survey, and to list the tests that do not carry over
- **So that** the cost side of the decision is a measured estimate
- **Value / outcome:** C008-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C008-CAP-04
- **Context & notes:** Inputs: C008-US-104; module sizes in ideation survey §1; tests that link to TypeScript functions and do not survive, and spawn tests that need only a new path (ideation survey §5, §8.2). Prior-art scale: C008-R-003 (Turborepo, 70k lines in 15 months with a team). Limit: the guard holds 9 % of the TypeScript lines and no Markdown, YAML or lint code (ideation survey §8.1; ideation §9 row 5). The extrapolation states who wrote the spike's code, as recorded by C008-US-104. A spike that ported no line gives no figure, which the report states (C008-REQ-418).
- **Requirements:** C008-REQ-412, C008-REQ-413, C008-REQ-414, C008-REQ-418
- **Traces to:** ideation §4.1 item 5; C008-DEC-001 consequences

### C008-US-404 — P-01's go/no-go on record
- **As a** P-01 spec owner and maintainer
- **I want** to record my decision on the report in my own words, with the date and the conclusion it adopts or sets aside
- **So that** a migration change (on a go or partial) or the end of the route (on a no-go) starts from a recorded decision
- **Value / outcome:** C008-GOAL-01
- **Priority:** Must · **Size hint:** S · **Capability:** C008-CAP-04
- **Context & notes:** Ideation §5 (hand-over: P-01 records the go/no-go); constitution principle 1. P-01 may decide against the report's conclusion, as for C008-DEC-001; the record then gives the reason. On a go or partial the record lists what the migration change inherits: the constitution amendment (C008-NG-05), the signing choice (C008-NG-04), the YAML crate (ideation §11), the guard rule data read by the OpenCode generator (ideation survey E-25).
- **Out of scope:** opening the migration change (C008-NG-01).
- **Requirements:** C008-REQ-415, C008-REQ-416, C008-REQ-417
- **Traces to:** ideation §5, §11; constitution principle 1
