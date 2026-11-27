---
id: "C008-DEC-002"
artifact: ideation/decision
change: "CHG-008"
phase: 00-ideation
status: draft
---
# DEC-002 — Spike: hook guard, three arms, MCP server as stretch

## Context
The spike must settle the open scores of C008-OA-001 (speed on Windows, binary size, parity, porting effort) while staying a spike, not the migration (Q-outcome-01). The hook guard runs on every Write, Edit, NotebookEdit, Bash and PowerShell call (`plugins/architect/hooks/hooks.json`) at a p95 of 145 ms (C004 baseline survey E-35) and has case-by-case corpora (456 shell and 256 path cases; `00-ideation/evidence/baseline-survey.md`). No source measures a Node process against a native binary starting on Windows (C008-R-003).

## Decision
The spike ports the hook guard (path and bash guard, about 970 lines of TypeScript) to Rust and measures three arms on the same guard corpora: Node with `sdd.mjs` (baseline), the same TypeScript compiled with Bun, and the Rust port. A minimal Rust sdd-mcp server (stdio handshake and one tool calling the ported guard code) is a stretch step, done only when the guard finishes within its time box.

## Options considered
C008-OA-002 analysed five candidates. Presented: hook guard (recommended, 4.40), quick lint of one file (3.20), MCP server start (3.10). Rejected: session-start brief; start-up floor bench only. Related answers: Q-bunarm-01 "Keep the Bun arm (Recommended)", Q-spikesize-01 "Guard, MCP as stretch (Recommended)".

## Consequences
- Measures proposed by C008-OA-002 (the spec turns them into NFRs and scenarios): Windows cold and warm start on REF-WIN with Defender on (p50 and p95 over at least 50 runs), binary size per target, zero differing decisions and zero false allows over the corpora, hours spent, lines ported and crates pulled in with their licences.
- The guard tests call `decidePath` and `decideBash` in process; the spike needs a process-level driver over the JSON corpora (precedent `tests/replay/adapters/copilot-hooks.ts`, baseline survey).
- The guard code is shared with the sdd-mcp server and the Copilot hook; a Rust guard alone leaves a duplicate rule set during the spike, which the spike accepts.
- The spike's binary is unsigned; its Defender and SmartScreen behaviour on REF-WIN is part of the measures (Q-signing-01), and so is each host's behaviour when the guard cannot start, is blocked or times out (fail open or fail closed; C008-R-001).
- The Node arm is also timed with the Node compile cache (C008-R-003); the Bun arm compiles the CLI entry `src/cli.ts` and runs its guard commands.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-27 | Jerome LACUBE (P-01) | "Hook guard (Recommended)" (Q-spike-01); "Keep the Bun arm (Recommended)" (Q-bunarm-01); "Guard, MCP as stretch (Recommended)" (Q-spikesize-01) |
