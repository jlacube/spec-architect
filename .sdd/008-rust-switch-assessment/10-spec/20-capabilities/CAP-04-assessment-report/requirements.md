---
id: "C008-CAP-04"
artifact: spec/requirements
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Assessment report and decision"
---
# C008-CAP-04 — Requirements

Terms: `../../40-domain/glossary-delta.md` (conclusion, condition, Rust go, single-executable go, partial, no-go, safety
gates, speed bar, extrapolated effort, effort limit, maintainer-week, comparison commit, Rust guard test, assessment
summary). The criteria below are criteria of the assessment report, not NFRs of the change: any conclusion they reach,
no-go included, completes C008-GOAL-01 and meets the DoD (C008-CON-06). They are set before the measures (C008-US-401)
from P-01's answers to Q-thresholds-01, Q-effort-01, Q-effort-03, Q-partial-01, Q-parity-01, Q-gates-01 and
Q-refused-01. Every
requirement is ADDED (`../../10-context/current-state.md`). Components: `../../60-architecture/architecture.md` §2.
Acceptance: `acceptance.md`.

### C008-REQ-401 — One conclusion, first match in a fixed order
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL test the conditions of Rust go, single-executable go and partial in that order and state as its conclusion the first whose conditions all hold, or no-go when none holds.
- **Rationale:** Q-thresholds-01 ("tested in the order Rust go, single-executable go, partial, no-go, first match wins"); Q-outcome-02 (the four conclusions); C008-CON-06.
- **Stories:** C008-US-401, C008-US-402
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-401.1, C008-AC-401.2

### C008-REQ-402 — Safety gates of a native arm
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL count a native arm as passing the safety gates only when every build of the arm on the runners of the six platform targets succeeded; the arm has a parity result on REF-WIN and on each runner other than that of Windows x64, each showing 0 differing decisions and 0 false allows; for the Rust guard, no case of the Rust guard tests fails; every launch probe of the arm shows that the probe host started the arm, each probe on Claude Code also that the host ran the allow call and blocked the deny call, and each probe on Copilot CLI also that the host applied each decision that the probe produced, a decision not produced there being stated with its reason; and the fail-safe probes show no fail-open case the Node arm lacks.
- **Rationale:** Q-thresholds-01 ("every go needs 0 differing decisions and 0 false allows over the corpora, a launch on Claude Code and Copilot CLI, and no fail-open case the Node guard lacks"). Launch: Claude Code is the primary host and maps its hook input to the guard forms, which decide both probe calls (glossary delta, Allow call, deny call), so a go needs evidence that it runs the allow call and blocks the deny call on the arm's exit 2; a decision not applied there fails the gate whether the arm decided otherwise or the host ignored the decision, and the probe record cannot state it as not produced (C008-IF-006). Only on Copilot CLI, whose hook input the guard forms do not map (spec evidence E-15, E-16), may a decision be not produced, with its reason (C008-REQ-302); state machines §3.2. Q-gates-01 ("Missing target fails"): a go ships to all six platform targets, so a platform target for which the arm did not build (C008-REQ-211) leaves no parity proof and fails the gate; an arm not built on REF-WIN has no REF-WIN parity result (C008-REQ-113) and fails it too. Q-parity-01: a failing case of the Rust guard tests is a differing decision in the report that rules out a go for the Rust guard (C008-REQ-419); the guard test record (C008-IF-011) carries those results, and a case fails only when the Rust guard misses an expectation that the Node reference meets (glossary delta, Failing guard test row; a reference miss stops the report generator, C008-ERR-014). Parity results: REF-WIN and each runner (C008-REQ-113, C008-REQ-114), an error reading counting as a differing decision (glossary delta); launch: C008-REQ-301, C008-REQ-302; fail-safe: C008-REQ-303 to C008-REQ-305. The constitution's path-guard default (0 false allows over at least 200 cases) is the same bar (`../../10-context/current-state.md`).
- **Stories:** C008-US-401
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-402.1

### C008-REQ-403 — Conditions of Rust go
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL treat the conditions of Rust go as met only when the Rust guard passes the safety gates, its warm timing record on REF-WIN is measured with a warm p95 at most half the warm p95 of the measured warm timing record of the Node arm with the compile cache in the same unchanged bench session, and the extrapolated effort has a figure that is at most the effort limit of 12 maintainer-weeks.
- **Rationale:** Q-thresholds-01 ("Rust go adds warm p95 at most half of Node with compile cache and the effort limit of Q-effort-01"); Q-effort-01 (a stated limit); Q-effort-03 ("12 weeks"); decision figures from REF-WIN (C008-CON-04; C008-REQ-203); extrapolated effort: C008-REQ-412. Without a figure (C008-REQ-418) the effort condition does not hold, so Rust go cannot be the conclusion. Refused warm records, Q-refused-01 ("Split by arm"): a refused warm record of the Rust guard (C008-ERR-007) leaves no warm p95, so the speed condition does not hold and its measured value names the refusal (C008-INV-34); a refused warm record of the Node arm with the compile cache (C008-ERR-007, C008-ERR-008) leaves both speed bars without their reference, so the report generator stops with C008-ERR-012 and states no conclusion until the bench session is redone, as it does for records of mixed or changed sessions (C008-TS-406). P-01's thresholds are unchanged by either case.
- **Stories:** C008-US-401
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-403.1

### C008-REQ-404 — Conditions of single-executable go
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL treat the conditions of single-executable go as met only when the Bun arm passes the safety gates and its warm timing record on REF-WIN is measured with a warm p95 no higher than the warm p95 of the measured warm timing record of the Node arm with the compile cache in the same unchanged bench session.
- **Rationale:** Q-thresholds-01 ("single-executable go adds warm p95 no higher than Node with compile cache"); C008-CON-04; C008-DEC-001 (the single executable stays measured). Refused warm records as for C008-REQ-403 (Q-refused-01): a refused warm record of the Bun arm means that its speed condition does not hold; a refused reference stops the report generator with C008-ERR-012 (C008-TS-408).
- **Stories:** C008-US-401
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-404.1

### C008-REQ-405 — Conditions of partial
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL treat the conditions of partial as met only when the Rust guard passes the safety gates and meets the speed bar of Rust go, whatever the extrapolated effort.
- **Rationale:** Q-thresholds-01 ("partial = the Rust guard meets every Rust-go condition except the effort limit"). With the order of C008-REQ-401, partial is the conclusion when the extrapolated effort exceeds the effort limit, or has no figure (C008-REQ-418), and the conditions of single-executable go do not hold. The speed bar of Rust go includes its treatment of refused warm records (C008-REQ-403; Q-refused-01): a refused warm record of the Rust guard rules out partial too.
- **Stories:** C008-US-401
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-405.1

### C008-REQ-406 — What partial moves
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the assessment report concludes partial, THE assessment report SHALL state as the part that moves the path guard and the bash guard, as a native Rust binary run by the hook commands, with the sdd CLI, the other hooks and the sdd MCP server staying on Node.
- **Rationale:** Q-partial-01 ("Guard only"). The guard cores are shared with the sdd MCP server and the Copilot hook (ideation survey E-11, E-12), so after such a move the rule set exists in Rust and in TypeScript; the go/no-go record passes it to the migration change (C008-REQ-417).
- **Stories:** C008-US-401
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-406.1

### C008-REQ-407 — Measured inputs with their records
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL give, for each arm, the parity results, the warm-run and cold-run p50 and p95 on REF-WIN, the runner timings, the size and build outcome per platform target, and the launch, fail-safe and security probe results, each with the path of the record it comes from and the versions of Node, Bun and the Rust toolchain used.
- **Rationale:** C008-US-402 (figures that trace back to their runs); ideation §4.1 item 2 (the report names the Node version), §8 last bullet. Records: C008-REQ-112, C008-REQ-206, C008-REQ-210, C008-REQ-211, C008-REQ-302, C008-REQ-305, C008-REQ-307; stretch step: C008-REQ-310, C008-REQ-311.
- **Stories:** C008-US-402
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-407.1

### C008-REQ-408 — Each condition with its value
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL state, for each condition of each conclusion, the measured value, the threshold and whether the condition holds.
- **Rationale:** C008-US-401 (the conclusion follows from the figures, not from a reading made after them); makes the application of C008-REQ-401 to C008-REQ-405 checkable.
- **Stories:** C008-US-402
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-408.1

### C008-REQ-409 — Differing cases listed
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL list each differing decision of the Rust guard and of the Bun arm with its case ID, its platform, its expected decision and its reading.
- **Rationale:** ideation §9 row 1 (differing cases listed in the report); C008-US-103; parity results: C008-REQ-112. The failing cases of the Rust guard tests join this list (C008-REQ-419; Q-parity-01).
- **Stories:** C008-US-402
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-409.1

### C008-REQ-410 — Limits of the assessment
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL state its limits: the guard holds no Markdown, YAML or lint code; the coverage of the corpora; how far REF-WIN represents users; the Node version measured beside that of the recorded figures; the Bun failures; and the probes not run, launch on macOS and Linux and, when it is not reached, the stretch step.
- **Rationale:** ideation §9 row 5; C008-AS-01, C008-AS-02; spec evidence E-35 (recorded figures on Node v22.22.3, REF-WIN on v22.13.0); C008-US-201, C008-US-301, C008-US-305.
- **Stories:** C008-US-402
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-410.1

### C008-REQ-411 — Rust soft spots and packaging routes
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL state the soft spots of the Rust ecosystem found by C008-R-002 and by the spike, and, for each native arm, the packaging routes of C008-R-001 that its measured sizes allow.
- **Rationale:** ideation §8 last bullet; C008-R-002 (the deprecated YAML crate, Mermaid validation, regular expressions without look-around); C008-R-001 §C, §D (packaging routes, GitHub file-size limits); Q-packaging-01 (a one-time download is acceptable); sizes: C008-REQ-210.
- **Stories:** C008-US-402
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-411.1

### C008-REQ-412 — Extrapolated effort
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL compute the extrapolated effort as the hours of the Rust guard divided by the non-empty TypeScript lines ported, multiplied by the non-empty TypeScript lines of `src/` at the comparison commit, and state it in hours and in maintainer-weeks of 40 hours each (Q-effort-04).
- **Rationale:** ideation §4.1 item 5 ("hours and lines of the spike, extrapolated over the baseline survey's module sizes"); hours and lines: C008-REQ-115, C008-REQ-116; lines counted as ideation survey §1 counts them (10,453 TypeScript lines in the working tree of commit ecab884). The effort limit (C008-REQ-403) is tested on this figure, fixed before the measures (C008-US-401); other estimates may stand beside it, for example per module or at the scale of the prior art in C008-R-003. The tests that do not carry over are listed, not costed (C008-REQ-413; ideation §4.1 item 5). Limit of the figure: the guard holds 9 % of the TypeScript lines and no Markdown, YAML or lint code (ideation survey §8.1; ideation §9 row 5). The effort limit is in maintainer-weeks (Q-effort-03) and the effort record in hours, hence the conversion. With 0 lines ported there is no figure: C008-REQ-418.
- **Stories:** C008-US-403
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-412.1
- **Open items:** none (Q-effort-04 answered: 40 hours; Q-testcost-01: tests listed, not costed)

### C008-REQ-413 — Tests that do not carry over
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL list, with their counts at the comparison commit, the test files that a full port would rewrite because they link to TypeScript functions and the test files that need only a new executable path.
- **Rationale:** ideation §4.1 item 5; ideation survey §5, §8.2 (110 files import `src/` and 39 call `runCli`; about 168 spawn the bundle); C008-DEC-001 consequences.
- **Stories:** C008-US-403
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-413.1

### C008-REQ-414 — Authoring mode beside the extrapolation
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL state, with the extrapolated effort, the authoring mode of the spike's Rust code as the effort record gives it.
- **Rationale:** C008-US-403; Q-effort-02; C008-AS-03 (the hours read as one fluent maintainer's effort); effort record: C008-REQ-117.
- **Stories:** C008-US-403
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-414.1

### C008-REQ-415 — P-01's decision on record
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01 decides on the assessment report, THE go/no-go record SHALL hold P-01's words verbatim, the date, and the conclusion of the report that the decision adopts or sets aside.
- **Rationale:** ideation §5 (hand-over: P-01 records the go/no-go); constitution principle 1; the form of the "Decided" table of C008-DEC-001.
- **Stories:** C008-US-404
- **Components:** C008-COMP-012
- **Priority:** Must
- **Acceptance:** C008-AC-415.1

### C008-REQ-416 — Reason for a decision against the report
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01's decision differs from the conclusion of the assessment report, THE go/no-go record SHALL give P-01's reason in P-01's words.
- **Rationale:** C008-US-404 (P-01 may decide against the report, as for C008-DEC-001).
- **Stories:** C008-US-404
- **Components:** C008-COMP-012
- **Priority:** Must
- **Acceptance:** C008-AC-416.1

### C008-REQ-417 — What a migration change inherits
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01 decides a Rust go, a single-executable go or partial, THE go/no-go record SHALL list each of the following items that the migration change inherits under that decision: the constitution amendment, the signing choice, the Rust YAML crate, and the guard rule data that the OpenCode permission generator reads.
- **Rationale:** C008-NG-04, C008-NG-05; ideation §5 (Later), §11 (YAML crate); ideation survey E-25 (rule data read by the generator); C008-REQ-406. Opening the migration change is out of scope (C008-US-404; C008-NG-01).
- **Stories:** C008-US-404
- **Components:** C008-COMP-012
- **Priority:** Must
- **Acceptance:** C008-AC-417.1

### C008-REQ-418 — No extrapolated effort without ported lines
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the effort record states 0 non-empty TypeScript lines ported, THEN THE assessment report SHALL state that the extrapolated effort has no figure because no line was ported.
- **Rationale:** the formula of C008-REQ-412 divides by the ported lines (C008-REQ-116), and the spike may stop at its limit before a line is ported (C008-CON-07; Q-parity-01). Without a figure, the effort condition of Rust go does not hold (C008-REQ-403); partial does not read the effort (C008-REQ-405).
- **Stories:** C008-US-403
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-418.1

### C008-REQ-419 — Failing cases of the Rust guard tests listed
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE assessment report SHALL list, among the differing decisions of the Rust guard, each case of the Rust guard tests that fails on REF-WIN against the build of the Rust guard whose parity results the report reads, with its TS ID, the outcome expected and the outcome observed.
- **Rationale:** Q-parity-01 ("the Rust guard's scenarios run and are recorded; a failing case is a differing decision in the report that rules out a go for that arm"). The Rust guard tests reach inputs and outputs that no corpus case holds (raw inputs, hostile paths, concurrent runs, line breaks in a deny, the fault seam; glossary delta), so their misses are not in the parity results (C008-REQ-112). The record that carries their results is the guard test record (C008-IF-011), written by the Rust guard test suite (C008-COMP-015); the report reads the one whose Rust guard build and Node reference match the parity result and the comparison commit (C008-ERR-011, C008-ERR-013). The safety gates read this list (C008-REQ-402). A case fails only when the Rust guard misses an expectation that the Node reference meets (glossary delta, Failing guard test row, Comparing row): a comparing row whose fixed value the Node reference misses is a reference miss, a defect of the row or a change of the Node arm since the value was written, so it never counts against the Rust guard; the report generator refuses a guard test record that holds one (C008-ERR-014), and the row is corrected through a revision before the tests run again (C008-DOD-019). Same split as Q-refused-01: a broken reference stops the generator, a miss of the arm is a finding.
- **Stories:** C008-US-402
- **Components:** C008-COMP-011
- **Priority:** Must
- **Acceptance:** C008-AC-419.1
