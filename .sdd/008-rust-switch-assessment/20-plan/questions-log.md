---
id: "C008-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Questions log (20-plan)

## Round 1 — 2026-11-28

### Q-timebox-01 — What time box and stop limit apply to the Rust guard port, in hours?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C008-CON-07: the stretch step runs only if the guard port finishes within the time box; the plan sets the limit that stops the spike; C008-DOD-009 compares the hours with the time box.
- **Options:**
  1. 45 h, stop at 90 h (Recommended) — about where the extrapolated effort reaches the 480-hour Rust-go limit at the ideation sizes (969 of about 10,400 lines); the stop is twice that.
  2. 40 h, stop at 80 h — one maintainer-week, just below break-even.
  3. 24 h, stop at 48 h — fastest verdict; a slow port stops before parity.
- **Sources:** sdd-architect, C008-CON-07, C008-REQ-412, C008-DOD-009, Q-effort-03, Q-effort-04
- **Answer:** 45 h, stop at 90 h (Recommended)
- **Extracted instructions:** none

### Q-authoring-01 — Who writes the spike's Rust code?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C008-AS-03 reads the spike's hours as one fluent maintainer's effort; the effort record and report state the authoring mode (C008-REQ-117, C008-REQ-414); deferred from Q-effort-02.
- **Options:**
  1. Agents, you review (Recommended) — matches how the repository and a migration would be written; hours count session and review time.
  2. By hand — hours read directly as one fluent maintainer's effort.
  3. Both, logged per mode — agents draft, P-01 finishes; hours split.
- **Sources:** sdd-architect, Q-effort-02, C008-AS-03, C008-REQ-117, C008-REQ-414
- **Answer:** Agents, you review (Recommended)
- **Extracted instructions:** none

### Q-probe-01 — How may the fail-safe case 'Windows blocks the guard binary' be produced on REF-WIN?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C008-REQ-303 needs the case on Claude Code and Copilot CLI with a native hook command; changes to REF-WIN's security settings are P-01's to approve; C008-ADR-008 leaves the method open.
- **Options:**
  1. EICAR test file (Recommended) — Defender blocks or quarantines the standard test file named as the hook's executable; no settings change; created at probe time, never committed.
  2. Temporary rule, then reset — a Defender or App Control rule blocks the unsigned binary; changes REF-WIN's security settings during the probe.
- **Sources:** sdd-architect, C008-REQ-303, C008-ADR-008, C008-OA-010, C008-R-001
- **Answer:** EICAR test file (Recommended)
- **Extracted instructions:** none

### Q-sequence-01 — When is the comparison commit cut, given that CHG-004 still edits the shell corpus, src/cli/ and the bundle?
- **Blocking:** no · **Material:** no
- **Why it matters:** C008-REQ-121 and C008-ERR-004 require committed corpora and `sdd.mjs` at the commit the runs name; CHG-004 tasks still add 9 shell cases (465) and edit `src/cli/` (`30-impact/hotspots.md`).
- **Options:**
  1. After CHG-004's last corpus task (Recommended) — corpus final at 465 cases and the writing table at 27 rows; one Rust copy and one set of runs.
  2. At the first quiet point — earlier start; later rows ported and runs repeated.
- **Sources:** sdd-cartographer (`30-impact/hotspots.md`), C008-REQ-121, C008-ERR-004
- **Answer:** After CHG-004's last corpus task (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-11-28

### Q-stretch-01 — What limit stops the stretch step once it is reached, and how is a stopped server recorded?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C008-T-022 runs before the freeze, so with no limit an unfinished server holds back every measured record and the go/no-go; C008-DOD-009 accepts only passing tests or a not-reached record (critic CR-3).
- **Options:**
  1. 16 h, then 'not completed' (Recommended) — 16 h of `mcp_server` hours, the L ceiling of C008-T-022; a stop is recorded in `stretch-step.md` and goes to P-01 at the close as a waiver of C008-DOD-009 or a spec revision.
  2. Inside the 45 h box — `rust_guard` plus `mcp_server` at most 45 h.
  3. No limit, you stop it — freeze date open; a stopped server has no DoD path.
- **Sources:** sdd-critic (CR-3), C008-T-022, C008-CON-07, C008-DOD-009, Q-timebox-01
- **Answer:** 16 h, then 'not completed' (Recommended)
- **Extracted instructions:** none

### Q-hours-01 — How are agent-session hours counted for the 45/90-hour box and the effort extrapolation?
- **Blocking:** yes · **Material:** no
- **Why it matters:** No rule fixes wall-clock or attended time, overlaps or parallel lanes, while those hours drive the time box and C008-REQ-412 (critic CR-2).
- **Options:**
  1. Session time + review (Recommended) — each agent session's wall-clock duration plus P-01's review time, summed even when sessions run in parallel.
  2. Your attended time only — only P-01's prompting and review time.
- **Sources:** sdd-critic (CR-2), Q-authoring-01, C008-REQ-115, C008-REQ-412
- **Answer:** Session time + review (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-11-28

### Q-cap-01 — How to proceed after both critic re-reviews with CR-19 (major) and CR-20 to CR-22 (minor) open?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The round cap of two re-reviews is reached; CR-19 leaves a port stopped before C008-T-021 without a path to close the change, against `10-spec/70-dod.md`.
- **Options:**
  1. Fix, no re-review, then G3 (Recommended) — the planner fixes CR-19 to CR-22 in one round; lint and trace are checked; G3 states the fixes were not re-reviewed.
  2. Present G3 now — gate with the findings open; approve with waivers or revise.
  3. Fix + third re-review — one critic pass beyond the cap.
- **Sources:** conductor (round cap), sdd-critic re-review 2 (`90-critic-report.md`)
- **Answer:** Fix, no re-review, then G3 (Recommended)
- **Extracted instructions:** none
