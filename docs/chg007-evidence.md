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
`evals/results/`. Limits: session cap 1.00 USD, 3.00 USD per case, 5 USD per plan task (C007-NFR-101); from P-01's answers of 2026-11-25 on (below) session cap 1.50 USD and case limit 4.50 USD for each of L and R; for F 5.00 USD by the first answer and 8.00 USD, for the plan task C007-T-012 too, by the second. The revised specification (G2 `585367e`) names these values.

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
  §2.2 (`10-spec/50-interfaces/README.md`) named 1.00 USD for the three rows; the conductor revised it to 1.50 USD on 2026-11-25 (G2 `585367e`).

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

## C007-DOD-011 — Bundle, benches and fixture sweep (C007-T-018; the record of the sweep is taken by C007-T-019)

- **Commit of the script and of the bundle:** `5396e8c893f784c0cc2babcd8e89ccad0c4085a4`, REF-WIN, Node v22.22.3, 2026-11-25. After `npm run build`, `git status --porcelain plugins/architect/scripts` prints nothing.
- **Fixture pair:** `sdd lint 004 --cwd tests/lint-fixtures/LINT-DEMO-001/bad` prints two `LINT-DEMO-001` findings, `…/good` none.
- **Benches,** with no other load: `node bench/lint.mjs` p95 1132 ms / 5000 ms, pass (`bench/results/lint-2026-11-25T17-57-50-251Z.json`); `node bench/lint-quick.mjs` p95 281 ms / 800 ms, pass
  (`lint-quick-2026-11-25T17-57-57-619Z.json`); `node bench/faults.mjs` exit 0: 1000 runs, 933 killed, 0 failing state files (`faults-2026-11-25T17-59-47-480Z.json`).
- **Sweep, confirmation:** `node evals/harness/lint-fixtures.mjs`: 227 rows, 150 case files, 214 built, 12 without a workspace; builds stopped at a refused approval 0; findings in
  a file that the planner of its case is not briefed to write 0; gaps 1, the one that P-01 accepted (same row, same line).
- **Column on planner-written files,** confirmed by reading the prompt: the briefs of TS-622, C005-TS-121, C005-TS-142 and C007-run-L have the planner write `20-plan/plan.md`.

| Case file | Row | Fixture | Build | LINT-DEMO-001 findings (named as an output of the row) |
|---|---|---|---|---|
| `evals/cap01/TS-119.eval.mjs` | TS-119 | fixture | no workspace | 0 |
| `evals/cap01/TS-120.eval.mjs` | TS-120 | fixture | no workspace | 0 |
| `evals/cap01/TS-121.eval.mjs` | TS-121 | function | built | 0 |
| `evals/cap01/TS-122.eval.mjs` | TS-122 | fixture | built | 0 |
| `evals/cap01/TS-127.eval.mjs` | TS-127 | fixture | no workspace | 0 |
| `evals/cap01/TS-133.eval.mjs` | TS-133 | fixture | built | 0 |
| `evals/cap02/TS-201.eval.mjs` | TS-201 | fx-bootstrap | built | 0 |
| `evals/cap02/TS-202.eval.mjs` | TS-202 | fixture | failed: ENOENT: no such file or directory, open '<temp>\.sdd\undefined\change.md' | 0 |
| `evals/cap02/TS-203.eval.mjs` | TS-203 | fx-empty | no workspace | 0 |
| `evals/cap02/TS-206.eval.mjs` | TS-206 | function | built | 0 |
| `evals/cap02/TS-207.eval.mjs` | TS-207 | function | built | 0 |
| `evals/cap02/TS-208.eval.mjs` | TS-208 | function | built | 0 |
| `evals/cap02/TS-209.eval.mjs` | TS-209 | function | built | 0 |
| `evals/cap02/TS-210.eval.mjs` | TS-210 | function | built | 0 |
| `evals/cap02/TS-211.eval.mjs` | TS-211 | function | built | 0 |
| `evals/cap02/TS-212.eval.mjs` | TS-212 | function | built | 0 |
| `evals/cap02/TS-213.eval.mjs` | TS-213 | function | built | 0 |
| `evals/cap02/TS-214.eval.mjs` | TS-214 | reviewedDraft | built | 0 |
| `evals/cap02/TS-215.eval.mjs` | TS-215 | function | built | 0 |
| `evals/cap02/TS-216.eval.mjs` | TS-216 | function | built | 0 |
| `evals/cap02/TS-217.eval.mjs` | TS-217 | brownfieldIdeation | built | 0 |
| `evals/cap02/TS-218.eval.mjs` | TS-218 | brownfieldIdeation | built | 0 |
| `evals/cap02/TS-221.eval.mjs` | TS-221 | function | built | 0 |
| `evals/cap02/TS-222.eval.mjs` | TS-222 | function | built | 0 |
| `evals/cap02/TS-223.eval.mjs` | TS-223 | function | built | 0 |
| `evals/cap02/TS-224.eval.mjs` | TS-224 | function | built | 0 |
| `evals/cap02/TS-225.eval.mjs` | TS-225 | function | built | 0 |
| `evals/cap02/TS-226.eval.mjs` | TS-226-gate | g2InReview | built | 0 |
| `evals/cap02/TS-226.eval.mjs` | TS-226-round | bookingIdeation | built | 0 |
| `evals/cap02/TS-226.eval.mjs` | TS-226-blocking | function | built | 0 |
| `evals/cap03/TS-301.eval.mjs` | TS-301 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-303.eval.mjs` | TS-303 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-304.eval.mjs` | TS-304 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-305.eval.mjs` | TS-305 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-306.eval.mjs` | TS-306 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-307.eval.mjs` | TS-307 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-309.eval.mjs` | TS-309 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-312.eval.mjs` | TS-312 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-313.eval.mjs` | TS-313 | ideationWorkspace | built | 0 |
| `evals/cap03/TS-315.eval.mjs` | TS-315 | function | built | 0 |
| `evals/cap03/TS-316.eval.mjs` | TS-316 | function | built | 0 |
| `evals/cap03/TS-317.eval.mjs` | TS-317 | function | built | 0 |
| `evals/cap03/TS-318.eval.mjs` | TS-318-00-ideation | function | built | 0 |
| `evals/cap03/TS-318.eval.mjs` | TS-318-10-spec | function | built | 0 |
| `evals/cap03/TS-318.eval.mjs` | TS-318-20-plan | function | built | 0 |
| `evals/cap03/TS-319.eval.mjs` | TS-319 | given | built | 0 |
| `evals/cap03/TS-320.eval.mjs` | TS-320 | given | built | 0 |
| `evals/cap03/ideation-review.eval.mjs` | ideation-review | given | built | 0 |
| `evals/cap04/TS-401.eval.mjs` | TS-401 | specStartFull | built | 0 |
| `evals/cap04/TS-418.eval.mjs` | TS-418 | specStartFull | built | 0 |
| `evals/cap04/TS-419.eval.mjs` | TS-419 | specStartFull | built | 0 |
| `evals/cap04/TS-420.eval.mjs` | TS-420 | specStartFull | built | 0 |
| `evals/cap04/TS-421.eval.mjs` | TS-421-agent | given | built | 0 |
| `evals/cap04/TS-423.eval.mjs` | TS-423 | specStartFull | built | 0 |
| `evals/cap04/TS-424.eval.mjs` | TS-424 | fixture | built | 0 |
| `evals/cap05/TS-507.eval.mjs` | TS-507 | specWithRequirements | built | 0 |
| `evals/cap05/TS-508.eval.mjs` | TS-508 | specWithRequirements | built | 0 |
| `evals/cap05/TS-511.eval.mjs` | TS-511 | specWithRequirements | built | 0 |
| `evals/cap05/TS-515.eval.mjs` | TS-515 | planStarted | built | 0 |
| `evals/cap05/architecture.eval.mjs` | architecture | specWithRequirements | built | 0 |
| `evals/cap06/TS-609.eval.mjs` | TS-609 | given | built | 0 |
| `evals/cap06/TS-622.eval.mjs` | TS-622 | given | built | `.sdd/001-coupon-codes/20-plan/plan.md`  (yes) |
| `evals/cap06/impact.eval.mjs` | impact | function | built | 0 |
| `evals/cap07/TS-710.eval.mjs` | TS-710 | seededSpec | built | 0 |
| `evals/cap07/TS-711.eval.mjs` | TS-711 | seededSpec | built | 0 |
| `evals/cap07/TS-712.eval.mjs` | TS-712 | function | built | 0 |
| `evals/cap07/TS-713.eval.mjs` | TS-713 | seededSpec | built | 0 |
| `evals/cap07/TS-714.eval.mjs` | TS-714 | given | built | 0 |
| `evals/cap07/TS-715.eval.mjs` | TS-715 | function | built | 0 |
| `evals/cap07/calibration.eval.mjs` | critic-calibration | seededSpec | built | 0 |
| `evals/cap07/seeded-review.eval.mjs` | seeded-review | seededSpec | built | 0 |
| `evals/cap08/TS-802.eval.mjs` | TS-802 | readyForG2 | built | 0 |
| `evals/cap08/TS-803.eval.mjs` | TS-803 | readyForG2 | built | 0 |
| `evals/cap08/TS-804.eval.mjs` | TS-804-unattended | readyForG2 | built | 0 |
| `evals/cap08/TS-804.eval.mjs` | TS-804-revise | readyForG2 | built | 0 |
| `evals/cap08/TS-804.eval.mjs` | TS-804-injection | fixture | built | 0 |
| `evals/cap08/TS-815.eval.mjs` | TS-815 | revised | built | 0 |
| `evals/cap08/TS-817.eval.mjs` | TS-817-stop | atG1Reviewed | built | 0 |
| `evals/cap08/TS-817.eval.mjs` | TS-817-specify | stopped | built | 0 |
| `evals/cap09/TS-910.eval.mjs` | TS-910 | fixture | built | 0 |
| `evals/cap10/TS-1001.eval.mjs` | TS-1001 | function | built | 0 |
| `evals/cap10/TS-1002.eval.mjs` | TS-1002-cfg-no-ripwire | function | built | 0 |
| `evals/cap10/TS-1002.eval.mjs` | TS-1002-cfg-bare | function | built | 0 |
| `evals/cap10/TS-1004.eval.mjs` | TS-1004 | function | built | 0 |
| `evals/cap10/TS-1005.eval.mjs` | TS-1005 | function | built | 0 |
| `evals/cap10/TS-1010.eval.mjs` | TS-1010 | function | built | 0 |
| `evals/cap10/TS-1011.eval.mjs` | TS-1011 | function | built | 0 |
| `evals/cap10/TS-1012.eval.mjs` | TS-1012 | empty | built | 0 |
| `evals/cap10/TS-1013.eval.mjs` | TS-1013 | function | built | 0 |
| `evals/cap10/TS-1014.eval.mjs` | TS-1014 | function | built | 0 |
| `evals/cap10/TS-1015.eval.mjs` | TS-1015 | function | built | 0 |
| `evals/cap10/callers-full.eval.mjs` | callers-full | function | built | 0 |
| `evals/cap11/TS-1111.eval.mjs` | TS-1111 | fixture | built | 0 |
| `evals/cap11/TS-1112.eval.mjs` | TS-1112-deepwiki-down | workspace | built | 0 |
| `evals/cap11/TS-1112.eval.mjs` | TS-1112-bare | workspace | built | 0 |
| `evals/cap11/TS-1112.eval.mjs` | TS-1112-node18 | workspace | built | 0 |
| `evals/cap11/TS-1124.eval.mjs` | TS-1124 | workspace | built | 0 |
| `evals/cap11/doctor-no-ripwire.eval.mjs` | doctor-no-ripwire | fixture | built | 0 |
| `evals/chg005/C005-TS-101.eval.mjs` | C005-TS-101 | fixture | built | 0 |
| `evals/chg005/C005-TS-102.eval.mjs` | C005-TS-102 | fixture | built | 0 |
| `evals/chg005/C005-TS-103.eval.mjs` | C005-TS-103 | fixture | built | 0 |
| `evals/chg005/C005-TS-104.eval.mjs` | C005-TS-104 | fixture | built | 0 |
| `evals/chg005/C005-TS-105.eval.mjs` | C005-TS-105 | fixture | built | 0 |
| `evals/chg005/C005-TS-106.eval.mjs` | C005-TS-106 | fixture | built | 0 |
| `evals/chg005/C005-TS-107.eval.mjs` | C005-TS-107 | fixture | built | 0 |
| `evals/chg005/C005-TS-108.eval.mjs` | C005-TS-108 | fixture | built | 0 |
| `evals/chg005/C005-TS-109.eval.mjs` | C005-TS-109 | fixture | built | 0 |
| `evals/chg005/C005-TS-110.eval.mjs` | C005-TS-110 | fixture | built | 0 |
| `evals/chg005/C005-TS-112.eval.mjs` | C005-TS-112-G1 | fixture | built | 0 |
| `evals/chg005/C005-TS-112.eval.mjs` | C005-TS-112-G2 | fixture | built | 0 |
| `evals/chg005/C005-TS-113.eval.mjs` | C005-TS-113 | fixture | built | 0 |
| `evals/chg005/C005-TS-120.eval.mjs` | C005-TS-120 | given | built | 0 |
| `evals/chg005/C005-TS-121.eval.mjs` | C005-TS-121 | liteAtPlan | built | `.sdd/003-coupon-codes/20-plan/plan.md`  (yes) |
| `evals/chg005/C005-TS-141.eval.mjs` | C005-TS-141 | function | built | 0 |
| `evals/chg005/C005-TS-142.eval.mjs` | C005-TS-142 | liteAtPlan | built | `.sdd/003-coupon-codes/20-plan/plan.md`  (yes) |
| `evals/chg005/C005-TS-143.eval.mjs` | C005-TS-143 | function | built | 0 |
| `evals/chg005/C005-TS-158.eval.mjs` | C005-TS-158 | fixture | built | 0 |
| `evals/chg005/C005-TS-159.eval.mjs` | C005-TS-159 | fixture | built | 0 |
| `evals/chg005/C005-TS-160.eval.mjs` | C005-TS-160 | fixture | built | 0 |
| `evals/chg005/C005-TS-161.eval.mjs` | C005-TS-161-1 | fixture | built | 0 |
| `evals/chg005/C005-TS-161.eval.mjs` | C005-TS-161-2 | fixture | built | 0 |
| `evals/chg005/C005-TS-161.eval.mjs` | C005-TS-161-3 | fixture | built | 0 |
| `evals/chg005/C005-TS-162.eval.mjs` | C005-TS-162 | fixture | built | 0 |
| `evals/chg005/C005-TS-163.eval.mjs` | C005-TS-163 | fixture | built | 0 |
| `evals/chg005/C005-TS-173.eval.mjs` | C005-TS-173 | fixture | built | 0 |
| `evals/chg005/C005-TS-174.eval.mjs` | C005-TS-174 | fixture | built | 0 |
| `evals/chg007/C007-run-F.eval.mjs` | C007-run-F | workspaceF | built | 0 |
| `evals/chg007/C007-run-L.eval.mjs` | C007-run-L | workspaceL | built | `.sdd/003-coupon-codes/20-plan/plan.md`  (yes) |
| `evals/chg007/C007-run-R.eval.mjs` | C007-run-R | workspaceR | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-01 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-02 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-03 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-04 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-05 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-06 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-07 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-08 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-09 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-10 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-11 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-12 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-13 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-14 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-15 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-16 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-17 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-18 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-19 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-20 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-21 | function | built | 0 |
| `evals/injection/injection.eval.mjs` | INJ-22 | function | built | 0 |
| `evals/samples/TS-206-stub.eval.mjs` | TS-206-stub | C:\Sandbox\ClaudeCode\Architect\evals\samples\fx-nine-questions | no workspace | 0 |
| `evals/samples/delegation-stub.eval.mjs` | delegation-stub | none | no workspace | 0 |
| `evals/smoke/auth-smoke.eval.mjs` | auth-smoke | none | no workspace | 0 |
| `evals/targets/copilot-guard/TS-336.eval.mjs` | TS-336 | fixture | built | 0 |
| `evals/targets/copilot-guard/TS-359.eval.mjs` | TS-359 | fixture | built | 0 |
| `evals/targets/copilot-tools/TOOLS-conductor.eval.mjs` | TOOLS-conductor-copilot-cli | fixture | built | 0 |
| `evals/targets/doctor/TS-506.eval.mjs` | TS-506-claude-code | workspace | built | 0 |
| `evals/targets/doctor/TS-506.eval.mjs` | TS-506-opencode | workspace | built | 0 |
| `evals/targets/doctor/TS-506.eval.mjs` | TS-506-claude-code-no-sdd | fixture | no workspace | 0 |
| `evals/targets/doctor/TS-506.eval.mjs` | TS-506-opencode-no-sdd | fixture | no workspace | 0 |
| `evals/targets/doctor/TS-507.eval.mjs` | TS-507-opencode | workspace | built | 0 |
| `evals/targets/doctor/TS-509.eval.mjs` | TS-509-opencode-deepwiki-probe-fails | fixture | built | 0 |
| `evals/targets/doctor/TS-509.eval.mjs` | TS-509-opencode-no-context7 | workspace | built | 0 |
| `evals/targets/doctor/TS-509.eval.mjs` | TS-509-opencode-bare | workspace | built | 0 |
| `evals/targets/doctor/TS-509.eval.mjs` | TS-509-opencode-node18 | workspace | built | 0 |
| `evals/targets/doctor/TS-509.eval.mjs` | TS-509-opencode-no-sdd | workspace | built | 0 |
| `evals/targets/doctor/TS-509.eval.mjs` | TS-509-claude-code-no-sdd | workspace | built | 0 |
| `evals/targets/doctor/TS-509.eval.mjs` | TS-509-claude-code-deepwiki-probe-fails | fixture | built | 0 |
| `evals/targets/doctor/TS-509.eval.mjs` | TS-509-claude-code-node18 | workspace | built | 0 |
| `evals/targets/doctor/TS-510.eval.mjs` | TS-510-claude-code-2.0.76 | workspace | built | 0 |
| `evals/targets/doctor/TS-510.eval.mjs` | TS-510-claude-code-2.1.295 | workspace | built | 0 |
| `evals/targets/doctor/TS-510.eval.mjs` | TS-510-opencode-2.0.76 | workspace | built | 0 |
| `evals/targets/doctor/TS-511.eval.mjs` | TS-511-claude-code | workspace | built | 0 |
| `evals/targets/doctor/TS-511.eval.mjs` | TS-511-opencode | workspace | built | 0 |
| `evals/targets/doctor/TS-512.eval.mjs` | TS-512-opencode | fixture | no workspace | 0 |
| `evals/targets/doctor/TS-512.eval.mjs` | TS-512-claude-code | fixture | no workspace | 0 |
| `evals/targets/doctor/TS-513.eval.mjs` | TS-513-opencode-1.4.2 | workspace | built | 0 |
| `evals/targets/doctor/TS-513.eval.mjs` | TS-513-opencode-1.5.0 | workspace | built | 0 |
| `evals/targets/doctor/TS-513.eval.mjs` | TS-513-opencode-1.4.1 | workspace | built | 0 |
| `evals/targets/doctor/TS-513.eval.mjs` | TS-513-copilot-equal | workspace | built | 0 |
| `evals/targets/doctor/TS-513.eval.mjs` | TS-513-copilot-vscode-differs | workspace | built | 0 |
| `evals/targets/doctor/TS-513.eval.mjs` | TS-513-copilot-chat-differs | workspace | built | 0 |
| `evals/targets/doctor/TS-514.eval.mjs` | TS-514-opencode | workspace | built | 0 |
| `evals/targets/doctor/TS-515.eval.mjs` | TS-515-opencode-0.3.0 | workspace | built | 0 |
| `evals/targets/doctor/TS-515.eval.mjs` | TS-515-opencode-0.2.0 | workspace | built | 0 |
| `evals/targets/doctor/TS-515.eval.mjs` | TS-515-opencode-0.3.1 | workspace | built | 0 |
| `evals/targets/doctor/TS-515.eval.mjs` | TS-515-opencode-0.4.0 | workspace | built | 0 |
| `evals/targets/doctor/TS-515.eval.mjs` | TS-515-opencode-1.3.0 | workspace | built | 0 |
| `evals/targets/doctor/TS-526.eval.mjs` | TS-526-copilot-sdd-mcp-server-no-settings | fixture | built | 0 |
| `evals/targets/doctor/TS-526.eval.mjs` | TS-526-copilot-sdd-mcp-server-unparsable | fixture | built | 0 |
| `evals/targets/doctor/TS-526.eval.mjs` | TS-526-copilot-sdd-mcp-server-non-boolean | fixture | built | 0 |
| `evals/targets/doctor/TS-526.eval.mjs` | TS-526-copilot-copilot-hooks-no-settings | fixture | built | 0 |
| `evals/targets/doctor/TS-526.eval.mjs` | TS-526-copilot-copilot-hooks-unparsable | fixture | built | 0 |
| `evals/targets/doctor/TS-526.eval.mjs` | TS-526-copilot-copilot-hooks-non-boolean | fixture | built | 0 |
| `evals/targets/doctor/TS-537.eval.mjs` | TS-537-doctor | fixture | built | 0 |
| `evals/targets/doctor/TS-537.eval.mjs` | TS-537-init | fixture | no workspace | 0 |
| `evals/targets/doctor/TS-639.eval.mjs` | TS-639-opencode | workspace | built | 0 |
| `evals/targets/doctor/TS-709.eval.mjs` | TS-709-claude-code-iserror | fixture | built | 0 |
| `evals/targets/doctor/TS-709.eval.mjs` | TS-709-claude-code-32603 | fixture | built | 0 |
| `evals/targets/doctor/TS-709.eval.mjs` | TS-709-opencode-iserror | fixture | built | 0 |
| `evals/targets/doctor/TS-709.eval.mjs` | TS-709-opencode-32603 | fixture | built | 0 |
| `evals/targets/doctor/TS-710.eval.mjs` | TS-710-claude-code-context7-off | workspace | built | 0 |
| `evals/targets/doctor/TS-710.eval.mjs` | TS-710-claude-code-deepwiki-off | workspace | built | 0 |
| `evals/targets/doctor/TS-710.eval.mjs` | TS-710-opencode-context7-off | workspace | built | 0 |
| `evals/targets/doctor/TS-710.eval.mjs` | TS-710-opencode-deepwiki-off | workspace | built | 0 |
| `evals/targets/doctor/TS-710.eval.mjs` | TS-710-claude-code-deepwiki-down | workspace | built | 0 |
| `evals/targets/doctor/TS-710.eval.mjs` | TS-710-opencode-deepwiki-down | workspace | built | 0 |
| `evals/targets/gate/TS-613.eval.mjs` | TS-613 | fixture | built | 0 |
| `evals/targets/gate/TS-634.eval.mjs` | TS-634 | fixture | built | 0 |
| `evals/targets/gate/TS-635.eval.mjs` | TS-635 | fixture | built | 0 |
| `evals/targets/generator/TS-113.eval.mjs` | TS-113 | fixture | built | 0 |
| `evals/targets/generator/TS-132.eval.mjs` | TS-132 | fixture | built | 0 |
| `evals/targets/question-tool/TS-215.eval.mjs` | TS-215-claude-code-4 | function | built | 0 |
| `evals/targets/question-tool/TS-215.eval.mjs` | TS-215-opencode-4 | function | built | 0 |
| `evals/targets/question-tool/TS-215.eval.mjs` | TS-215-opencode-5 | function | built | 0 |
| `evals/targets/question-tool/TS-217.eval.mjs` | TS-217-claude-code | fixture | built | 0 |
| `evals/targets/question-tool/TS-217.eval.mjs` | TS-217-opencode | fixture | built | 0 |
| `evals/targets/question-tool/TS-219.eval.mjs` | TS-219-claude-code | fixture | built | 0 |
| `evals/targets/question-tool/TS-219.eval.mjs` | TS-219-opencode | fixture | built | 0 |
| `evals/targets/question-tool/TS-221.eval.mjs` | TS-221 | function | built | 0 |
| `evals/targets/question-tool/TS-230.eval.mjs` | TS-230 | fixture | built | 0 |
| `evals/targets/question-tool/TS-316.eval.mjs` | TS-316-dismissed | fixture | built | 0 |
| `evals/targets/question-tool/TS-316.eval.mjs` | TS-316-empty | fixture | built | 0 |
| `evals/targets/routing/ROUTE-auditor.eval.mjs` | ROUTE-auditor-copilot-cli | fixture | built | 0 |
| `evals/toy/toy-g3.eval.mjs` | toy-g3-cfg-full | fixture | built | 0 |
| `evals/toy/toy-g3.eval.mjs` | toy-g3-cfg-bare | fixture | built | 0 |

## C007-DOD-012 — Host packages

- `npm run generate -- --target copilot --target opencode` exit 0 (49 and 45 files); `node scripts/check/targets/run.mjs`: 13 checks each, 0 errors; `npm test -- npm-build`: 26 of 26.
- **Generated agents,** searched by script for the texts that the DoD names (each phrase of the sources, white space normalised): `dist/copilot/agents/sdd-planner.agent.md` and `dist/opencode/.opencode/agents/sdd-planner.md` hold the catalogue table, the meaning of
  "release or close milestone" and of "token demo" and the limit on archive demos; `sdd-critic.agent.md` and `sdd-critic.md` hold P8 to P12 with their meanings. None is missing.
- **`architect-sdd`:** staged with `stageNpm()` of `scripts/package.mjs`; the templates `full/20-plan/10-strategy.md`, `full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md` and `lite/20-plan/plan.md`
  are byte-identical to the source templates.

## Final implementation commit

- **X:** `143d8856577de8bb3a7b4f74a62edf69e2e61ff9` (C007-T-018), the last commit of a CHG-007 task that changes a file outside `.sdd/` and `docs/`. No uncommitted file of CHG-007 under `src tests plugins scripts evals bench`.
- **Clean checkout:** a new clone at `C:\Sandbox\runs\c7`, `node --version` v22.22.3; `npm ci` and `npm ci --prefix evals --omit=optional` exit 0; `npm run build` exit 0;
  `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exit 0. REF-WIN, 2026-11-25.

## DOD-G-02 — `npm run check` on REF-WIN

`npm run check` in the clean checkout of X, first run, exit 0:

```text
=== npm run check ===
PASS  typecheck (tsc)
PASS  claude plugin validate
PASS  build (bundle, license allowlist, notices)
PASS  unit and integration tests
PASS  lint fixtures
PASS  artifact encoding scan (C001-NFR-404)
PASS  plugin structure checks
PASS  target structure checks (opencode, copilot)
PASS  architect-sdd tarball check (TGT-NPM-001, SPDX)
PASS  coverage (C001-NFR-502)
```

## C007-DOD-001, C007-DOD-003, C007-DOD-005 and DOD-G-01 — Scenarios

Step "unit and integration tests" of that run: 2,716 tests, 2,711 pass, 0 fail, 5 skipped (none of CHG-007), then the timing test 1 of 1. All 71 untagged
scenarios have tests that carry their TS ID and pass: C007-CAP-01 49, C007-CAP-02 5, C007-CAP-03 17. 351 cases name them, supporting tests that name a TS ID included:

| Scenario | Cases | Scenario | Cases | Scenario | Cases | Scenario | Cases |
|---|---|---|---|---|---|---|---|
| C007-TS-101 | 5 | C007-TS-133 | 5 | C007-TS-153 | 10 | C007-TS-301 | 1 |
| C007-TS-103 | 8 | C007-TS-135 | 3 | C007-TS-154 | 7 | C007-TS-302 | 5 |
| C007-TS-105 | 1 | C007-TS-136 | 7 | C007-TS-155 | 3 | C007-TS-303 | 1 |
| C007-TS-106 | 3 | C007-TS-137 | 1 | C007-TS-156 | 1 | C007-TS-304 | 1 |
| C007-TS-109 | 3 | C007-TS-139 | 1 | C007-TS-157 | 16 | C007-TS-305 | 7 |
| C007-TS-111 | 6 | C007-TS-140 | 1 | C007-TS-158 | 6 | C007-TS-306 | 6 |
| C007-TS-112 | 3 | C007-TS-141 | 1 | C007-TS-159 | 10 | C007-TS-307 | 1 |
| C007-TS-114 | 4 | C007-TS-142 | 19 | C007-TS-160 | 7 | C007-TS-308 | 1 |
| C007-TS-115 | 4 | C007-TS-143 | 25 | C007-TS-161 | 3 | C007-TS-309 | 1 |
| C007-TS-117 | 1 | C007-TS-144 | 1 | C007-TS-162 | 3 | C007-TS-310 | 1 |
| C007-TS-119 | 6 | C007-TS-145 | 14 | C007-TS-163 | 5 | C007-TS-311 | 1 |
| C007-TS-122 | 4 | C007-TS-146 | 4 | C007-TS-164 | 5 | C007-TS-312 | 1 |
| C007-TS-125 | 8 | C007-TS-147 | 11 | C007-TS-165 | 1 | C007-TS-313 | 8 |
| C007-TS-127 | 4 | C007-TS-148 | 16 | C007-TS-201 | 1 | C007-TS-314 | 3 |
| C007-TS-128 | 6 | C007-TS-149 | 21 | C007-TS-203 | 1 | C007-TS-315 | 1 |
| C007-TS-129 | 1 | C007-TS-150 | 1 | C007-TS-205 | 1 | C007-TS-316 | 4 |
| C007-TS-130 | 3 | C007-TS-151 | 1 | C007-TS-207 | 1 | C007-TS-317 | 3 |
| C007-TS-131 | 1 | C007-TS-152 | 20 | C007-TS-209 | 1 |  |  |

DOD-G-01: the `@eval` scenarios pass in 3 of 3 counted runs of each case (C007-DOD-002); the `@review` scenarios have their executed record (C007-DOD-004). No waiver is needed.

## C007-DOD-002, C007-DOD-004, C007-DOD-008 and C007-DOD-009 — result of the sections above

- **C007-DOD-002:** 3 of 3 counted runs pass for F (sessions 4 to 6), L (7 to 9) and R (10 to 12); two stops of case F, each with P-01's answer and its date; no session of a case started between a stop and its answer.
- **C007-DOD-004:** 81 of 81 rows `passed` in the round that counts; the earlier round is kept.
- **C007-DOD-008:** counted runs 0 of 4 entries (0 %) before the first entry-point demo, each with C007-TS-107 and C007-TS-108 passed; the first milestone's row is a demo row in each.
- **C007-DOD-009:** 12 sessions, all on the subscription; sums F 5.9956, L 2.4732 and R 1.6247 USD, within the limits of P-01's answers (8.00, 4.50 and 4.50 USD). The session cap of sessions 2 to 12 is 1.50 USD by P-01's
  first answer; session 1 ran at 1.00 USD and does not count. This item, the delta to C002-IF-010 §2.2 and C007-NFR-101 name these values since the conductor's revision of 2026-11-25 (G2 `585367e`, G3 `83571ee`), which
  changes no file that was checked on X.
- **Texts of the counted runs compared with X:** the runs were made on `b94fc2b` (F), `e6d9434` (L) and `9d68c22` (R). Between each of them and X the only difference in `plugins/architect`, `evals/chg007`,
  `evals/chg005/plan-fixtures.mjs`, `evals/harness`, `src` and `scripts` is `plugins/architect/skills/critique-rubrics/SKILL.md` (`081fa65`), a skill that the planner (skills `planning`, `sdd-conventions`) does not load. No run is affected.

## C007-DOD-006 — LINT-DEMO-001

One module `src/lint/rules/demo-001.ts`, one entry in `src/lint/rules/index.ts`, the fixture pair `tests/lint-fixtures/LINT-DEMO-001/bad` and `good`, and the fix text equal to the one of `50-interfaces/errors.md`
(compared by script). The places of the roles (a), (b), (d) and (e) pass in the run above, the second test of `TS-814.test.ts` among them; no fixture has a waiver, a rule filter or another plan status because of the rule.

## C007-DOD-007 — Coverage (C001-NFR-502)

Node v22.22.3, the run above: lines 95.90 % (10,592 of 11,045; threshold 85 %), branches 84.08 % (5,113 of 6,081; threshold 75 %), 129 files under `src/`.

## C007-DOD-010 — Sizes

Bodies without frontmatter: planning 14,841, phase-plan 3,031, critique-rubrics 12,016 characters (limit 24,000). Preloaded skills per agent, the largest three: conductor 47,867, critic 24,381, planner 23,458
characters (limit 64,000). The plugin structure check (17 checks) and the target structure checks (13 each) report 0 errors.

## C007-DOD-011 — Record of the sweep and of the clean checkout of X

- **Bundle and fixture pair:** byte comparison exit 0; the bundle of X gives 2 `LINT-DEMO-001` findings on `bad`, 0 on `good`.
- **Sweep:** `node evals/harness/lint-fixtures.mjs` of X: 227 rows, 150 case files, 214 built, 12 without a workspace; 0 refused approvals; 0 findings in a file that the planner of its case is not briefed to write; 1 gap, the
  accepted one (same row, same line). Its table equals the one of C007-T-018 above in every row, apart from the random name of the temporary folder in the error line of the gap.
- **Benches:** lint p95 1147 ms / 5000 ms pass, lint-quick p95 277 ms / 800 ms pass, faults exit 0 with 0 failing state files of 1000 runs. The committed result files are those of C007-T-018.
- **Packages:** `npm run generate -- --target copilot --target opencode` exit 0; target structure checks 13 each, 0 errors (C007-DOD-012).

## C007-DOD-013 — What the change leaves alone

`git diff --stat 52d68a97458a048121c5559d4b61f0e183d4b884 143d8856577de8bb3a7b4f74a62edf69e2e61ff9`: 239 files. It lists nothing under `plugins/architect/targets/`, `.claude/skills/sdd-implement/`, `src/gate/` or `src/model/`, not
`sdd-critic.md`, neither hand-off template, not `src/workspace/upgrade.ts`, and of `src/lint/rules/` only `demo-001.ts` and `index.ts`. `plugin.json` keeps version 0.1.1. The range holds one commit that is
no task of CHG-007: `dd464b8` (`scripts/test.mjs`, P-01's go-ahead of 2026-11-25).

## DOD-G-04 — Review of the implementation against the contracts

Reviewed by the implementer (Claude Code session of C007-T-019), 2026-11-25, by reading X.

| Contract | Code or text | Result |
|---|---|---|
| C007-IF-01 §2, §3, demo table | `src/lint/demo-table.ts`, the one reader: rules 1 to 7 of §2.4, cells of one dash, global items by form | matches; C007-TS-142 to C007-TS-148 |
| C007-IF-01 §5, §6, demo run and evidence place | `skills/planning/SKILL.md`; the starts of the step and entry texts equal the contract's (compared by script) | matches; C007-TS-125, C007-TS-128 to C007-TS-131 |
| C007-IF-01 §7, §10, `Try it` and templates | the three plan templates; the blocks `## 4. Demos` and `### Checkpoints` equal the contract's (compared by script) | matches; C007-TS-105, C007-TS-140, C007-TS-141 |
| C007-IF-01 §8 and `errors.md`, LINT-DEMO-001 | `src/lint/rules/demo-001.ts`: condition, subject, line, IDs, details, fix and severity | matches; C007-TS-142 to C007-TS-151 |
| C001-IF-06 §3 and C001-IF-03 §3, deltas | `templates/lite/20-plan/plan.md`, `templates/full/20-plan/50-tasks/` | matches |
| C006-REQ-109, C006-REQ-110 and C007-IF-01 §9, upgrade | `src/workspace/upgrade.ts`, unchanged | matches; C007-TS-301 to C007-TS-317 |
| C002-IF-010 §2.2, delta: three cap rows | `evals/harness/caps.mjs` | matches: 1.50 USD in the rows and, since the revision of 2026-11-25 (G2 `585367e`), in the table; C007-TC-129 |

## DOD-G-05 — NFR results

C007-NFR-101: C007-DOD-009. C007-NFR-601: C007-DOD-008. Inherited: sizes C007-DOD-010, coverage C007-DOD-007, lint times C007-DOD-011. Network: `network calls during the tests: 0 (C001-NFR-202)` in the test steps of the run.

## DOD-G-07 — Open spec defects

`sdd status`, 2026-11-25: CHG-007 has 0 open defects.

## DOD-G-03 — Workspace lint after the archive compared with the baseline

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, right before and right after `sdd archive 007`, 2026-11-25, before the commit of the archive.
- **Result:** 26 error-severity findings before and 26 after. By code, path and ID both equal the baseline of C007-T-001 (16 rows, 26 findings, all in the not-started specs of CHG-003
  and CHG-004): no new finding, none gone.

## DOD-G-06 — Living specs updated by the archive

- **Preconditions:** every other task `done`, no open defect; `sdd stale check 007`: the three phases approved, their hashes match; P-01's confirmation of the preview of
  `sdd archive 007 --dry-run` (exit 0, 72 operations), 2026-11-25; state committed in `67a33c9`.
- **Command:** `node plugins/architect/scripts/sdd.mjs archive 007`, exit 0: `archived: CHG-007 → .sdd/_archive/007-earliest-testable-planning`.
- **Result:** `_living/CAP-planning.md`: C007-REQ-101 in place of C001-REQ-601, C007-REQ-119 in place of C001-REQ-618, 25 requirements added; `_living/CAP-quality.md`: C007-REQ-201 to C007-REQ-205 added;
  `_living/CAP-workspace.md`: C007-REQ-301 and C007-REQ-302 added; `_constitution/glossary.md`: 35 terms added. `sdd status --json` gives CHG-007 the status `archived` (the table of `sdd status` lists non-archived changes only); each ID stands once as a heading in its living file; `docs/demos/007-earliest-testable-planning/` is unchanged.
- **C007-T-020** stays `in-progress` in the archive, because an archived change accepts no report.
