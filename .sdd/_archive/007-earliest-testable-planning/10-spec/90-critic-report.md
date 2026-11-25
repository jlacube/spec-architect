---
artifact: critic-report
change: CHG-007
phase: 10-spec
reviewed_ids: [C007-NFR-101, C007-DOD-009, C007-NFR-601, C007-DOD-002, C007-DOD-008, C007-REQ-111, C007-CON-04, C007-COMP-09, C007-T-011, C007-T-012, C007-T-013, C007-T-014, C007-TC-129, C007-ADR-002, C007-RISK-004, C007-RISK-006, C007-M-04, C007-M-05]
---
# Critic report — CHG-007 10-spec

First review: 2026-11-23, the whole specification (CR-1 to CR-19). Second edition: focused re-review of 2026-11-24 of CR-1 to
CR-19 (CR-20 to CR-29 were new). Third edition: second focused re-review of 2026-11-24 of CR-20 to CR-29 (CR-30 to CR-33 were
new). Fourth edition: closing re-review of 2026-11-24 of CR-30 to CR-33, at commit `7bae733` (CR-34 to CR-37 were new). This
edition: narrow review of 2026-11-25 of the revision of the session cap and the limits of the planner eval cases, at commit
`ff05e84` with the revision in the working tree. Reviewed: C007-NFR-101, the cap rows and their lead in
`10-spec/50-interfaces/README.md`, C007-DOD-009 and the closing note in `10-spec/70-dod.md`, the clause in
`10-spec/20-capabilities/CAP-01-planning/acceptance.md:46`, item 8 of `10-spec/10-context/current-state.md`, the OQ-4 row of
`10-spec/10-context/scope.md`, the log entry "Revision decision — 2026-11-25", and the IDs linked to them (frontmatter; the delta
to C002-IF-010 §2.2 too). CR-1 to CR-37 were not reviewed again. `sdd lint 007 --phase 10-spec` gives 0 errors, 0 warnings and
0 infos; `sdd lint 007` with the bundle of this repository, which holds `LINT-DEMO-001`, gives 0 findings too; `sdd trace 007` gives
100 % on TR-01 to TR-08. No test was run. Paths
starting with `10-spec/` or `00-ideation/` are below `.sdd/007-earliest-testable-planning/`; other paths are relative to the
repository root. IDs in code spans are fixture examples. The evidence of CR-1 to CR-19 quotes the draft of the first review,
that of CR-20 to CR-29 the draft of the second edition, that of CR-30 to CR-33 the draft of the third and that of CR-34 to CR-37
the draft of the fourth, with their line
numbers; a Status line cites the files as they were when it was set. Status words are those that the gate engine reads
(`src/gate/critic-parse.ts:39`): `resolved` means fixed, `waived` would mean accepted. None is `waived`; CR-34 to CR-37 were open
minors at the G2 approval of 2026-11-24 and stay as they are.

Judgements of the third edition, kept because CR-22 refers to the first one:

- **The conductor's reading of "DoD ID" is marked as such.** The log has it under the answer, apart from P-01's words (`10-spec/questions-log.md:103`); C007-REQ-102 carries the assumption marker, with what holds without it (`10-spec/20-capabilities/CAP-01-planning/requirements.md:29`), so it is an open item (`10-spec/85-open-items.md:19`) that the gate shows; the glossary, C007-CON-07, C007-IF-01 §2.2 and §13, the registry, C007-US-101 and the persona of P-01 say the same. A search of the specification for the question ID found no text that still gives it as P-01's answer. The candidate "own DoD items only" stands in C007-IF-01 §13 with its outcome.
- **The conductor's edits to `architecture.md`.** The responsibilities of C007-COMP-02 and C007-COMP-04, F4, F6, §6 and §9 agree with the requirements, and each of the 90 scenarios stands in a flow or in the text below the flows. Two points: what the critic reads (CR-30) and one row of §9.1 (CR-33).

Judgements of the fourth edition, kept:

- **The self-contained rubric is stated consistently.** The glossary term, C007-REQ-201 to C007-REQ-205, both heads of C007-CAP-02, C007-TS-201 to C007-TS-209, C007-DOD-004, C007-DOD-012 and C007-DOD-013, the intro and §13 of C007-IF-01, the registry, architecture §1, C007-COMP-03 and C007-COMP-04, F6, 8.2, 8.8, §6, §9.1 and §9.2, the scope, current-state item 10 and the stories say one thing: the critic has the rubric alone, and the rubric says what its items use. A search of the specification for "planning skill" found no text that gives it to the critic or to the reviewer. What each row of C007-TS-202 to C007-TS-210 needs was looked up in the words of the text scenarios; three rows of C007-TS-210 need more than they give (CR-35), and one meaning is missing on the planner's side (CR-34).
- **The split of C007-REQ-111 and C007-REQ-112 is complete.** Every mention of the two requirements was read: none still means the two terms or the limit on archive demos. Statement, criterion, scenario, coverage row, story, component, flow, DoD item, index and registry of C007-REQ-126 and C007-REQ-127 are there.
- **F5 and diagram 8.7 (an archive demo replaced on revision).** No requirement is missing for the case that they show: C007-REQ-127, whose criterion is a state, with C007-REQ-114 and C007-IF-01 §5.4 (rule 2, "also after a revision that adds") gives the replacement. A scenario for it and the opposite case are missing (CR-36).

Judgements that the brief of this edition asks for:

- **The values agree.** Session cap 1.50 USD: `10-spec/30-nfr/nfr.md:25`, `10-spec/50-interfaces/README.md:36` and `:45-47`, `10-spec/70-dod.md:52`, P-01's words on the command (`10-spec/questions-log.md:152`). Case limits 8.00, 4.50 and 4.50 USD, plan task C007-T-012 8.00 USD and each other one 5 USD: `nfr.md:25`, `70-dod.md:52`, `questions-log.md:148-149` and `:152`. The limit of L and of R is three sessions at the cap, and below the 5 USD of its task. Each place that still names 1.00 or 3.00 USD for a planner eval case gives the history (Q-early-02, the log, the Rationale) or session 1. One leftover on measured costs: CR-38.
- **The code matches.** `evals/harness/caps.mjs:227-229`: `sessionUsd: 1.5`, own caps 0.50 USD and 30 turns, `rerunUsd: null`, host and auth as in the rows; `tests/integration/cap06/cap-exceptions.test.ts:315-317` and `:340-341` pin the same. Neither file differs between the final implementation commit `143d885` and HEAD, and neither is changed in the working tree.
- **Session 1 of case F is treated the same way in all.** 1.00 USD, before the answers, not counted, kept in both sums: `nfr.md:25`, `70-dod.md:52`, `questions-log.md:149-150`; the lead of the cap rows names its cap (`README.md:37`), which qualifies "every session of the case" in the Runs column. The Method lets P-01's answer take the first run out of the three (`nfr.md:26`), so the count follows from the rule and not from the evidence alone.
- **The stop rule and the counted runs work.** Walked on the twelve sessions. Session 1: (1) and (3) stop the case; the answer takes it out of the count and no text changes. Session 3: (1) stops the case below 3 of 3; the answer names a corrected text, so sessions 4 to 6 count in the place of all earlier ones. (2) reads "the limit of the case", which the Threshold defines per case; no sum reached it (F 3.2966 USD when 5.00 USD held, 5.9956 USD of 8.00 USD at the end). L and R had no run before the correction. C007-CON-04, C007-NFR-601, C007-DOD-002 and C007-DOD-008 read as before.
- **The recorded table of `docs/chg007-evidence.md` satisfies C007-DOD-009 as it stands.** The twelve rows were compared with their result files: `auth` `subscription`, `caps.usd` 1 for session 1 and 1.5 for sessions 2 to 12, `cost_usd` to four digits, one overshoot (0.0934 USD, session 1). `evals/results/spend-chg002.json` holds no entry of CHG-007, and `evals/results/` holds no other result file of it. One case per plan task; session 1 called alone (`docs/chg007-evidence.md:71`); all sums within their limits. From the full costs the sums are 5.9956, 2.4733 and 1.6246 USD; the table adds rounded costs (2.4732, 1.6247), which changes no result. The result files of sessions 2 and 4 start after the commits that hold the stop before them and what followed from P-01's answer (`613d914`, `20cba06`).
- **No text attributes to P-01 more than the log says.** The log keeps P-01's words on the command (cap and case limits) apart from what the implementer's record adds (C007-T-012, the 5 USD that stay, session 1), "not heard by this conductor" (`questions-log.md:148`). The Rationale of C007-NFR-101 names both sources apart; C007-DOD-009, its closing note, the lead of the cap rows, scope OQ-4 and current-state item 8 refer to "P-01's answers of 2026-11-25" and to the log entry, which holds both parts. The two answers themselves stand in another session; this review saw their record only. For the G2 summary: name the 8.00 USD of C007-T-012 and the uncounted session 1, because P-01's words on the command do not hold them.
- **The 1.00 and 3.00 USD of the stale `20-plan` are a plan matter, not a spec problem.** No text of the specification takes a cap or a limit from the plan (`README.md:38` takes the row IDs and case files only), and the exit criteria of C007-M-04 and C007-M-05 and the done-checks on the sums refer to C007-NFR-101 or P-01's answer. What contradicts the revised spec and has to be settled before G3 is approved again: the stop rule in `20-plan/10-strategy.md:38-40`, `20-plan/handoff.md:50-51` and `:61`, `20-plan/60-test-plan.md:288-291`, `20-plan/50-tasks/T-012-run-f.md:45-47`, `T-013-run-l.md:44` and `T-014-run-r.md:45`; the cap in `20-plan/20-decisions/ADR-002-planner-eval-cases.md:31`, `20-plan/30-impact/blast-radius.md:51`, `20-plan/30-impact/regression-set.md:67`, `20-plan/60-test-plan.md:70` and `:262` (C007-TC-129), `20-plan/70-risks.md:21` and `:29`, and in three done-checks that the recorded sessions do not meet as written (`T-012-run-f.md:64`, `T-013-run-l.md:56`, `T-014-run-r.md:60`).
- **Outside the phase, for the close.** `docs/chg007-evidence.md:54` gives 5.00 USD as the limit of F without the second answer, and its lines 102-103, 582-584 and 628 say that the spec names 1.00 USD and that its revision is open. The table is not touched by this; the notes are out of date once G2 is approved. The stale plan is open (Q-stale-01): the lint of this repository's bundle has no finding on it, so DOD-G-03 (`10-spec/70-dod.md:71-73`) holds.

## Summary
Open findings (CR-34 to CR-38); CR-1 to CR-33 are resolved:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 5 |

## Findings

### CR-38 — C007-REQ-111 still gives the planner costs measured before CHG-007 as the measured range
- **Severity:** minor
- **Refs:** C007-REQ-111, C007-NFR-101
- **Evidence:** "One run of this repository's planner was measured at 0.22 to 0.71 USD (cases and sources: C007-NFR-101)." — `10-spec/20-capabilities/CAP-01-planning/requirements.md:110`; against "case F 5.9956 USD (six sessions of 0.8645 to 1.2050), case L 2.4732 USD (three of 0.6278 to 1.0185)" and "Measured before CHG-007, cost of one run of this repository's planner: 0.22 to 0.71 USD" — `10-spec/30-nfr/nfr.md:28`, and "Before CHG-007, a planner run was measured at 0.22 to 0.71 USD" — `10-spec/10-context/current-state.md:67`.
- **Why it matters:** CR-11 was resolved by one range in three places. This revision dates the range in two of them and adds higher costs to the source that the third one cites; eight of the twelve sessions were above 0.71 USD. P-01 reads the sentence with the catalogue at G2 (OQ-2). The statement and the table name "one paid model run" without a number, and the planning skill holds no cost figure, so nothing that is shipped is wrong; hence minor.
- **Suggested fix:** Write "Before CHG-007, one run of this repository's planner was measured at …", as in current-state item 8, or drop the figures and leave the reference to C007-NFR-101.
- **Status:** open

### CR-34 — The rubric must say what the covered tasks are, the planning skill need not, although the planner sets `After` by them
- **Severity:** minor
- **Refs:** C007-REQ-126, C007-REQ-108, C007-REQ-112, C007-REQ-203, C007-REQ-205, C007-TS-121, C007-TS-122, C007-COMP-02, C007-DOD-012
- **Evidence:** "a lite plan states the covered tasks of a row nowhere (C007-REQ-108), so the critic needs their meaning to find them" — `10-spec/20-capabilities/CAP-02-quality/requirements.md:56`; "The rubric thus says again, in short, what the planning skill says to the planner" — same file `:38`; against "the meaning of the two terms" in C007-REQ-126 — `10-spec/20-capabilities/CAP-01-planning/requirements.md:253`, and `"After names", "covered task", "comes last in the Ordered task list"` — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:418`. A search of that file for "covered task" finds no words on the meaning; "whose results the `Steps` of a checkpoint row use" stands in `10-spec/40-domain/glossary-delta.md:28` and, for the rubric, in C007-TS-209 only.
- **Why it matters:** The archive merges the glossary into this repository only (E-197). An adopter's planner orders the list (C007-REQ-108) and names the `After` of a lite row (C007-REQ-112) by a term that no text it has explains, and the critic, whose rubric has the meaning, reports the difference. It is the gap of CR-25 for a third term. In a full plan the word is plain from the Tasks cell; hence minor, as CR-25 was.
- **Suggested fix:** Make "covered tasks" (of a milestone and of a checkpoint row) a third term of C007-REQ-126, or add a row to C007-TS-122, with the words of C007-TS-209: "covered tasks", "not dropped", "Tasks cell", "lite", "whose results the Steps".
- **Status:** open

### CR-35 — Three results of C007-TS-210 need rules that the words of C007-TS-209 do not give to a reviewer who has the rubric alone
- **Severity:** minor
- **Refs:** C007-REQ-205, C007-TS-209, C007-TS-210, C007-REQ-112, C007-TS-145, C007-COMP-04, C007-DOD-004
- **Evidence:** (1) `the plan is Lite, and the second row names C001-T-003 in After although its Steps use the result of C001-T-004` with `a finding naming that row` — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:242`, in a plan of which "A row names only what" / "differs from this plan" (`:32-33`), so the step and the entry are in the right task; the statement asks whether "each demo run is written into its last covered task in that list" — `10-spec/20-capabilities/CAP-02-quality/requirements.md:55`, and neither C007-TS-209 nor the list of C007-COMP-04 (`10-spec/60-architecture/architecture.md:71`) holds `After`, while "a wrong After is left to C007-REQ-205" — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:1057`, and "The link has three places, all in the plan" — `10-spec/50-interfaces/plan-demos.md:185`. (2) `every milestone states a demo exception with the reason "no-visible-effect"` with `n/a: no demo run` — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:235`; "so the item is n/a there" stands in the Rationale only (`requirements.md:56`). (3) `C001-M-03 covers the archive task C001-T-006 only, its demo expects the monthly total, and its demo run is written into C001-T-006` with a finding — `acceptance.md:247`; by the words "archive task left out unless it is the only covered task" (`:213`) that task is the last covered one, and "and the demo is an archive demo" (`10-spec/40-domain/glossary-delta.md:29`) is not among them.
- **Why it matters:** A rubric that has every word of C007-TS-209 gives `pass` on (1) and (3) and may give `pass` on (2), so C007-DOD-004 fails until its author adds the rules unasked. In a real plan (1) is the case in which the step in the task, "the row whose After names this task", leads the implementer to no row, and the place of `After` (C007-REQ-112) is judged nowhere else. The three rows force the rules into the text, so nobody is blocked; hence no major.
- **Suggested fix:** Say in C007-REQ-205 "each demo run is written into its last covered task in that list, which its `After` names"; add to C007-TS-209 the words for `After`, for the n/a of a plan without a demo run and for "the demo is an archive demo"; say in the row of (1) where the step and the entry stand, and add a row of a full plan in which `After` names another task than the one that holds them; follow in C007-COMP-04.
- **Status:** open

### CR-36 — An archive demo replaced in a revision has no scenario and no planner text, and the opposite case has no rule
- **Severity:** minor
- **Refs:** C007-REQ-114, C007-REQ-127, C007-REQ-113, C007-REQ-112, C007-TS-122, C007-TS-127, C007-TS-165, C007-COMP-01
- **Evidence:** "and replaces an archive demo by another demo, or by a demo exception, where the archive task is no longer the only covered task" — `10-spec/60-architecture/architecture.md:136`, with C007-TS-113, 116, 118, 123 and 132, none of which holds such a demo; `"revision", <event>, "After", "demo-run step", "demo-run entry", "move together"` — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:509`; "to the task that is then the last covered one" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:144`; `C007_COMP_01->>W: After of the row names the task that is then last` — `10-spec/60-architecture/architecture.md:375`, after the `opt` that allows a demo exception; "the archive task left out unless it is the only covered task" — the guidance comments, `10-spec/50-interfaces/plan-demos.md:385`, `:395`.
- **Why it matters:** (1) The replacement follows from C007-REQ-127 and C007-REQ-114 read together (head of this report), but the revision rule that C007-TS-127 pins has the planner move an archive demo with its optional form to the new task, which is a finding (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:245`) and has the wrong form (C007-REQ-113). (2) When a revision drops the other tasks, the archive task is the only covered one and the demo is no archive demo: C007-REQ-114 then has no task to name, F5 and 8.7 are silent, and the words of C007-TS-122 and of both comments put the demo into the archive task, which Q-archive-01 excludes. (3) In 8.7 a row that became an exception other than `foundation` still gets `After`, a step and an entry. The case is rare (a revision of the last milestone) and the rubric reports each result; hence minor.
- **Suggested fix:** Word C007-REQ-127 as a state, or say in its Rationale that it holds after a revision too; add to C007-TS-127 a row with "archive demo", "only covered task" and "another demo or a demo exception"; show both directions and the exception in F5 and 8.7; add "and the demo is an archive demo" to the first row of C007-TS-122 and to both comments of C007-IF-01 §10.
- **Status:** open

### CR-37 — Leftovers of the edits for CR-30 and CR-32
- **Severity:** minor
- **Refs:** C007-AC-204.1, C007-AC-205.1, C007-REQ-203, C007-REQ-204, C007-REQ-205, C007-TS-205, C007-IF-01
- **Evidence:** (1) `C007-AC-204.1 — The plan rubric asks whether each demo exception is justified by its work and, with the reason foundation, states a smallest check that runs` — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:172`, and C007-AC-205.1 (`:205`), both without the meanings that C007-REQ-204 and C007-REQ-205 now ask for; C007-AC-203.1 (`:117`) has them. (2) "refers to no other text for them, neither to the planning skill nor to this glossary" — `10-spec/40-domain/glossary-delta.md:39`, against `And the section holds neither "planning skill" nor "planning/SKILL.md"` — `acceptance.md:132`: a rubric that points to the glossary or to C007-IF-01 passes, and shipped skills do name contracts ("Files: C001-IF-06 (full" — `plugins/architect/skills/phase-plan/SKILL.md:9`). (3) "(`plugins/architect/agents/sdd-critic.md:7-8`; critic report, CR-30)" — `10-spec/20-capabilities/CAP-02-quality/requirements.md:38`, in place of E-253. (4) "the words of both pinned by scenarios (C007-TS-119, C007-TS-164, C007-TS-165;" — `10-spec/50-interfaces/plan-demos.md:486`: the planner's words on the reasons, the smallest check, the last covered task, the demo run and the archive demo are pinned by C007-TS-115, 117, 122, 125 and 154.
- **Why it matters:** (1) and (2) leave a part of the new rule without a criterion or a check, (3) a claim about code without its entry where it is used (constitution, principle 5), (4) a list that a reader takes for complete. Each meaning has a scenario, so nothing is unverified.
- **Suggested fix:** Word both criteria like C007-AC-203.1; add "glossary" and "C007-IF-01" to the last step of C007-TS-205; cite E-253 in C007-REQ-203; complete the list in C007-IF-01 §13.
- **Status:** open

### CR-30 — The critic has no planning skill, but the review gives it to the reviewer, and the items take the catalogue and most of their terms from it
- **Severity:** major
- **Refs:** C007-REQ-203, C007-REQ-201, C007-REQ-204, C007-REQ-205, C007-COMP-04, C007-COMP-03, C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208, C007-TS-209, C007-TS-210, C007-DOD-004, C007-DOD-012
- **Evidence:** "an adopter's critic has no other text on them" — `10-spec/20-capabilities/CAP-02-quality/requirements.md:36`, in the same line as "Judged against the catalogue of C007-REQ-111"; against "only the plan rubric, the planning skill, whose catalogue and terms the rubric refers to, the plan of the row" — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:17`, `CR->>C007_COMP_02: catalogue of tangible checks` — `10-spec/60-architecture/architecture.md:391`, and "phase-plan and the rubric refer to the terms" — same file `:177`. The critic today: `skills: critique-rubrics, ears-requirements, sdd-conventions` — `plugins/architect/agents/sdd-critic.md:8`, without the Skill tool (`:7`); "(plan rubric)" is all that step 7 names — `plugins/architect/skills/phase-plan/SKILL.md:48`; and it stays so: `| Conductor, critic and auditor agents | dispatch the planner, apply the plan rubric, run lint and trace; unchanged |` — `10-spec/60-architecture/architecture.md:26`. The item of C007-TS-209 holds "archive demo", "archive task" and "only covered task" (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:195`); no scenario asks the rubric for a meaning beyond the two terms of C007-TS-205 (`:117-118`).
- **Why it matters:** The two statements contradict each other, and the agent file agrees with the first. The planning skill is preloaded in the planner and inlined into its generated agent only; its file ships on every host, but no rubric text, brief or agent text leads the critic to it. So the shipped critic applies the items without the catalogue, the meaning of the listed reasons (cost is none: last row of C007-TS-208), of a smallest check, of the covered tasks of a lite row, of the demo-run form and of an archive demo. CR-25 was resolved for two terms for this very reason. C007-DOD-004 passes all the same, because its reviewer holds the skill: the record shows what a better equipped reader finds. The rubric is the only check of substance (C007-DEC-001) and the first mitigation of token demos (ideation §9, risk 1).
- **Suggested fix:** Choose one and state it once. Either the rubric names the planning skill as the source of the catalogue and of its terms, and step 7 of the phase-plan skill (in scope, C007-COMP-03) puts its file into the critic's brief, each with words in a text scenario, and C007-REQ-203 and architecture §1 follow; or the rubric states the other meanings and the five checks itself, with words in C007-TS-201 to C007-TS-209, and the reviewer gets the rubric without the planning skill.
- **Status:** resolved (closing re-review 2026-11-24): the second way was chosen. The rubric states the five checks and the meanings (`10-spec/40-domain/glossary-delta.md:39`; `10-spec/20-capabilities/CAP-02-quality/requirements.md:37-38`, `:46`, `:55`), the words stand in C007-TS-205, C007-TS-207 and C007-TS-209 (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:124-132`, `:179-180`, `:212-215`), the reviewer gets neither the planning skill nor the glossary nor C007-IF-01 (`:19-25`; `10-spec/70-dod.md:47`), and architecture §1, C007-COMP-03, C007-COMP-04, F6, 8.2, 8.8 and C007-IF-01 (intro, §13) follow; E-253 matches `plugins/architect/agents/sdd-critic.md:7-8` as read. New points: CR-34, CR-35, CR-37

### CR-31 — C007-TS-110 fails a release or close row that C007-REQ-102 allows and the review passes
- **Severity:** minor
- **Refs:** C007-TS-110, C007-REQ-102, C007-REQ-105, C007-TS-206, C007-DOD-002
- **Evidence:** `And the "Scenarios" of each of these demo rows hold one or more TS or DoD IDs, global items included, that no demo row before it holds` — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:247`; "in a release or close milestone such scenario IDs, such DoD IDs, or a mix of them" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:28`; `and the line of order 17, and has the Scenarios C001-TS-101 only` with the result pass — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:138`, the scenario being that of the first result (`:33`, `:129`).
- **Why it matters:** A close row that names the scenarios of the earlier rows and no DoD ID is right by the requirement and passes the rubric, and it fails run F or L in a paid run. C007-TS-104 makes room for a last row without a TS ID, C007-TS-110 for none with old ones. All measured plans end with a release or close milestone (survey §2), so a planner may well write one; the result below 3 of 3 then stops the case (C007-NFR-101).
- **Suggested fix:** Ask for a new ID only of the rows that stand before the last row with one, in the way of C007-TS-104; or let the planning skill ask a release or close row for one ID that no earlier row holds, and change the row of C007-TS-206.
- **Status:** resolved (closing re-review 2026-11-24): the step fails a row with old IDs only where a row with a new TS ID follows it (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:247`), in the way of C007-TS-104 (`:123`), and the coverage row says so (`:1050`); the row of C007-TS-206 (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:152`) and C007-REQ-102 agree with it

### CR-32 — C007-REQ-111 and C007-REQ-112 each hold a second rule that can fail on its own
- **Severity:** minor
- **Refs:** C007-REQ-111, C007-REQ-112, C007-AC-112.1, C007-TS-119, C007-TS-164, C007-TS-154
- **Evidence:** "together with the meaning, in words, of the two terms" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:109`, read by C007-TS-164 while C007-TS-119 reads the table; "such a demo being allowed in no other milestone or row" — same file `:126`; `C007-AC-112.1 — After names the covered task that comes last in the Ordered task list, the archive task left out unless it is the only covered task and the demo is an archive demo` — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:405`, without that limit.
- **Why it matters:** A skill with the catalogue and without the terms fails a requirement on the catalogue, and the reverse. The limit on archive demos, which C007-REQ-205, C007-CON-01 and C007-NG-05 cite as C007-REQ-112, stands in no criterion of that requirement; its one text scenario is under C007-REQ-113. Each part has a scenario, so nobody is blocked; hence no major.
- **Suggested fix:** Give the meaning of the terms and the limit on archive demos (an unwanted or prohibited behaviour with a SHALL NOT) requirements and criteria of their own, with C007-TS-164 and the first row of C007-TS-154 under them.
- **Status:** resolved (closing re-review 2026-11-24): C007-REQ-126 holds the terms and C007-REQ-127 the limit, as a SHALL NOT (`10-spec/20-capabilities/CAP-01-planning/requirements.md:109`, `:126`, `:250-257`, `:259-266`), with C007-AC-126.1 and C007-AC-127.1, C007-TS-164 and C007-TS-165 (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:1016-1040`) and rows in the coverage table; C007-CON-01, C007-NG-05, C007-REQ-205, the glossary, C007-IF-01 §4 and §5.4, the stories, the components, the DoD and the registry cite the new IDs. New points: CR-36, CR-37

### CR-33 — Leftovers of the edits
- **Severity:** minor
- **Refs:** C007-DOD-012, C007-REQ-203, C007-COMP-01, C007-COMP-02, C007-REQ-112
- **Evidence:** (1) "the meaning of the two terms of C007-REQ-111, the generated critic agent of each package holds the five items of C007-REQ-201 to C007-REQ-205" — `10-spec/70-dod.md:55`: the planner's copy is asked for the meaning, the critic's copy is not, although C007-REQ-203 has it stated there. (2) "the carrier task, the last covered task other than the archive task" — `10-spec/60-architecture/architecture.md:434`, against "the archive task carries an archive demo only, where it is the only covered task" — same file `:135`. (3) "every other entry below is grep read by Read and Grep" — `10-spec/evidence/spec-evidence.md:315`, against "layer: serena" of E-249 — same file `:1192`.
- **Why it matters:** (1) is the only evidence that the text reaches the other hosts. (2) gives a reader of §9.1 a rule without the exception. (3) is a wrong statement on the evidence, not on the fact.
- **Suggested fix:** Add the meaning of the two terms to the critic's part of C007-DOD-012, write "the last covered task (C007-REQ-112)" in §9.1, and name E-249 beside E-243.
- **Status:** resolved (closing re-review 2026-11-24): (1) the critic's part of C007-DOD-012 asks for the two terms and the other meanings (`10-spec/70-dod.md:55`); (2) `10-spec/60-architecture/architecture.md:436` cites C007-REQ-112 and C007-REQ-127; (3) `10-spec/evidence/spec-evidence.md:314-315` names E-249

### CR-20 — The guidance comments of both plan templates name C007-IF-01, so every new lite plan outside this repository has a TR-12 error and a pinned test fails
- **Severity:** blocker
- **Refs:** C007-IF-01, C007-REQ-121, C007-REQ-103, C007-TS-140, C007-TS-105, C007-TS-141, C007-TS-304, C007-TS-317, C007-DOD-001, C007-DOD-006
- **Evidence:** "<!-- Guidance: one or more rows (C007-IF-01), in the order in which they are reached; one complete row at least." — `10-spec/50-interfaces/plan-demos.md:380`, and "<!-- Guidance: one row per milestone (C007-IF-01)." — same file `:370`; both texts are pinned: "And the comment between the heading and the table is, literally, the guidance comment of C007-IF-01 §10 for that sub-section" — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:683` (strategy: `:149`). The model reads references on every body line, HTML comments included: `for (const hit of findIds(text, change)) {` — `src/model/graph.ts:236`, and only backticks and double quotes exempt an ID (`src/model/graph.ts:97-106`; `src/lint/rules/tr-12.ts:12`). `test("a fresh lite plan from the template has no TR-12, before and after the plan phase starts", () => {` — `tests/integration/cap01/lite-architecture.test.ts:111`. No lite template holds a full ID today (search of `plugins/architect/templates/lite/`). Upgrade: `Then the output holds no LINT-DEMO-001, LINT-PLAN-001, TR-12 or TR-13 finding that names "20-plan/10-strategy.md"` — `10-spec/20-capabilities/CAP-03-workspace/acceptance.md:83` (C007-TS-317: `:72`).
- **Why it matters:** C007-IF-01 is defined in this repository only, which hides the effect here. (1) C007-TS-140 demands a text that makes the existing test fail, so `npm run check` (C007-DOD-001, DOD-G-02) cannot pass; C007-CON-07 and C007-DOD-013 forbid a change of TR-12 or of the model, and neither the DoD roles nor architecture §9.3 and §9.4 name the test. (2) For every adopter, `sdd change new --profile lite` gives an error-severity finding in `20-plan/plan.md` before anyone wrote a line, and G3 is refused until the planner deletes the comment; a planner that fills the strategy template gets the same. (3) The comment stands in the section Strategy, so the upgrade moves it: C007-TS-304 and C007-TS-317 fail unless their fixture deletes it, which the upgrade fixture does not say.
- **Suggested fix:** Drop the ID from both comments (or put it in backticks). Add to C007-TS-141 that no TR-12 finding names `20-plan/plan.md`, and to C007-TS-106 that none names `20-plan/10-strategy.md`; name `tests/integration/cap01/lite-architecture.test.ts` under role (e) of the DoD; say in the upgrade fixture whether the comment stands above the table.
- **Status:** resolved (second re-review 2026-11-24): both comments hold no ID (`10-spec/50-interfaces/plan-demos.md:382`, `:392`), and §10 forbids one in plain text (`:409-414`); C007-TS-105 and C007-TS-140 ask for it, C007-TS-106 and C007-TS-141 for no TR-12 finding (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:153`, `:163`, `:707`, `:717`); the upgrade fixture keeps the comment, and C007-TS-304 reads it after the upgrade (`10-spec/20-capabilities/CAP-03-workspace/acceptance.md:16-17`, `:84-85`); the test is named in `10-spec/70-dod.md:29` and architecture §9.3. E-248 to E-252 match the code, the test and the template as read; both templates were read again and hold no full ID

### CR-21 — No lint rule, rubric item or scenario asks whether the IDs in `Scenarios` are those that the demo shows or proves; a release row passes with any global item
- **Severity:** major
- **Refs:** C007-REQ-102, C007-REQ-203, C007-REQ-122, C007-TS-104, C007-TS-145, C007-TS-206, C007-US-202
- **Evidence:** "the DoD IDs of one or more items that the demo proves" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:28`; "is no token demo and, outside a release or close milestone, names a scenario of the change in its `Scenarios`" — `10-spec/20-capabilities/CAP-02-quality/requirements.md:35`; "a wrong one is left to P-01 at G3" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:218`; `| Scenarios of C002-M-01 that name DOD-G-99, which the constitution does not hold |` (no finding) — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:787`; "So a global item raises no TR-12 finding, whether the constitution" / "holds it or not, and no other rule looks it up" — `10-spec/50-interfaces/plan-demos.md:109-110`; the option that P-01 chose: "so a release row links the DoD item its output proves: keeps one form and a real link" — `10-spec/questions-log.md:95`.
- **Why it matters:** Half of the meaning of `Scenarios` in a Must requirement ("whose behaviour the demo shows", "that the demo proves") is observed by nothing: C007-TS-104 checks that the IDs are defined, C007-REQ-203 asks in a feature milestone that a scenario is named and in a release or close milestone nothing. A planner can end every plan with `DOD-G-99` or an item that its output does not touch, which is the forced link that Q-reldemo-01 was asked to avoid, and the lint, TR-12 and the critic stay silent. P-01 is the only check, against the "real link" that was the reason for the choice. None of the 19 rows of C007-TS-206 holds a wrong link.
- **Suggested fix:** Let C007-REQ-203 ask that the IDs in `Scenarios` be defined (a global item: in the constitution) and be those that the demo shows or proves, with words in C007-TS-205 and three rows in C007-TS-206: a release row with an item that its output does not prove, a close row with `DOD-G-99`, a feature row with a scenario that it does not show; each a finding. The reviewer of these rows then also needs the scenarios and the DoD items that the row names.
- **Status:** resolved (second re-review 2026-11-24): C007-REQ-203 asks for defined IDs that the demo shows or proves (`10-spec/20-capabilities/CAP-02-quality/requirements.md:35`), C007-TS-205 has the words (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:116`), C007-TS-206 holds four rows with a wrong link and their counterparts (`:133-144`), and the reviewer gets the text of the items (`:31-42`). C007-REQ-122, C007-US-202, C007-IF-01 §2.2 and §8 and architecture F6 follow. New point: CR-30

### CR-22 — The extension to global items is the conductor's, but every text gives it as P-01's answer
- **Severity:** minor
- **Refs:** C007-REQ-102, C007-IF-01, C007-CON-07
- **Evidence:** "the cell accepts a scenario ID or a definition-of-done ID" — `10-spec/questions-log.md:95`; "- **Answer:** TS or DoD ID (Recommended)" — same file `:101`, with no word on global items; "The ID of an item of a Definition of Done (DoD) that holds for the change (Q-reldemo-01)" — `10-spec/40-domain/glossary-delta.md:26`; C007-CON-07 gives "Q-reldemo-01" as the source of its part on global items — `10-spec/60-architecture/constraints.md:17`; the three candidates of "**Reading of a global item (§2.4, rule 6; Q-reldemo-01).**" — `10-spec/50-interfaces/plan-demos.md:445-451` — all read global items.
- **Why it matters:** The reading is sound (head of this report), but it adds a second ID form to the lint's reading rule, and P-01, who answered on "a definition-of-done ID" and a "real link", cannot see at G2 that the form was added afterwards. `10-spec/85-open-items.md` lists no assumption for it, and no table compares it with own DoD items only.
- **Suggested fix:** Add one line under the answer (the conductor's reading, with its reason) or an assumption marker in the Rationale of C007-REQ-102; add the candidate "own DoD items only" with its outcome to C007-IF-01 §13; name the point in the G2 summary.
- **Status:** resolved (second re-review 2026-11-24): see the first judgement at the head of this report; C007-IF-01 §13 compares the candidates (`10-spec/50-interfaces/plan-demos.md:468-476`), and P-01 confirms the assumption at G2 (`10-spec/10-context/stakeholders-and-personas.md:19`)

### CR-23 — A milestone that covers other tasks too may choose an archive demo, and its demo may then be skipped
- **Severity:** minor
- **Refs:** C007-REQ-112, C007-REQ-113, C007-REQ-205, C007-IF-01, C007-NG-05, C007-TS-210
- **Evidence:** "the archive task left out unless the demo is an archive demo" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:126`; "The archive task is the task that runs `sdd archive` for its own change (C005-IF-002). It is often the last task of the last" / "milestone." — `10-spec/50-interfaces/plan-demos.md:225-226`; "3. **Optional.** The demo run of an archive demo is optional" — same file `:234`; "Exempt the last milestone — lets the last demo be skipped without an exception" (rejected in Q-archive-01) — `10-spec/questions-log.md:133`. The rows with an archive demo cover `the archive task C001-T-006 only` — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:121`, `:190`.
- **Why it matters:** A last milestone with release tasks and the archive task may state an archive demo: `After` then names the archive task, the demo run is optional, and nothing shows the release tasks when P-01 uses `/architect:archive`. The result is the one that P-01 rejected, and neither C007-REQ-203 nor C007-REQ-205 reports it.
- **Suggested fix:** Limit the archive demo to a milestone or row whose only covered task is the archive task (C007-REQ-112, the glossary term, C007-IF-01 §5.4 rule 2), and add a row to C007-TS-210 in which a milestone with another task and an archive demo is a finding.
- **Status:** resolved (second re-review 2026-11-24): the limit stands in C007-REQ-112 with its reason and its author (`10-spec/20-capabilities/CAP-01-planning/requirements.md:126-127`), the glossary (`10-spec/40-domain/glossary-delta.md:29-30`), C007-IF-01 §4 and §5.4 rule 2 (`10-spec/50-interfaces/plan-demos.md:172-175`, `:238-243`), C007-CON-01, C007-NG-05 and C007-REQ-205; C007-TS-209 and four rows of C007-TS-210 pin it (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:195`, `:224-227`), and C007-TS-130, C007-TS-155 and C007-TS-162 were cut to it. New point: CR-32

### CR-24 — The condition of C007-DOD-013 on `src/workspace/upgrade.ts` is always met
- **Severity:** minor
- **Refs:** C007-DOD-013, C007-REQ-301, C007-TS-303, C007-TS-313, C007-TS-315
- **Evidence:** "it lists `src/workspace/upgrade.ts` only when a scenario of C007-CAP-03 failed on the code of the G3 approval commit, with that run recorded" — `10-spec/70-dod.md:56`; `Then the output holds exactly one LINT-DEMO-001 finding, which names "20-plan/10-strategy.md"` — `10-spec/20-capabilities/CAP-03-workspace/acceptance.md:64` (also `:182`, `:225`).
- **Why it matters:** The rule LINT-DEMO-001 and the new lite template do not exist at the G3 approval commit, so C007-TS-303, C007-TS-313 and C007-TS-315 fail there whatever the upgrade does, and one recorded run of them permits any change of the file. The wording came from the suggested fix of CR-3; the intent is that of C007-REQ-301, "the code changes only if one of them shows that it must".
- **Suggested fix:** Ask for a scenario that fails with the new rule and the new templates in place and with `src/workspace/upgrade.ts` as at the G3 approval commit.
- **Status:** resolved (second re-review 2026-11-24): the item asks for that run and for its Then step (`10-spec/70-dod.md:56`)

### CR-25 — What a release or close milestone is, and what a token demo is, stands in the glossary only; no shipped text has to say it
- **Severity:** minor
- **Refs:** C007-REQ-102, C007-REQ-202, C007-REQ-203, C007-TS-103, C007-TS-203, C007-TS-205
- **Evidence:** `| "Scenarios"       | "acceptance scenarios", "DoD items", "DOD-G", "release or close"       |` — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:105`, the only words that the planning skill must hold on it; "whose covered tasks publish, prove or archive the change and add no behaviour that a scenario of the change describes" — `10-spec/40-domain/glossary-delta.md:31`; "only the plan rubric, the planning skill, whose catalogue and terms the rubric refers to, and the plan of the row" — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:17`.
- **Why it matters:** The term decides where a DoD ID alone is enough and where a slice is not asked for. The archive merges the glossary into this repository only, so an adopter's planner and critic get the two words without their boundary: a milestone of tests or documents can be called "close". The reviewer of C007-TS-204 and C007-TS-206 has the same gap. "Token demo" in C007-TS-205 likewise.
- **Suggested fix:** Add to C007-TS-103 or C007-TS-153 the words "release or close milestone" with "publish, prove or archive" and "no behaviour", and "token demo" with "the same without the covered tasks".
- **Status:** resolved (second re-review 2026-11-24): the planning skill states both terms and the feature milestone (C007-REQ-111; C007-TS-164, `10-spec/20-capabilities/CAP-01-planning/acceptance.md:391-401`), the rubric both terms (C007-REQ-203; C007-TS-205, `10-spec/20-capabilities/CAP-02-quality/acceptance.md:117-118`), in the words of the glossary. New points: the other terms of the rubric (CR-30), the form of the requirement (CR-32), the generated critic (CR-33)

### CR-26 — C007-TS-113 does not say where the dependencies of run F come from; most of its tasks have no file
- **Severity:** minor
- **Refs:** C007-TS-113, C007-REQ-108, C007-TS-102
- **Evidence:** `no task that only a later <entry> covers stands before it, except a task on which it depends, directly or through other tasks` — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:288`; "write no other task file and plan no archive task" (run F) — same file `:51`; "- A table: milestone, task, title, estimate, depends on." — `plugins/architect/skills/planning/SKILL.md:54`.
- **Why it matters:** In run F only the carrier tasks have `depends_on` in a file (Q-runf-01). A check that reads task files misses every dependency through another task and fails a correct order in a paid run; a check that reads the table or the graph of `40-work-breakdown.md` passes it.
- **Suggested fix:** Name the source: for run F the dependency column of the table of `40-work-breakdown.md`, for run R the task files.
- **Status:** resolved (second re-review 2026-11-24): each row names its source (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:298-302`)

### CR-27 — The Steps of C007-TS-152 stand in no code span, which its own rule needs
- **Severity:** minor
- **Refs:** C007-TS-152, C007-NFR-601, C007-DOD-008
- **Evidence:** "A demo row is an entry-point demo (glossary delta) when a code span of its" / "`Steps` holds a call of the command that the spec of the change names as its entry point" — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:55-56`; `And two demo rows: that of C002-M-01 with the Steps "orders export --order 17" and the Scenarios C002-TS-101` — same file `:192`; one row of the Examples gives its Steps with backticks (`:205`), the others without.
- **Why it matters:** Read as written, only the row of `:205` holds an entry-point demo. The other 17 rows give 100 %, and 13 of them expect another number. Two testers build different fixtures, and C007-DOD-008 asks this scenario before the first paid run.
- **Suggested fix:** Say in the Given that each quoted command of the Steps stands in backticks, and add a row for a command without them if it is meant to fail.
- **Status:** resolved (second re-review 2026-11-24): the Given says so and a row without backticks is added (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:200`, `:223`); the 19 rows were worked through and give the stated numbers

### CR-28 — Three texts differ on a `Scenarios` cell with TS IDs and DoD IDs
- **Severity:** minor
- **Refs:** C007-REQ-102, C007-IF-01, C007-TS-206, C007-TS-104
- **Evidence:** "whose behaviour the demo shows or, in a release or close milestone, the DoD IDs of one or more items" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:28`; "row of a release or close milestone may hold TS IDs, DoD IDs of either kind, or a mix of them" — `10-spec/50-interfaces/plan-demos.md:60`; `C001-M-02 is a feature milestone whose Scenarios hold C001-TS-102 and C001-DOD-001` with the result pass — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:122`.
- **Why it matters:** By the statement a feature row holds TS IDs only and a release row one kind or the other; by the contract the release row may mix, and by the review row the feature row may too.
- **Suggested fix:** Word the statement as "and, in a release or close milestone, beside them or in their place", and say whether a feature row may add a DoD ID.
- **Status:** resolved (second re-review 2026-11-24): the statement, the glossary, C007-IF-01 §2.2, the registry, both guidance comments and C007-TS-103 give one rule (`10-spec/20-capabilities/CAP-01-planning/requirements.md:28`, `10-spec/40-domain/glossary-delta.md:31-32`, `10-spec/50-interfaces/plan-demos.md:62-69`, `10-spec/50-interfaces/README.md:31-32`, `10-spec/20-capabilities/CAP-01-planning/acceptance.md:106-109`). New point: CR-31

### CR-29 — Leftovers in references and evidence after the edits
- **Severity:** minor
- **Refs:** C007-NFR-601, C007-IF-01, C007-REQ-102, C007-COMP-06
- **Evidence:** (1) "by the rule "Steps that perform the entry point"" — `10-spec/30-nfr/nfr.md:38`; the rule is headed "Entry-point demo in the checks of runs F and L" (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:55`), and no file holds the other name. (2) "Entries E-199 to E-231; no test was run." — `10-spec/evidence/spec-evidence.md:315`, while the list goes on to E-244, which no section introduces; "the `70-dod.md` lines are 41, 51, 56, 58, 61, 64 and 68" — same file `:1156`; the items stand at lines 49, 53, 54, 63, 68, 70, 73, 76, 80 and 83. (3) "`tests/unit/model/ids.test.ts:28-31`" — `10-spec/50-interfaces/plan-demos.md:109`, "(`.claude/skills/sdd-implement/SKILL.md:91`)" — same file `:279`, and "(`plugins/architect/skills/dod-catalogue/SKILL.md:33`)" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:29` are in no evidence entry; "every" / "claim about code backed by an evidence entry." — `.sdd/_constitution/constitution.md:23-24`.
- **Why it matters:** The claims themselves hold where they were read. A reader cannot follow (1) and (2), and the count of entries that the DoD points to (section 8) is short by thirteen.
- **Suggested fix:** Rename the rule in C007-NFR-601, extend the head and the text of section 8 to E-244, drop the line numbers of E-244, and add the three facts to E-241, E-203 or new entries.
- **Status:** resolved (second re-review 2026-11-24): the rule name (`10-spec/30-nfr/nfr.md:38`), section 8 (`10-spec/evidence/spec-evidence.md:311-318`) and E-244 are corrected, and the three facts are E-245, E-246 and E-247, cited where they are used (`10-spec/50-interfaces/plan-demos.md:116`, `:290`; `10-spec/20-capabilities/CAP-01-planning/requirements.md:29`). E-245 to E-252 were compared with the files that they cite and match. New point: CR-33

### CR-1 — Release and close milestones: the "command output" that P-01 chose fits neither the mandatory Scenarios part nor the rubric
- **Severity:** major
- **Refs:** C007-REQ-202, C007-REQ-102, C007-REQ-105, C007-REQ-122, C007-REQ-203, C007-TS-204, C007-TS-206
- **Evidence:** "release and close milestones show a command output instead" — `10-spec/questions-log.md:28`; "THE plan rubric SHALL ask whether each milestone or checkpoint row after the first is a vertical slice that adds a result of its own or states a demo exception." — `10-spec/20-capabilities/CAP-02-quality/requirements.md:26`, called the counterpart of C007-REQ-105, which asks only for "a result that a user can see, call or run and that no earlier one shows" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:55`; "`Scenarios` (the IDs of one or more acceptance scenarios of the change whose behaviour the demo shows)" — same file `:28`; "A row that has all four of `After`, `Steps`, `Expected result` and `Scenarios` present (§2.1), or both `Reason` and `Why` present." — `10-spec/50-interfaces/plan-demos.md:258-259`; "A demo whose `Expected result` would be the same without the covered tasks, such as a version print (ideation §9)" — `10-spec/40-domain/glossary-delta.md:33`. A search of `10-spec/20-capabilities/CAP-02-quality/` for "release" and "close" finds no match: none of the 53 review rows of C007-TS-202 to C007-TS-210 holds such a milestone.
- **Why it matters:** All measured plans end with a release or close milestone (survey §2), and the closed list gives them no exception, so the command output is their only way through the lint. Three texts work against it. (1) The row is complete only with a TS ID, but the output of an archive or a publication usually shows no scenario of the change: the planner links a scenario that the demo does not show, which breaks C007-REQ-102, or the gate refuses the plan. (2) C007-REQ-202 asks for a vertical slice or an exception; whether a release or a close is a vertical slice can be read both ways, and the planner's requirement C007-REQ-105 does not ask it. (3) The natural output of a release is a version, and the definition and a row of C007-TS-206 call a version print a token demo. P-01 would meet a finding or a forced link at G3 of nearly every full plan.
- **Suggested fix:** Say in C007-REQ-102 and C007-IF-01 §2.1 what `Scenarios` holds for a release or close milestone (for example a DoD ID accepted by the lint in that cell), word C007-REQ-202 like C007-REQ-105 (the slice named as the form the planner prefers), drop "such as a version print" or limit it to a version that the covered tasks do not change, and add one release row and one close row to C007-TS-204 and C007-TS-206.
- **Status:** resolved (re-review 2026-11-24): the cell takes DoD IDs in a release or close milestone (`10-spec/20-capabilities/CAP-01-planning/requirements.md:28`), C007-REQ-202 has the words of C007-REQ-105 (`10-spec/20-capabilities/CAP-02-quality/requirements.md:26`), a version that the covered tasks change is no token demo (`10-spec/40-domain/glossary-delta.md:38`), and the review rows hold releases and closes (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:83-85`, `:91`, `:117-121`, `:126`). New points: CR-21, CR-25, CR-28

### CR-2 — A stale plan at G3: lint and gate summary stay silent, then the approval is refused; by the bare CLI it is approved without demos
- **Severity:** major
- **Refs:** C007-REQ-124, C007-REQ-122, C007-US-109, C007-US-110, C007-TS-149, C007-TS-158, C007-IF-01
- **Evidence:** "A plan that is `not-started`, `approved` or `stale`, and the plan of an archived change, is not open (Q-legacy-01)" — `10-spec/40-domain/glossary-delta.md:38`; "A plan that is not open is not read: approved, stale and archived plans stay without a finding (C007-REQ-124). A plan that" — `10-spec/50-interfaces/plan-demos.md:355` (the text then covers a plan opened by a revision only); the gate procedure lints, then shows the summary, then "Set the phase `in-review` in `change.md` (with `phase:`), run `sdd status --write`." — `plugins/architect/skills/gate-protocol/SKILL.md:20-25`; "the later phases are re-approved or" / "revised in turn." — `plugins/architect/commands/revise.md:20-21`; `tests/integration/cap08/TS-814.test.ts:37-38` approves a `stale` `20-plan` with exit code 0; "**So that** no such plan reaches G3 unnoticed" — `10-spec/20-capabilities/CAP-01-planning/stories.md:103`. C007-TS-149 runs `sdd lint` on `stale`; every row of C007-TS-158 is reopened by `sdd change revise`.
- **Why it matters:** After a revision of the spec, the plan is `stale` and is re-approved. In a conductor session the lint and `sdd gate show` run while it is stale (0 errors), the conductor sets `in-review`, P-01 answers Approve, and only then `sdd gate approve` refuses with ERR-CLI-010. By the bare CLI the same plan is approved from `stale` without a finding, also when its content was edited and a demo was dropped. The result then depends on the path, for old and for new plans, against the "one stated way" of C007-US-110, and no text or scenario covers it.
- **Suggested fix:** State in C007-REQ-124 (or C007-IF-01 §12) what holds for a stale plan that goes to G3, within the answer to Q-legacy-01, and add two rows: `stale` approved directly, and `stale` set `in-review` and then approved. If the second is meant to be refused, say that the lint and the summary are run on the status in which the plan is approved, or name the accepted difference so that P-01 sees it at G2.
- **Status:** resolved (re-review 2026-11-24): Q-stale-01 makes a stale plan open (`10-spec/40-domain/glossary-delta.md:44`, `10-spec/50-interfaces/plan-demos.md:303-311`, `:419-422`); C007-TS-149 (`stale` rows), C007-TS-159 (both paths) and C007-TS-160 (summary) pin it, and each result agrees with `src/gate/gate.ts:129-144` as read. The one existing test that it reaches is named (E-223, architecture §9.3)

### CR-3 — C007-DOD-013 forbids the code change that the scope and C007-REQ-301 allow
- **Severity:** major
- **Refs:** C007-DOD-013, C007-REQ-301, C007-COMP-07, C007-IF-01
- **Evidence:** "its code changes only if a test shows that it must, and C007-IF-01 §9 expects no change" — `10-spec/10-context/scope.md:21`; "the requirement is verified by tests, and the code changes only if one of them shows that it must (C007-DEC-004 has the file in scope)" — `10-spec/20-capabilities/CAP-03-workspace/requirements.md:17`; against "not `src/workspace/upgrade.ts` (C007-IF-01 §9)" — `10-spec/70-dod.md:39`, and "`src/workspace/upgrade.ts` does not change." — `10-spec/50-interfaces/plan-demos.md:295`.
- **Why it matters:** C007-DEC-004 and ideation §5 have the file in scope. If one of C007-TS-301 to C007-TS-316 fails on today's code, the implementer is allowed to change the file by C007-REQ-301 and fails the DoD by doing so. The only way out is a defect or a waiver.
- **Suggested fix:** In C007-DOD-013 name the file as "unless a scenario of C007-CAP-03 failed on the code of the G3 approval commit, the test run recorded", and word C007-IF-01 §9 and architecture §9.2 as an expectation.
- **Status:** resolved (re-review 2026-11-24): the item lists the file under a condition (`10-spec/70-dod.md:56`), and C007-IF-01 §9 and architecture §9.2 state an expectation (`10-spec/50-interfaces/plan-demos.md:351-352`, `10-spec/60-architecture/architecture.md:446-447`). The condition itself: CR-24

### CR-4 — After one failed planner eval run, the DoD cannot be met: the route that the spec offers always breaks its own limits
- **Severity:** major
- **Refs:** C007-NFR-101, C007-NFR-601, C007-DOD-002, C007-DOD-008, C007-DOD-009
- **Evidence:** "≤ 3.00 USD per planner eval case; ≤ 5 USD per plan task" — `10-spec/30-nfr/nfr.md:25`; "The sums take every recorded cost in full, with the overshoot and with failed and repeated sessions" — same file `:24`; "no further session of that case starts before P-01 decides, the 10-run check of DOD-G-01 included" — same file `:26`; "the session caps and both sums are within the threshold of C007-NFR-101; and no session of a case started after the sum of that case had reached 3.00 USD without P-01's recorded answer" — `10-spec/70-dod.md:35`; "in 3 of 3 runs of its planner eval case" — same file `:28`; "in each of the three runs at most one third of the entries" — same file `:34`; "before DOD-G-01's 10-run check (about 6 USD)" — `10-spec/questions-log.md:78`. Three planner runs of CHG-005 cost 1.81 to 2.04 USD (`evals/results/t015-floor-C005-TS-14*.json:16`, `t015-floor-C005-TS-121*.json:16`).
- **Why it matters:** A 2 of 3 result goes to P-01. If P-01 allows the 10-run check and it passes 9 of 10, DOD-G-01 is met, but C007-DOD-002 and C007-DOD-008 (each of the three runs), C007-NFR-601 (the 3 runs) and both sums of C007-NFR-101 are not, and the second half of C007-DOD-009, which foresees sessions beyond 3.00 USD with P-01's answer, contradicts its first half. The usual case, a skill text corrected and run again, breaks the 3.00 USD too (two batches of three are about 3.6 to 4 USD). A result of 1 or 0 of 3 has no rule. The implementer ends in a waiver for a path that P-01 already decided to steer.
- **Suggested fix:** Make the limits of the sums and the pass rule "unless P-01's recorded answer sets another one for that case", say which runs count after a 10-run check and after a text correction, and extend the stop rule to every result below 3 of 3.
- **Status:** resolved (re-review 2026-11-24): limits and pass rule yield to P-01's recorded answer, the stop rule covers every result below 3 of 3, and the counted runs after a 10-run check and after a correction are stated (`10-spec/30-nfr/nfr.md:25-27`, `:37`); C007-DOD-002, C007-DOD-008, C007-DOD-009 and the note on DOD-G-01 follow (`10-spec/70-dod.md:45`, `:51`, `:52`, `:63-67`)

### CR-5 — When the archive task is the carrier task, the demo waits for P-01's go-ahead or is not run at all
- **Severity:** major
- **Refs:** C007-REQ-112, C007-REQ-113, C007-CON-01, C007-NG-05, C007-GOAL-04, C007-IF-01, C007-TS-130, C007-TS-154, C007-TS-155, C007-TS-210
- **Evidence:** "is often the last covered task of the last milestone and then carries its" — `10-spec/50-interfaces/plan-demos.md:195`; "Only on an explicit yes: run the archive task's steps (including `sdd archive <NNN>`), commit," — `.claude/skills/sdd-implement/references/close-out.md:35`; "In an Architect conductor session the owner may prefer `/architect:archive <NNN>` — offer it." — same file `:39`; "Run `sdd archive <NNN>` and report its last line" — `plugins/architect/commands/archive.md:17`; "a required P-01 step per milestone or per task" — `10-spec/10-context/problem-and-goals.md:47`. The evidence for an unchanged implementer (E-15, E-16, E-157) covers the task loop only; no entry reads `close-out.md`.
- **Why it matters:** C007-REQ-112 places the demo of the last milestone in the last covered task of the list. Where that is the archive task, `sdd-implement` takes it out of the loop, runs its steps only after P-01 says yes, and offers P-01 a command that runs `sdd archive` alone, without the task's Verification. The demo of the last milestone then depends on a P-01 step (C007-NG-05), comes after everything else, or is skipped, although it may show the change's last feature. This is the risk of ideation §9, last row, for the one milestone where C007-IF-01 §5.4 calls the case frequent.
- **Suggested fix:** Let `After` name the last covered task other than the archive task, unless the Expected result shows the archive itself; change C007-REQ-112, the glossary term "Covered tasks", C007-IF-01 §4 and §5.4, and the rows of C007-TS-130, C007-TS-154, C007-TS-155 and C007-TS-210 that follow. Say what happens to a demo of the archive itself when P-01 uses `/architect:archive`.
- **Status:** resolved (re-review 2026-11-24): Q-archive-01 in C007-REQ-112 and C007-REQ-113 (`10-spec/20-capabilities/CAP-01-planning/requirements.md:126`, `:135`), C007-IF-01 §4 and §5.4 and the glossary terms; C007-TS-154, C007-TS-155, C007-TS-162 and C007-TS-210 (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:189-190`, `:201`) pin it; evidence E-202 to E-205 matches the files as read. New point: CR-23

### CR-6 — The proof of C007-NFR-601 passes with a token demo
- **Severity:** major
- **Refs:** C007-NFR-601, C007-TS-107, C007-TS-108, C007-TS-152, C007-DOD-008
- **Evidence:** `And when it is a demo row, its "Steps" perform the command that the spec of the change names as its entry point, and its "Expected result" is not empty` — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:148`; `And when the row of the first milestone is an exception row, the "Steps" of that first demo perform the command that the spec of change 002 names as its entry point` — same file `:161`; `| the 5th of 6 entries carries the demo of C002-M-01 and the 2nd that of C002-M-02                             | 1      | 6       | pass   |` — same file `:181`; "the first demo being the demo block whose carrier task comes first in that list" — `10-spec/30-nfr/nfr.md:36`; "rubric items judge demo substance; the catalogue gives concrete examples; the eval checks demo content" — `00-ideation/ideation.md:131`.
- **Why it matters:** Two gaps. (1) Steps such as `orders export --help` or `orders export --version` perform the entry-point command, and the usage line is a non-empty Expected result, so a token demo in the first task passes C007-TS-107 and C007-TS-108; no row of C007-TS-152 shows it. (2) When the first milestone is a demo row, the steps of the earliest demo are not checked: in the quoted row the demo of the second milestone, for example `node --version`, gives the measure, while the demo that runs the entry point stands at the 5th of 6 entries (67 %, inside the baseline of 48 % to 95 %). C007-TS-113 narrows the second gap but is not part of the measure. The number compared with tier C of the survey (the headline result) would then prove little.
- **Suggested fix:** Measure the earliest demo row whose `Steps` perform the entry point with the input of one of its `Scenarios`, and exclude calls that only print help or a version; add to C007-TS-152 a row with `orders export --help` (fail) and change the quoted row so that the entry-point demo is the one measured.
- **Status:** resolved (re-review 2026-11-24): the measure is the first entry-point demo (`10-spec/30-nfr/nfr.md:36`; rule `10-spec/20-capabilities/CAP-01-planning/acceptance.md:55-58`), and C007-TS-152 has rows for help, version, another command, other input and a row without a scenario (`:207-215`). New point: CR-27

### CR-7 — The check of G-4 is not made on a generated full plan: run F writes no task file
- **Severity:** major
- **Refs:** C007-GOAL-04, C007-US-105, C007-REQ-113, C007-REQ-116, C007-TS-120, C007-TS-123, C007-TS-124, C007-TS-132
- **Evidence:** "in the dev-tier eval, an implementer following the generated hand-off top to bottom is" / "directed to run each milestone's demo once that milestone's tasks are done" — `00-ideation/ideation.md:72-73`; "the check of G-4, on the generated hand-off of C007-US-105" — `10-spec/10-context/problem-and-goals.md:31`; "write `10-strategy.md`, `40-work-breakdown.md` and the Ordered task list section of `handoff.md`; no task files" — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:35`; `And each task that an "After" names holds its demo-run step and its demo-run entry with its evidence place` (the given plan of run R) — same file `:436`; "After writing, run `sdd lint <NNN> --phase 20-plan` and `sdd trace <NNN>` and fix the findings" — `plugins/architect/agents/sdd-planner.md:21`.
- **Why it matters:** The demo-run step and entry are observed on a generated lite plan (run L) and on a revision of a given full plan that already shows the form in its task files (run R). No scenario observes that the planner, writing a full plan, puts the demo run into the task files of its milestones. That is the main case of C007-DEC-002 and the approved check of G-4, and no text declares the reduced check. Run F also sets the planner against its own rules: without task files, every task ID of the strategy and the hand-off is a TR-12 finding and every requirement a TR-06 finding that the brief does not let it fix, which costs turns under the 1.00 USD cap.
- **Suggested fix:** Let run F write its task files, or those of the carrier tasks, and add rows F to C007-TS-124 and C007-TS-132, after checking the cost against the cap; or state in C007-GOAL-04 and the scope that the full case is observed on a revision only, so that P-01 accepts it at G2.
- **Status:** resolved (re-review 2026-11-24): Q-runf-01; run F writes the files of the carrier tasks and is told to leave the findings of the absent ones (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:51`), rows F stand in C007-TS-124 (`:429`) and C007-TS-132 (`:579`), and C007-GOAL-04 names the check (`10-spec/10-context/problem-and-goals.md:31`). The first run is the cost probe (C007-NFR-101). New point: CR-26

### CR-8 — The skill-text scenarios of C007-CAP-01 have no rule that decides when a text "states" a rule
- **Severity:** major
- **Refs:** C007-DOD-001, C007-TS-103, C007-TS-111, C007-TS-112, C007-TS-114, C007-TS-115, C007-TS-117, C007-TS-122, C007-TS-125, C007-TS-127, C007-TS-133, C007-TS-137, C007-TS-139, C007-TS-153, C007-TS-154
- **Evidence:** `among these, a "skill-text test" or a "template test" reads a shipped text of the source plugin` (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:19-20`, the whole definition); `that a carrier task holds one step and one entry and that a task that no "After" names holds neither` — same file `:407`; `that a "foundation" row is carried in the same way as a demo row` — same file `:409`; in contrast "It starts a new item at each item number, joins the lines of an item with one space and compares without regard to case." — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:14-15`, with the words that an item must hold.
- **Why it matters:** C007-DOD-001 makes every Examples row an automated case of `npm run check`. A script cannot decide that a text has a meaning. Without required words, the implementer writes the text and chooses the words that the test looks for, so the test passes by construction, and two testers get different results. These rows are the only check of several requirements on the planner (C007-REQ-106, C007-REQ-107, C007-REQ-110 outside run R, the archive-task rule, the lite order of C007-REQ-108).
- **Suggested fix:** Define the comparison for C007-CAP-01 as C007-CAP-02 does (normalised text of a named section or paragraph, without regard to case) and give for each row the words or the literal text that must stand there, for example the step text of C007-IF-01 §5.1.
- **Status:** resolved (re-review 2026-11-24): the comparison rule defines section, block, "states" and "literal" (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:30-37`), and every row gives words or a literal text. The section names that the scenarios use exist as headings of the planning and phase-plan skills

### CR-9 — The change of the phase procedure at the hand-off step, and two more duties, exist only in the component catalogue
- **Severity:** major
- **Refs:** C007-REQ-112, C007-REQ-107, C007-COMP-01, C007-COMP-02, C007-COMP-03, C007-TS-112, C007-TS-120
- **Evidence:** "and have it confirmed against the Ordered task list in step 6" — `10-spec/60-architecture/architecture.md:60`, realizing C007-REQ-107 only, whose statement covers the time before the tasks are cut; C007-TS-112 reads `the step "Work breakdown and tasks"` — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:240`; step 6 today dispatches the planner "for `70-risks.md`, `75-rollout.md`, `78-observability.md` (when NFRs" / "exist) and `handoff.md` with its ordered task list." — `plugins/architect/skills/phase-plan/SKILL.md:43-44`; "Write only the plan files the brief names." — `plugins/architect/agents/sdd-planner.md:16`; "name the demos in the digest" — architecture `:40`; "the planner then adds them from the planning skill" — `10-spec/50-interfaces/plan-demos.md:337`.
- **Why it matters:** C007-REQ-112 is triggered when the Ordered task list is written, in the second dispatch (step 6). That brief names neither `10-strategy.md` nor the task files, so the planner may not correct `After`, the demo-run step or the entry when the list gives another last task. No requirement and no scenario asks for the change of step 6, and run F hides the case because one brief covers the strategy and the list. Likewise without a requirement or scenario: the demos in the digest (C007-COMP-01), and a planning skill that gives the `Try it` line and the template parts for an override without them (C007-COMP-02, C007-IF-01 §10).
- **Suggested fix:** Add to C007-REQ-107, or as a requirement of its own, that the phase-plan skill has the planner confirm and, where needed, correct `After` and the demo run in the hand-off step, with these files in the brief, and extend C007-TS-112. Back the two other duties by a requirement or remove them.
- **Status:** resolved (re-review 2026-11-24): C007-REQ-125 with C007-TS-163 (`10-spec/20-capabilities/CAP-01-planning/requirements.md:241-248`, `acceptance.md:992-1003`), realized by C007-COMP-03 (`10-spec/60-architecture/architecture.md:61`); the digest duty is gone, the form for an override is C007-TS-153, and no skill text asks for the `Try it` line (C007-REQ-117)

### CR-10 — The Given of C007-TS-304 makes its Then false: one scenario of the fixture rows is defined nowhere
- **Severity:** minor
- **Refs:** C007-TS-304, C007-TS-308, C007-REQ-301
- **Evidence:** ``| R4 | demo: After `C001-T-004`, Steps "node cli.mjs export --customer Ana", Expected result "orders.csv opens with 2 rows", Scenarios `C001-TS-102` |`` — `10-spec/20-capabilities/CAP-03-workspace/acceptance.md:24`; `Then the output holds no LINT-DEMO-001, LINT-PLAN-001, TR-12 or TR-13 finding that names "20-plan/10-strategy.md"` — same file `:70`; the fixture is the change as scaffolded (`:14`), and the lite spec template defines one scenario only, `Scenario: {{P}}-TS-101` — `plugins/architect/templates/lite/10-spec/spec.md:39`; a plain-text reference to an undefined ID is an error — `src/lint/rules/tr-12.ts:12`.
- **Why it matters:** C007-IF-01 §2.5 wants the IDs of the cells as plain text, so row R4 gives a TR-12 finding in the strategy, and the scenario fails as written.
- **Suggested fix:** Say in the upgrade fixture that `10-spec/spec.md` defines both scenarios that the rows name.
- **Status:** resolved (re-review 2026-11-24): the fixture's spec defines both scenarios (`10-spec/20-capabilities/CAP-03-workspace/acceptance.md:17-18`). The same Then meets the guidance comment: CR-20

### CR-11 — The measured cost of a planner run is misread: 0.60 to 0.65 USD, not "0.60 to 0.61", and up to 0.71 USD over all cases
- **Severity:** minor
- **Refs:** C007-NFR-101, C007-REQ-111
- **Evidence:** "1.856 in total (0.60 to 0.61 per run)" — `10-spec/evidence/spec-evidence.md:269` (three runs of at most 0.61 sum to 1.83); the file gives 0.6124, 0.5959 and 0.6473 (`evals/results/t015-floor-C005-TS-142-2026-11-18T21-16-00-881Z.json:23`, `:379`, `:716`); "0.51 to 0.61 USD for a whole lite plan (E-182, E-183), 1.86 USD for three such runs (E-183)" — `10-spec/30-nfr/nfr.md:28`; "One run of this repository's planner was measured at 0.22 to 0.61 USD (E-181, E-182, E-183)." — `10-spec/20-capabilities/CAP-01-planning/requirements.md:110`; "whole-plan runs measured 0.51 to 0.71 USD" — `10-spec/questions-log.md:78`. Higher runs: 0.6932 (`t015-floor-C005-TS-121-…json:391`), 0.7073 (`t015-floor-C005-TS-141-…json:447`), 0.7045 (`t015-floor-C005-TS-143-…json:413`).
- **Why it matters:** The numbers that P-01 decided on (0.71) and the numbers that the spec gives as measured (0.61) differ, and the full-plan cases C005-TS-141 and C005-TS-143, the nearest to runs F and R, are not cited (constitution, principle 5).
- **Suggested fix:** Correct the evidence row and E-183, add the three other cases, and use one range in C007-NFR-101, C007-REQ-111 and current-state item 8.
- **Status:** resolved (re-review 2026-11-24): E-183 and E-199 to E-201 match the `cost_usd` lines of the four result files; one range, 0.22 to 0.71, in `10-spec/30-nfr/nfr.md:28`, `10-spec/20-capabilities/CAP-01-planning/requirements.md:110` and `10-spec/10-context/current-state.md:65`

### CR-12 — Code facts without an evidence entry, and one fixture that the list of reached places leaves out
- **Severity:** minor
- **Refs:** C007-COMP-06, C007-DOD-006, C007-DOD-011
- **Evidence:** "and have no entry yet." — `10-spec/60-architecture/architecture.md:12` (facts marked "read", three rows of §9.3 among them, `:436-438`); "every scenario automated or recorded, every" / "claim about code backed by an evidence entry." — `.sdd/_constitution/constitution.md:23-24`; "A further place of one of these roles that a run shows counts with" — `10-spec/70-dod.md:18`; ``write(root, `${DIR}/20-plan/plan.md`, PLAN);`` — `evals/cap08/revise.mjs:131`, with the status `draft` set at `:132` (a lite plan with a Strategy text and no checkpoint table; fixture of C001-TS-815, `evals/cap08/TS-815.eval.mjs:15`).
- **Why it matters:** The fixture of C001-TS-815 gives an open lite plan that the new rule reports, role (c) of the DoD, and it is in no row of §9.3. The catch-all clause needs a run that shows it, and that eval is paid and not run here.
- **Suggested fix:** Give the facts marked "read" evidence entries, add the fixture to §9.3, and say in the DoD how a missing place of role (c) is found without a paid run (for example by building every eval fixture and linting it).
- **Status:** resolved (re-review 2026-11-24): no "read" mark is left in `10-spec/60-architecture/` and `10-spec/50-interfaces/`; E-206 to E-216 and E-241 to E-244 back the facts (E-206, E-208, E-210, E-211, E-213, E-214 and E-241 to E-244 were compared with the code and match it, line numbers of `70-dod.md` apart, CR-29); the fixture has its row (`10-spec/60-architecture/architecture.md:462`), and the DoD builds and lints every eval fixture without a model session (`10-spec/70-dod.md:31-34`, `:54`). Three facts without an entry: CR-29

### CR-13 — Three new cap exceptions change a contract and a pinned test that no text of the spec names
- **Severity:** minor
- **Refs:** C007-NFR-101, C007-DOD-009, C007-COMP-09, C007-IF-01
- **Evidence:** "given by a row of the cap exceptions for that case" — `10-spec/70-dod.md:35`; `assert.equal(CAP_EXCEPTIONS.length, 94);` — `tests/integration/cap06/cap-exceptions.test.ts:321` (the whole list is pinned from `:206`, the session caps at `:335-336`); "Cap exceptions in force: the rows of the C002-IF-010 §2.2 table" — `evals/harness/caps.mjs:69`; "C007-IF-01 §11 states the" / "deltas to C001-IF-06 §3 and to the task body of C001-IF-03 §3" — `10-spec/50-interfaces/README.md:10-11`.
- **Why it matters:** The rows are needed for C007-NFR-101 and break that test. The interface registry claims a complete list of deltas, and DOD-G-04 is checked against it.
- **Suggested fix:** Name the three rows as a delta to C002-IF-010 §2.2 in the interface registry, and the test among the tests that the change touches (scope §1 or architecture §9).
- **Status:** resolved (re-review 2026-11-24): the delta and its three rows stand in `10-spec/50-interfaces/README.md:27`, `:33-45`; the test is named in `10-spec/10-context/scope.md:22`, architecture §9.4 and C007-DOD-009, with E-232 to E-237, which match the test as read

### CR-14 — The evidence reference that the ideation puts into the demo block is left out without a word
- **Severity:** minor
- **Refs:** C007-REQ-102, C007-REQ-116, C007-US-101, C007-US-106
- **Evidence:** "per-milestone demo block (steps, expected visible result," / "TS IDs, evidence reference) or exception (closed reason + sentence)" — `00-ideation/ideation.md:118-119`; "the four parts `After` (the ID of one task of the change), `Steps`" — `10-spec/20-capabilities/CAP-01-planning/requirements.md:28`.
- **Why it matters:** P-01 reads the demo table at G3 and after it. The evidence place stands only in the carrier task, so P-01 opens another file to find it, or derives it from `After`. That may be intended (one fact in one place), but the departure from the approved direction is not stated.
- **Suggested fix:** State it in the Rationale of C007-REQ-102 or C007-REQ-116 (the place follows from `After` by C007-IF-01 §6), or add the reference to the form.
- **Status:** resolved (re-review 2026-11-24): stated in the Rationale of C007-REQ-102 and of C007-REQ-116 and in C007-IF-01 §6 rule 3 (`10-spec/50-interfaces/plan-demos.md:263-265`)

### CR-15 — After the upgrade a carried row is no "demo block" by the glossary
- **Severity:** minor
- **Refs:** C007-REQ-301, C007-TS-302, C007-TS-303, C007-IF-01
- **Evidence:** "The part of a milestone of a full plan that states its demo, one row of the demo table (C007-DEC-002)" — `10-spec/40-domain/glossary-delta.md:21`; "where each of its rows stands as one demo block or one demo exception in the form of C007-IF-01" — `10-spec/20-capabilities/CAP-03-workspace/requirements.md:16`; "Without a `Milestone` column it names no milestone." — `10-spec/50-interfaces/plan-demos.md:296`.
- **Why it matters:** Directly after the command no row is part of a milestone, and the form of the full table (§2.1, §2.3) is not met. The second half of the statement can be observed only after the planner's edit that C007-TS-302 makes, so the outcome of the command itself is the moved lines.
- **Suggested fix:** End the statement with what the command does (the lines unchanged in `10-strategy.md`, read by C007-IF-01 §2.4 as rows of the demo table), and leave the milestone to C007-IF-01 §9.
- **Status:** resolved (re-review 2026-11-24): the statement ends with the moved lines as C007-IF-01 §2.4 reads them (`10-spec/20-capabilities/CAP-03-workspace/requirements.md:16`), and the glossary term covers a carried row (`10-spec/40-domain/glossary-delta.md:21`)

### CR-16 — Lint time with the new rule is claimed under DOD-G-05 without a DoD item or a record
- **Severity:** minor
- **Refs:** C007-DOD-007, C007-COMP-06, C001-NFR-101, C001-NFR-102
- **Evidence:** "coverage (C007-DOD-007), full and quick lint time with the new rule, and the eval session caps of C002-NFR-105" — `10-spec/70-dod.md:59`. Every other inherited limit of that paragraph names its item; the method of C001-NFR-101 is `bench/lint.mjs`, which no step of `npm run check` runs (E-93).
- **Why it matters:** The rule runs in `--quick` mode on every write. The implementer has no item that asks for the two benches and no place for their result.
- **Suggested fix:** Add the two bench runs to C007-DOD-011 or give them an item of their own.
- **Status:** resolved (re-review 2026-11-24): C007-DOD-011 asks for both benches, their `pass` line (printed by `bench/lib.mjs:50`) and their result files (`10-spec/70-dod.md:54`), and the note on DOD-G-05 names the item (`:79`)

### CR-17 — Two states of a plan have no row: a lite change without `plan.md`, and a stopped change
- **Severity:** minor
- **Refs:** C007-REQ-123, C007-REQ-124, C007-TS-146, C007-TS-148, C007-TS-149
- **Evidence:** "**Runs** when the folder is not under `.sdd/_archive/`, the status is `draft`, `in-review` or `in-revision`, and the plan" / "file exists. Otherwise the rule reports nothing for the change." — `10-spec/50-interfaces/plan-demos.md:255-256`; the full counterpart is the first row of C007-TS-146 (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:754`), a lite one does not exist; "The plan of a change outside `.sdd/_archive/` whose `20-plan` phase is `draft`, `in-review` or `in-revision`" — `10-spec/40-domain/glossary-delta.md:38`; `if (changeStatus === "stopped" || changeStatus === "archived") throw` — `src/gate/gate.ts:132`.
- **Why it matters:** C007-REQ-123 read alone reports a missing `plan.md` ("holds no complete checkpoint row"), the contract does not. A change stopped at G3 keeps an open plan by the definition, so a plan of before CHG-007 raises an error in every workspace lint after the update, and no gate can clear it. C007-US-110 promises a stated treatment.
- **Suggested fix:** Add the lite row, and say in the term "Open plan" whether a stopped change counts, with a row in C007-TS-149.
- **Status:** resolved (re-review 2026-11-24): C007-REQ-123 names a file that exists, C007-TS-161 is the lite counterpart, the term covers stopped changes (`10-spec/40-domain/glossary-delta.md:44`), and C007-TS-149 (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:909-911`, `:921`) and C007-TS-150 hold rows

### CR-18 — A comment line between two rows has two readings
- **Severity:** minor
- **Refs:** C007-IF-01, C007-CON-06, C007-TS-148, C007-TS-157
- **Evidence:** "Frontmatter, the lines of fenced code blocks, and the text of HTML comments, which may span lines. So a" / "commented-out row is no row." — `10-spec/50-interfaces/plan-demos.md:73-74`; "A run of consecutive lines whose first non-blank character is `|`. Its first line is the header" — same file `:75`.
- **Why it matters:** When one row of several is commented out, the rest of its line is blank. Read as a blank line it ends the run, and the next row becomes the header of a table that is no demo table, so complete rows after it are lost and their milestones reported; read as a line left out, the run goes on. The scenarios comment out the only row, which does not tell the two apart.
- **Suggested fix:** Say which reading holds and add a row to C007-TS-157 with a commented row before a complete one.
- **Status:** resolved (re-review 2026-11-24): rules 2 and 3 leave such a line out whole, and the run goes on (`10-spec/50-interfaces/plan-demos.md:79-85`); two of the three new rows of C007-TS-157 tell the readings apart (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:809`, `:811`)

### CR-19 — C007-REQ-108 is observed on run F only: the brief of run R gives the order, and checkpoint rows have no run
- **Severity:** minor
- **Refs:** C007-REQ-108, C007-TS-113, C007-TS-114, C007-TS-123
- **Evidence:** "No brief names a demo, a" / "milestone order, a task order or an evidence place, so each comes from the skills and templates." — `10-spec/20-capabilities/CAP-01-planning/acceptance.md:29-30`; `When the planner applies the brief of run R: add task "C004-T-007" to "C004-M-01", after "C004-T-002" and before "C004-T-003" in "depends_on"` — same file `:437`; the Examples of C007-TS-113 have the rows F and R (`:262-263`).
- **Why it matters:** In run R the dependencies that the brief gives allow one place only for the new task, so the row R of C007-TS-113 passes whatever the planner prefers, and the sentence about the briefs does not hold for it. For checkpoint rows the order is checked by text alone (C007-TS-114), which the head of the file does not say.
- **Suggested fix:** Correct the sentence, drop or re-cut row R (a new task whose dependencies leave a choice), and state that the lite order is checked by the text test and the rubric.
- **Status:** resolved (re-review 2026-11-24): the sentence names the two dependencies of run R (`10-spec/20-capabilities/CAP-01-planning/acceptance.md:41-43`), the new task has three possible places (`:488`), the Rationale of C007-REQ-108 states the lite check, and C007-REQ-205 now makes it (head of this report)

## Rubric

### Revision of 2026-11-25
Applied to the reviewed set of this edition (frontmatter and head).

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | n/a: no story changed or linked |
| stories | S2 Value / outcome stated | n/a: as S1 |
| stories | S3 INVEST | n/a: as S1 |
| stories | S4 Every story has ≥ 1 requirement | n/a: as S1 |
| stories | S5 Out of scope stated where a neighbour exists | n/a: as S1 |
| stories | S6 Traces to the ideation | n/a: as S1 |
| requirements | R1 Singular outcome | n/a: no statement changed; C007-REQ-111 is linked by its Rationale |
| requirements | R2 Testable | n/a: as R1 |
| requirements | R3 Unambiguous | n/a: as R1 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | n/a: as R1 |
| requirements | R6 Complete | pass |
| requirements | R7 Consistent | CR-38 |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | n/a: no delta line changed |
| requirements | R12 Priority set | n/a: as R1 |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass |
| NFRs | N4 Feasible method and environment | pass |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Every REQ has an AC, every AC a scenario | n/a: one clause of the head of `acceptance.md` changed, no criterion and no scenario |
| acceptance | A2 Scenarios observable and concrete | n/a: as A1 |
| acceptance | A3 One behaviour per scenario | n/a: as A1 |
| acceptance | A4 Error and abuse cases present | n/a: as A1 |
| acceptance | A5 n/a cells justified | n/a: as A1 |
| domain | D1 Entities with attributes, owner, invariants | n/a: no domain part changed |
| domain | D2 Lifecycles with a diagram | n/a: no domain part changed |
| interfaces | D3 Interfaces parse and name their errors | pass |
| architecture | D4 Components with ID, responsibilities, requirements | pass |
| architecture | D5 Decisions with alternatives recorded | pass |
| DoD | O1 Every REQ and NFR covered | pass |
| DoD | O2 Evidence types fit | pass |
| DoD | O3 Global items referenced | pass |
| index | X1 Index is navigation only | n/a: the index did not change |

### Closing re-review of 2026-11-24 (kept)
Applied to the reviewed set of that edition.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete | CR-34, CR-36 |
| requirements | R7 Consistent | CR-35 |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | CR-37 |
| requirements | R12 Priority set | pass |
| NFRs | N1 ISO 25010 category | n/a: no NFR changed or linked since the second re-review |
| NFRs | N2 Metric with unit | n/a: as N1 |
| NFRs | N3 Threshold set | n/a: as N1 |
| NFRs | N4 Feasible method and environment | n/a: as N1 |
| NFRs | N5 Covered by a DoD item | n/a: as N1 |
| acceptance | A1 Every REQ has an AC, every AC a scenario | pass |
| acceptance | A2 Scenarios observable and concrete | CR-35, CR-37 |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | CR-36 |
| acceptance | A5 n/a cells justified | pass |
| domain | D1 Entities with attributes, owner, invariants | n/a: no domain model; the demo parts are text of a plan artifact (glossary delta) |
| domain | D2 Lifecycles with a diagram | n/a: no state of its own; the phase statuses are those of CHG-001 |
| interfaces | D3 Interfaces parse and name their errors | pass |
| architecture | D4 Components with ID, responsibilities, requirements | CR-35, CR-36 |
| architecture | D5 Decisions with alternatives recorded | CR-37 |
| DoD | O1 Every REQ and NFR covered | pass |
| DoD | O2 Evidence types fit | pass |
| DoD | O3 Global items referenced | pass |
| index | X1 Index is navigation only | pass |

## Why no further findings

### Revision of 2026-11-25
One new finding in this edition; what was checked without one:

- **NFR.** Threshold, Method, Environment and Rationale of C007-NFR-101 were read against the log entry, the two stops in `docs/chg007-evidence.md`, Q-early-02, Q-runf-01 and C007-CON-04. Each value has a unit and a source; the costs in the Rationale (six, three and three sessions, sums, ranges) match the result files; "limit of the case" is one term in the Threshold and in the stop rule; "a later recorded answer" keeps the way of CR-4 open. The Threshold names the plan task C007-T-012, which resolves, and gives its meaning ("which runs case F"), so it does not depend on the plan's numbering alone.
- **DoD.** Each clause of C007-DOD-009 was checked on the recorded table (head of this report). The exception for session 1 says what it exempts (the cap and the count) and what it does not (the table, both sums). The closing note separates runs and pass floor from cap and limits. C007-DOD-002 and C007-DOD-008 name no cap. The notes on DOD-G-01, DOD-G-04 and DOD-G-05 fit the new values.
- **Interfaces.** The three rows keep the form of the delta; only the session cap changed. C002-IF-010 §2.2 was read (`.sdd/_archive/002-multi-platform-targets/10-spec/50-interfaces/eval-runner.md:608-684`): match, refusals and the meaning of a session cap hold for any value, so "no text of it but the table changes" is still true.
- **Requirements, acceptance.** Every mention of C007-NFR-101, C007-DOD-009, Q-early-02, a session cap or a USD value in `10-spec/` was read; C007-REQ-111 is the one that did not follow (CR-38). The clause in `acceptance.md:46` gives its reason by reference, and the reason holds at the new cap (Q-runf-01).
- **Context and log.** Scope OQ-4 and current-state item 8 say what changed and where it stands. The log entry gives P-01's words verbatim, says that no question was asked and why no candidates exist, and names its second-hand source as such; that the decision has no options of its own is therefore stated and is P-01's.
- **Not checked.** P-01's two answers in the other session beyond their record; the findings CR-34 to CR-37, which the brief leaves as they are; the content of the stale plan beyond the places that name a cap or a limit.

### Closing re-review of 2026-11-24 (kept)
The report had more than two open findings; this section says what was checked without one.

- **Requirements.** C007-REQ-203 to C007-REQ-205 name meanings inside their question. That is one outcome (an item whose terms are unreadable is not applied as asked; head of `10-spec/20-capabilities/CAP-02-quality/requirements.md`), unlike the catalogue and the terms of CR-32, so R1 passes. The repetition of one fact in two shipped texts is stated as an exception with its reason, and the phrase that C007-REQ-203 cites stands in the constitution. Ideation §5 was read: it names neither the critic's agent file nor a step 7.
- **Acceptance.** The words of C007-TS-201 to C007-TS-209 were compared with the glossary, C007-REQ-109 to C007-REQ-111 and C007-IF-01 §5.3 and §5.4: the same terms. All rows of C007-TS-202, 204, 206, 208 and 210 were played with the rubric words alone; only the three of CR-35 need more. The new step of C007-TS-110 was played on plans with a release or close row at the end, in the middle and absent. Coverage rows of C007-REQ-105, 111, 112, 113, 126 and 127 cite rows that exist.
- **Architecture, interfaces.** F1, F2, F4, F5, F6, 8.2, 8.7 and 8.8 were read against the statements; each of the 91 scenarios stands in a flow or in the text below the flows, C007-TS-164 and C007-TS-165 in the text.
- **DoD, index.** C007-DOD-010 and C007-DOD-012 cover the new requirements; the counts of the index match the files (13 stories, 34 requirements, 34 criteria, 91 scenarios).
- **Not checked.** Mermaid rendering; evidence entries other than E-253 and the lines of section 8 that CR-33 cites.
