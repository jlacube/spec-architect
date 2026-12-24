# CHG-004 — Measured pair: CHG-006 planned with Architect and in a plain session

Record of C004-T-048 (C004-REQ-120, C004-AC-120.1, read by C004-TS-146), under the rule of C004-OA-005
(candidate A). **One example, not a general ratio.**

## 1. Set-up

| | Architect side | Plain side |
|---|---|---|
| Clone | `pair-006-architect-2` (re-run; the first run in `pair-006-architect`, §5) | `pair-006-plain` |
| Base | `403a71e3`, the last commit before CHG-006, plus one commit that adds the `## Usage` section with `yes` (C004-IF-003 §1 item 4) | `403a71e3` |
| Plugin | `C:/Sandbox/ClaudeCode/Architect/plugins/architect` at `b3d065af`, the final implementation commit, loaded with `claude --plugin-dir`; the marketplace copy disabled in the clone's `.claude/settings.local.json`; P-01 checked in `/plugin` that one Architect plugin loaded | the Architect plugin disabled; no Architect agent, skill, command, hook or `sdd` CLI in the session |
| Session | `claude --plugin-dir … --agent architect:sdd-conductor`, then `/architect:new "0.1.1 interface follow-ups" --kind brownfield`, `/architect:ideate 006`, `/architect:specify 006`, `/architect:plan 006` | one main session, request: "Plan the brownfield change "0.1.1 interface follow-ups" for this repository. Deliver one Markdown file with requirements, acceptance criteria and a task plan." |
| End point | first G3 approval | P-01 judged the file enough to start implementing |
| Model and effort | claude-opus-5-5; main thread at effort **medium** (see §6); specialists at their frontmatter efforts (xhigh or high; cartographer and researcher on claude-sonnet-5-5) | claude-opus-5-5 at effort xhigh |
| Claude Code | 2.1.357 (first run 2.1.352) | 2.1.356 |
| Auto-memory | off | off |
| Measured with | `node <repository>/plugins/architect/scripts/sdd.mjs usage 006` from the clone's root | the transcript, by the rules of the usage verb (§3) |

How `pair-006-architect-2` was built (2026-12-24, 00:48):
1. `git clone` of this repository, with `main` set to `403a71e3` and the remote removed.
2. Commit `50b8c854` of the first clone (the `## Usage` section) applied with `git format-patch` and `git am`, as
   `7c15e901`.
3. The first clone's `.claude/settings.local.json` copied over, git-ignored: the marketplace copy of the plugin
   disabled, auto-memory off.

`git diff --stat b3d065af -- plugins/architect scripts/measure` printed nothing before the first prompt and after the last
one. No clone and no transcript is committed.

## 2. Results

Total = input + cache creation + output; cache reads and output beside it. Working time leaves out waiting for P-01.

| | Total | Cache reads | Output | Working time | Requests |
|---|---|---|---|---|---|
| **Architect side** (re-run, to G3 `63182d49`) | **6,322,419** | 112,628,474 | 1,427,299 | **3 h 45 min** | 824 |
| — ideation (G1 `d58ded2d`) | 1,159,642 | 17,308,321 | 288,434 | 44 min | 165 |
| — spec (G2 `2438b66a`) | 2,421,193 | 46,347,590 | 588,670 | 1 h 33 min | 334 |
| — plan (G3 `63182d49`) | 2,741,584 | 48,972,563 | 550,195 | 1 h 28 min | 325 |
| **Plain side** | **328,416** | 7,419,112 | 92,909 | **39 min** | 60 |
| — first turn (12:49–13:27, 2026-12-23) | 288,881 | 7,240,198 | 87,768 | 38 min | 56 |
| — follow-up with P-01's 5 answers (17:58:37–17:59:45) | 39,535 | 178,914 | 5,141 | 1 min | 4 |
| For reference: CHG-006 under 0.1.1, first pass to G3 (baseline) | 5,588,041 | 93,814,634 | 1,214,647 | 3 h 18 min | 858 |

Left out of the totals:

- **Architect:** 1,922 tokens in 2 requests after G3, the hand-off message.
- **Plain:** the compaction Claude Code ran while the session sat idle (14:21, 2026-12-23): 6,635 tokens, 225,695 cache
  reads, 4,902 output.

Both sides stayed below their token stops (8.9 M and 3 M).

## 3. Measuring the plain side

`scripts/measure/session-usage.mjs --projects <plain session folder>` stops with "no start found for the window CHG-005
G1": the script measures only this repository's baseline windows (defect D-007, closed by the plan revision approved at
G3 `d3527115`). P-01 chose on 2026-12-24 (Q-plainmeasure-01) to take the figures from the transcript by the rules of the
usage verb. The transcript read is
`~/.claude/projects/C--Sandbox-ClaudeCode-pair-006-plain/164f0aa5-13b3-4add-bf4a-d246d2ea13c1.jsonl` (one main session;
the compaction call is recorded in its `subagents/model-calls/` folder). The rules:

- each request once, by message ID, keeping the record with the most output (`src/usage/reader.ts`);
- total = input + cache creation + output (`src/usage/measures.ts`);
- working time from each prompt to the turn's last record, less silences over 15 minutes (`SILENCE_MS`).

## 4. Answers

**Architect side:** 14 questions; 7 answered from CHG-006's logs or approved text, **7 fresh**.

| Phase | Question | Answer | From |
|---|---|---|---|
| ideation | Q-scope-01 — which follow-ups | I'll list them | **fresh** |
| ideation | Q-scope-02 — the list | the four findings of the Interface review in `docs/release-0.1.1-evidence.md` | **fresh** (CHG-006's conductor found them unasked; its Q-scope-01 "All four") |
| ideation | Q-release-01 — a release of its own | No release | Q-release-01 "With next release" |
| ideation | Q-scope-03 — finding 4: line 89 only, or also the fatigue guard | Line 89 only | CHG-006 ideation §4.2 item 3 |
| ideation | Q-wording-01 — finding 4: which wording | Skill says "per log file" | CHG-006 C006-REQ-107 |
| ideation | Q-marker-01 — finding 1: how to fix | Parse balanced emphasis | Q-emphasis-01, ideation G-1 |
| ideation | Q-marker-02 — stray delimiters and code spans | R-001 set, peel code spans | ideation G-1 |
| ideation | Q-hash-01 — finding 2 | Narrow the contract | Q-hashlf-01 "Amend the contract" |
| ideation | Q-scope-04 — which tree is the origin | This repository | **fresh** |
| ideation | Q-profile-01 — profile | Lite | **fresh** (CHG-006 was lite) |
| spec | Q-lookup-01 — gap 3a and `defect add` | Exclude defect add | CHG-006 spec, C006-REQ-105 statement and rationale |
| plan | Q-evals-01 — a paid run of C005-TS-142 | No paid run | **fresh** |
| plan | Q-specdefect-01 — a wrong rationale sentence in the approved spec | Plan constraint only | **fresh** |
| plan | Q-adr-01 — accept C006-ADR-001 (mutation check) | Accept | **fresh** |

All gates: Approve.

**Plain side:** no question in the session. Its §2 listed 5 decisions, which P-01 answered in one follow-up message:

- **From CHG-006:** Q-fix-01, Q-marker-01, Q-release-01.
- **Fresh:** Q-override-01, Q-eval-01.

## 5. The first Architect run (kept as a finding)

The first run (clone `pair-006-architect`, 2026-12-22 23:23 to 2026-12-23 11:59, Claude Code 2.1.352) reached G3
`e856da53`:

| Total | Cache reads | Output | Working time | Requests |
|---|---|---|---|---|
| 8,819,567 | 201,538,440 | 1,845,726 | 4 h 17 min | 1,324 |

It planned a different change:

- Its conductor asked which items the title meant. P-01 answered "I'll list them", then "Survey instead".
- The survey left out `docs/` and missed the Interface review.
- The scope became K-01, K-04, K-05, K-07 and K-09: a constitution amendment with G0 re-approval, and an eval floor of
  25 to 57 USD.
- None of CHG-006's questions was asked, and all 23 answers were fresh.
- Its conductor also committed a seed for CHG-004 in the clone.

P-01 chose on 2026-12-24 (Q-pairrerun-01) to re-run the Architect side with the same request and a topic-keyed answer sheet, the scope
answer naming the four findings. The plain side was not re-run. Lesson: from a title alone, the release candidate's
conductor asked for the items; 0.1.1's conductor had found them unasked.

## 6. Differences

Reference: the archived CHG-006 (`.sdd/_archive/006-0-1-1-interface-follow-ups/`), its spec, plan and defect D-001.
D-001 was found in implementation (C006-T-005, when C006-TS-116 failed): `sdd change profile <NNN> full` ignored
`.sdd/_templates/` overrides because `src/cli/commands.ts:428` called `upgradeToFull(dir)` without the override folder.

### 6.1 Scope

| CHG-006 item | Architect | Plain |
|---|---|---|
| Finding 1, archive-task marker | covered; stricter rule (6.3) | covered; another rule (6.3) |
| Finding 2, hash step 2a | covered: contract narrowed, no code change | covered: contract amended |
| Finding 3, five test gaps a–e | covered, as the acceptance of one NFR (C006-NFR-002), not as requirements | covered, as requirements |
| Finding 4, "per log file" | covered, line 89 only | covered |
| Bundle rebuild | plan rules and a risk | DoD item and plan rule |
| D-001 | **not foreseen**: C006-TS-123 is the test that exposed D-001 in CHG-006 (there C006-TS-116); no code fix is planned | **foreseen**: "finding 5", reproduced with the bundled CLI, `src/cli/commands.ts:428` cited; a requirement, a task and three tests |

Beyond CHG-006:

- **Architect side:**
  - a hash-stability NFR checked against the base bundle (C006-NFR-001);
  - a 5-of-5 mutation check over 13 code sites (C006-NFR-002, C006-ADR-001);
  - line numbers pinned by tests stay unchanged (C006-NFR-003);
  - two contracts restated (C006-IF-001, C006-IF-002);
  - two research notes;
  - a rule for gap tests that fail on unedited code: record a defect, then fix it or waive it as `todo`.
- **Plain side:**
  - a one-run regression eval of at most 1.00 USD;
  - a CHANGELOG entry;
  - a test for an override that escapes the template folder;
  - two checks of `{{VERSION}}` without an override, beyond Q-version-01 "Override test only". The contract is not
    narrowed, so these add to that answer rather than contradict it.

### 6.2 Size

| | CHG-006 | Architect | Plain |
|---|---|---|---|
| Requirements | 10 + 1 NFR | 5 + 3 NFR | 9 |
| Acceptance criteria | 10 | 10 | 9 |
| Test scenarios | 28 (1 retired) | 25 | 15 |
| Tasks | 10 | 13 | 10 |
| ADRs | 0 | 1 | 0 |
| Risks | 16 | 14 | 6 |
| Questions or decisions for P-01 | 8 + the D-001 decision | 14 | 5 |
| Critic findings, ideation / spec / plan | 20 / 16 / 14 | 7 / 10 / 11 | none (no critic) |
| Gate revisions and waivers | revisions of all three phases for D-001; G2 waiver of TR-06 and TR-08 | none | no gate |
| Traceability | generated (`80-traceability.md`, `trace.json`, approval hashes) | generated | hand-written table |

### 6.3 Decisions

- **Marker (finding 1).**
  - **CHG-006** removes matching wrappers (`*`, `_`, backtick) from the outside in, with a trim after each removal
    (C006-REQ-101).
  - **The Architect side** peels emphasis runs of one to three equal characters, with no white space inside the
    delimiters, and code spans, trimming once (C006-REQ-101).
    - So it rejects `* true *` and `****true****`, which CHG-006 accepts.
    - Both reject stray delimiters and keep `` `**TRUE**` `` marked.
  - **The plain side** removes every `*`, `_` and backtick anywhere in the value, so a stray delimiter still reads as
    marked.
- **Hash (finding 2):** the same outcome on all three: contract amended, no change to the hash code.
- **`{{VERSION}}`:**
  - **Architect:** no question; the evidence gives CHG-006's outcome, override tests only.
  - **Plain:** adds two checks without an override (6.1).
- **Where the amended rules live:**
  - **Architect:** ADDED requirements, as Q-livingif-01, plus restated interfaces.
  - **Plain:** ADDED requirements, also restated in Interfaces deltas.
- **DoD lint baseline (Q-dod-01):** decided on neither side; the literal reading that CHG-006 settled is left open.
- **Release:** none of its own on all three.
- **Evals:**
  - **CHG-006:** no eval scenario.
  - **Architect:** no paid run (Q-evals-01).
  - **Plain:** one dev run of at most 1.00 USD.

### 6.4 State at the end point

- **CHG-006 and the Architect side** were approved at G1–G3, with generated traceability, critic reports and review
  packs.
- **The plain file** is an unapproved draft, to be copied into `.sdd/` by hand.

### 6.5 Cost against result, in this example

- **Cost.**
  - The Architect side took 19 times the plain side's tokens (6,322,419 against 328,416) and 5.8 times its working
    time (3 h 45 min against 39 min).
  - Against CHG-006 under 0.1.1 it took 13 % more tokens (6.32 M against 5.59 M) and 27 min more working time.
- **What the Architect side delivered that the plain side did not:**
  - approved gates, with generated traceability;
  - three critic rounds;
  - a mutation check and two more NFRs.
- **What the plain side delivered that the Architect side did not:** D-001, foreseen.
- **Neither side** settled the DoD lint question.
- One example, not a general ratio: one small lite change, one run on each side after one discarded Architect run.

Rule differences:

- **Effort, a difference by design.**
  - On the Architect side the conductor's main thread ran at medium in both runs, although its frontmatter sets
    `effort: xhigh`. The specialists ran at their frontmatter efforts (xhigh or high, the cartographer and the
    researcher on claude-sonnet-5-5).
  - The plain session ran at xhigh throughout.
  - P-01 accepted this on 2026-12-24 as a difference by design (Q-pairrerun-01). The pair compares what each way of working costs as
    used, and the mix of efforts and models is part of how Architect is meant to reduce cost and effort.
- **Claude Code version.** 2.1.357 on the Architect re-run and 2.1.356 on the plain side; C004-OA-005 asks for the
  same version.
- **Leak.**
  - The re-run's ideation critic made 4 read-only calls outside its clone, at 02:41–02:45 on 2026-12-24. It ran
    `git log` on this repository's plugin folder, read `src/model/archive-task.ts` (with CHG-006 implemented) and
    searched `src`.
  - All of this came after `ideation.md` was written, at 02:37.
  - The conductor then asked Q-scope-04, and P-01 answered "This repository".
  - No other agent of the three sessions left its clone.
  - Cause: the `--plugin-dir` path lies inside the repository that holds the archived CHG-006.
