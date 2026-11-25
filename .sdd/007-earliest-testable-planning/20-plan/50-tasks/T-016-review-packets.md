---
id: C007-T-016
title: "Blind review packets and their comparison"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-06
status: in-progress
depends_on: [C007-T-015]
implements: [C007-REQ-201, C007-REQ-202, C007-REQ-203, C007-REQ-204, C007-REQ-205]
satisfies_ac: [C007-AC-201.1, C007-AC-202.1, C007-AC-203.1, C007-AC-204.1, C007-AC-205.1]
verified_by: [C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208, C007-TS-210]
components: [C007-COMP-04]
risk_refs: [C007-RISK-010, C007-RISK-016, C007-RISK-026]
estimate: L
report: { commit: f1e4851, completed_at: null, notes: "Packets, start of the process and comparison with 17 tests; npm run check 9 of 10 in the run, the test step on its rerun on the same tree after timing test C001-TS-705 (median 827 ms, limit 800 ms, memory 1.7 GB free); the rule is not its cause: lint --quick alone takes 322 ms (median of 25) against 317 ms with the G3 bundle, bench p95 290 ms" }
---

# C007-T-016 — Blind review packets and their comparison

## Intent

Make the review of the 81 rows repeatable and blind: packets rendered from data, without the expected results, a script that gives a packet to a
process that has nothing else, and one that compares the answers with the spec afterwards (C007-ADR-006). The review itself is C007-T-017.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg007/review/rows.mjs` | the base plan and one difference per Examples row |
| add | `evals/chg007/review/packets.mjs` | one Markdown packet per scenario, written to a folder outside the repository, with the commit and the hash of each file printed |
| add | `evals/chg007/review/ask.mjs` | starts one reviewer process per packet and stores its record (C007-ADR-006 items 3 and 7) |
| add | `evals/chg007/review/compare.mjs` | reads the answers and the result column of `acceptance.md`, prints one line per row and the totals |
| add | `tests/unit/evals/chg007-review.test.ts` | the check of the data (C007-ADR-006 item 6), the comparison on made-up answers, and the start with a stub in place of the binary |

## Preconditions

- C007-T-015 done.

## Step outline (no production code)

1. Write the base plan of the head of C007-CAP-02 as data, with Verification and Done when of the tasks, dependencies and the Ordered task list, in
   the full and in the lite form.
2. Write one difference per row, in the order of the tables. A text that a row names by a place of C007-IF-01 is written out from that
   contract; a row that names a scenario or a DoD item gets its text from the table of the head.
3. Write the packets: the rubric section as it stands, the question of the item, the form of the answers, the cases as full plan texts in a fixed
   mixed order under neutral numbers. A packet file is the whole input of its reviewer (C007-T-017), so it needs no text beside it.
4. Write the comparison. A finding passes when it names what the row names (a milestone, a row or `10-strategy.md`); `n/a` needs a reason. It reads the
   answers of the round that counts and leaves out the earlier rounds, which lie in `docs/chg007-review/earlier/`.
5. Write the start of the reviewer process by C007-ADR-006 items 3 and 7: input, options, folders, environment, the check of the start record, the stored
   record. It imports `evals/harness/env.mjs` and neither the runner nor `runSession()`. Prove it with a stub in place of the binary: the bytes on
   standard input are those of the file; no `CLAUDE…` or `ANTHROPIC…` variable of the starting session reaches the stub, only the two that the ADR sets; a start record with a
   tool, an MCP server, a plugin or a key source that is refused stores no answers, and neither does a process that fails or leaves a case out. No
   real process starts in this task.
6. Write the data test: one difference per Examples row in order, no expected result, no "planning skill", no glossary and no contract name in
   a packet. Render one packet and read ten cases against their row texts. Commit.

Imports in the test of this task: a script that locates files by its own place (`packets.mjs`, `compare.mjs`, `ask.mjs`, and `rows.mjs` when it does) is imported at
run time by file URL, as `tests/unit/evals/toy-g3.test.ts` does; the test build bundles static imports into `build/tests/`.

## Verification

- `npm test -- unit/evals`
- `node evals/chg007/review/packets.mjs` with an output folder outside the repository prints five files with their hashes
- `npm run check`

## Done when

- [ ] Five packets render, with 81 cases in all
- [ ] The data test passes; a made-up wrong answer is printed as `failed`
- [ ] The stub test passes: no answers are stored from a process whose start record lists a tool, an MCP server or a plugin
- [ ] Progress reported
