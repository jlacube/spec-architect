---
id: "C008-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-008"
phase: 10-spec
status: draft
---
# CHG-008 — Questions log (10-spec)

## Round 1 — 2026-11-27

### Q-scope-01 — Which guard entry points must the Rust binary replace as a drop-in?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (sdd-cartographer)
- **Why it matters:** The Copilot hook runs `sdd hook guard --host copilot`, not `guard-path` / `guard-bash` (`evidence/spec-evidence.md` E-13 to E-16); that form needs the tool-classes JSON, the deny JSON on stdout and the GUARD-HOOK rules. The capabilities, interface list and parity driver depend on the answer.
- **Options:**
  1. Claude Code forms only (Recommended) — matches the ideation scope and the ~970-line port; parity on both corpora with exit and rule code as the verdict; the Copilot CLI launch test uses a hand-edited hook command, no generator change.
  2. Plus Copilot hook guard — covers the Copilot hook as shipped and reuses the replay driver for parity; adds the classes-file reader, per-dialect checks and deny JSON; wider than the ideation figure.
- **Rejected:** `hook guard` only, both modes — leaves the Claude Code hooks, the baseline of the speed claim, unported; Claude Code forms plus the sdd-mcp-server mode of `hook guard` — that mode allows every Architect call without reading anything, nothing to measure.
- **Sources:** sdd-cartographer (`10-spec/evidence/spec-evidence.md`), C008-DEC-002, C008-R-001
- **Answer:** Claude Code forms only (Recommended)
- **Extracted instructions:** none
- **Merged:** Q-entry-01 (sdd-spec-writer, same intent) is settled by this answer and not asked again.

## Round 2 — 2026-11-27

### Q-thresholds-01 — Which measured conditions lead the report to each of its four conclusions, and in which order?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Ideation §11 leaves the thresholds to this phase; they are report criteria, not NFRs, so a no-go still meets the DoD (C008-CON-06).
- **Options:**
  1. Safety gates + speed bar (Recommended) — every go needs 0 differing decisions and 0 false allows over the corpora, a launch on Claude Code and Copilot CLI, and no fail-open case the Node guard lacks; Rust go adds warm p95 at most half of Node with compile cache and the effort limit of Q-effort-01; single-executable go adds warm p95 no higher than Node with compile cache; partial = the Rust guard meets every Rust-go condition except the effort limit; tested in the order Rust go, single-executable go, partial, no-go, first match wins.
  2. Safety gates only — same gates and order; any warm p95 within the 300 ms hook limit accepted.
- **Sources:** sdd-spec-writer, ideation §4.1 and §11, Q-outcome-02, C008-R-003
- **Answer:** Safety gates + speed bar (Recommended)
- **Extracted instructions:** none

### Q-effort-01 — What full-port effort may a Rust go cost at most, by the report's extrapolation?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Separates a Rust go from a single-executable go or partial when the Rust guard passes the gates (C008-US-403, C008-AS-03).
- **Options:**
  1. A limit I state (Recommended) — Rust go only when the extrapolated effort fits the number of maintainer-weeks given with the answer.
  2. No effort limit — Rust go whenever gates and speed bar pass; effort reported only.
- **Sources:** sdd-spec-writer, C008-DEC-001, C008-AS-03
- **Answer:** A limit I state (Recommended)
- **Extracted instructions:** none — the answer gives no number; the number is asked in round 3 (Q-effort-03).

### Q-partial-01 — What should 'partial' move in the report?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The guard cores are shared with the sdd-mcp server and the Copilot hook (ideation survey E-11, E-12); the subset decides where the rule set exists twice after a partial move.
- **Options:**
  1. Guard only (Recommended) — path and bash guards move to a native Rust binary for the hook commands; CLI, other hooks and sdd-mcp stay on Node.
  2. Guard and sdd-mcp — rests on the stretch step, which may not be reached (C008-CON-07).
  3. Any subset named — the report names the subset; not a criterion set before the measures.
- **Sources:** sdd-spec-writer, ideation §4.1 and §11, C008-CON-07
- **Answer:** Guard only (Recommended)
- **Extracted instructions:** none

### Q-coldstart-01 — Over how many fresh copies is each configuration's cold run repeated on REF-WIN?
- **Blocking:** yes · **Material:** no
- **Why it matters:** With the nearest-rank p95 of the existing bench (spec evidence E-33), a sample under 20 has its maximum as p95.
- **Options:**
  1. 50 each (Recommended) — same sample as the warm runs; 200 cold runs over four configurations, each copy deleted after its run.
  2. 20 each — smallest sample whose p95 is not its maximum.
  3. 10 each — p95 equals the slowest run.
- **Sources:** sdd-spec-writer, ideation §11, spec evidence E-33
- **Answer:** 50 each (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-11-27

### Q-effort-03 — What is the effort limit, in maintainer-weeks, for a Rust go?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Q-effort-01 chose a stated limit without a number; the limit is the cost condition of a Rust go and of partial (Q-thresholds-01).
- **Options:**
  1. 12 weeks (Recommended) — about one quarter of one fluent maintainer; middle value, an estimate.
  2. 8 weeks — tight; a Rust go needs the spike to show fast porting.
  3. 20 weeks — loose; a Rust go stays likely even with slow porting.
- **Sources:** conductor (follow-up of Q-effort-01), ideation survey §1 (sizes)
- **Answer:** 12 weeks (Recommended)
- **Extracted instructions:** none

### Q-effort-02 — Who writes the spike's Rust code?
- **Blocking:** no · **Material:** no
- **Why it matters:** C008-AS-03 reads the spike's hours as the effort of one fluent maintainer; agent-written code changes what the hours measure.
- **Options:**
  1. Decide in the plan (Recommended) — the planner sets it with P-01 in 20-plan; C008-US-104 and C008-US-403 state the mode used.
  2. I write it by hand — hours match C008-AS-03 directly.
  3. Agent sessions write it — C008-AS-03 reworded as agent-assisted effort.
- **Sources:** sdd-spec-writer, C008-AS-03, C008-DEC-002
- **Answer:** Decide in the plan (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-11-27

### Q-effort-04 — How many working hours make one maintainer-week when the report converts the extrapolated effort?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The spike records hours (C008-REQ-115) while the Rust-go limit is 12 maintainer-weeks (Q-effort-03); C008-REQ-412 needs the conversion.
- **Options:**
  1. 40 hours (Recommended) — full-time week; limit 480 hours.
  2. 35 hours — limit 420 hours.
  3. 20 hours — part-time week; limit 240 hours.
- **Sources:** sdd-spec-writer, Q-effort-03, C008-REQ-412, C008-REQ-115, C008-REQ-403
- **Answer:** 40 hours (Recommended)
- **Extracted instructions:** none

### Q-testcost-01 — Should the effort extrapolation also cost rewriting the tests that cannot carry over?
- **Blocking:** no · **Material:** no
- **Why it matters:** C008-REQ-412 and C008-REQ-413 extrapolate the effort over the `src/` lines only and list the tests that do not carry over without costing them; about 150 test files import the code directly (ideation survey).
- **Options:**
  1. Cost the tests too (Recommended) — the spike also times porting its own guard tests; the report extrapolates that rate over the tests that do not carry over.
  2. Code only, list tests — keeps the formula of C008-REQ-412; the effort figure may understate the port.
- **Sources:** conductor (review of C008-REQ-412, C008-REQ-413)
- **Answer:** Code only, list tests
- **Extracted instructions:** none

## Round 5 — 2026-11-28

### Q-parity-01 — If the spike ends with differing Rust guard cases, or stops at its limit before the port is complete, does the change still meet its DoD?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C008-REQ-101 and C008-REQ-102 ask for exact parity while C008-US-103, C008-REQ-402 and C008-REQ-409 expect differing cases to be listed and weighed; strict scenarios would let a no-go on parity block the close, against C008-CON-06. Decides C008-DOD-001 and C008-DOD-003.
- **Options:**
  1. Findings, not failures (Recommended) — the Rust guard's scenarios (C008-TS-101 to C008-TS-120) run and are recorded; a failing case is a differing decision in the report that rules out a go for that arm; driver, bench, probe and report scenarios stay strict.
  2. Output contract strict — silent allow, one-line deny and exit 3 must pass; decisions and parity are findings.
  3. Strict parity — every Rust guard scenario must pass; differences need a waiver at the close.
- **Sources:** sdd-test-designer, C008-REQ-101, C008-REQ-102, C008-US-103, C008-CON-06, C008-CON-07
- **Answer:** Findings, not failures (Recommended)
- **Extracted instructions:** none

### Q-gates-01 — Does a native arm that fails to build for one of the six platform targets fail the safety gates?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C008-REQ-402 reads every parity result of the arm while C008-REQ-114 asks for parity only on targets that built; as written, an arm with a missing target could pass the gates.
- **Options:**
  1. Missing target fails (Recommended) — a go ships to all six targets, so a missing build means missing parity proof.
  2. Built targets only — the missing target becomes a limit of the report (C008-REQ-410).
- **Sources:** sdd-test-designer, C008-REQ-402, C008-REQ-114, C008-REQ-211, C008-US-401
- **Answer:** Missing target fails (Recommended)
- **Extracted instructions:** none

## Round 6 — 2026-11-28

### Q-refused-01 — How does the decision rule treat a warm-timing record the bench refuses?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C008-INV-34 makes a refused reference record (C008-ERR-007, C008-ERR-008) a forced no-go while the strict C008-TS-210 treats the same event as a DoD failure; C008-REQ-403 and C008-REQ-404 are silent (critic CR-4).
- **Options:**
  1. Split by arm (Recommended) — a refused Node reference record is a generator run error (the generator stops until the run is redone); a refused native-arm record means that arm's speed condition does not hold.
  2. Any refusal is no-go — any refused record forces a no-go.
- **Sources:** sdd-critic (CR-4 of `90-critic-report.md`), C008-INV-34, C008-TS-210, C008-REQ-403, C008-REQ-404
- **Answer:** Split by arm (Recommended)
- **Extracted instructions:** none
