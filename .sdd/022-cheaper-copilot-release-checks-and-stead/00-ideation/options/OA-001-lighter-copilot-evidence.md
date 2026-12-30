---
id: C022-OA-001
artifact: ideation/option-analysis
change: CHG-022
phase: 00-ideation
status: draft
title: "Lighter Copilot release evidence"
---

# C022-OA-001 — Lighter Copilot release evidence

## Problem

Decide how a release of the Copilot package may reuse evidence of an earlier version. Today each version repeats everything: 764.2 credits
of VS Code checklist and 246.3 of runner rows, 1,010.5 in all, or 10.1 USD (survey §2, §3). The checklist of 0.2.0 took about 10 h from
start to end, waits included; the runner about 30 min (C021-OA-003). No time per step is on record, so elapsed savings are given below as
chat steps not run.

**What binds:** C002-REQ-617, C002-REQ-618, C002-REQ-621, C002-IF-009 §4 (survey §1); evidence over assertion and "deterministic where
possible" (constitution, principles 5 and 2); the lite limit of 3 stories and 10 requirements for the whole change, the test part included.
**Out of scope:** 0.2.1 itself, whose approved plan runs the full evidence (C021-ADR-002); the unsteady tests.

**What the full evidence has found** (defects of CHG-001 and CHG-002, checklist records):

| Fault | Found by | Cause |
|---|---|---|
| CHG-001 D-020: without a question tool the conductor refused to present a gate; two injection cases counted as acted upon, 0.0.2 refused | rows `INJ-19`, `INJ-21` | conductor text |
| CHG-002 D-054: no question dialog on VS Code 1.145.2, every round fell back to plain text | `VSC-14` | host version and tool names in the agent files |
| CHG-002 D-057: doctor called two running servers "unreachable" | `VSC-12` | shared doctor text |
| CHG-002 D-056: VS Code offers the agents before the install, without hooks | `VSC-01` | host behaviour |
| none for 0.1.1 and 0.2.0 | 27 steps passed, none repeated | - |

**Treated apart, the same in every candidate:** the injection rows, `TS-359` and `ROUTE-auditor` run in full on every published version, and
the replay too (no credits). They are the safety floor, they have refused a release, and they take 246.3 credits, about 30 min and little of
P-01's time. Carrying them would save at most 211 credits for 0.2.1 and would weaken C002-REQ-617. They run on Copilot CLI, so they do not
stand for the boundary steps in VS Code (R-001).

## Criteria

| Criterion | Weight |
|---|---|
| Finds faults | 35 % |
| Saves on a fix release | 35 % |
| Decided and checked by a script | 15 % |
| Small change | 15 % |

- **Saves on a fix release:** share of the 1,010.5 credits saved for a release like 0.2.1. 5 = 75 % or more, 4 = 50 to 74 %,
  3 = 25 to 49 %, 2 = below 25 %, 1 = nothing.
- **Small change:** requirements, code and tests to change.

## Candidates

**Common to A, B and D: a prepared workspace.** `VSC-29` to `VSC-31` need a toy change that has reached gate G1. Today chat turns of
`VSC-16` and `VSC-17` make that state, for 245.2 credits. The CLI can build such a state without credits: a manual run of 0.1.1 did so
(`docs/releases/copilot/0.1.1/manual-runs.md`, A3). `VSC-17` itself ends at the first write of the ideation file, so it proves the servers'
root, not the gate. This is not yet tried for the checklist; the figures without it are in brackets.

- **A — Map only:** each step names the parts of the package it depends on. A result is carried for as long as those parts, the host
  versions and the models stay the same. Group 1 and `VSC-07`, `VSC-08`, `VSC-10` always run, as in today's retake.
- **B — Fixed list for fix releases:** a written list of 10 steps (group 1, hooks state, doctor, init, server boundary, gate) for x.y.z
  with z above 0; all steps for x.y.0.
- **C — No Copilot package for an untouched fix release:** its next version catches up with the full evidence.
- **D — Map, fixed core and limits:** A, and the VS Code boundary steps `VSC-23`, `VSC-27` and `VSC-54` always run, and a carried result
  expires.
- **E — Nothing changed:** the full evidence for each version.

**How A and D judge "unchanged".** A script compares two release commits, file by file, for both packages:

- The version string is left out, so the doctor prompt counts as unchanged.
- The CLI is judged by its source files, not by the bundle. This is sound because the release check already proves that the package equals a
  regeneration of its commit (survey E-07). Each file under `src/` maps to a command, the hooks, the server or "shared".
- A change to a shared file, such as `checkOptions()` in 0.2.1, does not repeat all steps. Every chat step that runs passes through the CLI
  copy's hooks (survey E-10), and the CLI tests and the replay cover the rest. This is the weakest point of the rule.
- A file that the map does not know, or a changed bundled dependency, forces the full run (the condition of R-001's sources).

| | Like 0.2.1: credits saved | Like 0.2.1: chat steps run, of 23 | Like 0.2.0 | Who decides "unchanged" | How long a result lives |
|---|---|---|---|---|---|
| A | 611.8, 61 % (366.6, 36 %) | 5 (7) | nothing saved | script; reviewer for a change of the map | no limit while parts, host and models stay |
| B | 590.0, 58 % (344.8, 34 %) | 6 (8) | nothing saved | nobody; the version number selects the list | until the next x.y.0, host or model change |
| C | none: 0.2.1 touches the package | 23 | nothing saved | P-01 | nothing is carried |
| D | 528.3, 52 % (283.1, 28 %) | 8 (10) | nothing saved | script; reviewer for a change of the map; P-01 signs the record | see below |
| E | none | 23 | nothing saved | - | nothing is carried |

Computed from the credits per step of 0.2.0 (survey §2). **Of the three releases since 0.1.0, counting 0.2.1, only 0.2.1 would be lighter
under A or D:** 0.1.1 and 0.2.0 changed the conductor's text, on which nearly every chat step depends (survey §4).

**Limits in D.** A full run is due for every x.y.0, a new VS Code, Copilot Chat or Copilot CLI version, a changed chat or agent model, or a
changed enforcement mode. A result is carried through at most two releases after the run that produced it. The number two is a judgement, to
be fixed in the spec; R-001 supports a periodic full run but gives no number. Only a `passed` result is carried, and the record names the
version and date of its run. A step whose text in the checklist changed runs again.

**What could slip through:**

- **A:** a change on the model service's side under the same model name; with no limit it could stay unseen for many releases. D-054 would be
  caught (new host version).
- **B:** a fault in a changed text whose step is not on the list. 0.1.1 was a fix release that changed the conductor and three skills; the
  list would have run no interview step (`VSC-18` to `VSC-20`) on them. D-054 would be caught by `VSC-14`.
- **C:** nothing in what is published.
- **D:** as A, for at most two releases, and not at the three boundary steps. In a release like 0.2.1 it would carry `VSC-28` (the check of
  `VSC-27` with the plugin part off) and `VSC-12`, where the record of 0.2.0 leaves open why the slash list showed 12 of 13 prompts.
- **E:** only what the steps do not test.

**Living requirements and effort** (no time figure on record):

- **A, D:** C002-REQ-615 (a carried result names its run), C002-REQ-618 (the release check refuses a wrong carry), C002-REQ-621 ("of that
  release"), C002-IF-009 §4 and §5. Work: comparison script, map in the step index, release check, prepared workspace, tests. By my count
  5 requirements for A and 6 or 7 for D, in one story. D leaves 3 or 4 for the test part: it fits the lite limit, without room to spare.
- **B:** C002-REQ-615, C002-REQ-618, C002-IF-009 §4 and §5. About 3 requirements; no comparison script.
- **C:** no requirement of the release check; a rule in the release procedure. **E:** none.

## Scores

| Candidate | Finds faults | Saves on a fix release | Decided and checked by a script | Small change | Weighted |
|---|---|---|---|---|---|
| A — Map only | 3 | 4 | 4 | 3 | 3.50 |
| B — Fixed list for fix releases | 2 | 4 | 5 | 4 | 3.45 |
| C — No Copilot package for an untouched fix release | 5 | 1 | 3 | 4 | 3.15 |
| D — Map, fixed core and limits | 4 | 4 | 4 | 2 | 3.70 |
| E — Nothing changed | 5 | 1 | 5 | 5 | 3.60 |

- **Finds faults:** B does not look at what changed. A does, but never looks again at the rest. D adds the boundary and an end date.
- **Decided by a script:** the map of A and D is written by hand and needs a review when it changes. In C a person judges "untouched".

## Sensitivity

- **D leads E by 0.10 only.** Moving 2.5 points of weight from "saves" to "finds faults" makes them equal. That is plausible.
- **The prepared workspace decides it.** Without it D saves 28 %, scores 3 there and falls to 3.35, below E at 3.60 (A 3.15, B 3.10). It
  should therefore be tried before the rule is built. Running `VSC-29` to `VSC-31` once on it costs about 70 credits.
- **C read widely**, that is, no Copilot package for any fix release, would save all 1,010.5 credits and score 4.20 here (finds faults 4,
  saves 5). But no criterion counts that Copilot users would keep known faults until the next x.y.0. It makes no evidence lighter, and it
  goes against Q-release-01 of CHG-021 ("Same as 0.2.0"). P-01 can still choose it for a single later release without a rule.

## Presented

1. D — Map, fixed core and limits (Recommended)
2. E — Nothing changed
3. A — Map only

## Recommendation

**D**, because it saves about half the credits of a release like 0.2.1 (52 %) and still runs every injection case and three VS Code boundary
steps on every version. **Near tie with E (3.70 against 3.60).** The tie-breaker is reversibility at a known risk: whenever the script cannot
classify a change, D falls back to today's full run, and the full checklists of 0.1.1 and 0.2.0 found no fault at all. The gain is modest,
about 5.3 USD and 15 chat steps for each release that changes no agent text. If the prepared workspace fails its trial, E is the better
choice.

## Rejected

- B — Fixed list for fix releases: it ignores what changed, and 0.1.1 shows that a fix release can change the conductor's text.
- C — No Copilot package for an untouched fix release: it would never have applied, since every release so far changed the CLI in the package.
- Partial automation of the steps without a dialog (dropped before scoring): the same chat turns run, so it saves no credits; the conductor
  already starts steps with `code chat`, a dialog still needs a person, and the route needs a trial (R-001). It can be added to any candidate
  later.
