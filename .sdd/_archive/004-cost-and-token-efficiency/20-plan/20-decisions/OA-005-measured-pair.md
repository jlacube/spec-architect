---
id: C004-OA-005
artifact: plan/option-analysis
change: CHG-004
phase: 20-plan
status: draft
title: "The measured pair: change, rule, sessions and spend"
---

# C004-OA-005 — The measured pair: change, rule, sessions and spend

## Problem

C004-GOAL-08 and C004-US-106 ask what planning with Architect costs against a plain session; C004-REQ-120 makes the README report
one measured pair with both totals, both working times and the differences between the two results, as one example and not as a
general ratio. Q-compare-01 ("1 + 2") and C004-DEC-005 item 3 set the frame: the same small change planned with and without
Architect. The plan must fix which change, what counts as "planned without Architect", in which sessions, and at what spend (OQ-10).

What binds the choice:

- **Version.** The pair is measured with the Architect version that the next release ships (C004-REQ-120 rationale, critic re-review
  point 6; `../../10-spec/10-context/scope.md` §6). The README of that release reports it, so the pair runs after the final
  implementation commit and its bundle (C004-DOD-013) and before the release commit, with agent files unchanged in between. The
  Claude Code plugin of that version is the folder `plugins/architect/` at that commit: the packages of C004-DOD-014 are the
  Copilot and OpenCode packages, and no Claude Code plugin artifact exists before the release (critic CR-5).
- **No toy chain figure.** The toy chain of C004-DEC-005 (58.17 USD notional, 16 sessions) has no token figures and is not used.
- **Unit and working time.** Total with cache reads and output beside it (C004-DEC-005 item 2); working time never counts waiting for
  P-01 (Q-speed-01).
- **Measuring tools.** The usage verb totals a change's phase windows where usage reading is on (C004-REQ-104 to C004-REQ-110); a
  plain session has no change and no gate, so its totals come from the measuring script `scripts/measure/session-usage.mjs`, the
  method the usage verb takes over (E-109 to E-112). A clone at a commit before CHG-006 holds neither the usage verb nor the
  script, so both run from this repository: the bundle of the plugin folder from the clone's root, the script over the plain
  transcript. The script measures only this repository's baseline windows (D-007), so the plain side is counted under the
  usage-verb rules instead (Q-plainmeasure-01, C004-T-048 step 4).
- **Sizes for spend.** CHG-006 (lite) took 0.86 M, 2.76 M and 2.03 M tokens to its first G3, 5.65 M; working time per lite phase:
  ideation 27 to 38 min, spec 1.4 to 2.4 h, plan 1.3 to 1.9 h (C004-OA-003, Problem). The lite target is 8.9 M per change
  (C004-NFR-101, indicative). No plain-session figure exists.
- **P-01's standing limits.** Runs on the subscription; ask before spend beyond what is approved for the task.

The rule for "planned without Architect" is common to every candidate except E, which has no new Architect run:

- one plain Claude Code main session on REF-WIN, same Claude Code version, model (claude-opus-5-5) and effort as the conductor; the
  Architect plugin disabled, so no Architect agent, skill, command, hook or `sdd` CLI; built-in tools, built-in subagents and plan
  mode allowed; auto-memory off on both sides;
- the same request text as the Architect side and, where it asks, the same answers;
- it delivers one Markdown file with requirements, acceptance criteria and a task plan; it ends when P-01 judges that file enough to
  start implementing, the bar of a G3 approval, not when it matches Architect's depth;
- totals and working time by the measuring script over its transcript, waiting for P-01 left out by the same rule as C004-REQ-105.

Out of scope: the sourced statement (C004-REQ-119), the README wording, and the release evidence (C004-OA-004).

## Criteria

| Criterion | Weight |
|---|---|
| Fair comparison | 25% |
| Representative of real use | 20% |
| Low spend | 20% |
| Low P-01 effort | 15% |
| Comparable results | 10% |
| Fits the release timeline | 10% |

- **Fair comparison:** same input, same answers, same model and a deliverable of the same kind on both sides.
- **Representative of real use:** a real-sized change planned from idea to plan, as adopters would.
- **Low spend:** plan usage and notional cost of both sides, inside P-01's standing limits.
- **Low P-01 effort:** P-01's time in the sessions and in judging the results.
- **Comparable results:** a reference against which "what differs in the results" can be stated.
- **Fits the release timeline:** runs between the release candidate and the release commit without new tooling.

## Candidates

- **A — Replay of CHG-006 in two clean clones:** two fresh clones of this repository at the last commit before CHG-006 was created,
  outside the working repository. Architect side: the plugin folder `plugins/architect/` of this repository at the final
  implementation commit, loaded for the clone's sessions with `claude --plugin-dir`, the installed marketplace copy disabled so
  that exactly one Architect plugin loads (C004-T-048), usage reading on in the clone's constitution, `/architect:new` with CHG-006's request, run to its first G3 approval. Plain side: the rule
  above. P-01 answers both sides from CHG-006's questions logs, and answers fresh, noted as such, where no logged answer fits. Results
  compared with the archived CHG-006 spec and plan, and with defect D-001 of CHG-006, which its implementation found (C006-T-005).
- **B — The next real small change, live:** a lite change P-01 names from the backlog, planned in two clones at the release
  candidate, both sides answered live by P-01 under the same rule; the Architect plan can be kept for the real change.
- **C — Replay of CHG-006 to G2 only:** as A, but both sides stop at an approved spec: the Architect side at its G2 approval, the
  plain side with requirements and acceptance criteria and no task plan.
- **D — Scripted pair in the eval runner:** a new eval case on a toy fixture with scripted replies; the Architect side runs through
  the chain with real specialists (rule-1 caps), the plain side in one eval session; no P-01 in the sessions.
- **E — Plain side only, against recorded figures:** one plain session re-plans CHG-006; the Architect side is CHG-006's baseline
  entries (C004-REQ-111), measured under 0.1.1.

## Scores

| Candidate | Fair comparison | Representative of real use | Low spend | Low P-01 effort | Comparable results | Fits the release timeline | Weighted |
|---|---|---|---|---|---|---|---|
| A — Replay of CHG-006 in two clean clones | 5 | 4 | 3 | 2 | 5 | 4 | 3.85 |
| B — The next real small change, live | 3 | 5 | 3 | 2 | 2 | 4 | 3.25 |
| C — Replay of CHG-006 to G2 only | 5 | 2 | 4 | 3 | 4 | 5 | 3.80 |
| D — Scripted pair in the eval runner | 5 | 2 | 1 | 5 | 3 | 2 | 3.10 |
| E — Plain side only, against recorded figures | 1 | 4 | 5 | 4 | 5 | 5 | 3.65 |

- **Fair comparison.** A and C give both sides the same request and the logged answers; D the same scripted replies. In B the second
  side profits from what P-01 learnt answering the first, and answers can differ. E compares a release-version plain session with
  Architect 0.1.1, before the levers this change builds.
- **Representative.** A, B and E cover idea to plan of a real lite change; B is the most current. C leaves out the plan phase, 36 %
  of CHG-006's first pass (2.03 of 5.65 M), and the task plan an implementer needs. D plans a toy fixture with scripted answers.
- **Low spend.** E adds one plain session only. C about 3.6 M tokens on the Architect side (CHG-006 ideation and spec under 0.1.1)
  plus a short plain session. A and B about 5.65 M or less on the Architect side plus an estimated 0.5 to 2 M on the plain side
  [ASSUMPTION: plain session 0.5 to 2 M tokens, not measured]. D needs a chain of real-specialist sessions, of the order of the 58.17
  USD toy chain, far above the 5 USD per task of C004-DOD-010, and new tooling.
- **Low P-01 effort.** A and B take about 3 to 5 h of Architect working time and about 1 h plain, with P-01 answering; C about half;
  E one plain session; D no session time.
- **Comparable results.** A and E have the archived CHG-006 spec and plan, and D-001, found only in implementation, as a check: did
  either plan foresee it? C has the archived spec only. D has the fixture's expected outcome. B has only the two results.
- **Timeline.** C and E are shortest; A and B fit between the release candidate and the release commit; D needs a new case, replies
  and caps before it runs.

## Sensitivity

- A leads C by 0.05, a near tie. C overtakes A when 5 points move from representativeness to low spend (A 3.80, C 3.90): plausible if
  P-01 weighs plan usage before the release more than the scope of the example.
- B overtakes A only if representativeness weighs about 45 % and fairness nothing (A 3.60, B 3.75): not plausible, since an unfair
  pair is what C004-REQ-120 warns against ("not as a general ratio").
- E scores above B on these criteria but is rejected: it does not measure the version that the release ships.
- Spend estimates rest on CHG-006 under 0.1.1 and on an unmeasured plain session; the stop points in Recommendation bound both.

## Presented

1. A — Replay of CHG-006 in two clean clones (Recommended)
2. C — Replay of CHG-006 to G2 only
3. B — The next real small change, live

## Recommendation

**A**, because replaying CHG-006 gives both sides the same request and the logged answers, covers idea to approved plan, and has an
archived spec, plan and later defect to state what differs in the results.

**Near tie with C (3.85 against 3.80).** Tie-breaker: C004-GOAL-08 and C004-REQ-119 compare the planning of a change, and the
ranges and targets that the README sits beside count idea to the last G3 approval (C004-NFR-101). A pair that stops at G2 would
report a different unit from every other figure an adopter sees, and would leave out the task plan, the part a plain session
produces most directly.

- **Sessions:** two main sessions on REF-WIN, one per clone, after the final implementation commit, before the release commit;
  the Architect side loads the plugin folder of that commit with `--plugin-dir` (marketplace install disabled) and is measured by
  that folder's usage verb run from its clone's root, the plain side from its transcript under the usage-verb rules
  (Q-plainmeasure-01; D-007). This source
  changes no score: it uses existing Claude Code options and no new tooling, and the version measured is still the one the
  release ships.
- **Spend proposed:** subscription plan usage, no eval runner, so no USD cap applies; the conductor stops and asks P-01 when the
  Architect side passes 8.9 M tokens (the indicative lite target of C004-NFR-101, about 1.6 times CHG-006's first pass) or the plain
  side passes 3 M tokens; pacing by P-01's 5-hour and weekly limits.

## Rejected

- D — Scripted pair in the eval runner: a toy fixture with scripted answers represents no real use, and its chain of real-specialist
  sessions needs new tooling and a cap far above the 5 USD per task of C004-DOD-010.
- E — Plain side only, against recorded figures: the Architect side would be 0.1.1, not the version the release ships (C004-REQ-120),
  and would publish the cost from before this change's levers.
