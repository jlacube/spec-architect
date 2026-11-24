---
id: C007-ADR-006
artifact: plan/adr
change: CHG-007
phase: 20-plan
status: proposed
---
# C007-ADR-006 — Blind review packets for the @review scenarios

## Context and problem

C007-DOD-004 asks for a record of 81 reviewed rows (C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208, C007-TS-210). The reviewer did
not write the rubric items and has the plan rubric, the plan of the row and the texts that the row names, as an adopter's critic
has (C007-REQ-203). The rows are differences to a base plan, and their expected results stand in the same tables. A reviewer who
opens `acceptance.md` sees the result first, and one who may read the repository has the planning skill.

An agent of the implementer's session gets a packet of hundreds of lines only through a prompt that the implementer, a model too, copies
by hand, or with tools that also open `acceptance.md`. The record on the texts given would then rest on an instruction (CR-5,
`../90-critic-report.md`).

## Considered options

`OA-009-review-packets.md` (C007-OA-009) scores five candidates and presents two:

- **A — Packets rendered from data** (recommended, 4.60).
- **B — Base plan and row texts** (3.80).

For how the reviewer gets its packet P-01 chose among the options of Q-reviewmech-01 (`../questions-log.md`, round 2; four candidates,
unscored): a separate process (recommended), an agent with a packet folder, the packet pasted into the prompt.

## Decision outcome

**A.** It is the candidate in which the packet itself proves what the reviewer had. The reviewer is a **separate process** (P-01,
2026-11-24), which details "Fresh agents" of Q-reviewer-01.

1. **Data.** `evals/chg007/review/rows.mjs` holds the base plan of the head of C007-CAP-02 (milestones or checkpoint rows, tasks with
   Verification and Done when, dependencies, Ordered task list, the table of scenario and DoD texts) and one difference per
   Examples row. It holds no expected result. Texts that a row names by a place of C007-IF-01 are written out from that contract.
2. **Packets.** `evals/chg007/review/packets.mjs` writes one Markdown file per scenario into a folder outside the repository: the
   section "Rubric — plan" of the skill as it stands, the question of the item, the form of the answers, and the cases as full plan texts.
   The file is the whole input of its reviewer. The cases stand in a fixed mixed order under neutral numbers, because the tables give
   passes first. The script prints the commit and the SHA-256 of each file; line ends are LF.
3. **Reviewer.** One headless Claude Code process per packet, which wrote neither the rubric nor the rows. `evals/chg007/review/ask.mjs`
   starts it; nobody copies a packet.
   - *Input.* The bytes of the packet file on standard input, and no other prompt. The answer is, per case, `pass`, `n/a` with a reason, or a
     finding that names the milestone, the row or the file, each with one sentence of reason.
   - *Nothing else.* Print mode with an empty list of tools (`--tools`), `--strict-mcp-config` without a server, an empty list of setting
     sources (`--setting-sources`; no `CLAUDE.md`, no user plugin) and `--no-session-persistence`: the options by which the Agent SDK 0.3.296
     sets the same things (`sdk.d.ts:1639`, `:2268`, `:2320`). Working folder and `CLAUDE_CONFIG_DIR` are two new empty folders outside the
     repository; no argument holds a path of it.
   - *Who pays.* P-01's plan. The environment is `childEnv({ CLAUDE_CONFIG_DIR }, "subscription")` of `evals/harness/env.mjs`: the `CLAUDE…` and
     `ANTHROPIC…` variables of the starting session are gone (spike S-04, `docs/spikes/S-04-hooks.md:54`) and the OAuth token of the planner runs is
     set. The login on disk is not used: it is the prepaid API key (`env.mjs:7-11`), which P-01's answer excludes.
   - *Proof.* The start record of the process (the `init` event of `--output-format stream-json --verbose`) lists its tools, MCP servers, plugins
     and the source of its key. Answers count only when the three lists are empty and `checkKeySource("subscription", …)` accepts the source.
     A first start with a one-line input shows this before a packet is given. When the binary offers no such start, the task is `blocked`;
     no other mechanism stands in without P-01's answer.
   - *Binary and model.* `claudeExecutable()` of `env.mjs`, and the model of `plugins/architect/agents/sdd-critic.md`, the critic of an adopter.
   - *No session of the eval runner.* Neither `evals/harness/run.mjs` nor `runSession()` is called; `ask.mjs` imports `env.mjs` only. There is no case row, no cap
     row and no file under `evals/results/`, and no planner is graded: the process is the reviewer of a manual record. So C007-NFR-101
     and the table of C007-DOD-009 do not count it, and it adds no run to those that C007-DEC-005 allows.
   - *Paid runs in the spec* (CR-14, `../90-critic-report.md`). The spec calls a planner run on the subscription paid (C007-CAP-01, "Planner runs"),
     and these processes are model runs of that kind. Three of its sentences bear on them: (1) "No paid model run is needed (C007-DEC-005 limits
     those to the planner)" (head of C007-CAP-02, `acceptance.md`, `@review`); (2) "No item needs a paid run beyond the nine of the three planner
     eval cases" (head of `70-dod.md`); (3) C007-CON-04 (`10-context/scope.md` §4): "CHG-007's own agent-behaviour proof runs at the dev tier,
     within the spend limits of DEC-005", with two exceptions, both for the planner cases.
     (1) and (2) say what is needed, and no row needs a process: a person could judge it (option 3 of Q-reviewer-01). P-01's two answers, given
     after the approval of the spec, allow these processes on plan usage: the options chosen say "it uses plan usage" (Q-reviewer-01) and "uses
     P-01's plan usage (not the eval runner or the API key)" (Q-reviewmech-01).
     (3) binds the scenarios at level `@eval`, the planner runs (C007-CAP-01, "Verification levels"). The review is no agent-behaviour proof: it
     is a manual scenario that asks whether the words of the rubric lead a reader who has nothing else to the result of the row. No agent of
     the plugin runs in it, as the process has neither agent file nor skill nor tool, and its record is no evidence of how the planner or the critic
     behaves.
4. **Comparison.** `evals/chg007/review/compare.mjs` reads the answers of the round that counts and the result column of `acceptance.md`
   (found by the change number, active or archived) and prints the table of C007-DOD-004: row, result found, `passed` or `failed`. A finding
   passes when it names what the row names.
5. **Correction** (CR-12 (2), `../90-critic-report.md`). A failed row is first read for a fault of the packet.
   - Packet fault: the data is corrected from the text of the row, the test of item 6 passes again, and that packet is rendered whole, with every
     case, and judged whole by a new process.
   - Rubric fault: all five packets are due again, each with a new process, because an item is read with the meanings that stand in the others.
   - In both cases the earlier round (input, hash, answers, comparison) stays in the record, with the row and what was changed and why. No
     case is rendered or judged alone, and complete answers are never asked for again without a correction. The limit on rounds and on failed
     starts is in C007-T-017.
6. **Check of the data.** A supporting test (C007-TC-131) asks that there is one difference per Examples row, in their order; that no
   result cell of a table, taken whole (`a finding naming …`, `n/a: …`), stands in the data or in a rendered case; that no packet
   holds "planning skill", the glossary or the name of the contract; and that the fixed order is not that of the tables. It does
   not search for single words of a result: the rubric section holds `finding` and `n/a`, and plan texts of the rows hold `pass`.
7. **Stored record.** `docs/chg007-review/` holds per packet, and in `earlier/` per earlier round: the input as given; the SHA-256 of the bytes that
   went to standard input, which equals the printed one; the answers as given, unedited; and date, arguments, version of the binary, model, the
   three lists and the source of the key from the start record. Nothing else of the stream is kept: it holds paths with an account name and
   session IDs (C007-RISK-021). A process that ends with an error or without an answer for each case stores no answers; the attempt is
   noted with its reason.

## Consequences

- Good: C007-DOD-004 is met by files that can be made again from the commit. The review is blind, and the record shows it: exact input, its hash
  and a start record without a tool.
- Good: a rubric that leans on the planning skill fails here, as it would at an adopter.
- Bad: one script more (`ask.mjs`, C007-T-016) with a test that puts a stub in place of the binary; the real start is first seen in C007-T-017.
- Bad: five processes on the critic's model use P-01's plan, and a new round again; a usage limit pauses between two packets. The cost that the
  process reports is notional and in no sum of C007-DOD-009.
- Bad: the options are those of one version of Claude Code. Another version may name them otherwise; then the start record is not empty, or
  the start fails, and the review stops instead of going on with tools.
- Bad: the differences are data that someone writes and checks against the row texts; the test proves their number, not their sense.
- Affects C007-COMP-04; constraint C007-CON-04 (in its own words, and why the review is no proof of that kind: item 3).
