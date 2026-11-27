---
id: "CHG-008"
artifact: ideation
change: "CHG-008"
phase: 00-ideation
status: draft
version: 0.1.0
created: "2026-11-27"
---
# Rust switch assessment — ideation

## 1. Document control
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-11-27 | sdd-conductor (with sdd-researcher, sdd-cartographer, sdd-options-analyst) | First draft |

- **Change:** CHG-008 · profile full · kind brownfield
- **Status:** draft, for gate G1
- **Approver:** Jerome LACUBE (P-01)

## 2. Problem statement
Architect's shipped runtime — the `sdd` CLI, the hook guards and the sdd-mcp server — is TypeScript bundled into `.mjs` files that need Node on the user's machine (constitution: "one ESM bundle; Node 20 is the minimum"). Each hook spawns a fresh Node process; the guards run on every Write, Edit, NotebookEdit, Bash and PowerShell call (`plugins/architect/hooks/hooks.json`, matchers at lines 6 and 10; hook guard p95 145 ms, C004 baseline survey E-35), and users and hosts without Node cannot run the plugin. P-01 wants to know whether rewriting the runtime in Rust removes the Node prerequisite, makes the hot paths faster and makes the runtime more robust, at a cost one maintainer can carry. No measurement on this runtime exists for either route: the only figures are vendor benchmarks of a hello-world start (Bun, cited in C008-OA-001) and one old macOS run (C008-R-003); no source measures a Node process against a native binary starting on Windows (C008-R-003), and the size of the port (about 11,000 lines in 132 files, plus about 900 tests; `evidence/baseline-survey.md`) has never been weighed against the gains.

## 3. Q&A decision record
All answers verbatim in [questions-log.md](questions-log.md).

| Question | Asked | Answer |
|---|---|---|
| Q-scope-01 | Which parts would the Rust switch cover? | Shipped runtime (Recommended) |
| Q-goals-01 | What should a switch to Rust gain? | No Node needed (Recommended), Speed, Robustness |
| Q-outcome-01 | What should CHG-008 deliver? | Decision + spike (Recommended) |
| Q-strategy-01 | Which migration route should the spike and decision start from? | Full Rust rewrite |
| Q-spike-01 | Which hot path should the spike port and measure? | Hook guard (Recommended) |
| Q-skills-01 | How familiar are you with Rust? | Fluent in Rust |
| Q-packaging-01 | About 400 MB per release, or a one-time binary download? | One-time download is OK |
| Q-bunarm-01 | Keep a Bun-compiled TypeScript arm in the spike? | Keep the Bun arm (Recommended) |
| Q-spikesize-01 | Guard only, or also a minimal Rust sdd-mcp server? | Guard, MCP as stretch (Recommended) |
| Q-signing-01 | How is Windows code signing handled? | Decide in the migration (Recommended) |
| Q-repo-01 | Is the GitHub repository public? | Public |
| Q-outcome-02 | Which conclusions may the assessment report reach? | Rust, Bun, partial, no-go (Recommended) |
| Q-constitution-01 | Do the constitution's code rules apply to the spike crate? | No, they bind src/ only (Recommended) |

The change creation round (Q-split-01, Q-profile-01, Q-kind-01) is logged at the top of the questions log.

## 4. Goals and non-goals
### 4.1 Goals
1. **GOAL-1 — Decision on evidence.** CHG-008 ends with an assessment report that reaches one of four conclusions (Q-outcome-02): **Rust go** (migrate by the full rewrite of C008-DEC-001), **single-executable go** (ship the TypeScript compiled with Bun instead), **partial** (a defined subset moves, for example the hook guard only, the rest stays on Node), or **no-go** (stay on TypeScript and Node). The spec defines partial and sets the thresholds of each conclusion as decision criteria of the report, not as NFRs of the change, so that a valid no-go does not fail the change's DoD (DOD-G-05).
2. **GOAL-2 — Measured speed.** The spike measures the hook guard's start and run time on REF-WIN with Defender on, for each arm: warm runs (p50 and p95 over at least 50 runs, the E-35 method) and cold runs (the first run after the binary is written or copied, repeated over a number of fresh copies that the spec sets). Arms: Node with `sdd.mjs` (the Node version of E-35 named in the report, with and without the Node compile cache of C008-R-003), the TypeScript compiled with Bun, and the Rust port (C008-DEC-002).
3. **GOAL-3 — Parity.** The Rust guard returns the same decision as the TypeScript guard on every case of the existing guard corpora, with zero false allows.
4. **GOAL-4 — Packaging and launch facts.** The spike records the binary size for each target (Windows x64 and arm64, macOS x64 and arm64, Linux x64 and arm64; C008-R-002) and tests, by running it, whether each host launches the native guard binary in place of `node sdd.mjs`: Claude Code and Copilot CLI as a hook command (C008-R-001 rates this low: no documented example). OpenCode runs the guard inside the sdd-mcp server, so it is covered only if the MCP stretch step is reached (C008-DEC-002).
5. **GOAL-5 — Port cost.** The assessment states the effort of a full port (hours and lines of the spike, extrapolated over the baseline survey's module sizes) and the tests that do not carry over.
6. **GOAL-6 — Fail-safe start.** The spike records what each host does when the guard binary cannot start, is blocked (Smart App Control, Defender) or times out — fail open or fail closed (C008-R-001 follow-up questions) — and the report weighs it as a safety input of the decision.

### 4.2 Non-goals
1. The migration itself: porting the CLI, the lint rules or the full sdd-mcp server is a later change (Q-outcome-01).
2. The eval harness and `scripts/`: they stay in JavaScript (Q-scope-01).
3. Shipping a Rust binary to users, or changing the plugins, `hooks.json` or the npm package in a release.
4. Choosing or buying a code-signing certificate (Q-signing-01).
5. Amending the constitution: a go would amend it in the migration change.

## 5. Scope boundary
- **In scope:** the assessment of the shipped runtime (Q-scope-01); a Rust spike of the hook guard (path and bash guard, about 970 lines of TypeScript) with a process-level parity driver over the JSON corpora; a Bun-compiled arm; the measures of C008-DEC-002; a minimal Rust sdd-mcp server only as a stretch step (Q-spikesize-01); the assessment report with the go/no-go.
- **Out of scope:** everything listed under 4.2.
- **Later:** the migration change on a go; the signing choice and budget; the constitution amendment.
- **Hand-over to implementation:** the plan's tasks build the spike in a separate folder outside the shipped bundle, run the measures on REF-WIN and CI, and write the assessment report; P-01 records the go/no-go.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| C008-R-001 | How can the hosts and npm ship and launch native binaries per platform, and what does code signing take? | medium-high on documented launch and packaging shapes; low on how a hook or MCP `command` behaves with a bundled native binary, on Mark of the Web and on Defender |
| C008-R-002 | Do the Rust crates and CI cover what the runtime does? | as rated per finding in the note (see its Confidence section); soft spots `serde_yaml` (deprecated) and Mermaid (low) |
| C008-R-003 | What did comparable ports gain and cost, and how fast does a native binary start compared with Node? | medium on prior art; low on start-up times (no Windows measurement found) |
| `evidence/baseline-survey.md` | What does the current runtime consist of, and what would a guard spike and a full port touch? | grep and Serena evidence at commit ecab884 |

## 7. Options and decisions index
| OA / DEC | Decision | Outcome |
|---|---|---|
| C008-OA-001 | Migration route for the shipped runtime | analysed 5 candidates; recommended the TypeScript single executable |
| C008-DEC-001 | Working route | Full Rust rewrite (P-01, against the recommendation); the single executable stays measured |
| C008-OA-002 | Spike target and measures | analysed 5 candidates; recommended the hook guard |
| C008-DEC-002 | Spike | Hook guard, three arms (Node, Bun, Rust), MCP server as stretch |

Q-scope-01, Q-outcome-01, Q-outcome-02 and Q-constitution-01 are scope answers, not material decisions; they are recorded in the questions log and applied in sections 4, 5 and 10, without a DEC record.

The two OA files keep their working file names (`options/OA-PENDING-1-migration-strategy.md`, `options/OA-PENDING-2-spike-target.md`); their IDs are C008-OA-001 and C008-OA-002.

## 8. Design direction
- The spike lives in its own Cargo crate in a folder outside `src/` and the shipped bundle, so the shipped runtime does not change in this change.
- The Rust guard reads the same hook input as `sdd guard-path` and `sdd guard-bash` and writes the same decision output, so the hosts could launch it in place of `node sdd.mjs` (C008-R-001 for the launch forms).
- Parity runs through a process-level driver over the JSON guard corpora that drives all three arms; the in-process guard tests stay as they are (`evidence/baseline-survey.md`).
- The Bun arm compiles the existing CLI entry (`src/cli.ts`) with `bun build --compile`, without source changes, and runs its `guard-path` and `guard-bash` commands; no separate guard entry exists.
- The Node baseline arm runs with and without the Node compile cache (C008-R-003), so a cheaper speed lever is measured next to the two ports.
- The Rust crate is evidence code outside `src/` and the shipped artifacts; the constitution's code rules bind `src/` and the shipped artifacts only (Q-constitution-01).
- Measures run on REF-WIN with Defender on, and on GitHub-hosted runners for the other targets (Q-repo-01).
- The assessment report states the go/no-go input: measures per arm, the port's extrapolated cost, the soft spots of the Rust ecosystem (C008-R-002) and the packaging route (C008-R-001).

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Windows path rules (`io/paths.ts`, `node:path` win32 semantics) are hard to reproduce exactly in Rust, so parity fails on edge cases | medium | high | parity over the full path corpus; differing cases listed in the report |
| Defender or SmartScreen slows or blocks an unsigned binary on first run, which hides the speed gain | medium | medium | cold and warm start measured separately; behaviour recorded (Q-signing-01) |
| A guard binary that cannot start, is quarantined (Smart App Control, Defender ML detection) or times out lets the tool call through: Copilot CLI hooks fail open on timeout (C008-R-001), and the Claude Code behaviour is unknown — a safety hole, not only a speed problem | medium | high | GOAL-6: the spike tests start failure, block and timeout on each host and records fail open or fail closed; the report weighs it in the decision |
| Bun's Node compatibility on Windows fails for the guard code | low | medium | the Bun arm reports failures as findings, not as blockers of the spike |
| The spike's figures do not extrapolate to the CLI (Markdown, YAML, lint rules are not in the guard) | medium | medium | the report states the limit; the MCP stretch and the crate review (C008-R-002) cover part of it |
| The guard rule set is duplicated in Rust and TypeScript during the spike and drifts | low | low | the spike is not shipped; the corpora are the single reference |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: the guard corpora (456 shell and 256 path cases) cover the guard's behaviour well enough to judge parity] | parity evidence is weaker; the report says so |
| [ASSUMPTION: REF-WIN with Defender on is representative of P-01's users on Windows] | speed figures change on other machines; CI figures give a second view |
| [ASSUMPTION: Q-skills-01 — P-01 is fluent in Rust, so the spike effort is a fair indication of the port's effort for one maintainer] | the port's effort estimate is too low |
| [ASSUMPTION: Q-constitution-01 — the constitution's code rules (TypeScript strict, `node:test`, platform code only in `src/io/paths.ts`) bind `src/` and the shipped artifacts, not the spike crate; no waiver is needed] | G2 or G3 would need a waiver for the crate, its cargo tests and its platform code |

## 11. Open questions
None blocks G1; each is deferred to the phase named.

| Question | Owner | Needed by |
|---|---|---|
| Time box of the spike, and the effort limit that triggers the stop | P-01 with the planner | 20-plan (deferred) |
| Thresholds of the four conclusions of GOAL-1 and the definition of partial | P-01 with the spec-writer | 10-spec (deferred) |
| Number of fresh copies for the cold-start sample (GOAL-2) | spec-writer | 10-spec (deferred) |
| Rust toolchain and Bun installed on REF-WIN (versions recorded by `/architect:doctor` or the plan's first task) | planner | 20-plan (deferred) |
| Which Rust YAML crate replaces the deprecated `serde_yaml` in a migration (C008-R-002) | migration change | migration ideation (deferred) |
| Signing choice and budget (Q-signing-01) | P-01 | migration change (deferred) |

## 12. Sources
External sources are cited in the research notes with their retrieval dates: C008-R-001, C008-R-002, C008-R-003 (all retrieved 2026-11-27). The options analyses cite in addition:
- Bun v1.4 release blog, https://bun.com/blog/bun-v1.4.md (retrieved 2026-11-27) — C008-OA-001.
- Node.js single executable applications, https://nodejs.org/api/single-executable-applications.html (retrieved 2026-11-27) — C008-OA-001.

Internal sources: `.sdd/004-cost-and-token-efficiency/00-ideation/evidence/baseline-survey.md` (E-35, timings); `evidence/baseline-survey.md` (this change).
