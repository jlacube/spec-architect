---
id: "C004-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-004"
phase: 10-spec
status: draft
---
# CHG-004 — Questions log (10-spec)

## Round 1 — 2026-11-25

### Q-cap-01 — How many critic re-reviews may a phase have after its first critique?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** sets G-1 and the round budget of the phase skills (OQ-7). A re-review runs only after a blocker or major was fixed; what is still open then goes to P-01 at the gate.
- **Options:**
  1. Two (Recommended) — fits the measured case: in CHG-007 both re-reviews that found a blocker or major fall inside it and the empty ones are dropped; a change with a later major would reach P-01 open at the gate.
  2. One — saves more, but CHG-007's second spec re-review still found a major, which would have reached the gate unfound.
  3. Two, blockers uncapped — as two, but a fixed blocker always gets its re-review: safest, at the cost of no hard limit in the worst case.
- **Rejected:** Three — drops nothing of what was measured in CHG-007's plan and one round of its spec.
- **Sources:** OA-001, DEC-001
- **Answer:** Two, blockers uncapped
- **Extracted instructions:** none

### Q-auditor-01 — Who runs lint, trace and stale checks in the phases?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** OQ-3; changes the steps of the phase skills and the conductor agent.
- **Options:**
  1. Conductor, one command (Recommended) — the conductor runs one check command; the auditor agent stays in the package for direct use but no phase dispatches it: saves a minute and about 17,500 tokens each time, and the conductor's own session reads the output.
  2. Auditor, one command — the auditor is still dispatched but runs the one command: keeps the conductor's context smaller, at today's dispatch cost.
  3. Remove the auditor — the agent leaves the package too: simplest set of agents, but it changes the agent list, its tests and all three host packages.
- **Rejected:** Keep as today — no saving.
- **Sources:** OA-002, DEC-002
- **Answer:** Conductor, one command (Recommended)
- **Extracted instructions:** none

### Q-targetnum-01 — Which targets does the spec set against the recorded baseline?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** G-6; the thresholds of the NFR that replaces C001-NFR-106, checked on the next full and the next lite change.
- **Options:**
  1. 80% tokens, 90% time (Recommended) — as proposed: at most 80% of the baseline total tokens and 90% of its working time without P-01's waiting; reachable only if the single author works or the estimate's middle holds, so a miss is possible.
  2. 85% tokens, 90% time — safer: reachable even without the single author; a weaker promise.
  3. 75% tokens, 85% time — ambitious: needs the upper half of the estimates; more likely to be missed.
- **Rejected:** Set the numbers after the levers are built — leaves the spec without a threshold.
- **Sources:** OA-001 to OA-003, DEC-003, DEC-005
- **Answer:** 80% tokens, 90% time (Recommended)
- **Extracted instructions:** none

### Q-quality-01 — Which pass line shows that specs and plans do not get worse?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** G-7, OQ-11. Counted: blockers and majors found after a gate (as defects or revisions caused by a spec or plan error), in the next full and the next lite change, against CHG-005 to CHG-007.
- **Options:**
  1. Not more than before (Recommended) — the count per change may not exceed the highest of CHG-005 to CHG-007 of the same profile, and the planted-defect evals must find as much with the scoped brief as with the whole phase: checkable and fair, but small counts are noisy.
  2. Evals only — only the planted-defect evals decide; later defects are reported without a pass line: no noise, but real changes are not judged.
  3. Zero blockers — no blocker found after a gate in either change: strict and simple, but one unrelated slip fails it.
- **Rejected:** P-01's judgement per change without a count — not comparable between changes.
- **Sources:** CR-3, OQ-11
- **Answer:** Not more than before (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-11-26

Raised by the spec evidence (`evidence/spec-evidence.md`): a revision makes every later approved phase stale without a content test; critic eval runs cost 0.55 to 1.13 USD.

### Q-downstream-01 — When a correction changes an approved phase, what happens to the later approved phases?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** decides whether the correction path of DEC-001 also saves gates; today all later phases become stale and each needs its own gate.
- **Options:**
  1. One gate for all (Recommended) — the correction updates the old value in every phase it appears in, and one gate shows the whole diff and re-approves all affected phases together, with P-01's one answer recorded for each: P-01 still sees and approves everything, in one decision.
  2. Keep unaffected phases — later phases that do not contain the corrected text stay approved without a gate; only affected ones are re-approved: fewest gates, but a phase is kept on a CLI text check that could miss a consequence.
  3. As today — every later phase becomes stale and gets its own gate: strictest, and the correction path saves specialists but not gates.
- **Rejected:** Corrections without any gate — against principle 1 of the constitution (every gate is P-01's).
- **Sources:** spec evidence (`record revise`, `stale check`), DEC-001
- **Answer:** One gate for all (Recommended)
- **Extracted instructions:** none

### Q-evalcap-01 — Which cap applies to the critic evals that prove quality?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** the recorded critic sessions cost 0.55 to 1.13 USD, above the cap of 0.50 USD of Q-proof-01.
- **Options:**
  1. 1.50 USD cap (Recommended) — these critic evals get a session cap of 1.50 USD on the subscription, at most 5 USD per plan task, as the planner cases of CHG-007 had in the end: runs finish normally, but the 0.50 USD cap is lifted for them.
  2. Smaller fixtures at 0.50 — new, smaller planted-defect fixtures that fit 0.50 USD: keeps the cap, but a small fixture hardly shows whether a scoped review misses cross-file defects.
  3. Stop at 0.50 — today's fixtures, stopped at 0.50 USD and judged on what exists by then: keeps the cap, but a cut-off review cannot show its findings.
- **Rejected:** No cap — leaves the spend open.
- **Sources:** spec evidence (evals/cap07 costs), Q-proof-01
- **Answer:** 1.50 USD cap (Recommended)
- **Extracted instructions:** none

### Q-small-01 — Which fix rounds go to one author?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** OQ-7; the rule of the single author of DEC-001, built last and only if the evals pass.
- **Options:**
  1. Every round after the first (Recommended) — the first fix round keeps the file owners in parallel; later rounds and leftovers between files go to one author, whatever their size: the simplest rule and the one the estimate used, but a large second round could overload one author.
  2. Later rounds up to 10 findings — as above, but a later round with more than 10 findings keeps the owners: protects large rounds, at the cost of a second rule.
  3. Only leftovers — one author only for findings that touch several owners' files: least change, smallest saving.
- **Rejected:** One author for all rounds — adds about 47 minutes of working time (OA-001 sensitivity).
- **Sources:** OA-001, DEC-001
- **Answer:** Every round after the first (Recommended)
- **Extracted instructions:** none

### Q-record-01 — Where are the results of the next changes recorded?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** OQ-6; G-3, G-6 and G-7 are checked on changes after CHG-004 closes.
- **Options:**
  1. Usage record file (Recommended) — a file in `.sdd` that the CLI writes at each gate (opt-in), from which estimates, the target check and the quality count are computed; the next change's G3 shows whether the targets were met: the same file serves all three.
  2. Dogfood log — `docs/dogfood.md` gets an entry per change by hand, as before: no new file, but it was never filled at the gates.
  3. A follow-up change — a small later change measures and reports: clean, but one more change that may never be started.
- **Rejected:** The Gate log Usage cell only — free text, one per gate, no kind or role.
- **Sources:** spec evidence (`--usage`), DEC-003
- **Answer:** Usage record file (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-11-26

Q-calls-01, Q-quality-02 and Q-optin-01 from the spec-writer; Q-size-01 from the conductor (inline analyses, 4 candidates each, unscored).

### Q-calls-01 — How far must specialists' `sdd` calls per change fall against the baseline of its profile (C004-NFR-103)?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (spec-writer)
- **Why it matters:** G-3 says the spec sets this number. Baseline: CHG-007 had 561 calls (full); CHG-005 and CHG-006 average 348.5 (lite).
- **Options:**
  1. At most 50% (Recommended) — matches the assumption that half the calls go (batched IDs, one lint at the end, one check command): full at most 280, lite at most 174; a miss is possible, as nobody recorded how many calls were id next.
  2. At most 70% — safer and reachable with batching alone (full 392, lite 243), but a weaker promise.
  3. Lower than the baseline — any reduction passes: easy, but says little about whether the levers worked.
- **Rejected:** Report only, no threshold — G-3 says the spec sets the number, and CR-3 asked for checks that can fail.
- **Sources:** OA-002, DEC-002, C004-NFR-103, baseline Table 6
- **Answer:** At most 50% (Recommended)
- **Extracted instructions:** none

### Q-quality-02 — Which events after a gate count as errors for the pass line of C004-NFR-301?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (spec-writer)
- **Why it matters:** sets the pass line per profile; evidence item 6 leaves open a test-fixture gap of CHG-005 and the value correction of CHG-007.
- **Options:**
  1. Defects that reopened a phase (Recommended) — count each defect a Revise row names; P-01's new values and scope decisions do not count: CHG-005 1, CHG-006 1, CHG-007 0, so lite at most 1 and full 0 — strict for full changes.
  2. Also your value corrections — also count a Revise caused by P-01 changing a value: lite 1, full 1; more tolerant, but counts decisions as errors.
  3. Every recorded defect — count every defect, reopening or not: lite 2, full 0; simple, but counts test-fixture gaps as spec errors.
- **Rejected:** Every Revise row — counts the cascade of one error over several gates, not the errors.
- **Sources:** C004-NFR-301, Q-quality-01, spec evidence E-128 to E-130
- **Answer:** Defects that reopened a phase (Recommended)
- **Extracted instructions:** none

### Q-optin-01 — Is usage reading switched on in this repository's constitution?
- **Blocking:** yes · **Material:** no · **Candidates considered:** 3 (spec-writer)
- **Why it matters:** with it off, C004-NFR-101 to C004-NFR-103 and C004-NFR-301 cannot be measured here (OQ-12).
- **Options:**
  1. On at G0 after release (Recommended) — one G0 amendment sets it to yes once the release ships; the next changes are measured with no further step.
  2. Only for two changes — on while the next full and lite change run, then off again; needs a second G0 amendment.
  3. Keep it off — no transcript of this repository is read, and the targets stay unproven.
- **Sources:** C004-NFR-101, C004-REQ-101, C004-REQ-102, DEC-003
- **Answer:** On at G0 after release (Recommended)
- **Extracted instructions:** none (the G0 amendment itself is a later gate; this answer is the intent, not the approval)

### Q-size-01 — Trim the 58 requirements before step 4?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** the ideation estimated 20 to 35 requirements; acceptance, scenarios, review and plan grow with the count.
- **Options:**
  1. Keep 58 (Recommended) — they cover what P-01 decided, and a merge round costs a further spec-writer dispatch now; the larger spec costs more in steps 4 to 7, and the critic weighs singular, testable requirements.
  2. Merge to about 40 — one more spec-writer dispatch merges closely related requirements: fewer scenarios and a cheaper review later, at the cost of that dispatch and less singular requirements.
  3. Cut the measured pair — move the comparison measurement (G-8 option 2) to a later change: fewer requirements and no spend for it now, but it partly reverses the answer "1 + 2".
- **Rejected:** Drop a whole capability — every capability holds a decision of P-01.
- **Sources:** spec-writer's hand-back, ideation §4
- **Answer:** Keep 58 (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-11-26

From the test-designer of CAP-01 and the DoD (inline analyses, 4 candidates each, unscored).

### Q-baseline-01 — What does the usage verb do when it runs again for a change that already has baseline entries (C004-REQ-111)?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4 (test-designer)
- **Why it matters:** the usage record is append-only; appending again would double that change's share of the profile baseline behind C004-NFR-101 to C004-NFR-103.
- **Options:**
  1. Refuse a second run (Recommended) — it refuses and names the existing entries: no duplicates and the record stays append-only, but a gap found later cannot be filled.
  2. Append only what's missing — a second run adds entries only for gate events that have none yet: gaps can be filled later, at the cost of matching logic and its tests.
- **Rejected:** Append again — duplicates double the change's figures; Replace the earlier entries — breaks the append-only rule C004-INV-02.
- **Sources:** C004-REQ-111, C004-INV-02, C004-NFR-101
- **Answer:** Refuse a second run (Recommended)
- **Extracted instructions:** none

### Q-waiver-01 — When is the result part of DOD-G-05 waived for C004-NFR-101 to C004-NFR-103 and C004-NFR-301?
- **Blocking:** no · **Material:** no
- **Why it matters:** DOD-G-05 asks for a recorded result meeting each NFR's threshold; DEC-004 moves these four results to the next full and lite change.
- **Options:**
  1. Waive at G2 (Recommended) — records the decision as a gate waiver now; the DoD keeps the measuring path and a "pending" row in the NFR results.
  2. Waive at the archive — the item stays open until the change closes and shows as open at every gate until then.
- **Sources:** DOD-G-05, DEC-004, C004-DOD-008, C004-DOD-009
- **Answer:** Waive at G2 (Recommended)
- **Extracted instructions:** none (P-01's intent; the waiver itself is recorded only by P-01's choice "Approve with waivers" at G2)

## Round 5 — 2026-11-26

From the first critique (`90-critic-report.md`, CR-4 and CR-5) and one clarifying question of the conductor.

### Q-retention-01 — How is the usage baseline of CHG-005 to CHG-007 protected against the deletion of transcripts?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (critic)
- **Why it matters:** Claude Code documents deleting transcripts after `cleanupPeriodDays` (30 by default, R-001); the CLI may read them only after the G0 opt-in that follows the release. Checked by the conductor: no `cleanupPeriodDays` in the user or project settings, yet transcripts of 2026-10-10 still exist, so no deletion has happened so far, for an unknown reason.
- **Options:**
  1. Raise the setting now (Recommended) — P-01 sets cleanupPeriodDays to 365 in the Claude Code user settings now; the spec records it as an assumption and warns when a baseline change has no requests: no new mechanism, but it depends on a setting outside the repository that P-01 must change.
  2. Fall back to recorded figures — when baseline entries cannot be computed, the estimator uses the per-change figures of docs/chg004-usage/baseline.md: always available, but those figures came from an older window rule, so baseline and later changes are measured differently.
- **Rejected:** Copy the transcripts into a backup folder by the CLI — the CLI may never copy transcripts (C004-CON-08); Accept the risk — a deleted change would make the lite baseline wrong.
- **Sources:** R-001, C004-REQ-111, C004-NFR-101, CR-4
- **Answer:** 1 + let's backup them on an external repository structure/folder so that we can keep (likely as a package to download or a dedcated repo to avoid checking them out on each cloning)
- **Extracted instructions:** P-01 raises `cleanupPeriodDays` (option 1); in addition the transcripts are backed up outside this repository, as a downloadable package or in a dedicated repository, so that they are not checked out with every clone (how: Q-backup-01).

### Q-evalspend-01 — How much may the planted-defect eval pairs of C004-NFR-302 spend?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (critic)
- **Why it matters:** one fixture needs at least six critic sessions to meet the DOD-G-01 floor: 3.30 to 6.78 USD at recorded costs (E-118), above the 5 USD per task of Q-evalcap-01.
- **Options:**
  1. One fixture, 8 USD task (Recommended) — one planted-defect fixture, three runs per brief, in one task capped at 8 USD (covers six sessions at the highest recorded cost with room for one failed run); a 2 of 3 result comes to P-01 as a waiver at the gate instead of a ten-run check.
  2. 5 USD, one brief per task — keeps the 5 USD cap by putting each brief in its own task (at most 3.39 USD each); the total is not bounded by the cap, and a ten-run check still does not fit.
- **Rejected:** One run per brief — below the DOD-G-01 floor; Smaller fixtures at 0.50 USD — rejected in Q-evalcap-01.
- **Sources:** C004-NFR-302, C004-NFR-104, Q-evalcap-01, CR-5
- **Answer:** One fixture, 8 USD task (Recommended)
- **Extracted instructions:** none

### Q-backup-01 — How are the transcripts backed up?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** clarifies the instruction of Q-retention-01. Transcripts hold whole conversations and could hold secrets, and the sdd CLI must never copy them (C004-CON-08), so the backup is a separate tool.
- **Options:**
  1. Script makes a dated archive (Recommended) — a plan task adds a small script beside the measuring script that packs this repository's transcript folder into a dated, compressed archive in a folder P-01 names outside the repository; P-01 keeps or uploads it where P-01 likes (a private repo or storage): nothing leaves the PC without P-01, and it runs again whenever wanted.
  2. Script pushes to a private repo — as above, plus the script commits the archive to a dedicated private repository: automatic, but it needs credentials and pushes, which P-01 normally does, and a wrong repository visibility would publish conversations.
  3. You copy them by hand — the spec only records that P-01 keeps a copy and warns when a baseline change has no requests: no new tool, but nothing repeats it.
- **Rejected:** Keep the archive inside this repository — it would be checked out with every clone, against Q-retention-01.
- **Sources:** Q-retention-01, C004-CON-08
- **Answer:** Script makes a dated archive (Recommended)
- **Extracted instructions:** none

**Correction by P-01, 2026-11-26** (in the chat, before any author applied round 5): "I meant the backup only for the dev activity of the harness, not for the usage. for usage we would need to keep extracted stats". So the backup of Q-retention-01 and Q-backup-01 concerns this repository's own development transcripts (a developer tool, not part of the shipped plugin), and the usage feature keeps extracted statistics, never transcripts. The extracted instruction of Q-retention-01 is read with this correction.

## Round 6 — 2026-11-26

Clarifying P-01's correction (conductor, inline analyses, unscored).

### Q-stats-01 — How are the extracted statistics of CHG-005 to CHG-007 kept?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 3 (conductor)
- **Why it matters:** the baseline must stop depending on transcripts that may be deleted (CR-4), and use the CLI's own rule (CR-3).
- **Options:**
  1. Extract once, commit (Recommended) — early in the implementation, the baseline entries of the three changes are extracted by the same assignment rule the CLI uses and committed to the usage record; from then on each gate (opt-in) appends its own totals, so no old transcript is ever needed again: one rule for baseline and later changes, as long as the transcripts still exist when that task runs.
  2. Pin today's figures — the baseline is the already extracted figures of `docs/chg004-usage/baseline.json`, committed now: safe against deletion today, but they came from the older window rule, so the baseline and later changes are measured differently (CR-3).
- **Rejected:** Read the transcripts whenever an estimate is asked — breaks once they are deleted.
- **Sources:** CR-3, CR-4, P-01's correction above
- **Answer:** Extract once, commit (Recommended)
- **Extracted instructions:** none

### Q-devbackup-01 — Where does the backup of this repository's development transcripts belong?
- **Blocking:** no · **Material:** no · **Candidates considered:** 2 (conductor)
- **Why it matters:** places the developer tool of P-01's correction.
- **Options:**
  1. A dev task in CHG-004 (Recommended) — one small plan task adds the archive script under `scripts/` (not shipped in the plugin) and runs it once, early, so the transcripts of CHG-001 to CHG-007 are saved before any deletion; no requirement or scenario in the spec.
  2. Outside CHG-004 — P-01's implementation session writes and runs it now, apart from any change: fastest protection, but no record in the plan.
- **Sources:** Q-backup-01, P-01's correction above
- **Answer:** A dev task in CHG-004 (Recommended)
- **Extracted instructions:** none (for 20-plan: one early dev task; the spec only names it in the scope as a plan item)

## Round 7 — 2026-11-26

### Q-stats-02 — How does the one-time extraction read the transcripts early, when the CLI may read them only after the opt-in?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (spec-writer)
- **Why it matters:** Q-stats-01 extracts the baseline early, before transcripts can be deleted (C004-AS-05); C004-REQ-102 lets the CLI read transcripts only with usage reading on, and Q-optin-01 put that G0 amendment after the release.
- **Options:**
  1. Opt in at the extraction (Recommended) — P-01 approves the G0 amendment when the extraction task runs, before the release instead of after it, and the task runs the usage command for 005, 006 and 007: one reader and one rule under the opt-in, at the cost of turning reading on before the release.
  2. Developer script, same rule — a script under `scripts/` (not shipped) applies the CLI's assignment code to the three changes and appends their entries, so the opt-in stays after the release; but a second program reads transcripts outside the opt-in rule, and its output must match the CLI's.
- **Rejected:** Extract at the G0 amendment after the release — the CHG-005 transcripts may be past the 30-day limit by then (CR-4); Temporary setting in a copy of the workspace — the transcript folder is derived from the repository path, so a copy finds none.
- **Sources:** Q-stats-01, Q-optin-01, C004-REQ-102, C004-AS-05, CR-4; merged: Q-optin-02 of the architect (same intent: when the G0 amendment takes place; its recommended option, "Amend G0 before the extraction task", is the same choice)
- **Answer:** Opt in at the extraction (Recommended)
- **Extracted instructions:** none (amends Q-optin-01: the G0 amendment comes when the extraction task runs, before the release; it remains a gate of its own)

## Round 8 — 2026-12-20

### Q-rangeshown-01 — How is C004-REQ-114 met after the third failed fix of the range message?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** D-006: in four eval sessions over three rule wordings (D-004, D-005; evidence 2b2b2e05) the conductor ran `sdd estimate` before the first dispatch and wrote no message in between; C004-TS-133, C004-TS-134 and C004-TS-147 grade that message; the plan allowed no further fix round.
- **Options:**
  1. Count the shown output (Recommended) — the range is stated when the `sdd estimate` output appears in the session before the first dispatch; C004-TS-133, C004-TS-134 and the C004-TS-147 grader change to match; the range sits in a folded command result.
  2. Waive TS-133/134 — no spec change; C004-REQ-114 ships unproven.
  3. State it in the reply — the range may come in the conductor's reply after the dispatch; new paid re-runs, could fail again.
- **Rejected:** a further fix round of the wording — excluded by C004-T-027 step 8.
- **Sources:** implementer report of 2026-12-20 13:20; D-004, D-005, D-006; C004-REQ-114, C004-REQ-121
- **Answer:** Count the shown output (Recommended)
- **Extracted instructions:** none. Consequence applied: C004-REQ-121 moves to the CLI output (`Compare: README, section "<heading>"`, `50-interfaces/sdd-cli-delta.md`), since that output is the stated range; C004-REQ-115 stays on the conductor texts (C004-TS-135).

## Round 9 — 2026-12-21

### Q-notice-01 — How does the notice of C004-REQ-116 work?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5
- **Why it matters:** C004-TS-136 graded a conductor message written between tool calls, the class that failed in D-005 and D-006; its single probe passed (C004-T-031). P-01 asked to raise the odds of the counted runs (2026-12-20: "ok for raising the odds, plan this when it makes sense versus what the implementer is doing at the moment"). `sdd estimate` already prints `above the top of the range` when the measured total is above the top (C004-IF-001, Output).
- **Options:**
  1. Output is the notice (Recommended) — the `above the top` line printed after a step counts as the notice; "once" is dropped (it repeats in tool output at each later step); no CLI change, only the spec, the conductor rule wording, its text test and the grader.
  2. CLI prints it once — keeps "once": the CLI remembers that it already printed the notice in this window, so the read-only estimate verb has to write state; more code and tests.
  3. Keep the message rule — undo this revision and run C004-T-038 as planned.
- **Rejected:** a lenient grader that accepts either the message or the output — the requirement then means two things; the notice in the gate summary — the gate comes too late.
- **Sources:** implementer report of 2026-12-21 01:10 (C004-T-027 done); C004-REQ-116, C004-TS-136, C004-TS-137; evidence of C004-T-031
- **Answer:** Output is the notice (Recommended)
- **Extracted instructions:** none.

## Round 10 — 2026-12-21

Asked in one round with Q-capgrade-01 (`../20-plan/questions-log.md` round 12).

### Q-ts219cap-01 — Is the 0.35 USD cap of the TS-219-claude-code case acceptable?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C004-T-044 ran TS-219-claude-code at the 0.35 USD session cap of its own case file (`TS-219.eval.mjs:46`); C004-DOD-010 and C004-NFR-104 named 0.50 USD for every session outside the pair. A lower cap only makes the pass harder; the session passed.
- **Options:**
  1. Accept 0.35 (Recommended) — within the 0.50 USD limit of C004-NFR-104, and the pass is the stronger result; the texts read "at most 0.50".
  2. Re-run at 0.50 — one more session, about 0.35 USD, so that every session matches the stated cap exactly.
- **Sources:** implementer report of 2026-12-21 20:00; C004-T-044 report `bb566cca`
- **Answer:** Accept 0.35 (Recommended)
- **Extracted instructions:** none. Applied: C004-DOD-010 and the threshold of C004-NFR-104 read "at most 0.50 USD", a lower cap of the case file standing.

## Round 11 — 2026-12-22

Asked in one round with Q-injcap-01, Q-injexp-01 and Q-ts815-01 (`../20-plan/questions-log.md` round 13).

### Q-injspend-01 — How are the remaining injection runs of C004-T-047 funded?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C004-T-047 spent 4.6521 of its 5 USD and its spend check printed `stop` before INJ-22. The runs still to do are INJ-22 and those of Q-injcap-01 and Q-injexp-01: up to 5 sessions, about 2 to 2.5 USD expected, 7.15 USD at worst under the 0.50 USD headroom per session. C004-DOD-010 and C004-IF-007 §2 rule 2 held every plan task but the pair's to 5 USD.
- **Options:**
  1. Raise T-047 to 7.50 USD (Recommended) — one change of the spend rule and of C004-T-047; the CHG-004 total stays near 50 of the 75 USD at which the conductor asks.
  2. New task, own 5 USD — a separate rerun task keeps the 5 USD rule unchanged, at the cost of one more task file and evidence section.
- **Sources:** implementer report of 2026-12-22 (C004-T-047 blocked, `7dabebe9`); `docs/chg004-evidence.md` C004-T-047 result
- **Answer:** Raise T-047 to 7.50 USD (Recommended)
- **Extracted instructions:** none. Applied: C004-DOD-010 and C004-IF-007 §2 rule 2 give the plan task of the Claude Code injection suite a limit of 7.50 USD.
