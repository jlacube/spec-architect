---
id: C007-T-017
title: "Blind review of the 81 rows"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-06
status: in-progress
depends_on: [C007-T-016]
implements: [C007-REQ-201, C007-REQ-202, C007-REQ-203, C007-REQ-204, C007-REQ-205]
satisfies_ac: [C007-AC-201.1, C007-AC-202.1, C007-AC-203.1, C007-AC-204.1, C007-AC-205.1]
verified_by: [C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208, C007-TS-210]
components: [C007-COMP-04]
risk_refs: [C007-RISK-010, C007-RISK-016, C007-RISK-021, C007-RISK-026]
estimate: M
report: { commit: null, completed_at: null, notes: "blocked: Step 2: the probe of the reviewer process (Claude Code 2.1.330) lists four built-in plugins in its start record (cc-plugin-agents-md, cc-plugin-telemetry, cc-plugin-privacy, cc-plugin-plugin-authoring), no tool and no MCP server, key source none; no packet was given to a process; packets rendered from c8eb537; P-01 decides on the mechanism" }
---

# C007-T-017 — Blind review of the 81 rows

## Intent

Have five fresh agents judge the five packets (Q-reviewer-01, "Fresh agents") and record what they found against the spec, as the evidence
of C007-DOD-004. Each reviewer is a headless Claude Code process of its own, started without tools in an empty folder outside the repository,
with the packet file as its input (Q-reviewmech-01, "Separate process"; C007-ADR-006 item 3), so that the record proves what the reviewer had.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `docs/chg007-review/` | per packet: the packet file as given, its hash, the command as run, the start record and the answers of the process; earlier rounds in `earlier/` |
| modify | `docs/chg007-evidence.md` | the record of C007-DOD-004 |

## Preconditions

- C007-T-016 done and committed; the rubric of the packets is the committed one.
- `CLAUDE_CODE_EXECPATH` names the Claude Code binary that the desktop app bundles, and the OAuth token of the planner runs is in place
  (`evals/harness/env.mjs`, mode `subscription`). A `claude` on the path is not used, and neither is the login on disk, which is the prepaid API key.
- The session that does this task judges no row itself.

## Step outline (no production code)

1. Render the packets from the commit into a folder outside the repository; note the commit and the five hashes that the script prints.
2. Show the mechanism before a packet is given. Start `evals/chg007/review/ask.mjs` once with a one-line input. Binary, model, options, the two empty
   folders and the environment are those of C007-ADR-006 item 3: the `CLAUDE…` and `ANTHROPIC…` variables of the starting session are removed, and the
   process gets only the configuration folder and the subscription token that the ADR names. Its start record lists no tool, no MCP server and no plugin, and
   the source of its key is accepted. Where the binary has no such start, or the record lists one of them, set the task `blocked`: give no packet
   to a process that has a tool, and use no other mechanism without P-01's answer.
3. Start one process per packet with `ask.mjs`, each in a new empty folder outside the repository, with the bytes of the packet file as its standard input and
   nothing beside it: no other prompt, no path of the repository, no text of this plan. It answers per case `pass`, `n/a` with a reason, or a
   finding that names its subject, each with one sentence.
4. The script stores under `docs/chg007-review/`, per packet, what C007-ADR-006 item 7 lists: the input as given, the SHA-256 of the bytes that went
   to the process (equal to the printed one), the answers unedited, and date, arguments, version, model, the three lists and the source of the key.
   Nothing else of the stream is kept; read the files for secrets and account details (C007-RISK-021).
5. Run the comparison and write the record: reviewer (the process, which wrote neither the rubric nor the rows), date, texts given with the hash
   of the input (and that neither the planning skill nor the glossary nor C007-IF-01 was among them), result found and `passed` or `failed` per row.
6. A failed row is first read for a fault of its packet. C007-T-016, reopened, corrects the data; the corrected packet is rendered whole from the new
   commit and judged whole by a new process. A fault of the rubric reopens C007-T-015; then all five packets are due again, each with a
   new process. The earlier round (input, hash, answers, comparison) stays in the record and moves to `docs/chg007-review/earlier/`, with the reason for
   the new one. A row that cannot pass with the spec as it stands is a defect.
7. **Stop rule of the processes.** They use plan usage. A process that does not start, ends with an error or does not answer every case is recorded and
   started again once, in a new folder; when that one fails too, start no further one, set the task `blocked` and take it to the conductor. At a
   usage limit wait until it is over, then start the process anew. Complete answers are never asked for again because they are wrong: only
   step 6 leads to a new process. No packet is judged a third time before the conductor's recorded answer.
8. Make the demo run. Commit the records and the demo evidence.

**No session of the eval runner.** The processes are not started through `evals/harness/run.mjs`, have no case row, no cap row and no pass rule of a run, write
no file under `evals/results/` and grade no planner: they are the reviewer of a manual record (level `@review`). So C007-NFR-101 and the table of
C007-DOD-009 do not count them. They use P-01's plan and bill no API key. P-01 decided it with Q-reviewmech-01.

## Verification

- the hash of each stored packet file equals the one that `packets.mjs` printed
- `node evals/chg007/review/compare.mjs docs/chg007-review` prints 81 rows, 81 `passed`
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/007-earliest-testable-planning/C007-T-017/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] The record of C007-DOD-004 names the reviewer, the date and the texts given for each scenario
- [ ] For each packet the exact input, its hash and a start record without tool, MCP server and plugin are stored; every earlier round is kept
- [ ] Every row of C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208 and C007-TS-210 is `passed`
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/007-earliest-testable-planning/C007-T-017/`
