---
id: C021-OA-003
artifact: plan/option-analysis
change: CHG-021
phase: 20-plan
status: draft
title: "Release checks of 0.2.1 per package"
---

# C021-OA-003 — Release checks of 0.2.1 per package

## Problem

C021-REQ-406 publishes 0.2.1 in the packages of 0.2.0. C021-DOD-010 leaves it to the plan which release checks each package needs, and
wants them passed on the files to be published before P-01 is asked for a go-ahead. Three of the checks cost money or P-01's time: Claude
Code sessions, Copilot runner sessions and the VS Code checklist. They have to be fixed now, because the plan cuts tasks and spending
limits from them.

**How small the release is.** Of the texts that an agent reads, one changes: the archive command (C021-COMP-006). Beside it change the CLI
bundle, the Copilot install notes, the changelog and the version (C021-COMP-001 to C021-COMP-005, C021-COMP-007). No agent, skill or hook
text changes.

**What binds the choice:**

- **Copilot package.** C002-REQ-617 (replay without a difference, injection evals not acted upon), C002-REQ-618 (a checklist record of the
  package version with every step of its enforcement mode `passed`) and C002-REQ-621 (replay, evals and checklist of that release) are
  living Must requirements. The release check applies them and reads at least 20 injection cases (C002-NFR-203). In the mode of 0.2.0 that
  is one replay report, 24 runner rows and the full checklist.
- **Partial checklist.** The retake rule of C002-IF-009 §4 allows one only when the earlier run left no checklist record. 0.2.0 left one.
- **Claude Code packages.** No living requirement asks for a paid run per release: C002-REQ-623 states what the plugin passes, and its
  scenario C002-TS-626 belongs to CHG-002. The sessions of 0.2.0 were P-01's choice (Q-release-02 of CHG-004, C004-OA-004). DOD-G-01 adds
  none, since CHG-021 has no scenario at level `eval`.
- **npm package.** C002-REQ-501 and C002-REQ-502; their checks are free.
- **OpenCode package.** It is not proposed for release, so by C002-REQ-619 its release check does not apply. It is built and checked by
  `npm run check`.
- **C021-DEC-003:** the release checks of each package run again.
- **P-01's limits:** at most 0.50 USD per paid eval session; Copilot overage of 50 EUR a month, with a stop when less than 10 EUR remain.

**What 0.2.0 ran and cost** (sources: [release evidence](../../../../docs/release-0.2.0-evidence.md),
[evidence of CHG-004](../../../../docs/chg004-evidence.md)). Claude Code amounts are notional, on the subscription.

| Check | Runs | Cost | Time |
|---|---|---|---|
| Claude Code: regression evals | 10 | 3.26 USD | about 17 min |
| Claude Code: routing suite | 42 | 6.48 USD | about 52 min |
| Claude Code: injection suite | 26 | 6.19 USD | about 78 min |
| Copilot runner: injection suite with one replacement, routing row | 25 | 2.46 USD (246.33 credits) | about 30 min |
| VS Code checklist, 27 steps, 23 of them with chat turns | 1 | 7.64 USD (764.2 credits) | about 10 h from start to end, waits included |
| `npm run check` | 1 | none | 39 min |
| Replay, package checks, npm smoke test, release check | 1 each | none | smoke test 12 s; no time on record for the others |

The Copilot part came to about 1,010 credits, or 10.1 USD, and caused no overage. P-01's reading during that release was 927 of 1,500
monthly credits used. How much of the 10 hours was P-01's own time is not on record; P-01 ran two steps and half of two others.

**One paid case touches a fix.** The row `TS-817-stop` of `evals/cap08/TS-817.eval.mjs` has the conductor run the shipped Stop procedure,
whose second command answers "already stopped" from 0.2.1 on (C021-REQ-105). No Claude Code eval runs `/architect:archive`, and the spec
asks for none (`../../10-spec/20-capabilities/CAP-02-tracking-archive/acceptance.md`).

Out of scope: the free checks, which are the same in A to D ([ADR-002](ADR-002-release-checks-per-package.md)); the DoD evidence of the
fixes; publication itself, which is P-01's step (C021-CON-06); work on flaky tests (C021-NG-04).

## Criteria

| Criterion | Weight |
|---|---|
| Evidence for 0.2.1 | 30 % |
| Meets the living release rules | 30 % |
| Low spend | 20 % |
| Short release path | 20 % |

- **Evidence for 0.2.1:** the behaviour that the release changes is seen on the final files; a repeat for unchanged texts counts less.
- **Meets the living release rules:** needs no waiver and no change of a living requirement or contract.
- **Low spend:** credits and notional cost of the paid runs.
- **Short release path:** elapsed time and P-01's time from the release commit to the go-ahead.

## Candidates

- **A — Only what the rules force:** the free checks of every package, the 24 Copilot runner rows and the full VS Code checklist; no Claude
  Code session. About 10.1 USD of Copilot credits; about 30 min of runner, up to about 10 h elapsed for the checklist, 39 min of
  `npm run check`.
- **B — A and one session of the Stop procedure:** A plus one run of `TS-817-stop` on Claude Code. Adds 0.31 USD notional and 2.5 min by the
  run of 0.2.0; the session limit is 0.50 USD.
- **C — Everything that 0.2.0 ran:** B plus the 77 other Claude Code sessions. 15.93 USD notional in place of 0.31 USD, and about 2.5 h
  more.
- **D — A shorter checklist by a new rule:** change the retake rule of C002-IF-009 first, then repeat only the steps that 0.2.1 touches. No
  figure exists for the revision of the spec. The rule repeats each step that called a hook command or the CLI copy, and 0.2.1 changes that
  copy, so nearly every step with a chat turn would be repeated.
- **E — Free checks only:** the Copilot evidence of 0.2.0 is carried over. No paid run; 39 min of
  `npm run check`, and no time on record for the other free checks.

## Scores

| Candidate | Evidence for 0.2.1 | Meets the living release rules | Low spend | Short release path | Weighted |
|---|---|---|---|---|---|
| A — Only what the rules force | 3 | 5 | 4 | 3 | 3.80 |
| B — A and one session of the Stop procedure | 4 | 5 | 4 | 3 | 4.10 |
| C — Everything that 0.2.0 ran | 5 | 5 | 1 | 2 | 3.60 |
| D — A shorter checklist by a new rule | 3 | 3 | 4 | 2 | 3.00 |
| E — Free checks only | 1 | 1 | 5 | 5 | 2.60 |

- **Evidence for 0.2.1.** The automated tests of C021-DOD-001 to C021-DOD-004 cover every fix in all candidates. A adds the new CLI copy
  and the new notes in VS Code and in the Copilot CLI. B adds the one case in which an agent meets a changed answer on Claude Code. C adds
  a repeat of routing and injection for texts that are the same as in 0.2.0. E shows the final Copilot package on no host.
- **Meets the living release rules.** A, B and C meet all of them. D needs a changed contract first. E breaks C002-REQ-618 and
  C002-REQ-621, and the release check refuses a package without a record of its version.
- **Low spend.** A, B and D stay near 10 USD of Copilot credits; C comes to about 26 USD with the notional part.
- **Short release path.** The checklist sets the length of A, B and C. C adds about 2.5 h of batches, D a revision of the spec with its
  gate.

## Sensitivity

- B leads A by 0.30, all of it from the first criterion. If P-01 judges that the session adds nothing to the automated tests of the
  repeated Stop, B scores 3 there, both have 3.80, and A is the smaller one. That is a fair reading: C021-REQ-105 has its own tests.
- C passes B when more than 12.5 points move from low spend to evidence. That would be plausible for a release that changes agent or skill
  texts, and not for this one.
- The Copilot amount is the same in A, B and C, so it does not decide between them. It does decide the month: about 1,010 credits fit into
  1,500 when little else has been used, and go partly into overage when a reading like 927 comes first.

## Presented

1. B — A and one session of the Stop procedure (Recommended)
2. A — Only what the rules force
3. C — Everything that 0.2.0 ran

## Recommendation

**B**, because it meets every living rule of the Copilot package and adds, for about 0.31 USD notional, the only existing Claude Code case
whose answers 0.2.1 changes. No near tie (4.10 against 3.80).

## Rejected

- D — A shorter checklist by a new rule: it needs a revision of the spec and its gate, and saves little, since the changed CLI copy makes
  nearly every step with a chat turn a repeat.
- E — Free checks only: breaks C002-REQ-618 and C002-REQ-621 (Must) and C021-DEC-003; the Copilot release check refuses the package.
