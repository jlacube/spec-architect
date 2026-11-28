---
id: "C008-SPEC-CTX-04"
artifact: spec/context/current-state
change: "CHG-008"
phase: 10-spec
status: draft
---
# Current state

## Repository baseline (2026-11-27)

Two cartographer records, which number their entries independently:

- **ideation survey E-nn:** [`00-ideation/evidence/baseline-survey.md`](../../00-ideation/evidence/baseline-survey.md), commit
  `ecab884`, E-1 to E-32 and its sections §1 to §10;
- **spec evidence E-nn:** [`evidence/spec-evidence.md`](../evidence/spec-evidence.md), commit `5cde1b1`, E-1 to E-39 and its
  summary §6.

The guard figure of 145 ms p95 comes from the CHG-004 survey (its E-35); spec evidence E-33 to E-35 give its method and
its spread. Both records flag uncommitted CHG-004 edits in the working tree that touch the shell corpus and
`src/cli/writing-commands.ts` (spec evidence, header).

| Area | Evidence |
|---|---|
| Size and modules of the shipped runtime | ideation survey §1 |
| Entry points and how the hosts launch them | ideation survey §2, E-3, E-4, E-26; spec evidence E-30 |
| Guard input and output, Claude Code form: hook JSON on standard input, silent allow with exit 0, message on standard error with exit 2, exit 3 on an internal fault | spec evidence E-1 to E-6 |
| Guard decision order, rule codes, allowlist constants and the writing-commands table | spec evidence E-7 to E-12, E-17 |
| Copilot form `hook guard --host copilot`: deny JSON on standard output, every fault a deny | spec evidence E-13 to E-16; ideation survey E-29 |
| Modules a guard spike ports (969 lines) and their consumers | ideation survey §8.1, E-11 to E-15, E-30 |
| Corpora: shape, counts, expectations, fixture, environment stubs | spec evidence E-18 to E-25 |
| Spawn-driver precedents | spec evidence E-26, E-27 |
| Inputs outside the hook JSON: working folder, file system around `cwd`, `CLAUDE_PLUGIN_DATA` | spec evidence E-28, E-29, E-31 |
| Guard timing method and the spread of the Node figures | spec evidence E-33 to E-35; ideation survey E-28 |
| Hook timeouts and host reactions to a failing hook | spec evidence E-36 to E-39 |
| Build, bundles, npm package, dormant CI | ideation survey E-5, E-6, E-27 |
| Runtime dependencies and licences | ideation survey §3, E-8 |
| Node APIs and behaviours a full port replicates | ideation survey §4, E-2, E-9, E-15 to E-19 |
| Tests and scripts that do not carry over to a full port | ideation survey §5, §8.2, E-20, E-23, E-25 |

## Implications for the spec

**Living requirements modified:** none. Every requirement of CHG-008 has the Delta ADDED: the change adds a spike outside
the shipped runtime and a report, and changes no shipped behaviour (C008-CON-01).

**Living requirements that the spike reproduces or probes, kept unchanged:**

| Living requirement | Why it matters here |
|---|---|
| C001-REQ-1103 Path guard, C001-REQ-1104 Path normalisation in the guard | the path-guard decisions the Rust guard must reproduce; the path corpus encodes them (spec evidence E-18, E-25) |
| C002-REQ-503 Allowlist, C001-REQ-1107 Compound shell commands | the bash-guard decisions and rule codes the Rust guard must reproduce; the shell corpus encodes them (spec evidence E-19, E-23) |
| C001-REQ-1121 Shell-agnostic hook commands | the shipped hook commands keep `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"`; the launch probes wire the native binary by hand outside the plugin (C008-CON-01); a go changes this requirement in the migration change |
| C002-REQ-308, C002-REQ-309 Copilot guard hooks | the Copilot guard hook denies on its own faults (spec evidence E-14); a start failure or a timeout happens outside the hook's code, so C008-US-302 probes it. The generated Copilot hook command must start with `node` (spec evidence E-37), which binds a migration, not the hand-wired probe |
| C001-REQ-1114 Permissive dependencies only | binds the `sdd.mjs` bundle; the spike's crates are recorded with their licences (C008-US-104) as input for a migration |

**Constitution defaults used as reference, not changed:** hook decision time ≤ 300 ms p95 with Node start-up included;
path guard 0 false allows over a corpus of at least 200 cases (constitution, NFR defaults). The speed figures of
C008-CAP-02 are compared with the Node arm measured in the same session; the thresholds that turn them into a conclusion
are criteria of the report (C008-CON-06).

**Other facts the stories rely on:**

- The guard tests decide in process (ideation survey E-21; spec evidence E-24); no test runs a whole corpus through a
  spawned guard (spec evidence E-27). The fixture builder can be reused by a process-level driver, and the environment
  stubs of a case must travel in the child's environment (spec evidence E-22, E-24) → C008-US-102.
- A shell case passes when the decision and the rule code match; a path case carries only allow or deny, with per-platform
  variants and platform-bound fixtures (junctions, hard links, file symbolic links, 8.3 names) (spec evidence E-18 to
  E-23) → C008-US-103.
- Windows path rules are emulated on any OS through `node:path` `win32` (ideation survey E-15): the main fidelity risk of
  the port (ideation §9 row 1).
- The recorded Node guard figures spread from about 145 to 224 ms on the same machine and were taken on Node v22.22.3;
  REF-WIN now has v22.13.0 (spec evidence E-35) → every configuration is timed in the same session (C008-US-202).
- No hook entry sets a timeout, so the host's default applies; what Claude Code does when a PreToolUse hook fails to
  start, exits with a code other than 0 or 2, or times out is not stated anywhere in the repository (spec evidence E-36,
  E-39) → C008-US-302.
- The guard cores are shared with the sdd-mcp server and the Copilot hook (ideation survey E-11, E-12): during the spike
  the rule set exists in TypeScript and in Rust, which the spike accepts (C008-DEC-002 consequences).
- A native binary runs outside the test suite's no-network preload (ideation survey §5, E-23).
