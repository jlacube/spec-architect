---
id: "C007-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Questions log (20-plan)

## Round 1 — 2026-11-24

### Q-evalstop-01 — When a planner eval run fails, does its case stop at once or finish its three runs?
- **Blocking:** no · **Material:** no
- **Why it matters:** the stop rule of C007-NFR-101 names a failed first run only for case F; C007-ADR-002 stops every case at its first failed run.
- **Options:**
  1. Stop at once (Recommended) — any failed run stops its case, because 3 of 3 is already out of reach: saves up to two runs (about 1 to 2 USD notional) that cannot meet the floor, but P-01 decides with less evidence about how often it fails.
  2. Finish the three — cases L and R always finish their three runs: P-01 sees 2, 1 or 0 of 3 and can tell a flake from a real failure, at the cost of the remaining runs within the 3 USD limit of the case.
- **Sources:** C007-ADR-002, C007-NFR-101 (asked by the conductor)
- **Answer:** Stop at once (Recommended)
- **Extracted instructions:** none

### Q-reviewer-01 — Who judges the 81 review rows of C007-DOD-004?
- **Blocking:** no · **Material:** no
- **Why it matters:** the reviewer must not have written the rubric, and C007-ADR-006 leaves the choice open ("a fresh agent of the implementer's session, or a person").
- **Options:**
  1. Fresh agents (Recommended) — five fresh agents of the implementer's session, one per packet, given only the rubric and the packet, with the record compared to the expected results afterwards: close to what the shipped critic does and no time from P-01, but it uses plan usage.
  2. Fresh agents, you sample — as above, and P-01 checks a few rows before the record counts: adds P-01's judgement, but waits on P-01.
  3. You review — P-01 judges all 81 rows: the strongest human check, but it is several hours of P-01's reading and does not show what the shipped critic finds.
- **Sources:** C007-DOD-004, C007-ADR-006 (asked by the conductor)
- **Answer:** Fresh agents (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-11-24

Questions raised by the critic's findings (`90-critic-report.md`); candidates inline and unscored.

### Q-testrunner-01 — How is the Windows limit on the test command handled?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** the 81 new test files make the test command longer than Windows allows, so `npm run check` could not start (CR-1); `scripts/test.mjs` is outside the scope list of ideation §5.
- **Options:**
  1. Relative paths (Recommended) — a first task changes scripts/test.mjs to pass paths relative to the repository root, which it already runs in: about 13,000 characters shorter, one small edit with its own check, and it widens the scope by one test-tooling file.
  2. Run in batches — scripts/test.mjs runs the files in groups, as coverage mode already does: removes the limit for good, but changes how a run reports its totals, and several scripts read that output.
  3. Fewer test files — several scenarios per test file, no tooling change: departs from the constitution's one file per scenario, and from ADR-004.
- **Rejected:** A shorter checkout path for the repository — fixes one machine only and leaves the limit close.
- **Sources:** CR-1, `scripts/test.mjs:266`, `docs/chg006-evidence.md:54`, ideation §5, C007-ADR-004
- **Answer:** Relative paths (Recommended)
- **Extracted instructions:** none

### Q-reviewmech-01 — How does a fresh review agent get its packet with nothing else?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** C007-T-017 gives a tool-less agent a packet of hundreds of lines without a way to receive it, so the record of C007-DOD-004 would rest on an instruction (CR-5). Details Q-reviewer-01.
- **Options:**
  1. Separate process (Recommended) — each reviewer is a separate headless Claude Code process, started without tools in an empty folder, with the packet file as its input: truly blind, and the exact input and its hash are stored; uses P-01's plan usage (not the eval runner or the API key).
  2. Agent with a packet folder — an agent of the implementer's session that may read one folder outside the repository: simpler to run, but its tools could reach other files, so the record rests partly on an instruction.
  3. Paste into the prompt — the implementer copies each packet into the agent's prompt: no set-up, but about 5,000 lines are copied by a model, again in each round, and the stored hash is of the file, not of what the agent got.
- **Rejected:** A new agent definition without tools in the plugin — ships a file outside scope only for a review.
- **Sources:** CR-5, Q-reviewer-01, C007-ADR-006, C007-DOD-004
- **Answer:** Separate process (Recommended)
- **Extracted instructions:** none
