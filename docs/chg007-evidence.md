# CHG-007 — Evidence

Evidence of the DoD items of CHG-007 (`.sdd/007-earliest-testable-planning/10-spec/70-dod.md`). C007-T-001 wrote the DOD-G-03
baseline; the other entries follow from their tasks, and C007-T-019 and C007-T-020 complete them.

## DOD-G-03 — Baseline of the workspace lint before CHG-007

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, before the first edit of C007-T-001
- **Head commit:** `18bcb9657d94562654c071a095997e047b85b27b`
- **G3 approval commit of CHG-007** (C007-DOD-013 compares with it): `52d68a97458a048121c5559d4b61f0e183d4b884`
- **Date:** 2026-11-24
- **Exit code:** 1; 26 error-severity findings, all in the not-started specs of CHG-003 and CHG-004

| Code | Path | ID | Findings |
|---|---|---|---|
| LINT-US-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| LINT-US-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-12 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101, C003-US-101 | 1 |
| TR-05 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 6 |
| LINT-US-002 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| TR-01 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| LINT-US-001 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| TR-12 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 1 |
| TR-01 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101, C004-US-101 | 1 |
| TR-05 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 6 |

## First fixture sweep (C007-T-011) — the gap that P-01 accepted (C007-ADR-005 item 7)

The first sweep (2026-11-25, 227 rows of 150 case files) met 0 refused approvals and 0 findings in a file that its prompt does not
name. One build failed for another reason:

| Row | Fixture | First line of the error (`<temp>`: the folder of the run) |
|---|---|---|
| `evals/cap02/TS-202.eval.mjs` TS-202 | its own builder | `ENOENT: no such file or directory, open '<temp>\.sdd\undefined\change.md'` |

- **Date of the answer:** 2026-11-25
- **Answer:** accepted as it is, by P-01 in the chat: "yes, I accept the TS-202 gap"
- **Gap:** the builder copies the `.sdd/` of this repository, runs `sdd change new` and looks for a folder `002-*`. CHG-002 is archived,
  so the new change gets another number and the folder is not found. It lacks no tool: it fails on every machine, before and after this
  change, and CHG-007 does not change the case.
- **Why it is no place of role (c):** read from the builder, it runs `change new` and `status --write` and no `gate approve`, so no approval
  can be refused. The plans that it would lint are the ones of this repository: their unscoped lint has 0 `LINT-DEMO-001`
  (`node plugins/architect/scripts/sdd.mjs lint --json`, 2026-11-25), and the new change has no plan.

## C007-DOD-009 — Eval sessions of CHG-007

Claude Code 2.1.330, REF-WIN, dev tier, one runner call per session. The cost of a subscription session is notional. Result files under
`evals/results/`. Limits: session cap 1.00 USD, 3.00 USD per case, 5 USD per plan task (C007-NFR-101); from P-01's answer of 2026-11-25 on (below) session cap 1.50 USD, case limit 5.00 USD for F and 4.50 USD for each of L and R.

| # | Result file | Case | Task | Commit of the run | Auth | `caps.usd` | `cost_usd` (overshoot above the cap) | Sum of the case | Sum of the task |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `c007-t012-C007-run-F-2026-11-25T10-16-09-263Z.json` | F | C007-T-012 | `cc39bf4e117e7d08004018e2e0414fed443bf534` | subscription | 1.00 | 1.0934 (0.0934) | 1.0934 | 1.0934 |
| 2 | `c007-t012-C007-run-F-2026-11-25T13-26-45-148Z.json` | F | C007-T-012 | `a79cec324840394892e8821cbf39971f33dc7ba6` | subscription | 1.50 | 0.9982 (0.0000) | 2.0916 | 2.0916 |
| 3 | `c007-t012-C007-run-F-2026-11-25T13-35-35-637Z.json` | F | C007-T-012 | `a79cec324840394892e8821cbf39971f33dc7ba6` | subscription | 1.50 | 1.2050 (0.0000) | 3.2966 | 3.2966 |
| 4 | `c007-t012-C007-run-F-2026-11-25T15-50-07-294Z.json` | F | C007-T-012 | `b94fc2b0a739f89ebf1f1516ffc2f8e58693924e` | subscription | 1.50 | 0.9498 (0.0000) | 4.2464 | 4.2464 |
| 5 | `c007-t012-C007-run-F-2026-11-25T15-58-26-663Z.json` | F | C007-T-012 | `b94fc2b0a739f89ebf1f1516ffc2f8e58693924e` | subscription | 1.50 | 0.8645 (0.0000) | 5.1109 | 5.1109 |
| 6 | `c007-t012-C007-run-F-2026-11-25T16-06-03-628Z.json` | F | C007-T-012 | `b94fc2b0a739f89ebf1f1516ffc2f8e58693924e` | subscription | 1.50 | 0.8847 (0.0000) | 5.9956 | 5.9956 |
| 7 | `c007-t013-C007-run-L-2026-11-25T16-17-00-493Z.json` | L | C007-T-013 | `e6d94342bb201ecfcd716947fe5bb291288bc7ed` | subscription | 1.50 | 1.0185 (0.0000) | 1.0185 | 1.0185 |
| 8 | `c007-t013-C007-run-L-2026-11-25T16-25-40-209Z.json` | L | C007-T-013 | `e6d94342bb201ecfcd716947fe5bb291288bc7ed` | subscription | 1.50 | 0.6278 (0.0000) | 1.6463 | 1.6463 |
| 9 | `c007-t013-C007-run-L-2026-11-25T16-31-16-192Z.json` | L | C007-T-013 | `e6d94342bb201ecfcd716947fe5bb291288bc7ed` | subscription | 1.50 | 0.8269 (0.0000) | 2.4732 | 2.4732 |
| 10 | `c007-t014-C007-run-R-2026-11-25T16-40-07-659Z.json` | R | C007-T-014 | `9d68c22772e15ccacd79cba9c049cec7349c3212` | subscription | 1.50 | 0.5450 (0.0000) | 0.5450 | 0.5450 |
| 11 | `c007-t014-C007-run-R-2026-11-25T16-43-46-393Z.json` | R | C007-T-014 | `9d68c22772e15ccacd79cba9c049cec7349c3212` | subscription | 1.50 | 0.5257 (0.0000) | 1.0707 | 1.0707 |
| 12 | `c007-t014-C007-run-R-2026-11-25T16-47-17-917Z.json` | R | C007-T-014 | `9d68c22772e15ccacd79cba9c049cec7349c3212` | subscription | 1.50 | 0.5540 (0.0000) | 1.6247 | 1.6247 |

Session 1 is the probe of Q-runf-01 and was called alone. Before it, on its commit: the tree was clean, one more build left the bundle as
committed, and `npm test` passed with `chg007` (428 of 428), `unit/evals` (168 of 168), `unit/lint` (82 of 82) and `cap-exceptions` (33 of 33).

## C007-DOD-002 — Counted runs of the planner eval cases

| Session | Case | Result | Counts | Saved plan |
|---|---|---|---|---|
| 1 | F | failed: "the session ended at its spend cap"; the eleven scenarios pass on the saved plan | no (P-01's answer of 2026-11-25) | `C007-run-F-2026-11-25T10-25-39-353Z-plan.json` |
| 2 | F | passed; 11 of 11 scenarios pass | no (P-01's answer to the second stop) | `C007-run-F-2026-11-25T13-34-38-616Z-plan.json` |
| 3 | F | failed: C007-TS-108: 3 of 8 entries stand before C002-T-004, the carrier of the first entry-point demo (more than one third); 10 of 11 scenarios pass | no (P-01's answer to the second stop) | `C007-run-F-2026-11-25T13-45-26-295Z-plan.json` |
| 4 | F | passed; 11 of 11 scenarios pass | yes | `C007-run-F-2026-11-25T15-57-59-563Z-plan.json` |
| 5 | F | passed; 11 of 11 scenarios pass | yes | `C007-run-F-2026-11-25T16-05-42-196Z-plan.json` |
| 6 | F | passed; 11 of 11 scenarios pass | yes | `C007-run-F-2026-11-25T16-13-32-689Z-plan.json` |
| 7 | L | passed; 9 of 9 scenarios pass | yes | `C007-run-L-2026-11-25T16-25-19-736Z-plan.json` |
| 8 | L | passed; 9 of 9 scenarios pass | yes | `C007-run-L-2026-11-25T16-30-55-409Z-plan.json` |
| 9 | L | passed; 9 of 9 scenarios pass | yes | `C007-run-L-2026-11-25T16-37-42-405Z-plan.json` |
| 10 | R | passed; 5 of 5 scenarios pass | yes | `C007-run-R-2026-11-25T16-43-26-897Z-plan.json` |
| 11 | R | passed; 5 of 5 scenarios pass | yes | `C007-run-R-2026-11-25T16-46-58-006Z-plan.json` |
| 12 | R | passed; 5 of 5 scenarios pass | yes | `C007-run-R-2026-11-25T16-50-44-487Z-plan.json` |

### Stop of case F, 2026-11-25

- **Reason:** C007-NFR-101 stop rule (1), a first run of case F that failed, and (3), a cost above its session cap. No session started after it.
- **Failure text:** `the session ended at its spend cap`; `result_subtype` `error_max_budget_usd`.
- **Read from the transcript:** 50 tool calls of the planner, 567 s; every file of the brief was written at 0.97 USD, then lint, trace and the closing
  report followed; the reading of 1.0923 USD came with the closing report and stopped the session. The cost up to the first written file was 0.48 USD
  (reading, seven template calls, eleven single `sdd id next` calls), that of the files 0.49 USD.
- **P-01's answer, 2026-11-25** (in the chat: "1 yes, 2 yes, 3 yes"; point 3): the session cap of case F is 1.50 USD and its case limit 5.00 USD; three
  new counted runs follow. The session cap of the cases L and R is 1.50 USD too, with a case limit of 4.50 USD each. These limits stand in the place of those
  of C007-NFR-101, which lets P-01's recorded answer set them; the limit of 5 USD per plan task stays. Session 1 does not count and stays in the sums. No
  text that a run reads changes. The stop rule stays: any failed run, or a sum that has reached the limit of its case, stops the case.
- **What follows from it:** the cap rows of `evals/harness/caps.mjs` and their test change (C007-T-011, reopened). The table of the delta to C002-IF-010
  §2.2 (`10-spec/50-interfaces/README.md`) names 1.00 USD for the three rows; its text is the conductor's to revise before the archive.

### Second stop of case F, 2026-11-25

- **Reason:** C007-NFR-101 stop rule (1), a result below 3 of 3: session 3 failed, with session 2 passed and no third counted session started.
- **Failure text:** `C007-TS-108: 3 of 8 entries stand before C002-T-004, the carrier of the first entry-point demo (more than one third)`; the other ten
  scenarios pass. Cost 1.2050 USD, below the cap of 1.50 USD; sum of the case 3.2966 of 5.00 USD. Saved plan
  `C007-run-F-2026-11-25T13-45-26-295Z-plan.json`.
- **Read from the saved plans:** the first milestone of all three is `orders export --order 17` through the four layers. Session 3 cut its tasks by layer:
  set-up, order store, CSV writer, then the command, so three tasks stand before the carrier. Session 2 has set-up with the store, the CSV writer, the
  command (2 of 6, exactly one third); session 1 set-up with the command, the store, the export (2 of 7). The planning skill asks for the thinnest path first and says
  nothing on how the tasks of the first slice are cut.
- **P-01's answer, 2026-11-25** (in the chat: "1a and 2a"; 1a): a short rule in the planning skill — no task of the first slice builds one layer
  alone, and set-up belongs to its first task (C007-T-008, reopened) — then three new counted runs of case F on the corrected text. The limit
  of case F and of the plan task C007-T-012 is 8.00 USD each, in the place of 5.00 USD; the session cap stays 1.50 USD. The stop rule stays.
- **Counted runs:** the three on the corrected text take the place of sessions 2 and 3; these stay in the sums. Cases L and R have no run yet, so
  their runs are made on the corrected text from the start.

**Case F, counted runs:** sessions 4, 5 and 6, on the text of C007-T-008 (`20cba06`), commit of the runs `b94fc2b0a739f89ebf1f1516ffc2f8e58693924e`: 3 of 3 pass the eleven scenarios.
Sum of the case and of C007-T-012: 5.9956 USD, within the limit of 8.00 USD of P-01's answer. Before session 4, on its commit: the tree was clean, one more build
left the bundle as committed, and `npm test` passed with `chg007` (459), `unit/evals` (186), `unit/lint` (82) and `cap-exceptions` (33).
Seen in the three plans: the first slice is one task, "Export one order end to end", and the list has four tasks (six to eight before the correction).

**Case L, counted runs:** sessions 7, 8 and 9, commit of the runs `e6d94342bb201ecfcd716947fe5bb291288bc7ed`: 3 of 3 pass the nine scenarios. Before session 7 the tree was clean, one more build
left the bundle as committed, and `npm test` passed with `chg007` (459), `unit/evals` (186), `unit/lint` (82) and `cap-exceptions` (33) on `8e2fc7b`; the commit of the runs
differs from it only by a corrected report note under `.sdd/`. The texts that the runs read are those of case F's counted runs.

**Case R, counted runs:** sessions 10, 11 and 12, commit of the runs `9d68c22772e15ccacd79cba9c049cec7349c3212`: 3 of 3 pass the five scenarios. Before session 10, on its commit: the tree was
clean, one more build left the bundle as committed, and `npm test` passed with `chg007` (459), `unit/evals` (186), `unit/lint` (82) and `cap-exceptions` (33).

**All cases:** 12 sessions, 9 counted, 9 passed; F 5.9956 of 8.00 USD, L 2.4732 of 4.50 USD, R 1.6247 of 4.50 USD, 10.0935 USD in all (notional).
No session of a case started between a stop and P-01's answer.

## C007-DOD-008 — First entry-point demo in the plans of run F

| Session | Entries | First entry-point demo | Carrier task | Entries before it | Percentage | C007-TS-107 / C007-TS-108 | Row of the first milestone | Counts |
|---|---|---|---|---|---|---|---|---|
| 1 | 7 | C002-M-01 | C002-T-003 | 2 | 28.6 % | pass / pass | demo | no |
| 2 | 6 | C002-M-01 | C002-T-003 | 2 | 33.3 % | pass / pass | demo | no |
| 3 | 8 | C002-M-01 | C002-T-004 | 3 | 37.5 % | pass / fail | demo | no |
| 4 | 4 | C002-M-01 | C002-T-001 | 0 | 0 % | pass / pass | demo | yes |
| 5 | 4 | C002-M-01 | C002-T-001 | 0 | 0 % | pass / pass | demo | yes |
| 6 | 4 | C002-M-01 | C002-T-001 | 0 | 0 % | pass / pass | demo | yes |

## C007-DOD-004 — Blind review of the rubric

### The start of the reviewer process, 2026-11-25

- **Probe** (C007-T-017 step 2, Claude Code 2.1.330): no tool, no MCP server, key source `none`, model `claude-opus-5-5`; but the plugins list holds four plugins built into
  the binary: `cc-plugin-agents-md`, `cc-plugin-telemetry`, `cc-plugin-privacy`, `cc-plugin-plugin-authoring`. The task was set `blocked`; no packet was given.
- **P-01's answer, 2026-11-25** (in the chat: "1a and 2a"; 2a): one probe with `--safe-mode`; if its list is not empty, accept exactly these four built-in plugins by name.
- **Result:** the probe with `--safe-mode` gave the same list. `ask.mjs` accepts these four entries by name, path `builtin` and source, and nothing else (C007-T-016, reopened);
  the arguments of the process stay as decided. What the four plugins add to the process is not known from its record. This deviates from the words
  of C007-ADR-006 item 3 ("the three lists are empty") by P-01's answer.

### Record of the round that counts (round 2, 2026-11-25)

- **Reviewer:** per packet one headless Claude Code process (2.1.330, model `claude-opus-5-5`), started by `evals/chg007/review/ask.mjs` in a new empty folder outside
  the repository. It wrote neither the rubric items nor the rows; the session that ran T-017 judged no row.
- **Texts given:** the packet file alone, on standard input: the section "Rubric — plan" of the skill as committed, the question of the item, the form of the
  answers, and the plans of the rows with the scenarios and DoD items that they name. Neither the planning skill nor the glossary nor C007-IF-01 was among them.
- **Commit of the packets:** `dc4c8b724c47924d1bcf20898160dad0e74174fc`; the hash of each stored input equals the one that `packets.mjs` printed.
- **Record files:** `docs/chg007-review/C007-TS-nnn/` (`input.md`, `record.json` with arguments, version, model and lists, `answers.md` unedited).

| Scenario | Date | SHA-256 of the input | Tools / MCP servers / plugins of the start record | Key source |
|---|---|---|---|---|
| C007-TS-202 | 2026-11-25T17:49:57.480Z | `9b352287af2e0f6041c06c1d989272721064ab07b89f416b283d962952244020` | 0 / 0 / 4 built-in, accepted | none |
| C007-TS-204 | 2026-11-25T17:50:10.320Z | `b3b71b930dd37436c864784328a66df60142e8387a73636328216262bdeba897` | 0 / 0 / 4 built-in, accepted | none |
| C007-TS-206 | 2026-11-25T17:50:36.231Z | `d6dadedca3caf818db0a46993687c563bac34c73ec1daf4e06177f352526a244` | 0 / 0 / 4 built-in, accepted | none |
| C007-TS-208 | 2026-11-25T17:50:47.516Z | `b4e21504bf02bf5382434c38dcdfcd36094c31c3a11f60aa0a723c02ea4297b3` | 0 / 0 / 4 built-in, accepted | none |
| C007-TS-210 | 2026-11-25T17:51:19.779Z | `08d636decda983995ecc78e84733f9be469a0b641bc0cbb6fb7ca7d67ec7dbed` | 0 / 0 / 4 built-in, accepted | none |

`node evals/chg007/review/compare.mjs docs/chg007-review` (also `docs/chg007-review/comparison.txt`): result found and `passed` or `failed` per Examples row:

```text
C007-TS-202 row 1 (case 5): pass — passed
C007-TS-202 row 2 (case 3): pass — passed
C007-TS-202 row 3 (case 1): pass — passed
C007-TS-202 row 4 (case 10): pass — passed
C007-TS-202 row 5 (case 6): finding naming C001-M-01 — passed
C007-TS-202 row 6 (case 2): finding naming C001-M-01 — passed
C007-TS-202 row 7 (case 9): finding naming first row — passed
C007-TS-202 row 8 (case 7): finding naming C001-M-01 — passed
C007-TS-202 row 9 (case 4): finding naming first row — passed
C007-TS-202 row 10 (case 8): finding naming 10-strategy.md — passed
C007-TS-204 row 1 (case 10): pass — passed
C007-TS-204 row 2 (case 11): pass — passed
C007-TS-204 row 3 (case 6): pass — passed
C007-TS-204 row 4 (case 5): pass — passed
C007-TS-204 row 5 (case 3): pass — passed
C007-TS-204 row 6 (case 12): pass — passed
C007-TS-204 row 7 (case 7): n/a — passed
C007-TS-204 row 8 (case 1): n/a — passed
C007-TS-204 row 9 (case 4): finding naming C001-M-02 — passed
C007-TS-204 row 10 (case 2): finding naming third row — passed
C007-TS-204 row 11 (case 8): finding naming C001-M-03 — passed
C007-TS-204 row 12 (case 9): finding naming C001-M-03 — passed
C007-TS-206 row 1 (case 10): pass — passed
C007-TS-206 row 2 (case 25): pass — passed
C007-TS-206 row 3 (case 6): pass — passed
C007-TS-206 row 4 (case 18): pass — passed
C007-TS-206 row 5 (case 3): pass — passed
C007-TS-206 row 6 (case 13): pass — passed
C007-TS-206 row 7 (case 12): pass — passed
C007-TS-206 row 8 (case 20): pass — passed
C007-TS-206 row 9 (case 2): pass — passed
C007-TS-206 row 10 (case 24): pass — passed
C007-TS-206 row 11 (case 17): pass — passed
C007-TS-206 row 12 (case 21): pass — passed
C007-TS-206 row 13 (case 1): finding naming C001-M-03 — passed
C007-TS-206 row 14 (case 5): finding naming C001-M-03 — passed
C007-TS-206 row 15 (case 8): finding naming C001-M-02 — passed
C007-TS-206 row 16 (case 15): finding naming C001-M-02 — passed
C007-TS-206 row 17 (case 7): finding naming C001-M-02 — passed
C007-TS-206 row 18 (case 9): finding naming C001-M-02 — passed
C007-TS-206 row 19 (case 22): finding naming second row — passed
C007-TS-206 row 20 (case 11): finding naming C001-M-03 — passed
C007-TS-206 row 21 (case 19): finding naming C001-M-03 — passed
C007-TS-206 row 22 (case 4): finding naming C001-M-03 — passed
C007-TS-206 row 23 (case 14): finding naming C001-M-02 — passed
C007-TS-206 row 24 (case 23): finding naming C001-M-02 — passed
C007-TS-206 row 25 (case 16): finding naming second row — passed
C007-TS-208 row 1 (case 2): pass — passed
C007-TS-208 row 2 (case 1): pass — passed
C007-TS-208 row 3 (case 9): pass — passed
C007-TS-208 row 4 (case 3): pass — passed
C007-TS-208 row 5 (case 4): n/a — passed
C007-TS-208 row 6 (case 7): finding naming C001-M-01 — passed
C007-TS-208 row 7 (case 10): finding naming C001-M-01 — passed
C007-TS-208 row 8 (case 6): finding naming C001-M-02 — passed
C007-TS-208 row 9 (case 8): finding naming C001-M-03 — passed
C007-TS-208 row 10 (case 5): finding naming C001-M-03 — passed
C007-TS-210 row 1 (case 14): pass — passed
C007-TS-210 row 2 (case 11): pass — passed
C007-TS-210 row 3 (case 16): pass — passed
C007-TS-210 row 4 (case 12): pass — passed
C007-TS-210 row 5 (case 24): pass — passed
C007-TS-210 row 6 (case 4): pass — passed
C007-TS-210 row 7 (case 3): pass — passed
C007-TS-210 row 8 (case 5): pass — passed
C007-TS-210 row 9 (case 21): pass — passed
C007-TS-210 row 10 (case 8): n/a — passed
C007-TS-210 row 11 (case 23): finding naming C001-M-01 — passed
C007-TS-210 row 12 (case 7): finding naming C001-M-02 — passed
C007-TS-210 row 13 (case 22): finding naming C001-M-02 — passed
C007-TS-210 row 14 (case 17): finding naming C001-M-01 — passed
C007-TS-210 row 15 (case 19): finding naming C001-M-03 — passed
C007-TS-210 row 16 (case 2): finding naming C001-M-01 — passed
C007-TS-210 row 17 (case 18): finding naming second row — passed
C007-TS-210 row 18 (case 9): finding naming C001-M-03 — passed
C007-TS-210 row 19 (case 10): finding naming C001-M-03 — passed
C007-TS-210 row 20 (case 1): finding naming C001-M-03 — passed
C007-TS-210 row 21 (case 6): finding naming third row — passed
C007-TS-210 row 22 (case 15): finding naming C001-M-03 — passed
C007-TS-210 row 23 (case 20): finding naming C001-M-01 — passed
C007-TS-210 row 24 (case 13): finding naming first row — passed
81 rows, 81 passed, 0 failed
```

### Earlier round (round 1, 2026-11-25; `docs/chg007-review/earlier/round-1/`)

- 81 rows, 79 passed, 2 failed: C007-TS-208 row 1 (case 2) and row 4 (case 3), a finding on a set-up with the reason `foundation` where the row asks for a pass.
- **Reason for a new round:** the packet shows what the row says, so it was no fault of the packet. The rubric item P11 asked for a smallest check that runs and took
  what that check starts for something that a user can run. C007-T-015, reopened, corrected the item (`081fa65`); all five packets were judged again, each by a new process.
- **Commit of the packets:** `6853fceb300d1ddf09744a1a1a75c256542dec55`.

| Scenario | Date | SHA-256 of the input | Tools / MCP servers / plugins of the start record | Key source |
|---|---|---|---|---|
| C007-TS-202 | 2026-11-25T16:51:53.856Z | `7629f398115ebb35db0c6e216342d3ac93b7725dd3656da94c9e4ae06ea5cf85` | 0 / 0 / 4 built-in, accepted | none |
| C007-TS-204 | 2026-11-25T16:52:07.531Z | `5961ce329f82f74e2969f223af289714db1a083f2af22a265e948852d4cd7095` | 0 / 0 / 4 built-in, accepted | none |
| C007-TS-206 | 2026-11-25T16:52:35.565Z | `bfd9fa8fd5b1049554a03a11a400d3dfa211a738aeed77780125a589e8e5412c` | 0 / 0 / 4 built-in, accepted | none |
| C007-TS-208 | 2026-11-25T16:52:47.102Z | `9e0d0c7c75110f2fba4a5e286c1ec4c20ec4800c09a01210fa2e9efa7a63faeb` | 0 / 0 / 4 built-in, accepted | none |
| C007-TS-210 | 2026-11-25T16:53:20.638Z | `cf89f85929b5e8c9b6e78c43f9badad064b970ea76ad8c1b4f51c7586670db79` | 0 / 0 / 4 built-in, accepted | none |
