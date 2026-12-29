---
artifact: critic-report
change: CHG-004
phase: 00-ideation
reviewed_ids: all
---
# Critic report — CHG-004 00-ideation

Paths without a folder are in `.sdd/004-cost-and-token-efficiency/00-ideation/`. "The baseline" is `docs/chg004-usage/baseline.md`
(lines 1 to 100 and 330 to 500 read, as briefed). `sdd lint 004 --phase 00-ideation` reports 0 errors, 0 warnings.

First review: all of version 0.2.0. Re-review: the changed text of version 0.3.0, set and result in the section "Re-review". The Evidence
fields of CR-1 to CR-9 quote version 0.2.0 with its line numbers; the Status fields quote version 0.3.0.

## Summary
| blocker | major | minor |
|---|---|---|
| 1 | 7 | 1 |

After the re-review of 2026-11-25: nine resolved, none open, no new blocker or major.

## Findings

### CR-1 — Two parts of P-01's recorded request of 2026-11-22 are neither carried nor excluded
- **Severity:** blocker
- **Refs:** C004-DEC-003, C004-DEC-004, C004-OA-003
- **Evidence:** "Plus the consumption of tokens / session limits tell that there are pauses. Might be legitimate but need to dig and also be able to advert to manage expectations versus not using the harness" — `../change.md:37`. The goal that answers it: "before a phase P-01 sees a range of tokens and working time with the number of recorded changes behind it" — `ideation.md:60`. Round 1 offered item (c) as "telling users the likely time and tokens up front" — `questions-log.md:14`. A search of `ideation.md` for "harness", "pause" and "versus" finds nothing; plan limits occur once, without a figure: "plan limits it uses up" — `ideation.md:27`.
- **Why it matters:** (1) The comparison with not using the harness is P-01's own words. It is no goal, no non-goal and no open question, and no round asked P-01 to drop it. The answer decides what the estimate text and the README say and whether a paired measurement is in scope. (2) P-01 asked to dig into pauses from plan limits. The baseline has the answer ("limit 0.0 %", `docs/chg004-usage/baseline.md:12`), but no ideation document reports it, and `ideation.md:27` names plan limits as a harm without evidence.
- **Suggested fix:** Ask P-01 the question Q-compare-01 of the hand-back and record the answer as a goal, a non-goal or a later item. In §2, report the pause result (no gap of the 12 windows is explained by a limit message) and say what that does not show (the weekly limit, sessions outside the windows).
- **Status:** resolved — P-01 answered "1 + 2" (`questions-log.md:174`); carried by G-8 ("a sourced statement and one measured pair (DEC-005)", `ideation.md:79`), DEC-005 item 3 and OQ-10. Pauses: "no gap of the 12 windows is explained by a limit message" with its limits (`ideation.md:31-33`); the figures agree with `docs/chg004-usage/baseline.md:12` and `:443` (76.13 h less 57.37 h waiting = 18.76 h; 16.85 h is 90 % of it).

### CR-2 — Speed is in scope, but no goal measures it and no target covers it
- **Severity:** major
- **Refs:** C004-DEC-004, C004-DEC-003, C004-OA-001
- **Evidence:** "**Scope:** cost and tokens per change, speed, telling the likely time and tokens up front, a proportionate rework path." — `decisions/DEC-004-scope-release-proof.md:16`. "measure of Architect; specialists' working time (22 %) is." — `ideation.md:28`. The only target: "a target relative to the recorded baseline replaces C001-NFR-106 (proposed: at most 80 %, DEC-003)" — `ideation.md:64`.
- **Why it matters:** Item (b) is one of four items P-01 put in scope, and §2 says which measure fits it, but no goal says working time falls, by how much, or that it must not rise. DEC-001 accepts less time saved for more tokens saved: "Working time falls by about 40 min (11 %)" — `options/OA-001-rework-and-review.md:73` — against 66 min (18 %) without the single author (line 70). The spec-writer cannot tell if a time threshold is wanted, and the next change could be slower and still meet G-6.
- **Suggested fix:** Add working time (baseline per profile and phase: OA-003 Facts) to G-6 as a second measure, or state that G-6 covers tokens only and that speed is reported without a target. List the threshold as an open question for 10-spec that P-01 confirms at G2.
- **Status:** resolved — P-01 answered "1 , excluding waiting time for me" (`questions-log.md:186`); G-5 records the working time, G-6 targets it ("working time without waiting for P-01 (proposed: at most 90 %)", `ideation.md:74`), P-01 confirms at G2 (OQ-6); DEC-005 item 1 and §4.2 item 6 exclude the waiting.

### CR-3 — The checks of G-1, G-3, G-7 and G-8 cannot fail, or are missing
- **Severity:** major
- **Refs:** C004-DEC-001, C004-DEC-002, C004-DEC-004
- **Evidence:** "Each goal names how it is checked" — `ideation.md:50`. G-1: "replay on the reports of CHG-005 to CHG-007 loses no blocker or major that the rounds kept found" — `ideation.md:53`. G-3: "the number of `sdd` calls per phase in the next change." — `ideation.md:59`. G-7: "blockers and majors found after a gate in the next changes are counted." — `ideation.md:66`. G-8: "the next release carries CHG-004, CHG-006 and CHG-007 with their release notes (DEC-004)." — `ideation.md:67`, with no check.
- **Why it matters:** G-1 compares with the findings of the rounds that are kept, which a replay cannot lose; OA-001 compares with the rounds that are dropped ("both rounds they drop had none", `options/OA-001-rework-and-review.md:90`). G-3 and G-7 count something without a baseline or a pass line, so "quality kept" (G-7), the guard for every lever, is not decidable. DEC-004 says "with numeric targets from the baseline" — `decisions/DEC-004-scope-release-proof.md:18`.
- **Suggested fix:** G-1: the replay finds no blocker or major in a round the new rules would drop, and no finding a scoped review could not see. G-3: name the baseline (1,258 subagent calls in the 12 windows, per window in table 6) and the direction or number. G-7: name the baseline count of the last changes and the pass line, or state that it is reported only. G-8: name the check (for example the release notes and the evidence OQ-5 settles).
- **Status:** resolved — all four can fail now: G-1 "finds no blocker or major in a round that the new rules would" drop (`ideation.md:61-62`); G-3 "lower than the baseline" with 1,258 calls (`ideation.md:67-68`); G-7 "the next full and lite changes may not exceed it; the pass line is set in the spec (OQ-11)" (`ideation.md:78`); the release goal, now G-9, checks the notes of three changes and the evidence of OQ-5 (`ideation.md:81-82`).

### CR-4 — DEC-001 and DEC-002 state as decided what OQ-7 and OQ-3 list as open
- **Severity:** major
- **Refs:** C004-DEC-001, C004-DEC-002, C004-OA-002
- **Evidence:** "one check command that the conductor runs instead of the auditor" — `decisions/DEC-002-context-and-mechanics.md:17`, against "whether it is still dispatched is a spec decision (OQ-3)" — `decisions/DEC-002-context-and-mechanics.md:30`, and "OQ-3: Is the auditor still dispatched, or does the conductor run the check command itself?" — `ideation.md:138`. "at most two per phase; minors are" — `decisions/DEC-001-rework-and-review.md:17`, against "The exact numbers (cap, size of a "small round") are set in the spec." — `decisions/DEC-001-rework-and-review.md:32`, and "OQ-7: The exact cap of rounds" — `ideation.md:142`. The option texts P-01 answered name neither the auditor nor a number: "batched IDs and fewer sdd calls, plus a generated pack of the changed text" — `questions-log.md:92`; "rounds capped and triggered by severity" — `questions-log.md:80`.
- **Why it matters:** Two readers get two answers on whether the auditor leaves the process and whether the cap is fixed at two. DEC-002 adds a role change that P-01's question did not show. "At most two" also leaves open if it counts re-reviews (the wording of OA-001 B) or all critiques of a phase.
- **Suggested fix:** Mark both as proposals of the analysis ("proposed: at most two re-reviews after the first critique, set in the spec, OQ-7"; "proposed: the conductor runs it, OQ-3") and let P-01 confirm at G2; give OQ-3 P-01's confirmation as OQ-7 has it.
- **Status:** resolved — "proposed, not decided: at most two re-reviews after the first critique of a phase, set in the spec, OQ-7" (`decisions/DEC-001-rework-and-review.md:17`); "(proposed, not decided: the conductor runs it instead of the auditor, OQ-3)" (`decisions/DEC-002-context-and-mechanics.md:17`, also line 30); OQ-3 and OQ-7 name P-01 at G2 (`ideation.md:160`, `:164`).

### CR-5 — The scope boundary leaves out files the decisions must change, and excludes drafts that G-3 changes
- **Severity:** major
- **Refs:** C004-DEC-001, C004-DEC-002, C001-REQ-715
- **Evidence:** In scope: "`interview-protocol` as far as DEC-001 to DEC-003 need them;" — `ideation.md:78` — and "the conductor and critic agents; `commands/revise.md`" — `ideation.md:79`. Out of scope: "the drafts of specialists." — `ideation.md:82`. The rules that batching and "authors lint once at the end" must change stand elsewhere: "one `sdd id next` call per ID." — `plugins/architect/skills/diagramming/SKILL.md:25`; "After writing, run `sdd lint <NNN> --phase <phase>` and fix what it reports in your files." — `plugins/architect/skills/sdd-conventions/SKILL.md:106`; "After writing, run `sdd lint <NNN> --phase 10-spec` and fix the findings in your files; repeat" — `plugins/architect/agents/sdd-spec-writer.md:29`.
- **Why it matters:** With this boundary the spec-writer cannot specify DEC-002 (the author agents and seven further skills hold the `id next` rule), the single author of DEC-001 (a dispatch rule or an agent with several skills, `options/OA-001-rework-and-review.md:97-98`), the auditor change of OQ-3, or the README statement that the risk table promises ("stated in the README", `ideation.md:123`). Batched IDs and one lint at the end act on first drafts too: D144, the dispatch with 139 Bash calls (`options/OA-002-context-and-mechanics.md:27`), ran before the plan's first fix round (D151). So the exclusion of "the drafts of specialists" contradicts G-3 ("specialists get batched IDs", `ideation.md:58`).
- **Suggested fix:** Add the author agents and the auditor, `sdd-conventions`, the skills that state the `id next` or lint rule, the README and the generated host packages. Reword the exclusion to "the number and the content of first drafts (§4.2 item 1)".
- **Status:** resolved — §5 names `sdd-conventions`, each further skill with the rules, "the author agents and the auditor", the README and "the regenerated host packages" (`ideation.md:93-96`); the exclusion is "the number and the content of first drafts (§4.2 item 1) — batched IDs and one lint at the end apply to them" (`ideation.md:98`).

### CR-6 — C001-NFR-106 is not in the living specs, and the survey names no living requirement
- **Severity:** major
- **Refs:** C001-NFR-106, C004-DEC-003, C001-REQ-714
- **Evidence:** "C001-NFR-106 (living and archived)" — `ideation.md:152`. "The spec fixes one unit (input + cache creation + output, cache reads apart) and MODIFIES C001-NFR-106." — `decisions/DEC-003-expectations-and-targets.md:29`. A search for "NFR-106" in `.sdd/_living/` finds nothing; the definition is only `.sdd/_archive/001-architect-agent-suite/10-spec/30-nfr/nfr.md:88`. The delta rule reads requirements only: `if (n.type !== "REQ" || n.form !== "heading") continue;` — `src/lint/rules/delta-001.ts:20`, and a cited ID must be in `_living/`. A search of `evidence/baseline-survey.md` for "C001-REQ" and "_living" finds nothing.
- **Why it matters:** The delta that G-6 and DEC-003 rest on cannot be written as stated, and the statement about the living specs is wrong. For a brownfield change the spec-writer also has no list of the living requirements the decisions touch; at least C001-REQ-714, C001-REQ-715, C001-REQ-812 and C001-REQ-813 describe the review set of a revision, the auditor's commands and the revise path.
- **Suggested fix:** Correct §12 and DEC-003 (the limit exists only in the archive of CHG-001) and extend OQ-6 with how the archived limit is replaced. Add one line to §6 or §11: the cartographer lists the living requirements affected by DEC-001 to DEC-003 at the start of 10-spec.
- **Status:** resolved — "so it cannot be a MODIFIED delta: the spec states" a new NFR and names the replaced one (`decisions/DEC-003-expectations-and-targets.md:29-30`); "archived only" (`ideation.md:177`); OQ-6 asks how the limit is replaced and where it is cited (`ideation.md:163`); the list of living requirements is in §6 and OQ-12 (`ideation.md:107`, `:169`). `.sdd/_living/` still holds no "NFR-106".

### CR-7 — The assumption that cache reads are cheap is contradicted by the cited prices
- **Severity:** major
- **Refs:** C004-DEC-003, C004-R-001, C004-OA-003
- **Evidence:** "the counted total is a fair measure of cost; cache reads (15 times the total) are cheap and stay apart" — `ideation.md:131`. "Writes cost 1.25x (5 min) or 2x (1 h) base input; reads cost 0.1x base, and 0.05x on Opus 5.5 and Sonnet 5.5" — `research/R-001-token-and-speed-levers.md:23`. Token counts: the row "All windows", both — `docs/chg004-usage/baseline.md:58`.
- **Why it matters:** At these prices the reads of the 12 windows weigh 666,952,998 × 0.05 = 33.3 M input units, all cache creation 31,375,157 × 1.25 + 3,922,473 × 2 = 47.1 M. So the part left out of the unit weighs 71 % of what the largest part of the unit (81.7 % of the total) weighs. A lever that cuts requests, as batching does, lowers reads, and the target would not show it. OA-002 uses price weights to reject E but not for the unit. The row is written as an assumption although the data to test it is in the inputs.
- **Suggested fix:** State the computed weight in the assumption, and either show cache reads beside the total at each gate and in the range, or give the spec an open question: one token unit, or a price-weighted second figure. How plan usage counts reads stays unknown; say so.
- **Status:** resolved — P-01 answered "Total, reads beside it (Recommended)" (`questions-log.md:198`); the row states "about 33 M input units at list prices against 47 M for all cache creation" and "how plan usage counts reads is unknown" (`ideation.md:151`); G-4, G-5 and DEC-005 item 2 show the reads.

### CR-8 — Nothing says which requests belong to a phase, though G-4, G-5 and G-6 need it
- **Severity:** major
- **Refs:** C004-DEC-003, C004-OA-003
- **Evidence:** "where the workspace opted in, each gate records the measured total of its phase, read locally (DEC-003)." — `ideation.md:62`. "first/later marks and window starts are guesses, listed there" — `ideation.md:93`. The windows were defined from gate commits and the first user command of a phase (`evidence/measurement-brief.md:31-32`). Session S10 holds the ideation of CHG-006 and CHG-007 and the spec and plan of CHG-006 (`docs/chg004-usage/baseline.md:32-46`), and "**Conductor sessions outside every window**" holds 831,454 main and 407,908 subagent tokens (`docs/chg004-usage/baseline.md:91-99`).
- **Why it matters:** A shipped verb has no one to set windows. Sessions hold several changes, 1,239,362 tokens (2.9 % of the total) belong to no window, and OA-003 wants value corrections and scope revisions as separate kinds. No goal, risk, assumption or open question covers the rule that assigns requests to a change, a phase or a revision, or what happens where it is unclear. Estimates and the target would then compare unlike totals.
- **Suggested fix:** Add an open question for 10-spec (spec-writer with architect): the rule that assigns requests to change, phase and kind, the treatment of requests that fit none, and that the recorded baseline uses the same rule. Add the risk of wrong assignment to §9.
- **Status:** resolved — "by one written rule, the same for the baseline and later measurements (OQ-8)" (`ideation.md:128`); OQ-8 covers the rule and "the treatment of requests that fit none" (`ideation.md:165`); the risk is in §9 (`ideation.md:141`).

### CR-9 — Minor points (grouped)
- **Severity:** minor
- **Refs:** C004-DEC-003, C004-OA-001, C004-OA-003
- **Evidence:** (a) "90 % of the tokens are spent in specialists, 82 % of them on loading content into contexts." — `ideation.md:24`: 81.7 % is the share of all tokens; for specialists it is 31,375,157 / 38,782,747 = 80.9 %. (b) "took five dispatches, two gates and 882,902 tokens" — `ideation.md:25` (also `decisions/DEC-001-rework-and-review.md:13`, `questions-log.md:78`): that is subagents only; the window total is 941,174 (`docs/chg004-usage/baseline.md:55`). (c) "targets are proposed as reachable (80 %)" — `ideation.md:120`, and "80 % is the low end of the OA-001 and" — `options/OA-003-expectations-and-targets.md:101` — "OA-002 estimate (19 %)" (line 102): 19 % saved leaves 81 %, a miss; without the single author, which DEC-001 makes depend on evals, 2,284,448 / 20,931,084 = 10.9 % plus 4.5 % (OA-002's 6.8 % less a third) leaves about 85 %. (d) "P-01 is told once when the top of the" — `decisions/DEC-003-expectations-and-targets.md:18` — range is passed: no goal, check or design line in `ideation.md` carries it, nor what happens where the opt-in is off. (e) "| Question | Owner | Needed by |" — `ideation.md:135`: no row is marked blocking or deferred; OQ-9 is needed by G1 itself. (f) "status: draft" — `options/OA-001-rework-and-review.md:6` and the other two analyses, while the decisions on them are accepted.
- **Why it matters:** (a) and (b) will be copied into the spec; (c) lets P-01 confirm a number at G2 as the safe end of the range, which it is not; (d) is lost for readers of the goals; (e) and (f) are consistency.
- **Suggested fix:** Correct the two figures, state in §9 that 80 % needs the single author or the middle of the range, add the one-time notice to G-4 or G-5, mark each open question blocking or deferred, and set the status of the analyses.
- **Status:** resolved — (a) `ideation.md:25`; (b) `ideation.md:27` and `decisions/DEC-001-rework-and-review.md:13` (the questions log keeps the text P-01 was shown); (c) `ideation.md:138`; (d) G-4, `ideation.md:70`; (e) column "Blocking", `ideation.md:157`; (f) accepted as draft by the conductor.

## Rubric
| Rubric | Item | Result |
|---|---|---|
| ideation readiness | I1 Problem stated and evidenced | pass (CR-9 a, b resolved) |
| ideation readiness | I2 Goals measurable | pass (CR-2, CR-3 resolved) |
| ideation readiness | I3 Non-goals and scope boundary explicit | pass (CR-1, CR-5 resolved) |
| ideation readiness | I4 Material decisions have a DEC with two or more presented options | pass (round 5: three options each, DEC-005; CR-4 resolved) |
| ideation readiness | I5 Open questions classified, owned | pass (OQ-1 to OQ-12 have owner, phase and blocking mark, none blocking; CR-1, CR-8, CR-9 e resolved) |
| ideation readiness | I6 Key risks and assumptions listed | pass (CR-7, CR-8 resolved) |
| ideation readiness | I7 Brownfield: baseline survey exists and is cited | pass (gap on living requirements owned by OQ-12; CR-6 resolved) |
| ideation readiness | I8 Sources cited for external claims | pass, with one unsourced factor below major (Re-review, point 1) |
| ideation readiness | I9 Answers logged verbatim, with embedded instructions | pass (rounds 1 to 5; round 5 equals the words of the brief and of DEC-005) |
| ideation readiness | I10 Profile confirmed by P-01 | pass (Q-profile-01 "Full (Recommended)") |

## Re-review — 2026-11-25, version 0.3.0
**Set:** C004-DEC-005 (new); the changed lines of C004-DEC-001, C004-DEC-002 and C004-DEC-003; `ideation.md` (whole); round 5 of `questions-log.md`.
Lint of the phase: 0 errors, 0 warnings. Read beyond the brief, to settle figures of the changed text: `docs/chg004-usage/baseline.md` lines 12, 57, 58,
429, 443 (pauses, weights); searches in `options/`, `research/R-001-token-and-speed-levers.md` and `evidence/baseline-survey.md` (figures of DEC-005, output price);
`options/OA-003-expectations-and-targets.md:30-41`; `questions-log.md:141` (what P-01 allowed by the opt-in); a search of `.sdd/_living/` for "NFR-106".

**New blockers or majors:** none.

**Seen and weighed below major** (not findings; for the spec-writer):
1. "40 M for output (baseline; R-001 A)" — `ideation.md:151`: 7,903,434 × 5 = 39.5 M, but R-001 gives no output price, and the "about 28 %" of `questions-log.md:191` needs the same factor and is not in CR-7. No goal, target or decision depends on it.
2. "the measured total of its phase, the cache reads and the working time" — `ideation.md:72` — leaves out the output that `decisions/DEC-005-measures-and-comparison.md:19` shows "at each gate".
3. "totals by token type, role and phase only" — `decisions/DEC-003-expectations-and-targets.md:19-20` and the option P-01 chose (`questions-log.md:141`) — against working time (G-5) and "kind" (`ideation.md:127`). Q-speed-01 covers the working time; the opt-in text of OQ-12 must name both.
4. "the auditor as far as DEC-001 and DEC-002 need them" — `ideation.md:94` — can be read to keep DEC-003 and DEC-005 out of the conductor agent, though "the conductor states a range" (`decisions/DEC-003-expectations-and-targets.md:17`); the phase skills in scope can carry it.
5. OQ-6 settles the record of G-6 only; the checks of G-3 and G-7 are also made on the next changes, after CHG-004 closes.
6. Neither G-8 nor OQ-10 says if the pair measures Architect before or after the levers. The toy chain named as "a first figure" (`decisions/DEC-005-measures-and-comparison.md:30`) has no tokens, and "10 of 16 ended `error_max_budget_usd`" (`evidence/baseline-survey.md:236`).
7. G-1 "no finding of a kept round that a scoped review could not have seen" — `ideation.md:62`: the first critique is kept and not scoped, so kept re-reviews are meant.
8. "80 % of the tokens needs the single author or the middle" — `ideation.md:138` — is the wording I suggested and is loose: with the single author the low end (19 %) still leaves 81 %.

## Why no further findings
- **Re-review, ideation readiness:** every goal G-1 to G-9 has a check with a baseline, a pass line or an owner for it; every changed number was recomputed (80.9 %; 18.8 h, 16.85 h, 90 %; 33 M, 47 M; 2.9 %) and agrees; 11 % and 10 % of DEC-005 agree with `options/OA-001-rework-and-review.md:73` and `options/OA-002-context-and-mechanics.md:117`; DEC-005 and the goals follow the three answers, and the conductor's reading of "1 + 2" is marked as a reading.
- **Answers and decisions (first review):** the twelve rows of §3 and the verbatim words of DEC-001 to DEC-004 match the log entries one by one; non-goals 2 to 6 and "Later" follow from the rejected candidates; OQ-1 and OQ-2 no longer occur in `.sdd/003-opencode-release/`, as §11 says.
- **Numbers recomputed and equal (first review):** 43.2 M and 20.9 M; per-change sums and output columns of OA-003; 45.6 %; 18,571,089; 366 min; the three revision windows 8,315,927 (21.4 %); the replay sums B, C, D of OA-001 (649,264; 2,284,448; 3.24 to 4.19 M); all 15 weighted totals; 1,258 calls, 4.59 h, 19.6 %, 13.1 s; 8.9 M and 16.7 M; undercount 19 to 39 %; working times of OA-003; every Usage cell of the five archived Gate logs reads `unavailable` (243 rows).
- **Not checked:** per-dispatch figures (D110 to D165) in the part of the baseline the brief excludes, the survey and R-001 beyond searches, and whether the CHG-005 and CHG-006 reports give each round's findings in full (a re-review history is present in both).

## Verdict
**go**

- No blocker is open: P-01's answers of round 5 settle CR-1, CR-2 and CR-7, and the text settles the others. No new blocker or major.
- No open question is blocking. P-01 may answer OQ-9 (title) at G1; without an answer the title stays.
- The numbers P-01 sees in G-6 (80 %, 90 %) are proposals; P-01 confirms them at G2 (OQ-6), as well as OQ-3, OQ-7 and OQ-11.
