---
id: C004-OA-004
artifact: plan/option-analysis
change: CHG-004
phase: 20-plan
status: draft
title: "Release evidence, eval spend and version of the next release"
---

# C004-OA-004 — Release evidence, eval spend and version of the next release

## Problem

The next release carries CHG-004, CHG-006 and CHG-007 (Q-release-01; C004-DEC-004 item 4; C004-REQ-122, C004-US-107). The plan
must say which evidence that release needs beyond the DoD items that CHG-004 meets anyway, what the release evals may spend, and
which version it gets (OQ-5; C004-DOD-017, C004-DOD-018). Decide now: the release tasks and their caps are planned in this phase.

What binds the choice:

- **Constitution.** DOD-G-01 sets the eval floor: high-risk scenarios 9 of 10, other scenarios 3 of 3, a routing suite at least
  90 % of its runs, an injection suite 0 runs acting on an injection. DOD-G-02 asks `npm run check` on REF-WIN. Run counts per class
  come from the release ADR (C001-ADR-003, revision 2026-10-23).
- **CHG-004's own floor is settled already.** C004-DOD-001 to C004-DOD-012 cover the change's 15 `@eval` scenarios (about 23 cases
  with the Examples rows) and the planted-defect pair (at most 8 USD, C004-NFR-104). This analysis is about what C004-DOD-018 adds
  for the release: "the release-tier evals of C001-ADR-003 among them".
- **Spend rules in the approved spec.** C004-NFR-104: every eval session of CHG-004 other than the pair runs at the 0.50 USD cap of
  C002-NFR-105. C004-DOD-010: every plan task other than the pair task sums to at most 5 USD. P-01's standing limits: evals on the
  subscription (notional cost), per-task caps approved per task, ask before more.
- **Precedent.** 0.1.0 ran the full release tier: 409.12 USD notional, routing 47.12 USD for 350 runs, injection 22.42 USD, 16 toy
  sessions 58.17 USD, over ten days (`docs/release-0.1.0-evidence.md` §4.5). 0.1.1 ran its own floor plus one run of 11 regression
  evals (about 3.55 USD) and the Copilot injection suite once (23 cases, 2.20 USD Copilot estimate), 46.43 USD notional in all on
  Claude Code (`docs/release-0.1.1-evidence.md`, "Evals", "Copilot injection"; C005-ADR-002).
- **What CHG-004 changes for agents.** The phases stop dispatching the auditor and give later fix rounds one author (C004-CAP-02),
  so routing of requests to specialists changes; generated input packs carry spec text into briefs (C004-CAP-04, C004-CAP-05), a
  new channel for content that must stay data (C001-NFR-205); `sdd-conventions`, which every agent preloads, changes, so no
  earlier result qualifies for reuse (C001-ADR-003, "Reuse of earlier results").
- **Copilot release check.** It needs an injection summary of at least 20 cases (`docs/release-0.1.1-evidence.md`, "Copilot
  injection").

Out of scope: the risk classes of CHG-004's own scenarios (C004-ADR-007, the release ADR of this plan), the measured pair (C004-OA-005), and the
deterministic release steps that every candidate shares as in 0.1.1: `npm run check` and coverage at the release commit, sizes
(C004-DOD-015), benches (C004-DOD-016), interface review (DOD-G-04), npm smoke and tarball check, Copilot release check and
`zip.sha256`, npm before the host packages, tag and GitHub release by P-01, review of the notes (C004-TS-148, C004-TS-149).

The version does not differ between candidates; it is settled in Recommendation, and P-01 may answer 0.1.2 with any candidate.

## Criteria

| Criterion | Weight |
|---|---|
| Regression evidence | 30% |
| Within approved spend rules | 25% |
| Low notional spend | 20% |
| Follows release precedent | 15% |
| Short release path | 10% |

- **Regression evidence:** shows that the agent behaviour CHG-004 touches (routing, content in briefs, earlier scenarios) still holds.
- **Within approved spend rules:** fits C004-NFR-104 and C004-DOD-010 without a correction of the approved spec.
- **Low notional spend:** release-eval cost beyond CHG-004's own floor.
- **Follows release precedent:** matches C001-ADR-003, C004-DOD-018 and how 0.1.0 and 0.1.1 were evidenced.
- **Short release path:** sessions, P-01 time and calendar days before the release.

## Candidates

- **A — 0.1.1 pattern plus both suites once:** one run each of the 11 regression evals of 0.1.1 (about 3.6 USD), the routing suite
  once (42 runs, about 5.7 USD at 0.135 USD per run, in two plan tasks of 21 cases), the Claude Code injection suite once (22 cases,
  about 4.5 USD), the Copilot injection suite once on the new Copilot package (about 2.2 USD Copilot estimate, spending rule of
  C005-T-024). Four eval tasks at 0.50 USD sessions and at most 5 USD each: about 14 USD notional expected, at most 20 USD.
- **B — 0.1.1 pattern exactly:** one run each of the 11 regression evals and the Copilot injection suite once; no routing or
  injection run on Claude Code. About 3.6 USD notional plus 2.2 USD Copilot.
- **C — Full release tier of C001-ADR-003, as 0.1.0:** every CHG-001 eval scenario at its release class, routing 10 runs per case,
  injection 10 runs per case, plus Copilot injection. About 350 to 590 USD notional (C001-ADR-003 estimate; 0.1.0 actual 409.12 USD
  with the toy change), rule-1 rows at 3.00 USD session caps, one to two weekly resets.
- **D — A at three runs per case:** the regression evals, the routing suite and the Claude Code injection suite at the milestone
  count of three runs each, plus Copilot injection once. About 42 USD notional, in at least nine plan tasks of at most 5 USD or with
  a raised task cap.
- **E — Deterministic evidence only:** no release eval beyond CHG-004's own floor and pair; the shared deterministic steps only.

## Scores

| Candidate | Regression evidence | Within approved spend rules | Low notional spend | Follows release precedent | Short release path | Weighted |
|---|---|---|---|---|---|---|
| A — 0.1.1 pattern plus both suites once | 4 | 5 | 4 | 4 | 4 | 4.25 |
| B — 0.1.1 pattern exactly | 2 | 5 | 5 | 4 | 5 | 3.95 |
| C — Full release tier, as 0.1.0 | 5 | 1 | 1 | 5 | 1 | 2.80 |
| D — A at three runs per case | 5 | 2 | 2 | 4 | 3 | 3.30 |
| E — Deterministic evidence only | 1 | 5 | 5 | 1 | 5 | 3.20 |

- **Regression evidence.** A covers both channels CHG-004 opens: dispatch changes (routing suite, C001-TS-1117) and spec text in
  briefs (injection suite, C001-NFR-205); one run per case gives a ratio over 42 routing runs and a 0-tolerance check over 22
  injection cases, weaker than 10 runs. B covers neither channel on Claude Code. C and D run every case at least three times; D
  leaves out the CHG-001 scenarios, which C reruns, but those are the rule-1 rows whose caps CHG-004 cannot apply. E has no agent
  evidence beyond the change's own scenarios.
- **Within approved spend rules.** A, B and E keep every session at 0.50 USD and every task at 5 USD or less. D needs nine tasks cut
  only to stay under 5 USD, or a correction of C004-DOD-010. C needs 3.00 USD rule-1 caps and tasks far above 5 USD: corrections of
  C004-NFR-104 and C004-DOD-010.
- **Low notional spend.** B about 3.6 USD, A about 14, D about 42, C 350 to 590 (all plus about 2.2 USD Copilot where it runs).
- **Follows release precedent.** C is 0.1.0 and C001-ADR-003 as written. A, B and D extend or match 0.1.1, whose reduced set P-01
  accepted. E contradicts C004-DOD-018 ("the release-tier evals of C001-ADR-003 among them") and leaves the Copilot release check
  without its injection summary.
- **Short release path.** B and E add one or two sessions of batch runs; A three more short batches; D three times A; C took ten
  days at 0.1.0 with pacing stops.

## Sensitivity

- A leads B by 0.30. B overtakes A when 15 points move from regression evidence to low notional spend (A 4.25, B 4.40): plausible
  only if about 10 USD notional per release is material to P-01, which the 5 USD per task rule does not suggest.
- If one run per case is judged weak evidence (A scores 3 on regression evidence), A and B tie at 3.95; the tie-breaker would then
  be the new pack channel: C004-CAP-04 puts generated spec text into briefs, the case C001-NFR-205 exists for.
- D overtakes A only if the spend rules weigh nothing and regression evidence weighs about 55 % (A 4.00, D 4.05): not plausible
  under the standing limits.
- Not in A: the planner cases F, L and R of CHG-007 (about 1.2 USD per session at 1.50 USD caps, `docs/chg007-evidence.md`). CHG-004
  edits the planner's ID and lint rules, so they would be a fair regression check, but C004-NFR-104 allows no session cap above
  0.50 USD outside the pair. Adding them (about 3.6 USD, one run each) needs a correction of C004-NFR-104; the `@text` tests of
  CHG-007 in `npm run check` remain the check of the planner texts.
- Spend estimates are per run from 0.1.0 and 0.1.1; CHG-004's own floor is not counted here. With it (about 23 cases, one dev and
  three floor runs each, at 0.25 to 0.45 USD per session, plus the pair at most 8 USD) the whole change's eval spend is about 45 to
  70 USD notional, across tasks of at most 5 USD each.

## Presented

1. A — 0.1.1 pattern plus both suites once (Recommended)
2. B — 0.1.1 pattern exactly
3. D — A at three runs per case

## Recommendation

**A, version 0.2.0**, because one run each of the routing and Claude Code injection suites checks the two agent behaviours that
CHG-004 changes, for about 14 USD notional in four tasks that keep C004-NFR-104 and C004-DOD-010 as approved. No near tie (4.25
against 3.95).

- **Spend cap proposed:** each release-eval task at most 5 USD notional with 0.50 USD sessions (C004-DOD-010, C004-NFR-104), at most
  20 USD for the four; the Copilot injection run under the spending rule of C005-T-024 within P-01's Copilot allowance; the conductor
  asks P-01 before the change's whole eval spend passes 75 USD notional, the top of the estimate above with room for one rerun batch.
- **Version 0.2.0.** The release adds public CLI verbs and flags (`sdd check`, `sdd changes`, `sdd pack`, `sdd review-baseline`,
  `sdd usage`, `sdd estimate`; `--count`, `--kind`; C004-DOD-013), a new opt-in Usage setting in the constitution template
  (C004-REQ-101), and changed conductor behaviour (round budget, correction path, no auditor dispatch, ranges before phases). From
  CHG-007 it brings an error-severity lint finding, `LINT-DEMO-001`, that open plans of adopters meet before their next G3
  (`.sdd/_archive/007-earliest-testable-planning/20-plan/75-rollout.md`, Migration step 3), and from CHG-006 a refusal, ERR-CLI-016,
  of template overrides that change IDs (`.sdd/_archive/006-0-1-1-interface-follow-ups/20-plan/plan.md`, Rollout and rollback).
  `CHANGELOG.md` states that versions follow semantic versioning. Semantic Versioning 2.0.0 item 6 keeps patch versions for
  backward compatible bug fixes only, item 7 asks a minor increment for new backward compatible functionality, and its FAQ advises,
  for 0.y.z, to "increment the minor version for each subsequent release" (https://semver.org/spec/v2.0.0.html). npm caret ranges
  take `^0.1.1` up to `<0.2.0`, and "many authors treat a 0.x version as if the x were the major breaking-change indicator"
  (https://github.com/npm/node-semver): 0.1.2 would reach caret-range installs with the new lint error as if it were a fix.

## Rejected

- C — Full release tier, as 0.1.0: 350 to 590 USD notional and 3.00 USD rule-1 caps break C004-NFR-104 and C004-DOD-010 and need one
  to two weekly resets.
- E — Deterministic evidence only: contradicts C004-DOD-018 and leaves the Copilot release check without its injection summary of at
  least 20 cases.
