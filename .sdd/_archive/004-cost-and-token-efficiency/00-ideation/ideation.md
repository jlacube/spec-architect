---
id: "CHG-004"
artifact: ideation
change: "CHG-004"
phase: 00-ideation
status: draft
version: 0.3.0
created: "2026-11-10"
---
# Cost and token efficiency — ideation

## 1. Document control
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-11-10 | conductor | Scaffold |
| 0.2.0 | 2026-11-25 | conductor, with sdd-researcher, sdd-cartographer, sdd-options-analyst; usage baseline by the implementation session | First draft after interview rounds 1 to 4 |
| 0.3.0 | 2026-11-25 | conductor | Readiness review CR-1 to CR-9 addressed; round 5 (comparison, speed, unit), DEC-005 |

Change CHG-004 · profile full (P-01, Q-profile-01) · kind brownfield · status draft · approver P-01 (Jerome LACUBE). "The baseline" means
`docs/chg004-usage/baseline.md` (2026-11-25), "the survey" `evidence/baseline-survey.md`. "Total" is input + cache creation + output; cache reads stand apart.

## 2. Problem statement
Taking a change from idea to approved plan with Architect is dear and feels slow (P-01, 2026-11-22: actions "feel a bit slow", `change.md`). The planning
windows of CHG-005, CHG-006 and CHG-007 took 43.2 million tokens; the one full change, CHG-007, 20.9 million, against the limit of 3 million that C001-NFR-106 sets.
90 % of the tokens are spent in specialists, 80.9 % of theirs on loading content into contexts. In CHG-007, 45.6 % of the specialists' spec and plan tokens came after the
first critique (OA-001), and one value corrected in three places took five dispatches, two gates and 882,902 specialist tokens (941,174 in the window). Nothing tells a user
beforehand what a phase will likely cost, and every Usage cell of the Gate log reads `unavailable` although `sdd gate approve --usage` exists (survey, E-54 to E-56). Affected:
P-01, who pays in tokens and time, and every adopter, who meets the cost without warning. Waiting for P-01 is 75 % of the elapsed time of the baseline and includes
nights, so it is no measure of Architect; working time without it is.

**Pauses for plan limits** (P-01 asked to dig, `change.md`): no gap of the 12 windows is explained by a limit message (baseline: limit 0.0 %, unexplained 0.0 %). This does not
show the weekly limit, sessions outside the windows, or usage spread over several sessions. Of the 18.8 hours that were not spent waiting for P-01, 16.85 hours (90 %) were specialists working alone
(table 5), so dispatches, not limit pauses, explain the waiting that Architect causes in these windows.

## 3. Q&A decision record
Full entries, options, rejected candidates and verbatim answers: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| Q-scope-01 | Which collected items are covered? | a to d (Recommended) (round 1) |
| Q-outcome-01 | What must CHG-004 deliver? | Measure, then fix (Recommended) (round 1) |
| Q-data-01 | Which data may the analysis use? | Records + transcripts (Recommended) (round 1) |
| Q-profile-01 | Profile of CHG-004 | Full (Recommended) (round 1) |
| Q-measure-01 | Who totals the transcripts? | Implementation session (Recommended) (round 2) |
| Q-rework-01 | Review rounds and correction path | Bounded + one author (Recommended) (round 3) |
| Q-context-01 | Inputs of specialists and use of the CLI | Batching + input pack (Recommended) (round 3) |
| Q-targets-01 | Estimates, actuals, the limit of C001-NFR-106 | Ranges + relative target (Recommended) (round 3) |
| Q-ambition-01 | Also cut the first drafts? | Incremental now (Recommended) (round 3) |
| Q-release-01 | Which change makes the next release? | CHG-004 (Recommended) (round 4) |
| Q-usage-01 | Reading of session transcripts | Opt-in per workspace (Recommended) (round 4) |
| Q-proof-01 | Proof | Replay, evals, next change (Recommended) (round 4) |
| Q-compare-01 | Comparison with working without Architect | 1 + 2 (round 5: the sourced statement and one measured pair) |
| Q-speed-01 | Speed measure and target | 1 , excluding waiting time for me (round 5: measured, with a target) |
| Q-unit-01 | Unit of the target | Total, reads beside it (Recommended) (round 5) |

## 4. Goals and non-goals
### 4.1 Goals
Each goal names how it is checked; the spec turns these into acceptance scenarios. The savings are estimates of OA-001 and OA-002 (a replay of one full change).

1. **G-1 Bounded rework:** review rounds are capped and triggered by severity, a re-review covers the changed and linked text only, findings are handled once per
   round, and small or late rounds have one author (DEC-001). Check: the replay of the CHG-005 to CHG-007 reports finds no blocker or major in a round that the new rules would
   drop, and no finding of a kept round that a scoped review could not have seen; text and CLI tests; critic evals with planted defects, scoped brief against whole phase.
2. **G-2 Proportionate corrections:** a value or wording correction after a Revise or at a gate takes one author, a search for the old value, lint, trace and the diff at the
   gate, without a critic, and what it re-opens downstream is shown (DEC-001). Check: the one-value correction of CHG-007 replayed; scenarios of the path and of its limits (an
   ID added or removed, new behaviour, a value not given by P-01: the full path).
3. **G-3 Fewer and scoped reads:** specialists get batched IDs, one check command replaces repeated `sdd` calls, authors lint once at the end, and fix, alignment and re-review
   briefs carry a generated input pack (DEC-002). Check: CLI tests; one eval pair, pack against whole phase; `sdd` calls of specialists per window lower than the baseline
   (1,258 in the 12 windows, per window in table 6), with the number set in the spec.
4. **G-4 Known cost beforehand:** before a phase P-01 sees a range of tokens (total, with cache reads and output beside it) and of working time, with the number of recorded changes
   behind it; P-01 is told once when the top of the range is passed; where the opt-in of G-5 is off, the notice is not given (DEC-003, DEC-005). Check: text tests and
   scenarios with none, few and several recorded changes; the estimate stands beside the actual at each gate.
5. **G-5 Recorded cost:** where the workspace opted in, each gate records the measured total of its phase, the cache reads and the working time, read locally (DEC-003,
   DEC-005). Check: CLI tests on sample transcripts; `sdd gate show` and the Gate log hold the figures; nothing but totals is written.
6. **G-6 Reachable targets:** relative to the recorded baseline, tokens (proposed: at most 80 %) and working time without waiting for P-01 (proposed: at most 90 %) replace
   C001-NFR-106 (DEC-003, DEC-005). Check: the next full and the next lite change are measured against them; the spec sets the numbers and the record, since CHG-004 itself cannot
   show them (OQ-6).
7. **G-7 Quality kept:** specs and plans do not get worse. Check: the planted-defect evals above; the blockers and majors found after a gate (defects and revisions) of CHG-005 to
   CHG-007 are counted as the baseline, and the next full and lite changes may not exceed it; the pass line is set in the spec (OQ-11).
8. **G-8 Comparison:** the estimate text and the README say what planning with Architect costs against a plain session: a sourced statement and one measured pair (DEC-005). Check:
   the statement cites its sources and their limits; the pair's record gives both totals, working times and what differs in the results.
9. **G-9 Release:** the next release carries CHG-004, CHG-006 and CHG-007 (DEC-004). Check: the release notes contain the notes of all three, and the release evidence that OQ-5
   settles is met.

### 4.2 Non-goals
1. Cutting the first drafts: fewer authoring roles, smaller artifacts or cheaper models (Q-ambition-01); decided after the next real change is measured.
2. The cfg-bare toy run, the cfg-bare part of C001-NFR-304 and the untimed documentation walkthroughs (Q-scope-01); they stay open, outside this change.
3. A hard token budget that stops a phase (OA-003 D); a formula that predicts tokens from requirement counts (OA-003 E).
4. Resuming specialists with a longer cache and lower effort for fixes (OA-002 D, E); both may be measured later.
5. Changing who decides: every gate stays P-01's, and lint and trace stay complete.
6. A token or time limit on P-01's answers; waiting for P-01 is not a target and never counts as working time.

## 5. Scope boundary
- **In scope:** the skills `gate-protocol`, `phase-ideation`, `phase-spec`, `phase-plan`, `critique-rubrics`, `interview-protocol`, `sdd-conventions` and each further
  skill that states the one-ID-per-call or lint rule; the conductor, the critic, the author agents and the auditor as far as DEC-001 and DEC-002 need them;
  `commands/revise.md`; new or extended `sdd` verbs (changed IDs since an approval or commit, the input pack, batched `id next`, one check command, usage totals, estimates); the gate
  text and Gate log usage; the constitution template (opt-in); the README (cost, opt-in, comparison); the rebuilt bundle and the regenerated host packages; the tests and evals that pin
  these texts; the CHG-004 measuring script as the base of the usage verb; the measured pair of G-8; the release of CHG-004, CHG-006 and CHG-007.
- **Out of scope:** §4.2; `sdd-implement`; the implementation session's own cost; the number and the content of first drafts (§4.2 item 1) — batched IDs and one lint at the end apply to them.
- **Later:** structural cuts of the first drafts; the deferred measurements of §4.2 item 2; effort by kind of dispatch.
- **Hand-over to implementation:** at G3, through `20-plan/handoff.md`.
- The scaffolded `10-spec` and `20-plan` files came from the upgrade to full (2026-11-25) and hold placeholders only; the later phases replace them.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| [R-001](research/R-001-token-and-speed-levers.md) | Documented ways to cut tokens and waiting in Claude Code and the API; how other tools bound review rounds and tell the cost | high for Claude Code and the API; medium to low for other tools: none documents a diff-scoped re-review, and no tool forecasts a run; no figure for resuming against a fresh start |
| [Baseline survey](evidence/baseline-survey.md) | Which rules cause dispatches and rereads, committed measurements, sizes, what the CLI offers, blast radius | high for code reads; sizes in lines, not characters; it lists no living requirement (first task of 10-spec, OQ-12) |
| [Dispatches of CHG-007](evidence/conductor-dispatches-chg007.md) | What the conductor's session reported | medium: notices undercount by 19 to 39 % (OA-003) |
| [Measurement brief](evidence/measurement-brief.md) and `docs/chg004-usage/baseline.md` | Tokens, reads and time per window, dispatch and role, from the session transcripts | high: sums reconcile, three dispatches recounted; first/later marks and window starts are guesses, listed there; 1,239,362 tokens (2.9 %) lie in no window |

## 7. Options and decisions index
| OA / DEC | Decision | Outcome |
|---|---|---|
| [OA-001](options/OA-001-rework-and-review.md) → [DEC-001](decisions/DEC-001-rework-and-review.md) | Rework and review | Bounded rounds, scoped re-review, correction path, one author for small rounds (3.75; near tie 3.65 without the one author) |
| [OA-002](options/OA-002-context-and-mechanics.md) → [DEC-002](decisions/DEC-002-context-and-mechanics.md) | Context and mechanics | CLI batching plus scoped input pack (3.55; scored below batching alone, 3.70, needed by DEC-001) |
| [OA-003](options/OA-003-expectations-and-targets.md) → [DEC-003](decisions/DEC-003-expectations-and-targets.md) | Expectations and targets | Ranges, measured actuals by opt-in, relative target instead of C001-NFR-106 |
| [DEC-004](decisions/DEC-004-scope-release-proof.md) | Scope, ambition, release, proof | a to d; incremental now; CHG-004 releases; replay, evals, next change |
| [DEC-005](decisions/DEC-005-measures-and-comparison.md) | Speed, unit, comparison | working time with a target; total with cache reads beside it; statement and one measured pair |

## 8. Design direction
- **Review policy:** the phase skills and the gate protocol state a round budget: first critique of the whole phase; a re-review only after a blocker or major was fixed, with the
  findings, the changed text and the linked IDs in its brief; minors fixed once or listed at the gate. Findings and answers are batched per round; the first fix round keeps its
  owners, later and small rounds have one author who may edit all files of the phase.
- **Correction path:** a new way through `/architect:revise` (or a gate's Revise) for corrections that add and remove nothing and change no behaviour; the conductor decides by
  criteria the CLI can check where possible (no ID added or removed, hash difference limited to named places), shows the diff and the old value's remaining places, and then the gate.
- **CLI:** verbs that replace model reading: changed IDs since an approval or commit, with their linked IDs; a pack of those texts for a brief; batched ID allocation; one check
  command; totals of local transcripts by type, role, phase and kind (opt-in); the range for a phase from recorded changes.
- **Assignment rule:** a request belongs to a change, phase and kind (first approval, correction, scope revision) by one written rule, the same for the baseline and later measurements (OQ-8).
- **Order of building:** CLI verbs and the batching first, then bounded rounds and the scoped re-review, the correction path, the estimates and usage, and last the single author, if
  the replay and the evals pass (OA-001). The plan follows the demo form of CHG-007 (each milestone shows a result).
- **Measure as you go:** after each lever the replay and the evals say whether it stays; the next real change after the release is the real test.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| A capped or scoped review misses a blocker that a full re-review would have found | medium | high | severity trigger keeps re-reviews after blockers and majors; replay on three changes; planted-defect evals; G-7 |
| A generated input pack leaves out a file an author needs | medium | medium | any agent may open any file; pack against whole phase is tested before it is relied on |
| The savings are smaller than estimated (one full change replayed, assumed shares) | high | medium | 80 % of the tokens needs the single author or the middle of the 19 to 29 % range: without the single author about 85 % is left (CR-9); the numbers are set in the spec and reviewed after the next changes; nothing is promised to users before it is measured |
| The correction path is used for changes that are not corrections | medium | high | criteria the CLI can check; anything outside them takes the full path; the diff is shown at the gate |
| A single author breaks another role's conventions (untested) | medium | medium | built last, only after replay and evals; dropping it leaves candidate C |
| Tokens are assigned to the wrong change, phase or kind | medium | medium | one written rule (OQ-8), the same for the baseline; requests that fit none are shown apart |
| Reading transcripts offends or surprises an adopter | low | high | opt-in per workspace, totals only, local, stated in the README |
| The measured pair is misread as a general ratio | medium | medium | one example, with the differences of the results stated; the README says so |
| The evals cost more than the caps (a critic session is long) | medium | medium | small planted fixtures; the caps of 0.50 USD per run and 5 USD per task; P-01 is asked before more (OQ-5) |
| The change spends as much as it saves in its first months | medium | low | the conductor keeps this change's own dispatches and rounds small and records their totals |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: one full change is typical] the replay of CHG-007 (full) and CHG-005 and CHG-006 (lite) represents coming changes | the savings and the targets miss; they are reviewed after the next full and the next lite change |
| [ASSUMPTION: total as unit] the total is a usable unit although it leaves out cache reads, which weigh about 33 M input units at list prices against 47 M for all cache creation (baseline; R-001 A), and about 40 M for output if output costs five times input, a price that R-001 does not give; so reads and output are shown beside it (DEC-005); how plan usage counts reads is unknown | the target could improve while price does not; the second number shows it, and the spec may add a weighted unit later |
| [ASSUMPTION: 13 s per sdd call] the time is spent around the CLI (shell start, hooks, permission checks), not in it | batching would save less time than estimated (OQ-4) |

## 11. Open questions
Blocking means that G1 cannot be approved without it; all others are deferred to the phase named.

| Question | Owner | Needed by | Blocking |
|---|---|---|---|
| OQ-1 and OQ-2 (carried from CHG-006 and CHG-007): settled by Q-release-01, CHG-004 carries both release notes. Texts: [CHG-006 plan, Rollout and rollback](../../_archive/006-0-1-1-interface-follow-ups/20-plan/plan.md) and [CHG-007 rollout, Communication](../../_archive/007-earliest-testable-planning/20-plan/75-rollout.md) | conductor (done) | — | no |
| OQ-3: Is the auditor still dispatched, or does the conductor run the check command itself? | spec-writer, architect; P-01 confirms at G2 | 10-spec | no |
| OQ-4: What makes an `sdd` call of a specialist take about 13 s, and does batching cure it? (one measured pair) | cartographer | 10-spec | no |
| OQ-5: Which release evals and other release evidence does the release need (constitution, C001-ADR-003), at what spend, and which version number? | P-01, prepared by the conductor | 20-plan | no |
| OQ-6: Where are the targets of G-6 recorded and checked, since the next change measures them after CHG-004 closes, and how is the archived limit C001-NFR-106 replaced (NFRs are not in `_living/`) and where is it still cited? | spec-writer (P-01 confirms at G2) | 10-spec | no |
| OQ-7: The exact cap of rounds (proposed: two re-reviews after the first critique), the limit of a "small round" and the criteria of a correction (G-1, G-2) | spec-writer, P-01 confirms at G2 | 10-spec | no |
| OQ-8: The rule that assigns requests to change, phase and kind, the treatment of requests that fit none, and that the baseline follows the same rule | spec-writer, architect | 10-spec | no |
| OQ-9: Does the title change to "Cost, token and speed efficiency"? The CLI cannot rename a change; proposed: keep the title | P-01 at G1 | G1 | no (kept unless P-01 says otherwise) |
| OQ-10: The measured pair of G-8: which small change, what counts as planned without Architect, in which sessions and at what spend | P-01, prepared by the conductor | 20-plan | no |
| OQ-11: The pass line of G-7 and its baseline count (defects and revisions of CHG-005 to CHG-007) | test-designer, P-01 confirms at G2 | 10-spec | no |
| OQ-12: Which text of the constitution template turns the transcript reading on, and does P-01 switch it on for this repository (gate G0)? The list of living requirements that DEC-001 to DEC-003 touch (at least C001-REQ-714, C001-REQ-715, C001-REQ-812, C001-REQ-813) is made by the cartographer at the start of 10-spec | spec-writer, cartographer, P-01 | 10-spec | no |

## 12. Sources
External sources are listed with retrieval dates in R-001; those this document relies on, all retrieved on 2026-11-25:
- Claude Code documentation: prompt caching https://code.claude.com/docs/en/prompt-caching.md, subagents https://code.claude.com/docs/en/sub-agents, costs https://code.claude.com/docs/en/costs
- Claude API documentation: prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- Anthropic, multi-agent research system: https://www.anthropic.com/engineering/multi-agent-research-system

Repository: `docs/chg004-usage/baseline.md`, `docs/dogfood.md`, C001-NFR-106 (archived only: `.sdd/_archive/001-architect-agent-suite/10-spec/30-nfr/nfr.md`), the questions log.
