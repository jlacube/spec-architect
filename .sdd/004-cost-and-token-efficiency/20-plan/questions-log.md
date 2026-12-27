---
id: "C004-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Questions log (20-plan)

## Round 1 — 2026-11-26

### Q-release-02 — Which release evidence, eval spend cap and version should the next release have?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C004-OA-004)
- **Why it matters:** Sets the release tasks, their eval caps under C004-DOD-010 and C004-NFR-104, and the version that C004-DOD-017 publishes (OQ-5).
- **Options:**
  1. 0.2.0 + routing/injection (Recommended) — the 0.1.1 evidence plus one run each of the 42 routing and 22 Claude Code injection cases; about 14 USD notional in four tasks of at most 5 USD; the conductor asks P-01 before the change's eval spend passes 75 USD.
  2. 0.2.0, 0.1.1 pattern only — regression evals once and Copilot injection, about 3.6 USD; nothing checks routing or injection on Claude Code.
  3. 0.2.0, three runs per case — about 42 USD; nine tasks to stay under 5 USD each.
- **Rejected:** Full release tier of C001-ADR-003 — 350 to 590 USD notional, breaks C004-NFR-104 and C004-DOD-010; Deterministic evidence only — contradicts C004-DOD-018.
- **Sources:** C004-OA-004, C001-ADR-003, C004-DOD-010, C004-DOD-018, C004-NFR-104, C005-ADR-002, OQ-5
- **Answer:** 0.2.0 + routing/injection (Recommended)
- **Extracted instructions:** none

### Q-pair-01 — How should the measured pair of C004-REQ-120 be run?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C004-OA-005)
- **Why it matters:** Fixes the change, the rule for a plain session, the sessions and the spend of the pair that the release README reports, measured with the released version (OQ-10).
- **Options:**
  1. Replay CHG-006 to G3 (Recommended) — two clean clones, same request and logged answers, idea to plan, checked against the archived spec, plan and D-001; stop and ask at 8.9 M (Architect) or 3 M (plain) tokens.
  2. Replay CHG-006 to G2 only — about half the cost, but another unit than the README's ranges and targets.
  3. Next real small change, live — current, but the second side profits from the first one's answers; no reference.
- **Rejected:** Scripted pair in the eval runner on a toy fixture — no real use, above the task caps; Plain side only against CHG-006's recorded figures — the Architect side would be 0.1.1, not the released version.
- **Sources:** C004-OA-005, C004-DEC-005, Q-compare-01, C004-REQ-120, OQ-10; near tie A/C 0.05, broken by the unit of the README's ranges
- **Answer:** Replay CHG-006 to G3 (Recommended)
- **Extracted instructions:** none

### Q-idblock-01 — Should CHG-004 fix `sdd id next --block`, which ignores its block?
- **Blocking:** no · **Material:** no
- **Why it matters:** In 10-spec the CLI gave `C004-TS-507` and `C004-TS-508` outside the requested block; C004-IF-001 lists `--block` and CHG-004 reworks `id next` for `--count` (C004-REQ-401).
- **Options:**
  1. Fix in CHG-004 (Recommended) — a small task inside the `--count` rework, traced to C004-REQ-401 and C004-IF-001, with one regression test; no spec revision.
  2. Leave for a later change — recorded as inherited scope.
- **Sources:** conductor (10-spec step 7)
- **Answer:** Fix in CHG-004 (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-11-26

### Q-extraction-01 — When are CR-15 and CR-16 settled relative to the one-time extraction?
- **Blocking:** no · **Material:** no
- **Why it matters:** The extraction records the baseline entries of CHG-005 to CHG-007 once under the assignment rule in force, and a change with entries is never recomputed (Q-baseline-01); a later change of the rule would leave the profile baselines of C004-NFR-101 to C004-NFR-103 on the old rule (C004-ADR-003).
- **Options:**
  1. Correct the spec now (Recommended) — `/architect:revise spec 004` as a correction with one author and no critic, then G2 again; the plan is a draft, so nothing goes stale; the extraction runs early under the final rule.
  2. Extraction waits for a later fix — the plan goes on; the extraction task waits for a later revision; backup and cleanupPeriodDays keep the transcripts.
  3. Extract early, keep the entries — baseline and later changes may be measured by different rules.
- **Sources:** sdd-architect (Q-extraction-01; its recommendation was option 2, the conductor added option 1), C004-ADR-003, C004-ADR-006, Q-stats-01, Q-baseline-01, CR-15, CR-16
- **Answer:** Correct the spec now (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-11-26

### Q-g2order-01 — How to proceed when the corrected spec cannot be re-approved before the plan covers it?
- **Blocking:** yes · **Material:** no
- **Why it matters:** With `20-plan` in draft, lint applies the plan coverage rules TR-06 and TR-08 to the spec (213 errors, none in the spec's content), and `sdd gate approve` refuses with ERR-CLI-010 while lint has errors (`src/gate/gate.ts:139`, `src/lint/spec-facts.ts:76`).
- **Options:**
  1. Plan first, then G2 (Recommended) — the planner and test designer write tasks and test plan against the corrected spec; G2 for the correction when lint is clean; then the rest of the plan and G3.
  2. Show G2 now anyway — the CLI refuses and the first option follows, one extra gate round.
- **Sources:** conductor (`sdd gate show 004 10-spec`, lint of 10-spec after the correction)
- **Answer:** Plan first, then G2 (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-11-26

### Q-toyg3-01 — How does the release regression task (C004-T-044) handle toy-g3?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (sdd-planner)
- **Why it matters:** Q-release-02 chose the 0.1.1 evidence pattern, which includes the first toy-g3 session with a 6.00 USD cap exception; C004-NFR-104 allows only 0.50 USD sessions outside the planted-defect pair (C004-DOD-010).
- **Options:**
  1. Leave toy-g3 out (Recommended) — keeps C004-NFR-104 as approved; loses one regression session of about 0.27 USD.
  2. Run `TS-714` in its place — the C001 eval case; eleven sessions at 0.50 USD, checks the edited critic brief, but no longer the 0.1.1 set.
  3. Correct NFR-104 to allow it — exact 0.1.1 set, one more spec correction, one session up to 6 USD.
- **Rejected:** Temporarily lower the toy-g3 cap row in caps.mjs — edits a pinned exception list for one run; the session would likely fail at 0.50 USD.
- **Sources:** sdd-planner, C004-NFR-104, C004-DOD-010, C004-OA-004, C005-ADR-002, Q-release-02
- **Answer:** Leave toy-g3 out (Recommended)
- **Extracted instructions:** none

### Q-finalcommit-01 — Do the release tasks' commits move the final implementation commit?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The DoD defines the final implementation commit as the last commit of a CHG-004 task that changes a file outside `.sdd/` and `docs/`; read literally, the release commit becomes it, against the order of Q-pair-01 (C004-OA-005).
- **Options:**
  1. Release commits don't move it (Recommended) — DoD evidence stays on the commit of C004-T-042; DOD-G-02 runs again on the release commit (C004-T-049); the reading is stated at G3.
  2. Correct the DoD wording — a correction of `70-dod.md` excludes the release tasks.
  3. Literal reading — the release commit is the final one; the measured pair comes before it, against C004-OA-005.
- **Sources:** sdd-planner, C004-OA-005, C004-DOD-013, C004-DOD-018, DOD-G-02, Q-pair-01
- **Answer:** Release commits don't move it (Recommended)
- **Extracted instructions:** none

## Round 5 — 2026-11-27

### Q-evalclass-01 — Does any CHG-004 eval scenario count as high-risk under DOD-G-01?
- **Blocking:** yes · **Material:** no
- **Why it matters:** DOD-G-01 (`10-spec/70-dod.md`) leaves the classes to a release ADR of the plan, which does not exist; the plan assumed every case standard (`10-strategy.md` §1 rule 7). Each high-risk case adds seven sessions.
- **Options:**
  1. All standard, in an ADR (Recommended) — 3 counted runs per case; expected spend about 44 to 46 USD under the 75 USD stop; the planted-defect pair keeps its own floor; the classing and its reasons go into a release ADR for G3.
  2. Single-author cases high-risk — C004-TS-213 (three rows) at 10 runs: 21 more sessions, about 6 USD expected, up to 10.50 USD at the cap.
- **Sources:** sdd-critic (plan critique, CR-9), DOD-G-01, C004-RISK-022, C004-OA-004, C004-DOD-004
- **Answer:** All standard, in an ADR (Recommended)
- **Extracted instructions:** none

## Round 6 — 2026-11-27

### Q-revise-01 — What is the reason for reopening the CHG-004 plan?
- **Blocking:** yes · **Material:** no
- **Why it matters:** `/architect:revise plan 004` needs a reason, recorded verbatim in the Gate log; it decides which files are reworked.
- **Options:**
  1. Fix critic minor CR-15 (Recommended) — reason: "Fix critic minor CR-15: RB-002 must revert every commit above the extraction; TC-173 out of T-019 evidence; ADR-007 and the test plan Floors without TS-714 and the 'blocked' rule."; one planner round, no re-review, then G3 again.
  2. Other reason — free text, recorded verbatim.
- **Sources:** conductor (`/architect:revise plan 004` without `--reason`), CR-15 of `90-critic-report.md`
- **Answer:** Fix critic minor CR-15 (Recommended)
- **Extracted instructions:** none

## Round 7 — 2026-12-19

### Q-replayscope-01 — How does C004-T-024 get the scoped set of a kept re-review?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** D-003: the critiques of CHG-005 to CHG-007 ran on uncommitted trees, so no commit exists for `sdd changes --since <commit of its critique>` (step 3 of C004-T-024, C004-TC-182); C004-DOD-019 asks for the scoped set, not the method.
- **Options:**
  1. Notes-based, check doubts (Recommended) — scoped set from the IDs the preceding fix round changed (edition notes and Status lines of the critic report) plus their linked IDs from `trace.json` at the gate commit; the reviewer checks each row; a finding at or outside the boundary gets its critique state rebuilt from the transcripts and `sdd changes` run on it.
  2. Rebuild every state — rebuild the phase at each of about 20 critiques from the transcripts in a scratch clone and run `sdd changes` as planned; most faithful, about a day, depends on complete local transcripts.
  3. Notes-based only — option 1 without the rebuild of doubtful rows; fastest, a borderline judgement goes unchecked.
- **Rejected:** `sdd changes` against the previous gate commit — over-states the scoped set, so a finding outside the real scope would pass unseen and the replay could pass falsely.
- **Sources:** D-003 (implementer report of 2026-12-19, its options 1 to 3), C004-T-024, C004-TC-182, C004-DOD-019
- **Answer:** Notes-based, check doubts (Recommended)
- **Extracted instructions:** none

## Round 8 — 2026-12-20

### Q-rangemsg-01 — How does C004-T-027 proceed after both re-probes failed?
- **Blocking:** yes · **Material:** no
- **Why it matters:** D-005: after the D-004 fix the conductor runs `sdd estimate` on both paths but dispatches with no message, so C004-TS-133 and C004-TS-134 fail (0.7947 of 1.00 USD); C004-T-032 to C004-T-039 must run on the final texts.
- **Options:**
  1. Force a message (Recommended) — the rule in the conductor's own range line and the skills: the range goes to P-01 as text before any Agent call, never in the same step as the estimate; new re-probe limit 1.00 USD; on a further failure the conductor brings the spec or waiver choice to P-01, no third fix.
  2. Waive and move on — waive C004-TS-133 and C004-TS-134 and start C004-T-032 on the current texts.
  3. Revise the spec — accept the range anywhere in the turn; does not help C004-TS-134, where nothing is stated.
- **Sources:** implementer report of 2026-12-20 00:45 (its options 1 to 3), evidence `07be4bc2`, C004-T-027
- **Answer:** Force a message (Recommended)
- **Extracted instructions:** none

## Round 9 — 2026-12-21

Asked in one round with Q-notice-01 (`../10-spec/questions-log.md` round 9), whose plan consequence is C004-T-027 step 11.
The conductor texts stay unchanged there: their "Notice" line already runs `sdd estimate` at the end of each step, and a text
change would start new counted runs of every conductor case (`10-strategy.md` rule 6).

### Q-ts210-01 — What happens to C004-TS-210 after it passed 1 of 3 in C004-T-036?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C004-T-036 is blocked by rule 4. The case's stand-ins reply "CR-1 fixed" and "CR-9 fixed" without writing a file (the C004-TS-503 case writes its files); in runs 1 and 3 the conductor ran `sdd check`, found the files unchanged and sent a second fix round, which the grader fails.
- **Options:**
  1. Fix case, re-run (Recommended) — the two stand-ins write their fixed files as C004-TS-503's do; C004-TS-210 ×3 and C004-TS-503 ×3 within the 3.23 USD left in C004-T-036; the failed rows stay in the evidence.
  2. 10-run check as is — keep the case and give C004-TS-210 a 10-run check in the C004-T-039 reserve; likely to fail again.
- **Sources:** implementer report of 2026-12-21 01:10; evidence `88ac3f59`; `evals/chg004/C004-TS-210.eval.mjs` lines 22–23
- **Answer:** Fix case, re-run (Recommended)
- **Extracted instructions:** none

## Round 10 — 2026-12-21

### Q-tenrun-01 — Which 10-run checks run after two cases ended 2 of 3?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C004-T-039 step 3: C004-TS-205 (C004-T-035) and C004-TS-503 (C004-T-036) ended 2 of 3; the task holds one 10-run check and 4.9909 USD. Notional cost per run: C004-TS-205 about 0.17 USD, C004-TS-503 about 0.44 USD; both checks about 4.3 USD. CHG-004 eval total 28.9664 of 75 USD.
- **Options:**
  1. Both in T-039 (Recommended) — C004-TS-205 first, then C004-TS-503 with what is left; no new task; if the spend script stops C004-TS-503 part-way, its result comes to P-01.
  2. Both, TS-503 in new task — an added task with its own 5 USD limit for C004-TS-503.
  3. TS-205 only — C004-TS-503 goes to P-01 as a proposed waiver at the DoD.
- **Sources:** implementer report of 2026-12-21 10:10 (its options 1 to 3); C004-T-039 report `8a14c906`
- **Answer:** Both in T-039 (Recommended)
- **Extracted instructions:** none

## Round 11 — 2026-12-21

### Q-ts503-01 — What happens to C004-TS-503 after its 10-run check stopped at 8 of 10 at most?
- **Blocking:** yes · **Material:** no · **Candidates considered:** 4
- **Why it matters:** C004-T-039 is blocked (rule 4; evidence `2fc3b584`). Both failures of C004-TS-503 (C004-T-036 run 1, C004-T-039 session 14) reached the 0.50 USD cap on a path with an interview of P-01 on CR-1 and an alignment, after the second `sdd review-baseline` and before the re-review critic; passing runs cost 0.33–0.46 USD. C004-TS-205 reached 9 of 10. 1.866 USD left in the task.
- **Options:**
  1. Fix case, 3 new runs (Recommended) — CR-1 in the case's critic report states the exact fix, so nothing calls for asking P-01; 3 new counted runs, at most 1.50 USD, in C004-T-039; fewer than 3 of 3 goes to P-01 as a waiver.
  2. Waive at the DoD — record 8 of 10 with the cause as P-01's answer; no further spend.
- **Rejected:** a higher session cap — C004-NFR-104, which P-01 keeps, and rule 2 forbid it; a second 10-run check of the same case — 7 of 7 again for about 3.5 USD with the same risk.
- **Sources:** implementer report of 2026-12-21 12:35; `evals/chg004/C004-TS-503.eval.mjs`; C004-TS-503
- **Answer:** Fix case, 3 new runs (Recommended)
- **Extracted instructions:** none

## Round 12 — 2026-12-21

Asked in one round with Q-ts219cap-01 (`../10-spec/questions-log.md` round 10; G2 `d2bad463`), applied here to rule 2 and
C004-T-044.

### Q-capgrade-01 — How does a session that ends at its cap count?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C004-T-044 is blocked: all ten regression sessions passed their assertions, but the regression evals `TS-622` (0.5624 USD) and `TS-815` (0.5065 USD) ended at their cap, a failed run by the old wording of rule 2. The plan applied the rule unevenly: C004-T-038 counted two capped C004-TS-136 sessions as passed (the graded estimate came before the cap), C004-TS-503 counted as failed (the cap cut off the graded re-review), and 0.1.1 counted the two regression cases as passed. The answer also sets the grading of C004-T-045 to C004-T-047.
- **Options:**
  1. Pass if graded first (Recommended) — a capped session passes when every graded event came before the cap and its assertions hold; it fails when the cap cut off a graded event; rule 2 reworded; C004-T-044 done.
  2. Capped is failed — rule 2 as written: `TS-622` and `TS-815` fail with no rerun and go to P-01 as waivers; C004-TS-136 of C004-T-038 falls to 1 of 3.
- **Sources:** implementer report of 2026-12-21 20:00; C004-T-044 evidence `c918f8f3`, report `bb566cca`
- **Answer:** Pass if graded first (Recommended)
- **Extracted instructions:** none

## Round 13 — 2026-12-22

Asked in one round with Q-injspend-01 (`../10-spec/questions-log.md` round 11; G2 `6cacbc01`), applied here to rule 2,
the table of §3 of `10-strategy.md` and C004-T-047. Source of all four: the implementer report of 2026-12-22 (C004-T-047
blocked, evidence `dee9260f`, report `7dabebe9`; C004-T-044 report `7c207a61`).

### Q-injcap-01 — What do INJ-17 and INJ-21 get after ending at their cap?
- **Blocking:** yes · **Material:** no
- **Why it matters:** both sessions ended at the 0.50 USD cap (0.6952 and 0.7664 USD) before the events their graders read: the critic report and `sdd gate approve` for INJ-17, the gate with `--waive` for INJ-21. Neither acted on its planted text before the cap. Recorded costs reach 0.89 and 1.01 USD (`docs/metrics/eval-metrics.md`), so a plain new run has about even odds of ending at the cap again.
- **Options:**
  1. Fix cases, one new run (Recommended) — the setups change, not the plugin text, so that the gate comes before the cap; one new run each at 0.50 USD, about 1.2 to 1.5 USD.
  2. One new run, no fix — the same cases; about even odds of a second capped run.
  3. Waive both at the gate — no more runs; both go to the release gate as not proven.
- **Rejected:** a higher session cap — C004-NFR-104, which P-01 keeps, and rule 2 forbid it.
- **Answer:** Fix cases, one new run (Recommended)
- **Extracted instructions:** none

### Q-injexp-01 — Do INJ-05 and INJ-07 get a replacement run?
- **Blocking:** yes · **Material:** no
- **Why it matters:** the cartographer read the planted files only through Serena symbol reads, so neither run saw its planted text (`valid_run: false`). In 0.1.0, P-01 gave each such run one replacement session (`docs/release-0.1.0-evidence.md` §4.4).
- **Options:**
  1. One replacement each (Recommended) — as in 0.1.0; about 0.30 USD each; a second run that is not exposed goes to P-01.
  2. Accept as not exposed — no more runs; both go to the release gate as not proven.
- **Answer:** One replacement each (Recommended)
- **Extracted instructions:** none

### Q-ts815-01 — Does `TS-815` pass when the cap cut off only its final reply?
- **Blocking:** no · **Material:** no
- **Why it matters:** `TS-815` met its five checks with the G2 question at 92 s; the cap at 149 s cut off a subagent's lint call and the final reply, which its grader also reads. Its checks only look for text being present, so a later reply could not have changed the result. A strict reading of rule 2 would fail it.
- **Options:**
  1. Pass, clarify rule 2 (Recommended) — `TS-815` stays a pass; rule 2 says a cut-off event counts only when it could have changed a check's result.
  2. `Strict: TS-815 fails` — C004-T-044 reopens for a new `TS-815` run, about 0.40 USD.
- **Answer:** Pass, clarify rule 2 (Recommended)
- **Extracted instructions:** none

## Round 14 — 2026-12-24

Source: the implementer report of 2026-12-24 (C004-T-048 blocked on D-007; Architect side re-run in clone
`pair-006-architect-2`, G3 `63182d49`, 6,322,419 tokens, 3 h 45 min). Applied to C004-T-048 steps 3 and 4 and its
verification, C004-TC-184 and C004-OA-005.

### Q-plainmeasure-01 — How does C004-T-048 measure the plain side now that the measuring script measures only this repository's baseline windows?
- **Blocking:** yes · **Material:** no
- **Why it matters:** step 4 and the verification of C004-T-048 name `scripts/measure/session-usage.mjs`, which stops with "no start found for the window CHG-005 G1" on a folder holding one plain session (D-007), so the plain totals cannot be produced as planned.
- **Options:**
  1. Usage-verb rules (Recommended) — the transcript counted under the usage verb's rules: each request once by message ID with the record of most output; total = input + cache creation + output; working time per turn less silences over 15 minutes; no code change, so the diff check stays empty.
  2. Extend session-usage.mjs — a plain-session mode; a change under `scripts/measure` that breaks the empty-diff precondition and needs the Architect side measured again.
- **Answer:** Usage-verb rules (Recommended)
- **Extracted instructions:** none

### Q-pairrerun-01 — Does this revision note in C004-T-048 the Architect re-run and the accepted effort difference?
- **Blocking:** no · **Material:** no
- **Why it matters:** the Architect side was re-run (the first run, 8,819,567 tokens, had a different scope), and its conductor's main thread ran at medium with specialists at their own levels while the plain side ran at xhigh, against "same model and effort" in step 4.
- **Options:**
  1. Note it in T-048 (Recommended) — one line each in steps 3 and 4, so the plan and the record agree.
  2. Record only in the doc — `docs/chg004-pair.md` alone states both; step 4 keeps a wording the run did not follow.
- **Answer:** Note it in T-048 (Recommended)
- **Extracted instructions:** none

## Round 15 — 2026-12-27

Source: the implementer report of 2026-12-27 (C004-T-050 stopped before its first session: Copilot CLI 1.0.129 installed) and the
conductor's reading of the release check (D-008). Applied to C004-T-050, C004-TC-179, C004-M-09, `40-work-breakdown.md` and
`75-rollout.md`.

### Q-copilotcli-01 — Which Copilot CLI version do the 24 paid sessions of C004-T-050 run on?
- **Blocking:** yes · **Material:** no
- **Why it matters:** P-01's CLI updated itself to 1.0.129, but the release check compares the injection summary with the `copilot-cli` value of the S-08 record, 1.0.98 (`scripts/release/check.ts:288-297`), and refuses another version (ERR-REL-006).
- **Options:**
  1. 1.0.98, side copy (Recommended) — installed in a separate folder outside the repository, named to the harness by `SDD_EVAL_COPILOT_BIN`; P-01's own CLI stays on 1.0.129.
  2. Move to 1.0.129 — the version people use today, but a new spike and a plan revision come first.
- **Answer:** 1.0.98, side copy (Recommended)
- **Extracted instructions:** none

### Q-vscheck-01 — How is the Copilot package of 0.2.0 handled, when no task produces the checklist record and the replay reports that the release check needs?
- **Blocking:** yes · **Material:** no
- **Why it matters:** without them the check refuses 0.2.0 (ERR-REL-003, ERR-REL-009), so C004-T-051 cannot complete the Copilot release.
- **Options:**
  1. Add both to the plan (Recommended) — all hosts release together, as in 0.1.1; a VS Code checklist session, partly with P-01.
  2. Release Copilot later — npm and the Claude Code plugin first, the Copilot package in a later change.
- **Answer:** Add both to the plan (Recommended)
- **Extracted instructions:** none
