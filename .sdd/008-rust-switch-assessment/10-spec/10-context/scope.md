---
id: "C008-SPEC-CTX-03"
artifact: spec/context/scope
change: "CHG-008"
phase: 10-spec
status: draft
traces_to: [ideation §5, ideation §8, ideation §10, ideation §11]
---
# Scope, assumptions, constraints and dependencies

Evidence references: "ideation survey E-nn" is `../../00-ideation/evidence/baseline-survey.md`, "spec evidence E-nn" is
`../evidence/spec-evidence.md` (see `current-state.md`).

## 1. In scope

Source: [ideation §5 and §8](../../00-ideation/ideation.md); C008-DEC-002.

| Item | Capability |
|---|---|
| Rust port of the path guard and the bash guard (the 969 lines of ideation survey §8.1) in its own Cargo crate (C008-CON-02), as a drop-in for `sdd guard-path` and `sdd guard-bash` (Q-scope-01) | C008-CAP-01 |
| Process-level parity driver over the two JSON guard corpora that drives every arm (precedent: spec evidence E-26) | C008-CAP-01 |
| Parity result of the Rust guard against the TypeScript guard | C008-CAP-01 |
| Effort and dependency record of the spike: hours, lines, crates with their licences | C008-CAP-01 |
| Bun-compiled arm of `src/cli.ts`, without source changes | C008-CAP-02 |
| Warm-run and cold-run timings of Node without and with the compile cache, the Bun arm and the Rust arm on REF-WIN | C008-CAP-02 |
| Binary size per target, six targets | C008-CAP-02 |
| Timings on GitHub-hosted runners for the other targets | C008-CAP-02 |
| Launch probes on Claude Code and Copilot CLI, with the Rust guard and the Bun arm wired by hand outside the plugin (ideation survey §8.1; Q-thresholds-01) | C008-CAP-03 |
| Fail-safe probes: start failure, block, timeout and abnormal exit of the guard, per host | C008-CAP-03 |
| Defender, SmartScreen and Smart App Control behaviour of the unsigned binaries on REF-WIN | C008-CAP-03 |
| Stretch step: minimal Rust sdd-mcp server and its launch on OpenCode (C008-CON-07) | C008-CAP-03 |
| Decision criteria, assessment report, extrapolated port cost, P-01's go/no-go record | C008-CAP-04 |

## 2. Out of scope

- C008-NG-01 … C008-NG-05 (`problem-and-goals.md` §4).
- Ideation §5, Later: the migration change on a go; the signing choice and budget; the constitution amendment.
- Porting the post-write, session-start and SubagentStop hooks: the spike ports the guard modules of ideation survey §8.1
  (C008-DEC-002). The Copilot form `hook guard --host copilot` is not ported; the Copilot CLI probes use a hand-wired
  hook command, with no generator change (Q-scope-01).
- Moving the guard's rule data out of TypeScript: the OpenCode permission generator keeps reading it from `src/`
  (ideation survey E-25; C008-CON-01).

## 3. Assumptions
| ID | Assumption | If wrong |
|---|---|---|
| C008-AS-01 | The guard corpora cover the guard's behaviour well enough to judge parity (ideation §10 row 1); they hold 256 path cases and 456 shell cases, 453 of them at commit 5cde1b1 and 3 more in uncommitted CHG-004 edits (spec evidence E-18, E-19) | parity evidence is weaker; the report says so (C008-US-402) |
| C008-AS-02 | REF-WIN with Defender on represents P-01's users on Windows (ideation §10 row 2) | speed figures change on other machines; the runner timings of C008-US-205 give a second view |
| C008-AS-03 | P-01 is fluent in Rust (Q-skills-01), so the spike's effort indicates the effort of a port for one maintainer (ideation §10 row 3) | the extrapolated effort of C008-US-403 is too low |
| C008-AS-04 | The constitution's code rules (TypeScript strict, `node:test`, platform code only in `src/io/paths.ts`) bind `src/` and the shipped artifacts, not the spike crate; no waiver is needed (Q-constitution-01; ideation §10 row 4) | G2 or G3 needs a waiver for the crate, its cargo tests and its platform code |

## 4. Constraints
| ID | Constraint | Source |
|---|---|---|
| C008-CON-01 | The shipped runtime stays unchanged: `src/`, the plugins, `hooks.json`, `.mcp.json` and the npm package are not edited, and the Bun arm compiles `src/cli.ts` as it is | C008-NG-03; ideation §8 bullets 1 and 4 |
| C008-CON-02 | The spike's Rust crate lives in its own folder outside `src/` and the shipped bundle; the reading of the constitution's code rules for it is C008-AS-04 | ideation §8 bullets 1 and 6; Q-constitution-01 |
| C008-CON-03 | The two JSON guard corpora (`tests/guards/path-corpus.json`, `tests/guards/bash-corpus.json`; spec evidence E-18, E-19) are the single reference of guard behaviour for every arm; the in-process guard tests stay as they are | ideation §8 bullet 3; §9 row 6 |
| C008-CON-04 | The speed figures of the decision come from REF-WIN with Defender on; the other targets are built and measured on free GitHub-hosted runners | ideation §8 bullet 7; Q-repo-01; constitution principle 6 |
| C008-CON-05 | The spike's binaries stay unsigned; their Defender and SmartScreen behaviour is one of the measures | Q-signing-01; C008-DEC-002 consequences; C008-NG-04 |
| C008-CON-06 | The thresholds of the four conclusions are decision criteria of the assessment report, not NFRs of the change; any conclusion reached by them, no-go included, meets the change's Definition of Done. The Rust guard's exact parity with the TypeScript guard is likewise a target of the port: a case it misses at the end of the spike is a differing decision recorded in the report, not a condition for closing the change | ideation §4.1 item 1; DOD-G-05; Q-parity-01 |
| C008-CON-07 | The minimal Rust sdd-mcp server is built only when the guard spike finishes within its time box; 20-plan sets the time box and the effort limit that stops the spike | C008-DEC-002; Q-spikesize-01; ideation §11 |

The architecture adds C008-CON-08 to C008-CON-11 (`../60-architecture/constraints.md`).

## 5. External dependencies
| Dependency | Version policy | Required? | Used by | License |
|---|---|---|---|---|
| Rust toolchain (`cargo`, `rustc`) | version recorded by the plan (ideation §11) | Yes | spike crate (C008-CAP-01) | external tool, not bundled |
| Rust crates of the spike | each recorded with version and licence (C008-US-104) | Yes | spike crate | recorded per crate (C008-US-104) |
| Bun (`bun build --compile`) | version recorded by the plan (ideation §11) | Yes | Bun arm (C008-US-201) | external tool, not bundled |
| Node.js | v22.13.0 on REF-WIN today, not the v22.22.3 of the recorded guard figures (spec evidence E-35); the compile cache needs Node 22.8.0 or later (C008-R-003, low confidence); the report names the version used | Yes | Node arm (C008-US-202) | external tool, not bundled |
| GitHub-hosted runners for the six targets (labels in C008-R-002) | as hosted on the day of the run | Yes | C008-US-204, C008-US-205 | free on public repositories (Q-repo-01) |
| Claude Code, Copilot CLI | version recorded with each probe | Yes | C008-US-301, C008-US-302 | not applicable |
| OpenCode; a Rust MCP SDK (C008-R-002 names `rmcp`) | version recorded with the probe or in the crate record | No: stretch step only (C008-CON-07) | C008-US-304, C008-US-305 | not applicable for OpenCode; recorded per crate (C008-US-104) |

## 6. Open questions of the ideation

| Question (ideation §11) | Where it is settled |
|---|---|
| Time box of the spike and the effort limit that stops it | 20-plan (deferred); C008-CON-07 |
| Thresholds of the four conclusions and the definition of partial | C008-REQ-401 to C008-REQ-406, C008-REQ-412, C008-REQ-418, C008-REQ-419 (Q-thresholds-01, Q-effort-01, Q-effort-03, Q-effort-04, Q-partial-01, Q-parity-01, Q-gates-01) |
| Number of fresh copies for the cold-start sample | C008-REQ-207 (Q-coldstart-01) |
| Rust toolchain and Bun on REF-WIN | 20-plan (deferred) |
| Rust YAML crate for a migration | migration change (deferred); listed by C008-US-404 |
| Signing choice and budget | migration change (deferred); C008-NG-04 |
