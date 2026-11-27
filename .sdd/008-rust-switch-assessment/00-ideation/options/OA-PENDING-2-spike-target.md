---
id: "C008-OA-002"
artifact: ideation/option-analysis
change: "CHG-008"
phase: 00-ideation
status: draft
title: "Spike target and measures"
---

# C008-OA-002 — Spike target and measures

## Problem

Decide which hot path of the shipped runtime the CHG-008 spike ports to Rust, and what it measures
(Q-outcome-01: decision plus spike). The spike has to produce the evidence that settles the open
scores of C008-OA-001:

- the speed gain on Windows;
- the binary size per platform;
- parity with the tested behaviour;
- an indication of the porting effort.

It must stay small: it is a spike, not the migration.

The current times and limits (C004 baseline survey, E-35) are hook guards p95 145 ms (limit
300 ms), quick lint 256 ms (800 ms) and session-start brief 327 ms (1,000 ms). The sdd-mcp server
start is not in E-35. REF-WIN is the reference machine (constitution principle 6).

Out of scope: the migration route (C008-OA-001) and the size of the code to port. The second
comes from the cartographer's survey, which this analysis does not anticipate.

Legend: **(U)** marks a score that depends on a fact not yet verified, mostly the size and shape of
the code, which the cartographer reports.

## Criteria

| Criterion | Weight |
|---|---|
| Informs the go/no-go on all three goals | 30% |
| Hot-path relevance | 20% |
| Parity evidence available | 20% |
| Small spike effort | 15% |
| Exercises host integration and packaging | 15% |

Scales:

- **Informs:** how many of the open scores of C008-OA-001 the result settles (speed, size,
  parity or risk, effort, No Node).
- **Hot-path relevance:** run frequency times latency. 5 = on every tool call; 2 = once per
  session.
- **Parity evidence:** an existing corpus or suite that compares the two implementations case by
  case.
- **Effort:** 5 = a few days; 1 = a sizeable part of the migration.
- **Host integration:** whether the hosts start the spike's binary the way they would start the
  shipped one.

## Candidates

- **A — Hook guard:** port the guard decision (path and bash guard) as a native hook command.
- **B — Quick lint of one file:** port frontmatter and ID parsing and a subset of the lint rules.
- **C — Session-start brief:** port the read of the registry and status and the brief output.
- **D — MCP server start:** a Rust sdd-mcp server that does the stdio handshake and serves one tool.
- **E — Start-up floor bench only (do less):** no port. Time an empty Node script, the
  Bun-compiled bundle and a Rust hello-world on REF-WIN, which bounds the possible gain.

## Scores

| Candidate | Informs the go/no-go on all three goals | Hot-path relevance | Parity evidence available | Small spike effort | Exercises host integration and packaging | Weighted |
|---|---|---|---|---|---|---|
| A — Hook guard | 4 | 5 | 5 | 4 (U) | 4 | 4.40 |
| B — Quick lint of one file | 4 | 3 (U) | 4 | 2 (U) | 2 (U) | 3.20 |
| C — Session-start brief | 3 | 2 | 3 (U) | 3 (U) | 4 | 2.95 |
| D — MCP server start | 3 | 2 | 3 (U) | 3 (U) | 5 | 3.10 |
| E — Start-up floor bench only | 2 | 3 | 1 | 5 | 2 | 2.45 |

- **A.**
  - *Informs:* it settles speed, binary size and parity, and gives a first effort figure. It does
    not test markdown and YAML parsing (the bulk of the CLI) or the MCP protocol.
  - *Hot path:* it runs on every tool call, at 145 ms p95.
  - *Parity:* the guard corpus (at least 200 cases, NFR "0 false allows") compares decisions one by
    one.
  - *Effort (U):* depends on how much shell parsing the bash guard does.
  - *Host integration:* Claude Code and Copilot start the guard as a hook command. On OpenCode the
    guard core runs inside the MCP server (CAP-opencode-target, `sdd-mcp-server` mode), so that
    host is not covered.
- **B.** It best indicates the cost of porting the CLI, the largest piece. Even a subset of the
  rules is a sizeable port (U). Fixtures exist for parity, but not case by case like the guard
  corpus. Whether quick lint runs from a hook is for the cartographer (U).
- **C.** It runs once per session, and its 327 ms already sits at a third of its limit. The hosts
  start it as a SessionStart hook. Its output parity needs a comparison harness (U).
- **D.** All three hosts start MCP servers, so it proves the No Node goal for the server and the
  maturity of the Rust MCP SDK. Start-up happens once per session, so speed matters little there.
  Parity needs a protocol-level test (U).
- **E.** It is cheap and bounds the gain. It tells nothing about parity, porting cost or the
  share of the 145 ms that is work rather than start-up.

## Sensitivity

- **A leads B by 1.20.** No plausible weight change flips it. Even if the bash guard proves large
  (effort 2), A scores 4.10.
- **B and D are near-tied (3.20 and 3.10).** B gains if P-01 weighs the porting-cost evidence for
  the CLI higher. D gains if the No Node proof for the MCP server matters more.
- **Stretch goal:** a stretch step of D (the stdio handshake plus one tool that calls the ported
  guard core) would cover OpenCode. Add it only if A finishes within its time box.

## Presented

1. A — Hook guard (Recommended)
2. B — Quick lint of one file
3. D — MCP server start

## Recommendation

**A**, because the hook guard is the only path run on every tool call. It also has a case-by-case
parity corpus, so one small port settles speed, size and parity at the same time.

Measures proposed for the spike (the spec turns them into NFRs and scenarios):

1. **Three arms on the same guard corpus.**
   - Baseline: Node plus `sdd.mjs`, measured with the E-35 method.
   - Bun-compiled TypeScript: the same source, which tests candidate B of C008-OA-001.
   - Rust port.
2. **Windows start-up.** On REF-WIN with Defender on:
   - cold start: the first run after the binary is written or copied, so the scan is included;
   - warm start: p50 and p95 over at least 50 runs, the E-35 sample size.
   - Also measure Linux or macOS timings if CI provides them.
3. **Binary size.** The size of each arm's artifact on Windows x64, and the cross-built sizes for
   the other targets.
4. **Parity.** Zero differing decisions over the whole guard corpus, and zero false allows.
5. **Effort and robustness indicators.**
   - the hours spent and the lines ported;
   - the number of Rust crates pulled in and their licences, checked against the constitution's
     allowlist.

## Rejected

- C — Session-start brief: runs once per session, already well under its limit, and has no
  case-by-case parity corpus.
- E — Start-up floor bench only: settles no parity or effort score. Its timings are already part
  of A's three-arm measure.
