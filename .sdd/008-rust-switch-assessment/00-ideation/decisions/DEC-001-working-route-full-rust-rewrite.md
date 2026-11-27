---
id: "C008-DEC-001"
artifact: ideation/decision
change: "CHG-008"
phase: 00-ideation
status: draft
---
# DEC-001 — Working route: full Rust rewrite of the shipped runtime

## Context
CHG-008 assesses a switch of the shipped runtime (the `sdd` CLI, the hook guards and the sdd-mcp server; Q-scope-01) for three goals: no Node prerequisite, speed and robustness (Q-goals-01). The change delivers a decision and a spike; any migration is a later change (Q-outcome-01). The current code and its size are in `00-ideation/evidence/baseline-survey.md`; the distribution, ecosystem and prior-art facts are in C008-R-001, C008-R-002 and C008-R-003.

## Decision
The full Rust rewrite (candidate D of C008-OA-001) is the working route that the spike and the final assessment start from. It is a working hypothesis, not the go/no-go: the go/no-go is taken on the spike's measures (C008-DEC-002).

## Options considered
C008-OA-001 analysed five candidates. Presented: TypeScript in a single executable (recommended, 3.80 at the time of the question), full Rust rewrite (3.50), strangler port to Rust (3.45). Rejected: stay on TypeScript and Node; hybrid Rust core through napi-rs.

After the round, P-01's answers to Q-skills-01 ("Fluent in Rust") and Q-packaging-01 ("One-time download is OK") move the scores of C008-OA-001 (its Sensitivity section): full Rust rewrite about 3.70, strangler port about 3.65; the single executable 3.90 to 4.00 by the Sensitivity section, but 3.80 under the packaging scale of C008-OA-001, which scores a download step 2 (critic CR-6; the round showed "about 4.00"). Either way the single executable stays ahead. P-01 chose the rewrite against the analysis' recommendation; the single executable stays measured in the spike (Q-bunarm-01).

## Consequences
- The spike ports the hook guard to Rust as the first piece of a rewrite, and times the Bun-compiled TypeScript next to it (C008-DEC-002), so the final decision compares the two routes on measured figures.
- A go would amend the constitution ("TypeScript strict in `src/`", "one ESM bundle; Node 20 is the minimum") and C001-REQ-1114 in the migration change, and replace the 110 test files that import `src/` and the 39 in-process `runCli` tests (baseline survey).
- Windows signing is decided in the migration change (Q-signing-01). Cross-platform CI runs on free GitHub-hosted runners because the repository is public (Q-repo-01, C008-R-002).
- Known soft spots for the rewrite: `serde_yaml` is deprecated and no proven Rust Mermaid validator exists (C008-R-002).

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-27 | Jerome LACUBE (P-01) | "Full Rust rewrite" (Q-strategy-01) |
