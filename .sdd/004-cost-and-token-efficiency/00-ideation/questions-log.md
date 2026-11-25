---
id: "C004-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-004"
phase: 00-ideation
status: draft
---
# CHG-004 — Questions log

## Round 1 — 2026-11-25

### Q-scope-01 — Which of the items collected in CHG-004 does this change cover?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** sets what is measured and which levers are in scope. Collected items: (a) cost and tokens per change, (b) speed, (c) telling users the likely time and tokens up front, (d) a proportionate rework path after a Revise, (e) the toy run and the C001-NFR-304 measurement without optional tools (cfg-bare, about 58 USD notional), (f) untimed walkthroughs of the README and the Copilot install guide.
- **Options:**
  1. a to d (Recommended) — cost, speed, expectations and rework belong together, since rework is most of the measured cost; (e) and (f) are verification debts that move to another change and stay open until then.
  2. All, a to f — clears every deferred item in one change, but adds a run of about 58 USD notional and manual walkthroughs that do not make Architect cheaper.
  3. a and b only — smallest: measure and cut tokens and time; telling users the cost up front and the rework path wait, although rework looks like the largest lever.
- **Rejected:** a and c only (measure and tell) — leaves the measured cost as it is.
- **Sources:** `change.md`, Inherited scope; `evidence/conductor-dispatches-chg007.md`
- **Answer:** a to d (Recommended)
- **Extracted instructions:** none

### Q-outcome-01 — What must CHG-004 deliver?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** decides whether the spec holds changes of behaviour and numeric targets, or a report.
- **Options:**
  1. Measure, then fix (Recommended) — the ideation measures from existing records and ranks the levers, P-01 chooses which ones to build, and the spec sets numeric targets from that baseline: changes real behaviour, at the cost of a larger change than a report.
  2. Analysis only — a measured report with ranked levers and no change to Architect; cheapest and fastest, but nothing gets cheaper until a later change.
  3. "Meet NFR-106 as set" — commit now to the existing limit of 3 million tokens per change (16.4 measured): clear and strict, but it is set before we know what is reachable without losing quality.
- **Rejected:** Raise the limit of C001-NFR-106 to the measured value — removes the finding without making anything cheaper.
- **Sources:** C001-NFR-106, `docs/dogfood.md:138-144`
- **Answer:** Measure, then fix (Recommended)
- **Extracted instructions:** none

### Q-data-01 — Which data may the analysis use?
- **Blocking:** yes · **Material:** no · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** the session transcripts are P-01's own data outside the repository; they are the only source for whole real changes.
- **Options:**
  1. Records + transcripts (Recommended) — committed eval results and evidence, plus the Claude Code session transcripts of this repository on this PC (tokens, durations and tool calls; only totals are written down, no conversation text): the only source for whole real changes, at no model cost beyond reading them.
  2. Committed records only — eval results, dogfood records and the dispatch figures above: nothing private is read, but real changes stay poorly measured (no split of cache, output or waiting).
  3. Also new paid runs — as the first option, plus a few new measurement sessions on the subscription with a budget P-01 sets: controlled before-and-after numbers, at a cost to plan usage during ideation.
- **Rejected:** New paid runs only — misses what the past changes already show.
- **Sources:** `docs/dogfood.md:126-137` (the same method was used there)
- **Answer:** Records + transcripts (Recommended)
- **Extracted instructions:** none

### Q-profile-01 — Which profile does CHG-004 get?
- **Blocking:** yes · **Material:** no · **Candidates considered:** 3 (conductor)
- **Why it matters:** CHG-004 was created lite (provisional, 2026-11-10); the thresholds of the constitution are 3 stories, 10 requirements and 2 modules, the estimate 6 to 9 stories, 20 to 35 requirements and 5 or more modules.
- **Options:**
  1. Full (Recommended) — fits the estimate and is upgraded now, before any content exists; the dearer process, so the conductor keeps dispatches and review rounds small.
  2. Stay lite — cheaper process, but the limits force a narrow scope: at most 10 requirements for all levers together.
  3. Decide after research — stay lite until the levers are ranked and upgrade at step 5 if needed: avoids paying for full too early, but research, options and decisions then start as sections of one file.
- **Rejected:** none
- **Sources:** constitution, Profile thresholds
- **Answer:** Full (Recommended)
- **Extracted instructions:** none (applied: `sdd change profile 004 full`, 2026-11-25)

## Round 2 — 2026-11-25

### Q-measure-01 — Who totals the session transcripts?
- **Blocking:** yes · **Material:** no · **Candidates considered:** 3 (conductor)
- **Why it matters:** Architect agents cannot run scripts, and reading 470+ transcript files as text would cost millions of tokens; Q-data-01 allows the transcripts, totals only.
- **Options:**
  1. Implementation session (Recommended) — the conductor writes an exact measurement brief under `.sdd/004-…/00-ideation/evidence/`; P-01's other session writes and runs the script and saves totals only as a file the brief names: precise, cheap, and the script can be reused to check the result later.
  2. Sample by search — the cartographer samples a few transcripts with text search: no other session needed, but rough figures and no reliable totals per phase.
  3. Skip transcripts — use the dogfood totals, the eval results and the dispatch figures only: nothing to run, but no split of where one real change's tokens and waiting go.
- **Rejected:** none
- **Sources:** Q-data-01, `docs/dogfood.md:126-137`
- **Answer:** Implementation session (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-11-25

### Q-rework-01 — How should critique, fix and re-review rounds run, and which path should a small correction take?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (OA-001)
- **Why it matters:** in CHG-007, 45.6 % of the spec and plan subagent tokens came after the first critique, and one value change cost 882,902 tokens.
- **Options:**
  1. Bounded + one author (Recommended) — 3.75: rounds capped and triggered by severity, re-review of changed parts only, value corrections without a critic, one author for small and late rounds; about 17-23% of CHG-007 specialist tokens and 11% of working time, but the single author is untested and time falls less.
  2. Bounded, authors as today — 3.65, near tie: the same without the single author; about 12% of tokens and 18% of working time, less to build, but late rounds keep several authors.
  3. Cap and severity only — 3.10: smallest step, about 3.5% of tokens; a one-value revision stays as dear as today.
- **Rejected:** Keep rounds as they are (3.00) — leaves rounds without a limit; One review only, never a re-review (3.60) — would have missed one blocker and two majors in CHG-007, so quality would fall.
- **Sources:** OA-001, R-001, `docs/chg004-usage/baseline.md`, `evidence/baseline-survey.md`
- **Answer:** Bounded + one author (Recommended)
- **Extracted instructions:** none

### Q-context-01 — How should specialists get their inputs and use the CLI?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (OA-002)
- **Why it matters:** Read results are 81.7 % of the tool-result characters in subagent contexts, and `sdd` calls take 4.59 h (19.6 %) of agent time.
- **Options:**
  1. Batching + input pack (Recommended) — 3.55, below the next option: batched IDs and fewer sdd calls, plus a generated pack of the changed text for fixes and re-reviews; about 7-13% of all tokens and up to 10% of agent time, and the scoped re-review depends on it, but a pack can miss a needed file.
  2. CLI batching only — 3.70: no quality risk and less work, about 0.6-4% of tokens, but the scoped re-review would have no changed text to work from.
- **Rejected:** Keep fresh reading and one call per ID (3.20) — leaves 19.6 % of agent time in CLI calls; Input pack plus lower effort for fixes (3.05) — about 1.6 % more tokens saved at the highest quality risk, no measured figure, and the other hosts drop effort; Resume specialists with a 1-hour cache (2.50) — estimated below price break-even, unmeasured, Claude Code only, and a cold resume costs more than a fresh specialist.
- **Sources:** OA-002, R-001, `docs/chg004-usage/baseline.md`, `evidence/baseline-survey.md`
- **Answer:** Batching + input pack (Recommended)
- **Extracted instructions:** none

### Q-targets-01 — How should Architect state the expected tokens and time and record the actual, and what replaces the limit of C001-NFR-106?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (OA-003)
- **Why it matters:** the limit is out of reach in the measured unit (7.65 M for CHG-007 ideation and first drafts alone), and every Usage cell reads `unavailable`.
- **Options:**
  1. Ranges + relative target (Recommended) — 3.75: a range from recorded changes before each phase, the measured total at each gate, and a target relative to the baseline (proposed: at most 80%, set in the spec); the baseline has only one full and two lite changes.
  2. Also a hard phase budget — 3.25: strongest control, but it can stop a phase before a needed review and tempts padded estimates.
  3. Ranges, no target — 3.00: cheapest honest form, but nothing shows a regression and the limit is simply withdrawn.
- **Rejected:** Keep the 3 million limit (2.15) — missed by a factor of 2.5 by CHG-007 ideation and first drafts alone, and not measured at the gate; Size formula, tokens per requirement (2.70) — three changes cannot calibrate it, and the differences come from rounds and revisions.
- **Sources:** OA-003, R-001, `docs/chg004-usage/baseline.md`, `evidence/baseline-survey.md`, C001-NFR-106
- **Answer:** Ranges + relative target (Recommended)
- **Extracted instructions:** none

### Q-ambition-01 — Should CHG-004 also cut the first drafts?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** rework and mechanics together save about 19 to 29 % of tokens (rough); ideation and first drafts of CHG-007 alone took 7.65 M.
- **Options:**
  1. Incremental now (Recommended) — build the chosen rework and mechanics levers, measure the next real change, then decide on the drafts with data; safest for quality, but the process stays dear until then.
  2. Also analyse drafts now — one more options analysis on first drafts before G1, so P-01 can pick a structural lever too: larger possible saving, a larger change and more risk to spec quality.
  3. Drafts first — analyse and cut the first drafts instead of the rework: aims at the larger block, but leaves the measured rework as it is.
- **Rejected:** Cheaper models for all drafts at once — lowers price, not tokens, with no measurement of quality.
- **Sources:** OA-001 to OA-003
- **Answer:** Incremental now (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-11-25

### Q-release-01 — Which change makes the next release?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** settles OQ-1 and OQ-2 of CHG-003 and CHG-004 (release notes of CHG-006 and CHG-007).
- **Options:**
  1. CHG-004 (Recommended) — it comes next in P-01's order and changes the same skills and CLI: one release with everything, but the CHG-007 demos reach P-01's installed plugin only when CHG-004 closes.
  2. A small release first — a separate lite change releases what is already built now, so CHG-003 and later are planned with demos: sooner, at the cost of release tasks and release evals of its own.
  3. CHG-003 — the OpenCode release carries all of it, as once planned: one release for all hosts, but the longest wait and CHG-004 ships with it.
- **Rejected:** Local install from the repository without a release — leaves adopters and the release notes without a carrier.
- **Sources:** OQ-1, OQ-2, C007 rollout
- **Answer:** CHG-004 (Recommended)
- **Extracted instructions:** none

### Q-usage-01 — How is the reading of session transcripts allowed?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** recording real usage at each gate (OA-003 C) needs a shipped command that reads Claude Code transcripts on the user's PC, outside the repository.
- **Options:**
  1. Opt-in per workspace (Recommended) — off until the workspace's constitution says yes; then totals by token type, role and phase only, read locally: respects adopters, but estimates stay rough where it is off.
  2. On by default — works for everyone without a setting, still totals only and local: best data, but the plugin reads files outside the repository without being asked.
  3. Notices only — the conductor adds up the completion notices it gets: no transcript is read, but the totals were 19 to 39% too low in CHG-007 and leave out the main session.
- **Rejected:** Typed by hand at the gate — stayed `unavailable` so far.
- **Sources:** OA-003, E-54 to E-56
- **Answer:** Opt-in per workspace (Recommended)
- **Extracted instructions:** none

### Q-proof-01 — How does CHG-004 prove that tokens fall and quality does not?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** the estimates replay one change; the proof decides the eval spend.
- **Options:**
  1. Replay, evals, next change (Recommended) — free replay on the CHG-005 to CHG-007 reports, a few planted-defect critic evals (scoped brief against whole phase) within the caps of 0.50 USD per run and 5 USD per task, and the next real change measured against the target after this change closes.
  2. Also a full before-and-after — as above, plus one toy change run through the old and the new process: strongest proof, at roughly 58 USD notional for the old run and more for the new one.
  3. Replay and text tests — no paid runs: cheapest, but nothing shows that a scoped review still finds planted defects.
- **Rejected:** Only the next real change — no check before the process changes.
- **Sources:** OA-001 (How to show it)
- **Answer:** Replay, evals, next change (Recommended)
- **Extracted instructions:** none

## Round 5 — 2026-11-25

Raised by the readiness review (`critic-report.md`, CR-1, CR-2, CR-7).

### Q-compare-01 — What does CHG-004 deliver for the comparison "versus not using the harness"?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (critic, inline analysis, unscored)
- **Why it matters:** P-01's words of 2026-11-22 (`change.md`) asked for it, and no round had.
- **Options:**
  1. Sourced statement (Recommended) — the estimate text and the README say that planning with Architect costs more than a plain session, that no comparison of our own was measured, and cite published figures with their limits: no extra spend, but no number of our own.
  2. Measure one pair — the same small change is planned with and without Architect and both totals are stated: an own figure, at extra plan usage, for one example whose results differ in depth.
  3. Out of CHG-004 — recorded as a later item: smallest change, but the expectation P-01 asked for stays unanswered.
- **Rejected:** Use the published 4 and 15 times figures as Architect's own ratio — they describe a research task with other agents (R-001, confidence medium) and were not measured on Architect.
- **Sources:** `change.md`, R-001, Q-scope-01, CR-1
- **Answer:** 1 + 2
- **Extracted instructions:** both option 1 and option 2 are wanted (conductor's reading: the sourced statement, replaced by or beside the own figure once the pair is measured; "no comparison of our own was measured" falls away with it).

### Q-speed-01 — How is speed made checkable?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** speed is item (b) of the scope, and no goal measured it (CR-2).
- **Options:**
  1. Measured, with a target (Recommended) — working time per phase is recorded and estimated like tokens, with a target relative to the baseline (proposed: at most 90%, set in the spec), checked on the next change: honest and modest.
  2. Measured, no target — working time is recorded and estimated, but nothing must improve: simplest, and speed stays a hope.
  3. More speed levers now — one more analysis of speed levers before G1 (more parallel work, fewer rounds of questions, the 13-second calls): possibly larger gains, a later G1 and a larger change.
- **Rejected:** Elapsed time as the measure — 75 % of it is waiting for P-01.
- **Sources:** OA-003, CR-2
- **Answer:** 1 , excluding waiting time for me
- **Extracted instructions:** the working time never counts waiting for P-01 (applied: G-6, DEC-005).

### Q-unit-01 — In which unit are the target and the estimates stated?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** total tokens leave out cache reads, which weigh about 28 % of the cost at list prices (CR-7).
- **Options:**
  1. Total, reads beside it (Recommended) — the target stays on the total that every measurement so far used, and the estimate and the gate also show cache reads and output: comparable and simple, but a saving that shifts cost into reads shows only in the second number.
  2. Weighted by list price — one number in price-weighted units (reads, writes and output at their documented relative prices): closest to real cost, but it changes when prices or models change and older figures must be recomputed.
  3. Both as targets — a target on the total and one on the weighted number: nothing can hide, at the cost of two numbers to explain and check.
- **Rejected:** Cache reads left out of sight — they weigh 33.3 M of input units against 47.1 M for all cache creation.
- **Sources:** R-001 A, `docs/chg004-usage/baseline.md:58`, CR-7
- **Answer:** Total, reads beside it (Recommended)
- **Extracted instructions:** none
