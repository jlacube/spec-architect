---
id: "C008-OA-001"
artifact: ideation/option-analysis
change: "CHG-008"
phase: 00-ideation
status: draft
title: "Migration strategy for the shipped runtime"
---

# C008-OA-001 — Migration strategy for the shipped runtime

## Problem

Decide which route to take for the shipped runtime: the `sdd` CLI, the hook guards and the sdd-mcp
server (Q-scope-01). The route must serve the three goals P-01 selected in Q-goals-01: no Node
prerequisite, speed and robustness. CHG-008 delivers a decision and a spike, and any migration comes
in a later change (Q-outcome-01). So this analysis frames the option space that the spike
(C008-OA-002) measures. It is not a final go/no-go.

Binding facts:

- Today's hot paths meet their limits by 2x to 5x: hook guards p95 145 ms against 300 ms, quick lint
  256 ms against 800 ms, full lint 971 ms against 5,000 ms, session-start brief 327 ms against
  1,000 ms (C004 baseline survey, E-35). Speed is therefore a gain on a path that runs on every
  tool call, not a fix for a missed NFR.
- The constitution fixes "TypeScript strict in `src/`", "one ESM bundle; Node 20 is the minimum"
  and installation without `npm install` (C001-REQ-1114). Every candidate except A needs a
  constitution amendment. A Rust candidate also replaces the `node:test` level of the quality bar.
- One maintainer (P-01). The plugin ships to three hosts (Claude Code, Copilot, OpenCode) from a
  git-based marketplace.

Out of scope: the eval harness, which stays on the Agent SDK in JS (Q-scope-01); which hot path
the spike ports (C008-OA-002); and the order and plan of the later migration.

Legend: **(U)** marks a score that depends on a fact not yet verified. The researcher's notes
confirm or correct these scores.

## Criteria

| Criterion | Weight |
|---|---|
| No Node prerequisite | 25% |
| Fast hot paths | 15% |
| Robustness | 10% |
| Low risk to tested behaviour | 20% |
| Simple packaging across hosts and platforms | 10% |
| Low effort and maintenance load for one maintainer | 20% |

Scales:

- **No Node prerequisite:** 1 = Node is still required. 3 = Node is required until the last piece
  is ported. 5 = the user installs nothing besides the plugin.
- **Fast hot paths:** improvement of the hook-guard p95 over E-35. 1 = none; 2 = below 25 %;
  3 = 25 to 60 %; 4 = 60 to 85 %; 5 = above 85 %.
- **Robustness:** type and memory safety, and the size of the runtime and dependency surface to
  audit.
- **Low risk to tested behaviour:** how much of today's tested behaviour (the unit and integration
  suites, the guard corpus of at least 200 cases, the lint fixtures) could change, and how much of
  the suite still applies unchanged.
- **Simple packaging across hosts and platforms:** 5 = one artifact for every platform. 4 =
  per-platform binaries of about 10 MB or less. 3 = per-platform binaries plus a transitional JS
  bundle. 2 = per-platform binaries of about 75 to 110 MB, or a download step. 1 = per-platform
  native addons plus a Node prerequisite.
- **Low effort and maintenance load:** the build effort of the later change, plus the ongoing
  load of the languages and toolchains P-01 must keep current.

## Candidates

- **A — Stay on TypeScript and Node (no-go):** keep the ESM bundle and the Node 20 prerequisite.
- **B — TypeScript in a single executable:** the same source, compiled per platform into one
  executable that embeds its runtime. The best variant is Bun `--compile`; Node SEA (`--build-sea`)
  and Deno `compile` are variants of the same idea.
- **C — Strangler port to Rust:** port the hook guard first and check parity against the
  TypeScript build. Then port the sdd-mcp server, then the CLI. Each piece switches over on its
  own, and TypeScript stays the reference until the last one.
- **D — Full Rust rewrite:** port the CLI, the guards and the MCP server in one migration change,
  then switch over once.
- **E — Hybrid, Rust core through napi-rs:** move the compute-heavy core (guard decisions, lint
  rules) into a Rust addon that the Node entry points call.

## Scores

| Candidate | No Node prerequisite | Fast hot paths | Robustness | Low risk to tested behaviour | Simple packaging across hosts and platforms | Low effort and maintenance load for one maintainer | Weighted |
|---|---|---|---|---|---|---|---|
| A — Stay on TypeScript and Node | 1 | 1 | 3 | 5 | 5 | 5 | 3.20 |
| B — TypeScript in a single executable | 5 | 3 (U) | 3 | 4 (U) | 2 (U) | 4 | 3.80 |
| C — Strangler port to Rust | 4 | 5 (U) | 4 | 3 | 3 | 2 (U) | 3.45 |
| D — Full Rust rewrite | 5 | 5 (U) | 5 | 2 | 4 (U) | 1 (U) | 3.50 |
| E — Hybrid, Rust core through napi-rs | 1 | 2 (U) | 3 | 3 | 1 | 2 | 1.95 |

- **A.** It meets none of P-01's three goals. It has zero risk and zero effort, and one bundle runs
  on every platform.
- **B.**
  - *Speed (U):* Bun 1.4 reports a `hello.js` start of 15.5 ms on Windows, against 40.1 ms for
    Node.js 26 ([Bun v1.4](https://bun.com/blog/bun-v1.4.md), the vendor's own benchmark). How much
    of the 145 ms hook p95 is runtime start-up, and how much is module load and work, is not
    measured. A score of 3 assumes 25 to 60 %.
  - *Risk (U):* the source and the tests stay the same, but Bun's Node compatibility on Windows
    (fs, path, child processes) has to be proven by running the suite against the compiled binary.
    The Node SEA variant keeps the tested runtime but gains no speed.
  - *Packaging (U):* Bun 1.4 lists 84.8 MB for Windows x64 and 75.1 MB for Windows arm64 (same
    source). Over about five targets, the marketplace repository grows by roughly 400 MB per
    release, unless a download step is added, and the CLI must not use the network. A Node SEA
    embeds the whole Node binary. Its feature is "Stability: 1.1 – Active development", and
    `--build-sea` dates from v25.5.0
    ([Node.js SEA docs](https://nodejs.org/api/single-executable-applications.html)).
  - *Robustness:* the same as today.
  - *Effort:* a build matrix and CI only. The code and the language stay the same.
- **C.**
  - *No Node (4):* Node stays a prerequisite until the CLI, the largest piece, is ported. A stop
    halfway leaves both runtimes.
  - *Speed (U):* a native binary avoids the runtime start-up. The size of the Windows cold start
    (process creation, Defender scan) is the spike's measure.
  - *Risk (3):* each piece is checked against the TypeScript reference on the existing corpus and
    suites, and can be rolled back on its own. How much of the integration suite drives the CLI as
    a black-box process, and so carries over, is for the cartographer.
  - *Effort (U):* two languages during the transition. Score 2 assumes P-01 is not yet fluent in
    Rust (see Q-skills-01 in the digest).
  - *Packaging:* small per-platform binaries plus the JS bundle until the end.
- **D.** The end state matches C (small binaries, Rust safety, no runtime). It is reached in one
  long change. Every lint rule, guard case and MCP tool has to be re-implemented before the first
  switch-over, and the TypeScript-level unit tests do not carry over. That gives the highest risk
  and the highest effort.
- **E.** The Node prerequisite and its start-up stay, which fails P-01's first goal. The plugin
  must also ship a prebuilt `.node` addon per platform (C001-REQ-1114: no `npm install`), the worst
  of both packagings. An FFI boundary is added to the robustness surface.

## Sensitivity

- **B leads D by 0.30 and C by 0.35.**
- **Weight shift, plausible:** moving 10 points from effort to robustness (25/15/20/20/10/10)
  gives D 3.90, B 3.70, C 3.65, and D leads. This applies if P-01 values Rust's safety more than
  build cost.
- **Rust fluency, plausible and unknown:** if P-01 is fluent in Rust, the effort scores rise by
  one (C 3, D 2). That gives C 3.65 and D 3.70, both within 0.10 of B's 3.80, a near tie that the
  spike's measures would settle.
- **Bun disappointing, testable:** if Bun cuts less than 25 % of the hook p95 (speed 2) and needs
  fixes for Windows compatibility (risk 3), B falls to 3.45. D (3.50) then leads, tied with C
  (3.45). The spike measures exactly this, so it should time a Bun-compiled arm next to the Rust
  port (C008-OA-002).
- **Node SEA instead of Bun:** speed 1 and risk 5 give 3.70, still first.
- **Packaging:** if P-01 accepts a one-time platform download outside the CLI, or a repository of
  about 400 MB, B's packaging rises to 3 or 4 (3.90 to 4.00). If the Rust binaries prove larger
  than about 10 MB, D's packaging falls to 3 (3.40).

## Presented

1. B — TypeScript in a single executable (Recommended)
2. D — Full Rust rewrite
3. C — Strangler port to Rust

## Recommendation

**B** as the working hypothesis for the spike, because it removes the Node prerequisite with the
same code, the same tests and one language for one maintainer. Its weak points, about 75 to 110 MB
per platform and an unmeasured speed gain, are exactly what the spike measures.

D and C are near-tied (3.50 and 3.45). If the spike moves the decision to Rust, C is the preferred
Rust route: each piece is reversible and checked against the TypeScript reference, while D switches
over only once.

## Rejected

- A — Stay on TypeScript and Node: meets none of the three goals P-01 selected in Q-goals-01. It
  remains the fallback if no arm of the spike beats the baseline.
- E — Hybrid, Rust core through napi-rs: keeps the Node prerequisite and its start-up, which fails
  the first goal, and adds a native addon per platform.
