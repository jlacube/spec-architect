---
id: "C008-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-008"
phase: 00-ideation
status: draft
---
# CHG-008 — Questions log (00-ideation)

## Change creation round — 2026-11-27
**Before `00-ideation` started:** the New change round of `/architect:new` (one round for CHG-008 and CHG-009).

### Q-split-01 — Should the Rust switch and the non-Anthropic model harness be one change or two?
- **Blocking:** yes · **Material:** no
- **Options:** 1. Two changes (Recommended) — CHG-008 Rust switch assessment and CHG-009 harness on other model providers, separate gates. 2. One change — one ideation; either decision can hold up the other.
- **Answer:** Two changes (Recommended)
- **Extracted instructions:** none

### Q-profile-01 — Which profile should the new change(s) use?
- **Blocking:** yes · **Material:** no
- **Options:** 1. full (Recommended) — estimate above the lite thresholds (more than 3 stories, 10 requirements, 2 modules). 2. lite — one file per phase.
- **Answer:** full (Recommended)
- **Extracted instructions:** none

### Q-kind-01 — What kind of change is it?
- **Blocking:** yes · **Material:** no
- **Options:** 1. brownfield (Recommended) — builds on the existing CLI, plugin and harness. 2. mixed. 3. greenfield.
- **Answer:** brownfield (Recommended)
- **Extracted instructions:** none

## Round 1 — 2026-11-27

### Q-scope-01 — For CHG-008, which parts of Architect would the Rust switch cover?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Sets the code the cartographer surveys, the research topics and the size of any port.
- **Options:**
  1. Shipped runtime (Recommended) — the sdd CLI, the hook guards and the sdd-mcp server; the eval harness stays in JS because the Agent SDK is TS/Python.
  2. CLI and guards only — smallest port; the MCP server keeps Node as a user prerequisite.
  3. Everything incl. evals — also the eval harness and scripts; widest, and loses the Agent SDK the harness relies on.
- **Sources:** conductor (step 2), `src/`, `plugins/architect/`
- **Answer:** Shipped runtime (Recommended)
- **Extracted instructions:** none

### Q-goals-01 — What should a switch to Rust gain?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The goals become the criteria of the options analysis; measured CLI and hook times (C004 baseline survey E-35: hook guard p95 145 ms, quick lint 256 ms, full lint 971 ms, session-start 327 ms) make speed alone a weak driver.
- **Options (multi-select):**
  1. No Node needed (Recommended) — one native binary per platform instead of a Node prerequisite.
  2. Speed — CLI and hooks faster; small measured gain, but hooks run on every tool call.
  3. Robustness — type and memory safety, fewer runtime dependencies to audit.
- **Sources:** conductor (step 2), `.sdd/004-cost-and-token-efficiency/00-ideation/evidence/baseline-survey.md` (E-35)
- **Answer:** No Node needed (Recommended), Speed, Robustness
- **Extracted instructions:** none

### Q-outcome-01 — What should CHG-008 deliver?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Decides whether the change contains code (a spike) and whether a migration follows here or in a later change.
- **Options:**
  1. Decision + spike (Recommended) — research, options and a small Rust spike of one hot path measured against TypeScript; a go leads to a later migration change.
  2. Decision on paper — no code; speed and packaging claims stay unmeasured.
  3. Decision + migration — port everything in this change on a go; one long change whose plan depends on the decision.
- **Sources:** conductor (step 2)
- **Answer:** Decision + spike (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-11-27

### Q-strategy-01 — Which migration route should the CHG-008 spike and decision start from?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C008-OA-001)
- **Why it matters:** Sets the working hypothesis the spike measures and the constitution rules a later migration would amend.
- **Options:**
  1. TS single executable (Recommended) — 3.80: TypeScript compiled with Bun into one binary removes Node with the same code and tests; about 75-110 MB per platform and an unmeasured speed gain.
  2. Full Rust rewrite — 3.50: the best end state (small binary, Rust safety, no runtime), at the highest effort and risk to the tested behaviour.
  3. Strangler port to Rust — 3.45: the same end state reached piece by piece, the hook guard first; each piece can be reverted, but two languages coexist during the move.
- **Rejected:** Stay on TypeScript and Node — meets none of the three goals of Q-goals-01, stays the fallback; Hybrid, Rust core through napi-rs — keeps the Node prerequisite and adds a native addon per platform.
- **Sources:** sdd-options-analyst (C008-OA-001), C004 baseline survey E-35
- **Answer:** Full Rust rewrite
- **Extracted instructions:** none

### Q-spike-01 — Which hot path should the CHG-008 spike port and measure?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C008-OA-002)
- **Why it matters:** Decides the spike's code, its parity corpus and which open scores of C008-OA-001 it settles.
- **Options:**
  1. Hook guard (Recommended) — 4.40: runs on every tool call and already has a case-by-case corpus to check parity; does not test Markdown parsing or MCP.
  2. Quick lint of one file — 3.20: the best indication of what porting the CLI costs, but a bigger port with weaker parity evidence.
  3. MCP server start — 3.10: shows the server runs without Node on all hosts, but its speed only matters once per session.
- **Rejected:** Session-start brief — runs once per session, well under its limit, no case-by-case parity corpus; Start-up floor bench only — settles no parity or effort score.
- **Sources:** sdd-options-analyst (C008-OA-002), C004 baseline survey E-35
- **Answer:** Hook guard (Recommended)
- **Extracted instructions:** none

### Q-skills-01 — How familiar are you with Rust?
- **Blocking:** no · **Material:** no
- **Why it matters:** Sets the effort scores of the Rust routes in C008-OA-001.
- **Options:**
  1. New or some experience — keeps the current effort scores (strangler 2, rewrite 1).
  2. Fluent in Rust — raises the Rust routes' effort scores by one: rewrite 3.70 and strangler 3.65, within 0.10 of the single executable.
- **Sources:** sdd-options-analyst (C008-OA-001)
- **Answer:** Fluent in Rust
- **Extracted instructions:** none

### Q-packaging-01 — Would you accept about 400 MB of plugin files per release, or a one-time download of the platform binary outside the sdd CLI?
- **Blocking:** no · **Material:** no
- **Why it matters:** Sets the packaging score of the single-executable route in C008-OA-001.
- **Options:**
  1. Neither: small, offline — keeps the single executable's packaging at 2; favours small Rust binaries.
  2. One-time download is OK — raises the single executable to about 4.00; needs a download path outside the CLI.
- **Sources:** sdd-options-analyst (C008-OA-001)
- **Answer:** One-time download is OK
- **Extracted instructions:** none

## Round 3 — 2026-11-27

### Q-bunarm-01 — Should the CHG-008 spike still time a Bun-compiled TypeScript version next to the Rust guard?
- **Blocking:** no · **Material:** no
- **Why it matters:** With Q-skills-01 and Q-packaging-01, C008-OA-001 scores the single executable about 4.00 against 3.70 for the rewrite chosen in Q-strategy-01; the arm decides whether the go/no-go rests on measured figures for both routes.
- **Options:**
  1. Keep the Bun arm (Recommended) — about one more day; the same TypeScript compiled with Bun and timed on the same corpus.
  2. Rust and Node only — smaller spike; the single-executable route stays unmeasured.
- **Sources:** conductor (C008-OA-001 recomputed after round 2), C008-OA-002
- **Answer:** Keep the Bun arm (Recommended)
- **Extracted instructions:** none

### Q-spikesize-01 — Should the spike port only the hook guard, or also a minimal Rust sdd-mcp server on the same guard code?
- **Blocking:** no · **Material:** no
- **Why it matters:** The guard decision code is shared with the sdd-mcp server and the Copilot hook (baseline survey); 969 lines for the guard alone against about 1,800 with the server.
- **Options:**
  1. Guard, MCP as stretch (Recommended) — the server (stdio handshake plus one tool) only if the guard finishes within its time box.
  2. Guard and MCP server — both in scope; about twice the spike.
  3. Guard only — MCP protocol and the Rust MCP SDK untested until the migration.
- **Sources:** sdd-cartographer (`00-ideation/evidence/baseline-survey.md` §10), C008-OA-002
- **Answer:** Guard, MCP as stretch (Recommended)
- **Extracted instructions:** none

### Q-signing-01 — How should Windows code signing of the Rust binaries be handled when they ship?
- **Blocking:** no · **Material:** no
- **Why it matters:** Unsigned binaries start with no SmartScreen reputation; signing options differ in cost and eligibility (C008-R-001).
- **Options:**
  1. Decide in the migration (Recommended) — the spike measures Defender and SmartScreen effects with an unsigned binary on REF-WIN; signing choice and budget go to the migration change.
  2. Plan for an OV certificate — 150-300 USD a year from the first release.
  3. Ship unsigned — no cost; SmartScreen warnings, possible Smart App Control blocks.
- **Sources:** sdd-researcher (C008-R-001)
- **Answer:** Decide in the migration (Recommended)
- **Extracted instructions:** none

### Q-repo-01 — Is the GitHub repository public?
- **Blocking:** no · **Material:** no
- **Why it matters:** Free GitHub-hosted runners for all six build targets apply only to public repositories (C008-R-002).
- **Options:**
  1. Public — cross-platform CI builds cost nothing.
  2. Private — runner minutes count against the plan; CI cost goes into the migration plan.
- **Sources:** sdd-researcher (C008-R-002)
- **Answer:** Public
- **Extracted instructions:** none

## Round 4 — 2026-11-27

### Q-outcome-02 — Which conclusions may the CHG-008 assessment report reach?
- **Blocking:** no · **Material:** no
- **Why it matters:** GOAL-1 allowed only go, no-go or partial on the Rust rewrite, while the Bun arm kept by Q-bunarm-01 exists to compare both routes; the spec writes the report's decision and thresholds from this set (critic CR-1).
- **Options:**
  1. Rust, Bun, partial, no-go (Recommended) — four outcomes: Rust go, single-executable go, partial or no-go; the spec sets thresholds for each and defines partial.
  2. Rust go/partial/no-go only — keeps GOAL-1 as written; a better Bun result only feeds a later change.
- **Sources:** sdd-critic (CR-1), C008-DEC-001, C008-DEC-002, Q-bunarm-01
- **Answer:** Rust, Bun, partial, no-go (Recommended)
- **Extracted instructions:** none

### Q-constitution-01 — Do the constitution's code rules apply to the CHG-008 spike's Rust crate, which lives outside src/ and is not shipped?
- **Blocking:** no · **Material:** no
- **Why it matters:** The plan's tasks add Rust code, cargo tests and Windows path rules to the repository; without a recorded reading, a waiver may surface only at G3 (critic CR-9).
- **Options:**
  1. No, they bind src/ only (Recommended) — the spike is evidence code outside the shipped bundle; recorded as an assumption with no waiver; a go amends the constitution in the migration change.
  2. Yes, waive at G2 — keeps the rules literal; G2 records a waiver for the crate, its cargo tests and its platform code.
- **Sources:** sdd-critic (CR-9), C008-DEC-001, C008-DEC-002
- **Answer:** No, they bind src/ only (Recommended)
- **Extracted instructions:** none
