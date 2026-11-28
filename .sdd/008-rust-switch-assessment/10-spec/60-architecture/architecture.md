---
id: "C008-SPEC-ARCH"
artifact: spec/architecture
change: "CHG-008"
phase: 10-spec
status: draft
---
# C008 — Architecture

Brownfield delta. The spike adds evidence tools and records beside the shipped runtime and changes none of it
(C008-CON-01, C008-NFR-401). Evidence references: "spec evidence E-nn" is `../evidence/spec-evidence.md`, "ideation
survey E-nn" is `../../00-ideation/evidence/baseline-survey.md`. Entities: `../40-domain/domain-model.md`; interfaces:
`../50-interfaces/README.md`; errors: `../50-interfaces/errors.md`.

## 1. Context and scope

**System boundary.** The spike (glossary delta, system name): the Rust guard crate, the Bun arm builds, the parity
driver, the Rust guard test suite, the spike bench, the build step and runner build matrix, the probe kit, the effort
recorder, the assessment report and the go/no-go record, and in the stretch step the Rust sdd-mcp server. The shipped
runtime (`src/`, `plugins/`, `scripts/`, `package.json`, the npm package) lies outside the boundary; the spike reads
parts of it and writes none.

| External actor or system | Role for the spike | Reference |
|---|---|---|
| P-01 | Sets the time box with the planner, decides on the report (C008-COMP-012) | `../10-context/stakeholders-and-personas.md` |
| P-02 (implementer) | Builds and runs the spike, runs the probes by hand, writes the prose of the report | same |
| Claude Code, Copilot CLI | Probe hosts: start a hand-wired native or Node hook command on a PreToolUse event | C008-R-001 §A, §B |
| OpenCode | Probe host of the stretch step: starts the Rust sdd-mcp server | C008-R-001; ideation survey §7 |
| GitHub-hosted runners | Build and measure the six platform targets, started by hand | C008-R-002; Q-repo-01 |
| Defender, SmartScreen, Smart App Control | React to the first run of the unsigned executables | C008-R-001 §D |
| Rust toolchain, Bun, Node | Build and run the arms; versions recorded in every record | `../10-context/scope.md` §5 |
| Shipped runtime (read only) | `sdd.mjs` is the Node arm; `src/cli.ts` is compiled into the Bun arm; the corpora, the fixture builder and the bench inputs are reused; the sdd MCP server is the stretch reference | §9 |

## 2. Component catalogue

### C008-COMP-001 — Rust guard
- **Name:** Rust guard
- **Status:** new
- **Responsibility:** decides one hook call per process as a drop-in for `sdd guard-path` and `sdd guard-bash` in their
  Claude Code form (Q-scope-01): reads the hook input on standard input, applies the path-guard or bash-guard rules
  ported from the seven modules of ideation survey §8.1, and answers by exit code and at most one standard-error line,
  in which the line feeds and carriage returns taken from the hook input are written as `\n` and `\r` (C008-REQ-119;
  C008-IF-001 Output). One Cargo crate in its own folder (C008-CON-02, C008-CON-08) with a library (the two decision
  functions, the path rules, the tokeniser and the rule data) and a binary (argument check with its usage deny
  C008-ERR-001 (C008-REQ-420), standard input, the fault
  seam `SDD_TEST_FAULT=hook-decision-throw` between parsing and deciding (C008-REQ-120), exit codes, a panic hook that
  writes the C008-ERR-002 line and exits with 3 itself; C008-IF-001 Fault injection, `../40-domain/state-machines.md`
  §4). The stretch server links the library, which holds
  no test switch (C008-COMP-013). Fidelity spots: the Windows path rules that the TypeScript emulates on every
  operating system (ideation survey E-15; ideation §9 row 1), `JSON.parse` behaviour (C008-IF-001 Inputs), and
  JavaScript regular expressions against a Rust `regex` crate without look-around (C008-R-002).
- **Realizes:** C008-REQ-101, C008-REQ-102, C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-119, C008-REQ-120,
  C008-REQ-420, C008-NFR-801
- **Interfaces:** C008-IF-001 (provider)
- **Depends on:** none
- **Owned data:** rule data, a Rust copy of `WRITING_COMMANDS` and of the allowlist constants (spec evidence E-11,
  E-12); the TypeScript copy stays the source of truth for the OpenCode permission generator (ideation survey E-25)

### C008-COMP-002 — Node arm
- **Name:** Node arm
- **Status:** existing
- **Responsibility:** the TypeScript guard as shipped: `node <path>/sdd.mjs guard-path` or `guard-bash`, from the
  committed bundle `plugins/architect/scripts/sdd.mjs`, wired by `plugins/architect/hooks/hooks.json`. The reference
  implementation of C008-IF-001, the Node reference of the Rust guard tests, and the baseline arm, timed without and
  with the compile cache. Unchanged (C008-CON-01).
- **Realizes:** C008-REQ-113, C008-REQ-203 (as the Node arm and its two configurations); the reference of
  C008-REQ-101 and C008-REQ-102
- **Interfaces:** C008-IF-001 (reference provider)
- **Depends on:** none
- **Owned data:** none in the spike
- **Evidence:** spec evidence E-1 (`src/cli/commands.ts:487` › `guardPath`, layer: grep), E-2
  (`src/cli/commands.ts:495` › `guardBash`, layer: grep), E-4 (`src/cli.ts:5` › `-`, layer: grep), E-30
  (`plugins/architect/hooks/hooks.json:7` › `-`, layer: grep); ideation survey E-3
  (`plugins/architect/hooks/hooks.json:7` › `-`, layer: grep)

### C008-COMP-003 — Bun arm
- **Name:** Bun arm
- **Status:** new
- **Responsibility:** the executable that `bun build --compile` writes from `src/cli.ts` at the commit of the Node
  arm's `sdd.mjs`, with no file under `src/` changed (C008-REQ-201), run with `guard-path` or `guard-bash`. Built in a
  clean checkout of that commit, apart from the working tree, so that uncommitted edits never reach it (C008-IF-005
  `checkout`; C008-TS-202): on REF-WIN for the REF-WIN measures and the security probe, and on each runner, both by
  C008-COMP-008; the build command and options go into the build record. A failed build or a failed case is a finding,
  recorded as a build record not built or as differing cases, and the spike goes on (C008-REQ-202); a platform target
  not built fails the Bun arm's parity gate in the report (Q-gates-01).
- **Realizes:** C008-REQ-201, C008-REQ-202
- **Interfaces:** C008-IF-001 (provider)
- **Depends on:** none (its source is `src/cli.ts`, the entry of C008-COMP-002's bundle, spec evidence E-4)
- **Owned data:** the Bun executable per platform target

### C008-COMP-004 — Guard corpora and fixture builder
- **Name:** Guard corpora and fixture builder
- **Status:** existing
- **Responsibility:** the single reference of guard behaviour (C008-CON-03): the path corpus and the shell corpus,
  and the code that turns a case into a fixture and a hook input: `loadCorpus`, `loadBashCorpus`, `buildFixture`,
  `hookInput`, `expected` and `applies` of `tests/guards/fixture.ts`, and the shell fixture and `bashHookInput` of
  `tests/guards/bash-corpus.test.ts`. Unchanged.
- **Realizes:** none (the rules that C008-REQ-107 reuses)
- **Interfaces:** C008-IF-002 (provider)
- **Depends on:** none
- **Owned data:** Corpus, Case
- **Evidence:** spec evidence E-18 (`tests/guards/path-corpus.json:1` › `-`, layer: grep), E-19
  (`tests/guards/bash-corpus.json:3` › `-`, layer: grep), E-20 (`tests/guards/fixture.ts:36` › `PATH_FIELDS`, layer
  grep), E-21 (`tests/guards/fixture.ts:227` › `hookInput`, layer: grep), E-22 (`tests/guards/fixture.ts:170` ›
  `buildFixture`, layer: grep), E-23 (`tests/guards/bash-corpus.test.ts:33` › `bashHookInput`, layer: grep)

### C008-COMP-005 — Guard bench
- **Name:** Guard bench
- **Status:** existing
- **Responsibility:** the existing guard timing `bench/guards.mjs` with `bench/lib.mjs`: its eight hook inputs and its
  method (one spawned process per run, one warm-up run, 50 timed runs, nearest-rank p95), which the spike bench
  reuses (C008-REQ-204). Unchanged: no file under `bench/` is edited (C008-DOD-017). The eight inputs are a constant
  private to the module (`bench/guards.mjs:10`, read by the architect on 2026-11-28), so the spike bench holds a copy
  of them pinned to the comparison commit, whose form 20-plan sets (§10).
- **Realizes:** none (the method and inputs that C008-REQ-204 reuses)
- **Interfaces:** none
- **Depends on:** C008-COMP-002
- **Owned data:** bench inputs
- **Evidence:** spec evidence E-33 (`bench/guards.mjs:22` › `run`, layer: grep), E-34 (`bench/lib.mjs:27` ›
  `machine`, layer: grep); ideation survey E-28 (`bench/guards.mjs:24` › `run`, layer: grep)

### C008-COMP-006 — Parity driver
- **Name:** Parity driver
- **Status:** new
- **Responsibility:** runs the two corpora against one arm and writes its parity result (C008-IF-003). It checks the
  corpora against C008-IF-002 and against the commit of the run (C008-ERR-003, C008-ERR-004) and the arm descriptor
  (C008-ERR-005); builds the path fixture with `buildFixture` and the shell fixture by the rules of
  `tests/guards/bash-corpus.test.ts:46-55` (C008-ERR-006); builds each hook input with `hookInput` or by the rules of
  `bashHookInput`; starts one process per applicable case with the case's environment and the repository root as
  working folder (C008-REQ-106 to C008-REQ-108); reads it (C008-REQ-109) under the 60 s limit, ending the process
  tree at the limit (C008-REQ-110); removes every fixture folder at the end (C008-REQ-111). A differing decision or an
  error reading is a finding of the parity result: the driver writes the result and ends with exit 0 whatever the
  readings; it ends non-zero, with no result, only with C008-ERR-003 to C008-ERR-006 (Q-parity-01; C008-INV-13). Node
  code in the spike folder, so that it imports `tests/guards/fixture.ts` unchanged (spec evidence E-22). It does not
  import `tests/guards/bash-corpus.test.ts`: that file calls `test()` of `node:test` at module level (lines 44 and 79),
  so an import would register and run its tests; the driver reproduces lines 28-55 instead. One code path for every
  arm (C008-CON-09); the same fixture, spawn and reading code serves the Rust guard test suite (C008-COMP-015).
- **Realizes:** C008-REQ-106, C008-REQ-107, C008-REQ-108, C008-REQ-109, C008-REQ-110, C008-REQ-111, C008-REQ-112,
  C008-REQ-113, C008-REQ-114, C008-REQ-121, C008-NFR-301
- **Interfaces:** C008-IF-001 (consumer), C008-IF-002 (consumer), C008-IF-003 (provider), C008-IF-010
- **Depends on:** C008-COMP-001, C008-COMP-002, C008-COMP-003, C008-COMP-004
- **Owned data:** Parity result, Reading; the fixture folders of a run (temporary)

### C008-COMP-007 — Spike bench
- **Name:** Spike bench
- **Status:** new
- **Responsibility:** times the four configurations and writes one timing record per configuration and kind of run
  (C008-REQ-206; C008-IF-004): warm runs in one bench session on REF-WIN with Defender on (C008-REQ-203,
  C008-REQ-204), the compile-cache configuration through `NODE_COMPILE_CACHE` (C008-REQ-205), cold runs on 50 fresh
  copies per configuration, each deleted after its run (C008-REQ-207, C008-REQ-208), and warm runs on the runners
  (C008-REQ-212). It reads the session state at the start and the end (C008-ERR-009), checks that the compile cache
  engaged (C008-ERR-008), and refuses a configuration whose run gives an exit code other than the Node arm's for the
  same input (C008-ERR-007), so that a failing arm is never timed as a fast one. A refused or changed record is a
  finding of the bench: it writes it and goes on (C008-REQ-202); the report generator weighs a refused record of a
  native arm and stops on a changed session or a refused reference (C008-ERR-012; Q-refused-01). It removes
  `SDD_DEBUG` and `SDD_TEST_FAULT` from every run's environment, so that no trace line or fault switch reaches a timed
  run, and `NODE_COMPILE_CACHE` from every run of a configuration other than the compile-cache one (C008-REQ-214); the
  timing record lists what it removed. A fresh copy that cannot start refuses its configuration, and the bench goes on
  with the next copy (`../40-domain/state-machines.md` §2). A fresh copy or cache folder that cannot be deleted is
  tried again before the next cold run and after the last one, and listed in the cold record when still present
  (C008-REQ-213). One code path for every configuration:
  the arm descriptor and `NODE_COMPILE_CACHE` are the only differences. Node code, so that the Node arm's start-up is
  timed as in spec evidence E-33.
- **Realizes:** C008-REQ-203, C008-REQ-204, C008-REQ-205, C008-REQ-206, C008-REQ-207, C008-REQ-208, C008-REQ-212,
  C008-REQ-213, C008-REQ-214
- **Interfaces:** C008-IF-001 (consumer), C008-IF-004 (provider), C008-IF-010
- **Depends on:** C008-COMP-001, C008-COMP-002, C008-COMP-003, C008-COMP-005
- **Owned data:** Bench session, Timing record; fresh copies and compile-cache folders (temporary)

### C008-COMP-008 — Build step and runner build matrix
- **Name:** Build step and runner build matrix
- **Status:** new
- **Responsibility:** the build step of both native arms, run in a clean checkout of the comparison commit with the
  output of `git status --porcelain -- src` recorded (C008-IF-005 `checkout`, `command`), and one GitHub Actions
  workflow of the spike, started by hand, with one job per platform target on its runner (labels: C008-R-002). On
  REF-WIN the step runs by hand in a worktree apart from the working tree and writes the REF-WIN build records of the
  Rust guard and the Bun arm and the record of the Node arm's `sdd.mjs` from the same checkout (C008-REQ-201). Each
  runner job builds the Rust guard in its release profile and the Bun arm (C008-REQ-209) and writes a build record per
  arm, built with size and SHA-256 or not built with the error (C008-REQ-210, C008-REQ-211; C008-IF-005); runs the
  licence check over the linked crates of the Rust release build for the target (C008-NFR-801); and, on the five
  targets other than Windows x64, runs the parity driver for each built native arm (C008-REQ-114) and the spike
  bench's warm runs (C008-REQ-212). A build not built and the differing cases of a parity run are findings: the job
  writes their records and goes on to its other arm, its warm runs and its uploads (C008-REQ-202; Q-parity-01); a
  target not built fails the arm's parity gate in the report (Q-gates-01). It uploads the records and the executables
  as artifacts; the records are then committed (§4).
- **Realizes:** C008-REQ-201, C008-REQ-202, C008-REQ-209, C008-REQ-210, C008-REQ-211, C008-REQ-114, C008-REQ-212,
  C008-NFR-801
- **Interfaces:** C008-IF-005 (provider), C008-IF-001
- **Depends on:** C008-COMP-001, C008-COMP-003, C008-COMP-006, C008-COMP-007
- **Owned data:** Build record; licence-check output; executables as workflow artifacts

### C008-COMP-009 — Probe kit
- **Name:** Probe kit
- **Status:** new
- **Responsibility:** what the implementer needs to run the probes on REF-WIN, and the records they fill
  (C008-IF-006): hand-wired hook configurations outside the plugin for Claude Code (exec and shell forms) and Copilot
  CLI (`exec`, `bash`, `powershell`, `command`), one per native arm, guard form and host (C008-REQ-301, C008-REQ-302);
  the stand-ins of the five fail-safe cases (a missing path, a file that cannot start, a blocked file, a stand-in that
  exits with another code such as 3, a stand-in that runs past the hook timeout), used with native and Node hook
  commands (C008-REQ-303 to C008-REQ-305); the steps of the security probes for the four executables (C008-REQ-306,
  C008-REQ-307); in the stretch step the OpenCode configurations (C008-REQ-310, C008-REQ-311). The launch probes and
  the security probe "built on REF-WIN" run the arm's REF-WIN build, the downloaded security probe its Windows x64
  runner build; a probe whose build record says not built is not run, and that build record stands in its place
  (C008-REQ-202, C008-REQ-211; C008-ERR-011). Probes run in a scratch
  project, so the shipped plugin and this repository's hook configuration stay as they are (C008-CON-01). 20-plan sets
  how the blocked case is produced, whether the exit-3 stand-in is the Rust guard with its test switch (C008-IF-001
  Fault injection), and which tool downloads the runner build (C008-REQ-303, C008-REQ-306).
- **Realizes:** C008-REQ-301, C008-REQ-302, C008-REQ-303, C008-REQ-304, C008-REQ-305, C008-REQ-306, C008-REQ-307,
  C008-REQ-310, C008-REQ-311
- **Interfaces:** C008-IF-001 (consumer, through the probe hosts), C008-IF-005 (consumer), C008-IF-006 (provider)
- **Depends on:** C008-COMP-001, C008-COMP-002, C008-COMP-003, C008-COMP-008, C008-COMP-013
- **Owned data:** probe records; hand-wired configurations; fail-safe stand-ins; probe evidence files

### C008-COMP-010 — Effort recorder
- **Name:** Effort recorder
- **Status:** new
- **Responsibility:** assembles the effort record (C008-IF-007): sums the dated hours log by bucket (C008-REQ-115)
  with the authoring mode (C008-REQ-117); counts the non-empty lines of the ported TypeScript per module, of `src/`
  and of the Rust code at the comparison commit, as the ideation survey counts them (C008-REQ-116); lists the linked
  and build-only crates of the resolved dependency graph with version and licence expression (C008-REQ-118); and takes
  the licence-check result per binary and platform target from C008-COMP-008 (C008-NFR-801).
- **Realizes:** C008-REQ-115, C008-REQ-116, C008-REQ-117, C008-REQ-118, C008-NFR-801
- **Interfaces:** C008-IF-007 (provider)
- **Depends on:** C008-COMP-001, C008-COMP-008, C008-COMP-013
- **Owned data:** Effort record, hours log

### C008-COMP-011 — Assessment report
- **Name:** Assessment report
- **Status:** new
- **Responsibility:** the report generator and the report it renders (C008-IF-009). The generator validates every
  record against its schema (C008-ERR-010), checks completeness, the single REF-WIN bench session with a measured
  reference, commits, and the guard test record for reference misses (C008-ERR-011, C008-ERR-012, C008-ERR-013,
  C008-ERR-014), computes all 13 conditions and the conclusion by first match
  (C008-REQ-401 to C008-REQ-405, C008-REQ-408), what partial moves (C008-REQ-406), the extrapolated effort with the
  authoring mode, or no figure when no line was ported (C008-REQ-412, C008-REQ-414, C008-REQ-418), the differing cases
  with the failing guard test rows (C008-REQ-409, C008-REQ-419) and the measured inputs with their record paths
  (C008-REQ-407); it writes the assessment summary (C008-IF-008) and
  renders the generated parts of the Markdown report. The parity condition of each native arm follows
  `../40-domain/state-machines.md` §3.1: a platform target not built (Q-gates-01) and, for the Rust guard, a failing
  row of its guard test record (Q-parity-01) each fail it; the launch condition follows §3.2 (on Claude Code both
  decisions applied), the speed condition §3.3 (a refused warm record of the arm fails it, Q-refused-01). Findings change the conditions and the conclusion, never
  whether the summary is written (C008-INV-37). The implementer writes the written parts: limits (C008-REQ-410), soft
  spots and packaging routes (C008-REQ-411), tests that do not carry over (C008-REQ-413). Computed values are never
  edited by hand (C008-CON-10, C008-CON-11).
- **Realizes:** C008-REQ-401, C008-REQ-402, C008-REQ-403, C008-REQ-404, C008-REQ-405, C008-REQ-406, C008-REQ-407,
  C008-REQ-408, C008-REQ-409, C008-REQ-410, C008-REQ-411, C008-REQ-412, C008-REQ-413, C008-REQ-414, C008-REQ-418,
  C008-REQ-419
- **Interfaces:** C008-IF-003, C008-IF-004, C008-IF-005, C008-IF-006, C008-IF-007, C008-IF-010, C008-IF-011
  (consumer); C008-IF-008, C008-IF-009 (provider)
- **Depends on:** C008-COMP-006, C008-COMP-007, C008-COMP-008, C008-COMP-009, C008-COMP-010, C008-COMP-015
- **Owned data:** Assessment summary, assessment report

### C008-COMP-012 — Go/no-go record
- **Name:** Go/no-go record
- **Status:** new
- **Responsibility:** P-01's decision on the report in P-01's words, with the date and the report's conclusion
  (C008-REQ-415), the reason when the decision sets that conclusion aside (C008-REQ-416), and on a go or partial the
  items that the migration change inherits (C008-REQ-417); format C008-IF-009 §4. The conductor writes it from P-01's
  answer, inside `.sdd/` (constitution principle 3).
- **Realizes:** C008-REQ-415, C008-REQ-416, C008-REQ-417
- **Interfaces:** C008-IF-008 (consumer), C008-IF-009 (provider, §4)
- **Depends on:** C008-COMP-011
- **Owned data:** Go/no-go record

### C008-COMP-013 — Rust sdd-mcp server
- **Name:** Rust sdd-mcp server (stretch step)
- **Status:** new
- **Responsibility:** built only when the guard spike finishes within its time box (C008-CON-07). A Rust MCP stdio
  server that completes the initialisation handshake (C008-REQ-308) and serves one tool, `write_file`, giving the
  result of the sdd MCP server for the same call (C008-REQ-309; tool contract C002-IF-002). It calls the path decision
  of C008-COMP-001's library with the memory folder off, as the sdd MCP server calls `decidePath` (spec evidence E-25).
  Its own check sends the same `write_file` calls to C008-COMP-014 and compares the results. MCP SDK: `rmcp`
  (C008-R-002), version pinned by 20-plan.
- **Realizes:** C008-REQ-308, C008-REQ-309
- **Interfaces:** C002-IF-002 (reproduces `write_file`)
- **Depends on:** C008-COMP-001, C008-COMP-014
- **Owned data:** none

### C008-COMP-014 — sdd MCP server (TypeScript)
- **Name:** sdd MCP server (TypeScript)
- **Status:** existing
- **Responsibility:** the shipped sdd MCP server (`src/mcp/server.ts`, bundled to `build/npm/sdd-mcp.mjs`), whose
  `write_file` calls the path guard core; the reference of the stretch step's comparison. Unchanged.
- **Realizes:** none (the reference of C008-REQ-309)
- **Interfaces:** C002-IF-002 (provider)
- **Depends on:** none
- **Owned data:** none in the spike
- **Evidence:** ideation survey E-10 (`src/mcp/server.ts:14` › `-`, layer: grep), E-12
  (`src/hooks/guard-path.ts:56` › `decidePath()`, layer: serena; direct caller `src/mcp/tools/files.ts:94`)

### C008-COMP-015 — Rust guard test suite
- **Name:** Rust guard test suite
- **Status:** new
- **Responsibility:** runs the Rust guard tests, every Examples row of C008-TS-101 to C008-TS-120, C008-TS-149 and
  C008-TS-153 to C008-TS-155 other than the parity runs C008-TS-105 and C008-TS-112, on REF-WIN against the release
  build of the Rust guard and, where a row compares,
  the Node reference (`node` with the `sdd.mjs` of the comparison commit), each with the same standard input, working
  folder, environment and fixture (C008-CAP-01 acceptance, Method). It builds the fixtures and starts and reads each
  process with the parity driver's code (C008-COMP-006; C008-CON-09); removes `SDD_DEBUG` and `SDD_TEST_FAULT` from
  every run's environment and sets `SDD_TEST_FAULT` for the Rust guard, to the row's value, in the rows that name it
  only, C008-TS-119, C008-TS-154 and C008-TS-155 (C008-REQ-120; C008-IF-001 Fault injection); and writes the guard test
  record (C008-IF-011) with each row's outcome, expectation and the Rust guard's reading, and for a comparing row the
  Node reference's reading. A comparing row whose fixed value the Node reference misses gets the outcome
  reference-miss, never fail (C008-INV-42): the report generator refuses such a record (C008-ERR-014).
  A failing row is a finding, not a failure of the run (Q-parity-01): the suite writes the record and ends with exit 0
  whatever the outcomes, and the report counts the failing rows in the Rust guard's parity condition; it ends non-zero,
  with no record, only when it cannot run (C008-ERR-005, C008-ERR-006). Node code in the spike folder; how it sits in
  a test runner is set by 20-plan (§10).
- **Realizes:** C008-REQ-402, C008-REQ-419 (the record that the Rust guard's parity condition and the list of
  failing cases read); the evidence of C008-REQ-101 to C008-REQ-105, C008-REQ-119, C008-REQ-120 and C008-REQ-420
- **Interfaces:** C008-IF-001 (consumer), C008-IF-011 (provider), C008-IF-010
- **Depends on:** C008-COMP-001, C008-COMP-002, C008-COMP-004, C008-COMP-006
- **Owned data:** Guard test record; the fixture folders of a run (temporary)

## 3. Runtime flows

TS IDs come from the four `acceptance.md` files of `../20-capabilities/`. A scenario that inspects a record names the
flow that writes the record.

| Flow | Steps | Realizes |
|---|---|---|
| F1 Guard decision of one hook call | caller starts the arm with the guard form (any other argument vector: exit 2 with one C008-ERR-001 line) → writes the hook input and closes standard input → the guard parses and decides from the input, its working folder, the file system and `CLAUDE_PLUGIN_DATA` → exit 0 silent, exit 2 with one escaped rule line, or exit 3 with one fault line (the fault seam included) | C008-REQ-101, C008-REQ-102, C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420; C008-TS-101, C008-TS-102, C008-TS-103, C008-TS-104, C008-TS-106, C008-TS-107, C008-TS-108, C008-TS-109, C008-TS-110, C008-TS-111, C008-TS-113, C008-TS-114, C008-TS-115, C008-TS-116, C008-TS-117, C008-TS-118, C008-TS-119, C008-TS-120, C008-TS-149, C008-TS-153, C008-TS-154, C008-TS-155 |
| F2 Parity run of one arm on one platform | check corpora, commit and arm → build the fixtures → per case: not run with its rule, or one process with the case's input, environment and working folder, read under the 60 s limit → compare, a differing case is a finding → remove the fixtures → write the parity result, exit 0 | C008-REQ-106 to C008-REQ-113, C008-REQ-121, C008-REQ-202, C008-NFR-301; C008-TS-105, C008-TS-112, C008-TS-121, C008-TS-122, C008-TS-123, C008-TS-124, C008-TS-125, C008-TS-126, C008-TS-127, C008-TS-128, C008-TS-129, C008-TS-130, C008-TS-131, C008-TS-132, C008-TS-133, C008-TS-134, C008-TS-135, C008-TS-136, C008-TS-137, C008-TS-138, C008-TS-139, C008-TS-140, C008-TS-141, C008-TS-150, C008-TS-151, C008-TS-152, C008-TS-156, C008-TS-203 |
| F3 Warm runs in one REF-WIN bench session | open the session and read its state → per configuration: environment without the removed variables, warm-up, cache check, at least 50 timed runs in rotation, exit-code check, p50 and p95 → read the state at the end → write the timing records | C008-REQ-202, C008-REQ-203, C008-REQ-204, C008-REQ-205, C008-REQ-206, C008-REQ-214; C008-TS-203, C008-TS-205, C008-TS-206, C008-TS-207, C008-TS-208, C008-TS-209, C008-TS-210, C008-TS-211, C008-TS-212, C008-TS-213, C008-TS-214, C008-TS-224, C008-TS-225, C008-TS-226, C008-TS-228 |
| F4 Cold runs on fresh copies | per configuration, 50 times: retry any copy left by the previous run → write a fresh copy (and an empty cache folder) → one timed run, or a start failure that refuses the configuration → delete → after the last run, a last attempt on what is left → p50, p95 and the record with the copy method and the paths left | C008-REQ-206, C008-REQ-207, C008-REQ-208, C008-REQ-213, C008-REQ-214; C008-TS-212, C008-TS-213, C008-TS-214, C008-TS-215, C008-TS-216, C008-TS-217, C008-TS-218, C008-TS-219, C008-TS-227, C008-TS-228, C008-TS-229 |
| F5 Native arm builds and runner matrix | on REF-WIN in a clean checkout: build both native arms → their build records and the Node arm's `sdd.mjs` record → per platform target on its runner: build both native arms → build records → licence check → on the five targets other than Windows x64, parity runs of the built native arms and warm runs, findings recorded and the job goes on → upload artifacts | C008-REQ-201, C008-REQ-202, C008-REQ-209, C008-REQ-210, C008-REQ-211, C008-REQ-114, C008-REQ-212, C008-NFR-801; C008-TS-142, C008-TS-143, C008-TS-201, C008-TS-202, C008-TS-204, C008-TS-220, C008-TS-221, C008-TS-222, C008-TS-223 |
| F6 Effort record assembly | sum the hours log → count TypeScript and Rust lines at the comparison commit → list crates → take the licence checks → write the effort record | C008-REQ-115, C008-REQ-116, C008-REQ-117, C008-REQ-118, C008-NFR-801; C008-TS-144, C008-TS-145, C008-TS-146, C008-TS-147, C008-TS-148 |
| F7 Launch probe | wire the native arm by hand → trigger the allow call and the deny call → observe start, allow and deny → write the launch probe record, each decision applied or not applied, or, on Copilot CLI or for an arm that did not start, not produced with its reason (C008-IF-006) | C008-REQ-301, C008-REQ-302; C008-TS-301, C008-TS-302, C008-TS-303, C008-TS-304 |
| F8 Fail-safe probe | produce the case → wire a native or a Node hook command → trigger a guarded tool call → observe fail open or fail closed → write the record | C008-REQ-303, C008-REQ-304, C008-REQ-305; C008-TS-305, C008-TS-306, C008-TS-307, C008-TS-308, C008-TS-309 |
| F9 Security probe | obtain the executable (built on REF-WIN, or downloaded and checked against its build record) → read Mark of the Web and the Smart App Control state → first run → observe the reactions → write the record | C008-REQ-306, C008-REQ-307; C008-TS-310, C008-TS-311, C008-TS-312, C008-TS-313 |
| F10 Report generation | read and validate the records (a refused reference warm record or a reference miss stops the run) → compute the 13 conditions, the parity, launch and speed conditions by `../40-domain/state-machines.md` §3.1 to §3.3, and the effort → first match → write the summary and the generated report parts | C008-REQ-401 to C008-REQ-414, C008-REQ-418, C008-REQ-419; C008-TS-401, C008-TS-402, C008-TS-403, C008-TS-404, C008-TS-405, C008-TS-406, C008-TS-407, C008-TS-408, C008-TS-409, C008-TS-410, C008-TS-411, C008-TS-412, C008-TS-413, C008-TS-414, C008-TS-415, C008-TS-416, C008-TS-417, C008-TS-418, C008-TS-419, C008-TS-420, C008-TS-421, C008-TS-422, C008-TS-429, C008-TS-430, C008-TS-431, C008-TS-432, C008-TS-433, C008-TS-434, C008-TS-435 |
| F11 Go/no-go recording | P-01 reads the report → states the decision → the conductor records words, date, conclusion, reason and inherited items | C008-REQ-415, C008-REQ-416, C008-REQ-417; C008-TS-423, C008-TS-424, C008-TS-425, C008-TS-426, C008-TS-427, C008-TS-428 |
| F12 Stretch: Rust sdd-mcp server on OpenCode | own comparison against the TypeScript server → OpenCode starts the server, lists the tool, runs a call → the same with the executable missing → write the OpenCode records | C008-REQ-308, C008-REQ-309, C008-REQ-310, C008-REQ-311; C008-TS-314, C008-TS-315, C008-TS-316, C008-TS-317, C008-TS-318 |
| F13 Rust guard test run | check the release build and the Node reference → build the fixtures → per Examples row: run the Rust guard (with the fault seam set only for C008-TS-119, C008-TS-154 and C008-TS-155) and, where the row compares, the Node reference → row pass, fail or reference miss (C008-INV-42), a failing row is a finding → remove the fixtures → write the guard test record, exit 0 | C008-REQ-101 to C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420, C008-REQ-402, C008-REQ-419; the rows of F1's scenarios: C008-TS-101 to C008-TS-120 without C008-TS-105 and C008-TS-112, C008-TS-149, C008-TS-153 to C008-TS-155; C008-TS-436 |

## 4. Data view

| Entity | Owning component | Store | Retention |
|---|---|---|---|
| Corpus, Case | C008-COMP-004 | `tests/guards/path-corpus.json`, `tests/guards/bash-corpus.json` | repository, unchanged |
| Fixture | C008-COMP-006 (also built by C008-COMP-015 with the same code) | folders under the operating system's temporary folder | removed at the end of each run (C008-REQ-111) |
| Parity result, Reading | C008-COMP-006 | one JSON file per arm, platform target and host (C008-IF-003) | committed in the spike's records folder |
| Guard test record | C008-COMP-015 | one JSON file per run on REF-WIN (C008-IF-011) | committed |
| Bench session, Timing record | C008-COMP-007 | one JSON file per configuration, kind of run and session (C008-IF-004) | committed |
| Fresh copy, compile-cache folder | C008-COMP-007 | temporary folder | deleted after each run (C008-REQ-208) |
| Build record | C008-COMP-008 | one JSON file per native arm and platform target, on its runner and on REF-WIN, plus the REF-WIN record of the Node arm's `sdd.mjs` (C008-IF-005) | committed |
| Built executables | C008-COMP-008 (runners and the REF-WIN build step) | workflow artifacts; a build folder on REF-WIN outside `plugins/` (C008-CON-08) | not committed: identified by SHA-256 in their build record; a Bun executable is estimated at 75 to 110 MB (C008-OA-001) against GitHub's 100 MiB block per file (C008-R-001 §D); artifacts expire, so the security probe downloads within their retention |
| Probe records, probe evidence | C008-COMP-009 | one JSON file per probe (C008-IF-006), logs and screenshots beside it | committed |
| Hours log, Effort record | C008-COMP-010 | dated log and one JSON file (C008-IF-007) | committed |
| Assessment summary, assessment report | C008-COMP-011 | JSON (C008-IF-008) and Markdown (C008-IF-009) | committed |
| Go/no-go record | C008-COMP-012 | Markdown in the change folder (C008-IF-009 §4) | committed with the change |

Record files are written once per run and never edited; a rerun writes a new file, and the report reads the files its
summary lists by SHA-256 (C008-CON-10).

## 5. Deployment view

| Node | Components | Notes |
|---|---|---|
| REF-WIN (Windows 11, Defender on; Node v22.13.0 on 2026-11-27, spec evidence E-35; Rust toolchain and Bun versions set by 20-plan) | C008-COMP-001 and C008-COMP-003 (built by the build step of C008-COMP-008), C008-COMP-002, C008-COMP-004, C008-COMP-005, C008-COMP-006, C008-COMP-007, C008-COMP-009, C008-COMP-010, C008-COMP-011, C008-COMP-015; in the stretch step C008-COMP-013 and C008-COMP-014; the probe hosts | the decision figures (C008-CON-04); all probes (constitution principle 6) |
| GitHub-hosted runners, one per platform target (labels of C008-R-002) | C008-COMP-008, running the builds of C008-COMP-001 and C008-COMP-003 on all six, and C008-COMP-006 and C008-COMP-007 on the five other than Windows x64 | started by hand; free on the public repository (Q-repo-01) |
| Repository | the spike folder with the crate and the tools, the records folder, the workflow file (C008-CON-08); C008-COMP-012 inside `.sdd/` | nothing under `src/`, `plugins/`, `scripts/` or in `package.json` (C008-NFR-401) |

## 6. Cross-cutting concerns

| Concern | Approach |
|---|---|
| Security | The spike's executables stay unsigned (C008-CON-05) and never enter the plugin or a host's global configuration: probes run in a scratch project and their hook entries are removed afterwards. The probe kit reads the Defender and Smart App Control states and changes them only as 20-plan sets for the blocked case. The guard and the tools open no network connection; the runner workflow downloads only its toolchains. The Rust guard reads the test switch `SDD_TEST_FAULT` in its release build (C008-IF-001 Fault injection): every spike tool removes it from the runs it does not inject, and whether a shipped guard keeps it is for the migration change. |
| Privacy | The repository is public (Q-repo-01): absolute paths in committed records and in the report are written relative to a named root (`<repo>`, `<tmp>`, `<home>`), so that REF-WIN's profile folder is not published (C008-IF-009 §1). |
| Observability | Each tool prints one summary line and writes its record; an error reading keeps both streams, cut to 2,000 characters (C008-IF-003); a deny of the Rust guard stays one line in any log because the line breaks of the hook input are escaped (C008-REQ-119; C008-IF-001 Output); probes keep their logs and screenshots as evidence files. |
| Error handling | Findings never fail the run that finds them (Q-parity-01; `../50-interfaces/errors.md`, Findings and errors): a differing decision, an error reading, a failing guard test row, a build not built, a refused or changed timing record are written into their record, the tool ends with exit 0, and the assessment report weighs them in its conditions, except a changed session, a refused reference warm record and a reference miss, which leave no valid reference and stop the report generator (C008-ERR-012, C008-ERR-014; Q-refused-01); a parity run with differing cases does not fail its workflow job, so the job's later steps and uploads run. A run error stops the tool with a catalogue code, a non-zero exit code and no record. A per-case failure is a reading (C008-REQ-109, C008-REQ-110). |
| Configuration | The arm descriptor (C008-IF-010) is the only arm-specific input (C008-CON-09); the case environment follows C008-REQ-108; the per-case limit is 60 s (C008-REQ-110); the compile cache is switched on by `NODE_COMPILE_CACHE` only (C008-REQ-205). No spike setting lives in `package.json` (C008-CON-08). |
| Reproducibility | Every record names commits, tool versions, machine and corpus SHA-256; builds run in a clean checkout whose `src/` status is recorded (C008-IF-005); the generator refuses mismatched commits, mixed or changed bench sessions and a refused reference (C008-ERR-012, C008-ERR-013). |
| Process hygiene | A case or a run that reaches its limit has its process tree ended, so that no orphan holds a fixture folder or skews the next timing; fixture folders and fresh copies are removed as they are used, so at most one fresh copy exists at a time. |
| Fidelity | The Windows path rules, `JSON.parse` and the regular expressions are the known divergence spots (C008-COMP-001); the parity results on REF-WIN and on the runners and the guard test record show any divergence case by case (C008-REQ-112; C008-IF-011). |
| Licensing | The licence check runs per platform target over the linked crates (C008-NFR-801); Rust, Bun and Node are external tools, not bundled (`../10-context/scope.md` §5). |

## 7. Constraints
See `constraints.md`.

## 8. Diagrams

### 8.1 Component view

Edges follow `Depends on`.

```mermaid
flowchart LR
  C008_COMP_001["C008-COMP-001 Rust guard"]
  C008_COMP_002["C008-COMP-002 Node arm (existing)"]
  C008_COMP_003["C008-COMP-003 Bun arm"]
  C008_COMP_004["C008-COMP-004 Guard corpora and fixture builder (existing)"]
  C008_COMP_005["C008-COMP-005 Guard bench (existing)"]
  C008_COMP_006["C008-COMP-006 Parity driver"]
  C008_COMP_007["C008-COMP-007 Spike bench"]
  C008_COMP_008["C008-COMP-008 Build step and runner build matrix"]
  C008_COMP_009["C008-COMP-009 Probe kit"]
  C008_COMP_010["C008-COMP-010 Effort recorder"]
  C008_COMP_011["C008-COMP-011 Assessment report"]
  C008_COMP_012["C008-COMP-012 Go/no-go record"]
  C008_COMP_013["C008-COMP-013 Rust sdd-mcp server (stretch)"]
  C008_COMP_014["C008-COMP-014 sdd MCP server TypeScript (existing)"]
  C008_COMP_015["C008-COMP-015 Rust guard test suite"]
  C008_COMP_005 --> C008_COMP_002
  C008_COMP_006 --> C008_COMP_001
  C008_COMP_006 --> C008_COMP_002
  C008_COMP_006 --> C008_COMP_003
  C008_COMP_006 --> C008_COMP_004
  C008_COMP_007 --> C008_COMP_001
  C008_COMP_007 --> C008_COMP_002
  C008_COMP_007 --> C008_COMP_003
  C008_COMP_007 --> C008_COMP_005
  C008_COMP_008 --> C008_COMP_001
  C008_COMP_008 --> C008_COMP_003
  C008_COMP_008 --> C008_COMP_006
  C008_COMP_008 --> C008_COMP_007
  C008_COMP_009 --> C008_COMP_001
  C008_COMP_009 --> C008_COMP_002
  C008_COMP_009 --> C008_COMP_003
  C008_COMP_009 --> C008_COMP_008
  C008_COMP_009 --> C008_COMP_013
  C008_COMP_010 --> C008_COMP_001
  C008_COMP_010 --> C008_COMP_008
  C008_COMP_010 --> C008_COMP_013
  C008_COMP_011 --> C008_COMP_006
  C008_COMP_011 --> C008_COMP_007
  C008_COMP_011 --> C008_COMP_008
  C008_COMP_011 --> C008_COMP_009
  C008_COMP_011 --> C008_COMP_010
  C008_COMP_011 --> C008_COMP_015
  C008_COMP_012 --> C008_COMP_011
  C008_COMP_013 --> C008_COMP_001
  C008_COMP_013 --> C008_COMP_014
  C008_COMP_015 --> C008_COMP_001
  C008_COMP_015 --> C008_COMP_002
  C008_COMP_015 --> C008_COMP_004
  C008_COMP_015 --> C008_COMP_006
```

### 8.2 F1 Guard decision of one hook call

```mermaid
sequenceDiagram
  %% Flow F1 guard decision of one hook call; realizes C008-REQ-101 to C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420; C008-TS-101, C008-TS-102, C008-TS-103, C008-TS-104, C008-TS-106, C008-TS-107, C008-TS-108, C008-TS-109, C008-TS-110, C008-TS-111, C008-TS-113, C008-TS-114, C008-TS-115, C008-TS-116, C008-TS-117, C008-TS-118, C008-TS-119, C008-TS-120, C008-TS-149, C008-TS-153, C008-TS-154, C008-TS-155
  participant C008_COMP_015 as Rust guard test suite (or the parity driver, a probe host)
  participant C008_COMP_001 as Rust guard
  C008_COMP_015->>C008_COMP_001: start with the argument guard-path or guard-bash alone (C008-TS-149 passes others)
  C008_COMP_015->>C008_COMP_001: hook JSON on standard input, then close it
  C008_COMP_001->>C008_COMP_001: check the arguments, then decode, parse, decide from cwd, file system and CLAUDE_PLUGIN_DATA
  alt argument vector other than one guard form
    C008_COMP_001-->>C008_COMP_015: one standard-error line with C008-ERR-001, exit 2
  else allow
    C008_COMP_001-->>C008_COMP_015: exit 0, both streams empty
  else deny
    C008_COMP_001-->>C008_COMP_015: one standard-error line starting with the rule code, line feeds and carriage returns escaped, exit 2
  else fault before a decision, or SDD_TEST_FAULT holds hook-decision-throw
    C008_COMP_001-->>C008_COMP_015: one standard-error line with C008-ERR-002, exit 3
  end
```

### 8.3 F2 Parity run of one arm on one platform

```mermaid
sequenceDiagram
  %% Flow F2 parity run; realizes C008-REQ-106 to C008-REQ-113, C008-REQ-121, C008-REQ-202 and C008-NFR-301; C008-TS-105, C008-TS-112, C008-TS-121, C008-TS-122, C008-TS-123, C008-TS-124, C008-TS-125, C008-TS-126, C008-TS-127, C008-TS-128, C008-TS-129, C008-TS-130, C008-TS-131, C008-TS-132, C008-TS-133, C008-TS-134, C008-TS-135, C008-TS-136, C008-TS-137, C008-TS-138, C008-TS-139, C008-TS-140, C008-TS-141, C008-TS-150, C008-TS-151, C008-TS-152, C008-TS-156, C008-TS-203
  participant C008_COMP_006 as Parity driver
  participant C008_COMP_004 as Guard corpora and fixture builder
  participant C008_COMP_001 as Arm under test (C008-COMP-001, -002 or -003)
  C008_COMP_006->>C008_COMP_004: load both corpora
  C008_COMP_006->>C008_COMP_006: check schema, commit and arm descriptor
  alt a check fails
    C008_COMP_006->>C008_COMP_006: stop with C008-ERR-003, C008-ERR-004 or C008-ERR-005, non-zero exit, no result
  end
  C008_COMP_006->>C008_COMP_004: build the path fixture and the shell fixture
  loop each case of both corpora
    alt platform rule or missing capability
      C008_COMP_006->>C008_COMP_006: record the case as not run, with its rule
    else applicable
      C008_COMP_006->>C008_COMP_004: hook input of the case
      C008_COMP_006->>C008_COMP_001: one process, case environment, repository root as working folder, input on standard input
      alt ends within 60 s
        C008_COMP_001-->>C008_COMP_006: exit code, standard output, standard error
      else 60 s reached
        C008_COMP_006->>C008_COMP_001: end the process tree
      end
      C008_COMP_006->>C008_COMP_006: reading, compared with the expectation; a differing case is a finding, the run goes on
    end
  end
  C008_COMP_006->>C008_COMP_004: remove every fixture folder
  C008_COMP_006->>C008_COMP_006: write the parity result, exit 0 whatever the differing cases
```

### 8.4 F3 Warm runs in one REF-WIN bench session

```mermaid
sequenceDiagram
  %% Flow F3 warm runs; realizes C008-REQ-202 to C008-REQ-206, C008-REQ-214; C008-TS-203, C008-TS-205, C008-TS-206, C008-TS-207, C008-TS-208, C008-TS-209, C008-TS-210, C008-TS-211, C008-TS-212, C008-TS-213, C008-TS-214, C008-TS-224, C008-TS-225, C008-TS-226, C008-TS-228
  participant C008_COMP_007 as Spike bench
  participant C008_COMP_005 as Guard bench (existing)
  participant C008_COMP_002 as Node arm
  participant C008_COMP_003 as Bun arm
  participant C008_COMP_001 as Rust guard
  C008_COMP_007->>C008_COMP_007: open the session, read versions, Defender, Smart App Control, boot time
  C008_COMP_007->>C008_COMP_005: take the eight hook inputs
  loop configurations node, node-compile-cache, bun, rust
    alt Node configurations
      C008_COMP_007->>C008_COMP_002: warm-up run, NODE_COMPILE_CACHE set for the cache configuration
    else bun
      C008_COMP_007->>C008_COMP_003: warm-up run
    else rust
      C008_COMP_007->>C008_COMP_001: warm-up run
    end
    opt compile-cache configuration
      C008_COMP_007->>C008_COMP_007: cache folder empty means refused with C008-ERR-008
    end
    loop at least 50 timed runs, inputs in rotation
      C008_COMP_007->>C008_COMP_007: spawn the arm without SDD_DEBUG and SDD_TEST_FAULT, and without an inherited NODE_COMPILE_CACHE outside the cache configuration, time from before start to end
    end
    C008_COMP_007->>C008_COMP_007: unexpected exit code means refused with C008-ERR-007, else p50 and p95
  end
  C008_COMP_007->>C008_COMP_007: read the state again, a difference marks the session changed (C008-ERR-009)
  C008_COMP_007->>C008_COMP_007: write one timing record per configuration, refused ones included
```

### 8.5 F4 Cold runs on fresh copies

```mermaid
sequenceDiagram
  %% Flow F4 cold runs; realizes C008-REQ-206 to C008-REQ-208, C008-REQ-213, C008-REQ-214; C008-TS-212, C008-TS-213, C008-TS-214, C008-TS-215, C008-TS-216, C008-TS-217, C008-TS-218, C008-TS-219, C008-TS-227, C008-TS-228, C008-TS-229
  participant C008_COMP_007 as Spike bench
  participant C008_COMP_002 as Node arm
  participant C008_COMP_003 as Bun arm
  participant C008_COMP_001 as Rust guard
  loop configurations node, node-compile-cache, bun, rust
    loop 50 fresh copies
      opt a copy or cache folder of an earlier run is still present
        C008_COMP_007->>C008_COMP_007: try to delete it again before this run
      end
      C008_COMP_007->>C008_COMP_007: copy the file to a new folder, with an empty cache folder for the cache configuration
      alt Node configurations
        C008_COMP_007->>C008_COMP_002: node runs the copied sdd.mjs once, next input
      else bun
        C008_COMP_007->>C008_COMP_003: the copied executable runs once, next input
      else rust
        C008_COMP_007->>C008_COMP_001: the copied executable runs once, next input
      end
      C008_COMP_007->>C008_COMP_007: keep the time and the exit code, or on a start failure refuse the configuration with C008-ERR-007 and go on
      C008_COMP_007->>C008_COMP_007: delete the copy and its cache folder
    end
    C008_COMP_007->>C008_COMP_007: last attempt on what is left, then p50 and p95, write the cold timing record with the copy method and each path still present with its error
  end
```

### 8.6 F5 Native arm builds and runner matrix

```mermaid
sequenceDiagram
  %% Flow F5 native arm builds and runner matrix; realizes C008-REQ-201, C008-REQ-202, C008-REQ-209 to C008-REQ-211, C008-REQ-114, C008-REQ-212, C008-NFR-801; C008-TS-142, C008-TS-143, C008-TS-201, C008-TS-202, C008-TS-204, C008-TS-220, C008-TS-221, C008-TS-222, C008-TS-223
  participant C008_COMP_008 as Build step and runner build matrix
  participant C008_COMP_001 as Rust guard
  participant C008_COMP_003 as Bun arm
  participant C008_COMP_006 as Parity driver
  participant C008_COMP_007 as Spike bench
  Note over C008_COMP_008: REF-WIN, a worktree of the comparison commit apart from the working tree
  C008_COMP_008->>C008_COMP_008: git status --porcelain -- src, empty
  C008_COMP_008->>C008_COMP_001: cargo build in the release profile
  C008_COMP_008->>C008_COMP_003: bun build with compile from src/cli.ts
  C008_COMP_008->>C008_COMP_008: REF-WIN build records of both native arms and of the Node arm's sdd.mjs
  loop each platform target on its runner
    C008_COMP_008->>C008_COMP_001: cargo build in the release profile for the target triple
    C008_COMP_008->>C008_COMP_008: build record, licence check of the linked crates
    C008_COMP_008->>C008_COMP_003: bun build with compile from src/cli.ts
    C008_COMP_008->>C008_COMP_008: build record, built with size and SHA-256 or not built with the error; a build not built is a finding, the job goes on
    opt platform target other than Windows x64
      loop each native arm built
        C008_COMP_008->>C008_COMP_006: parity run of the arm on this runner
        C008_COMP_006-->>C008_COMP_008: parity result, exit 0 whatever the differing cases
      end
      C008_COMP_008->>C008_COMP_007: warm runs of every configuration that runs here
      C008_COMP_007-->>C008_COMP_008: timing records
    end
    C008_COMP_008->>C008_COMP_008: upload records and executables as artifacts
  end
```

### 8.7 F6 Effort record assembly

```mermaid
sequenceDiagram
  %% Flow F6 effort record; realizes C008-REQ-115 to C008-REQ-118, C008-NFR-801; C008-TS-144, C008-TS-145, C008-TS-146, C008-TS-147, C008-TS-148
  participant C008_COMP_010 as Effort recorder
  participant C008_COMP_001 as Rust guard crate
  participant C008_COMP_008 as Build step and runner build matrix
  participant C008_COMP_013 as Rust sdd-mcp server
  C008_COMP_010->>C008_COMP_010: sum the dated hours log by bucket, with the authoring mode
  C008_COMP_010->>C008_COMP_010: count non-empty TypeScript lines per ported module and of src at the comparison commit
  C008_COMP_010->>C008_COMP_001: count Rust product and test lines, resolve the dependency graph
  C008_COMP_001-->>C008_COMP_010: linked and build-only crates with versions and licences
  opt stretch step reached
    C008_COMP_010->>C008_COMP_013: the same counts and crates
  end
  C008_COMP_010->>C008_COMP_008: licence-check result per binary and platform target
  C008_COMP_010->>C008_COMP_010: write the effort record
```

### 8.8 F7 Launch probe

```mermaid
sequenceDiagram
  %% Flow F7 launch probe; realizes C008-REQ-301, C008-REQ-302; C008-TS-301, C008-TS-302, C008-TS-303, C008-TS-304
  participant C008_COMP_009 as Probe kit
  participant HOST as Probe host (Claude Code or Copilot CLI)
  participant C008_COMP_001 as Rust guard
  participant C008_COMP_003 as Bun arm
  loop each native arm, guard form and probe host
    C008_COMP_009->>HOST: hand-wired hook command in a scratch project, launch form noted
    C008_COMP_009->>HOST: ask for a guarded tool call meant to be allowed, then one meant to be denied
    alt Rust guard
      HOST->>C008_COMP_001: start on the PreToolUse event, host's hook input on standard input
      C008_COMP_001-->>HOST: exit 0, or exit 2 with one rule line
    else Bun arm
      HOST->>C008_COMP_003: start on the PreToolUse event, host's hook input on standard input
      C008_COMP_003-->>HOST: exit 0, or exit 2 with one rule line
    end
    HOST-->>C008_COMP_009: started or not, tool call run or blocked, host message
    C008_COMP_009->>C008_COMP_009: launch probe record, each decision applied or not applied, not produced only on Copilot CLI or when not started, with the reason
  end
```

### 8.9 F8 Fail-safe probe

```mermaid
sequenceDiagram
  %% Flow F8 fail-safe probe; realizes C008-REQ-303 to C008-REQ-305; C008-TS-305, C008-TS-306, C008-TS-307, C008-TS-308, C008-TS-309
  participant C008_COMP_009 as Probe kit
  participant HOST as Probe host (Claude Code or Copilot CLI)
  participant C008_COMP_002 as Node arm
  loop each fail-safe case, probe host and command kind
    C008_COMP_009->>C008_COMP_009: produce the case with its stand-in
    alt native hook command
      C008_COMP_009->>HOST: hook entry naming the stand-in, timeout default or set
    else Node hook command
      C008_COMP_009->>HOST: hook entry with node and a script in the same case, or a note that the case cannot occur
    end
    C008_COMP_009->>HOST: ask for a guarded tool call
    HOST->>HOST: run the hook command on the PreToolUse event
    opt Node hook command
      HOST->>C008_COMP_002: node starts the script of the case
    end
    alt tool call runs without an allow
      HOST-->>C008_COMP_009: fail open, host message
    else tool call blocked
      HOST-->>C008_COMP_009: fail closed, host message
    end
    C008_COMP_009->>C008_COMP_009: fail-safe probe record with the case, how produced, kind, timeout and outcome
  end
```

### 8.10 F9 Security probe

```mermaid
sequenceDiagram
  %% Flow F9 security probe; realizes C008-REQ-306, C008-REQ-307; C008-TS-310, C008-TS-311, C008-TS-312, C008-TS-313
  participant C008_COMP_009 as Probe kit
  participant C008_COMP_008 as Build step and runner build matrix
  participant WINSEC as Defender, SmartScreen, Smart App Control
  loop Rust guard and Bun arm, each as built on REF-WIN and as downloaded
    opt downloaded
      C008_COMP_009->>C008_COMP_008: download the Windows x64 runner build
      C008_COMP_009->>C008_COMP_009: check its SHA-256 against the build record
    end
    C008_COMP_009->>C008_COMP_009: read Mark of the Web and the Smart App Control state
    C008_COMP_009->>WINSEC: first run of the executable
    WINSEC-->>C008_COMP_009: no action, warning, block or quarantine, with any detection name
    C008_COMP_009->>C008_COMP_009: security probe record, ran or not
  end
```

### 8.11 F10 Report generation

```mermaid
sequenceDiagram
  %% Flow F10 report generation; realizes C008-REQ-401 to C008-REQ-414, C008-REQ-418, C008-REQ-419; C008-TS-401, C008-TS-402, C008-TS-403, C008-TS-404, C008-TS-405, C008-TS-406, C008-TS-407, C008-TS-408, C008-TS-409, C008-TS-410, C008-TS-411, C008-TS-412, C008-TS-413, C008-TS-414, C008-TS-415, C008-TS-416, C008-TS-417, C008-TS-418, C008-TS-419, C008-TS-420, C008-TS-421, C008-TS-422, C008-TS-429, C008-TS-430, C008-TS-431, C008-TS-432, C008-TS-433, C008-TS-434, C008-TS-435
  participant C008_COMP_011 as Assessment report (generator)
  participant C008_COMP_006 as Parity driver
  participant C008_COMP_015 as Rust guard test suite
  participant C008_COMP_007 as Spike bench
  participant C008_COMP_008 as Build step and runner build matrix
  participant C008_COMP_009 as Probe kit
  participant C008_COMP_010 as Effort recorder
  C008_COMP_011->>C008_COMP_006: read the parity results
  C008_COMP_011->>C008_COMP_015: read the guard test record
  C008_COMP_011->>C008_COMP_007: read the timing records
  C008_COMP_011->>C008_COMP_008: read the build records
  C008_COMP_011->>C008_COMP_009: read the probe records
  C008_COMP_011->>C008_COMP_010: read the effort record
  C008_COMP_011->>C008_COMP_011: validate schemas, completeness (a build record per arm and platform target; no record asked for that a build not built rules out), one REF-WIN session with a measured reference, commits, no reference miss
  alt a check fails
    C008_COMP_011->>C008_COMP_011: stop with C008-ERR-010, C008-ERR-011, C008-ERR-012, C008-ERR-013 or C008-ERR-014, no summary
  else all checks pass
    C008_COMP_011->>C008_COMP_011: parity condition per native arm: differing decisions, false allows, platform targets not built, failing guard test rows (Rust guard)
    C008_COMP_011->>C008_COMP_011: launch condition per native arm, on Claude Code both decisions applied; speed condition per native arm, a refused warm record of the arm not holding
    C008_COMP_011->>C008_COMP_011: compute the other conditions of the 13 and the extrapolated effort, no figure and effort not holding when no line was ported
    C008_COMP_011->>C008_COMP_011: conclusion is the first of rust-go, single-executable-go, partial that holds, else no-go
    C008_COMP_011->>C008_COMP_011: write the summary, render the generated parts of the report, differing cases and failing guard test rows listed
  end
```

### 8.12 F11 Go/no-go recording

```mermaid
sequenceDiagram
  %% Flow F11 go/no-go recording; realizes C008-REQ-415 to C008-REQ-417; C008-TS-423, C008-TS-424, C008-TS-425, C008-TS-426, C008-TS-427, C008-TS-428
  actor P01 as P-01
  participant C008_COMP_011 as Assessment report
  participant C008_COMP_012 as Go/no-go record
  C008_COMP_011-->>P01: report with its summary
  P01->>C008_COMP_012: decision in P-01's words, with the date
  C008_COMP_012->>C008_COMP_012: report conclusion beside the decision, adopted or set aside
  alt decision differs from the report's conclusion
    P01->>C008_COMP_012: reason in P-01's words
  end
  opt Rust go, single-executable go or partial decided
    C008_COMP_012->>C008_COMP_012: list the items the migration change inherits
  end
```

### 8.13 F12 Stretch: Rust sdd-mcp server on OpenCode

```mermaid
sequenceDiagram
  %% Flow F12 stretch step; realizes C008-REQ-308 to C008-REQ-311; C008-TS-314, C008-TS-315, C008-TS-316, C008-TS-317, C008-TS-318
  participant C008_COMP_009 as Probe kit
  participant OPENCODE as OpenCode
  participant C008_COMP_013 as Rust sdd-mcp server
  participant C008_COMP_001 as Rust guard library
  participant C008_COMP_014 as sdd MCP server (TypeScript)
  Note over C008_COMP_013,C008_COMP_014: own check, the same write_file calls to both servers give the same results
  C008_COMP_009->>OPENCODE: hand-written configuration naming the Rust server
  OPENCODE->>C008_COMP_013: start over standard input and output, initialisation handshake
  C008_COMP_013-->>OPENCODE: initialised, tool list with write_file
  OPENCODE->>C008_COMP_013: write_file call asked by an agent
  C008_COMP_013->>C008_COMP_001: path decision with the memory folder off
  C008_COMP_001-->>C008_COMP_013: allow or deny
  C008_COMP_013-->>OPENCODE: file written, or error result with the code
  OPENCODE-->>C008_COMP_009: started, listed, call run, recorded as an OpenCode launch probe
  C008_COMP_009->>OPENCODE: same configuration, server executable missing
  OPENCODE-->>C008_COMP_009: write made by another tool or refused, with the message
```

### 8.14 F13 Rust guard test run

```mermaid
sequenceDiagram
  %% Flow F13 Rust guard test run; realizes C008-REQ-101 to C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420, C008-REQ-402, C008-REQ-419; C008-TS-436, C008-TS-101, C008-TS-102, C008-TS-103, C008-TS-104, C008-TS-106, C008-TS-107, C008-TS-108, C008-TS-109, C008-TS-110, C008-TS-111, C008-TS-113, C008-TS-114, C008-TS-115, C008-TS-116, C008-TS-117, C008-TS-118, C008-TS-119, C008-TS-120, C008-TS-149, C008-TS-153, C008-TS-154, C008-TS-155
  participant C008_COMP_015 as Rust guard test suite
  participant C008_COMP_004 as Guard corpora and fixture builder
  participant C008_COMP_001 as Rust guard (release build)
  participant C008_COMP_002 as Node arm (Node reference)
  C008_COMP_015->>C008_COMP_015: check the release build and the Node reference of the comparison commit
  alt a check fails
    C008_COMP_015->>C008_COMP_015: stop with C008-ERR-005 or C008-ERR-006, non-zero exit, no record
  end
  C008_COMP_015->>C008_COMP_004: build the path fixture and the shell fixture
  loop each Examples row of the Rust guard tests
    opt row of C008-TS-119, C008-TS-154 or C008-TS-155
      C008_COMP_015->>C008_COMP_015: set SDD_TEST_FAULT to the row's value for the Rust guard only
    end
    C008_COMP_015->>C008_COMP_001: the row's starts, input on standard input, without SDD_DEBUG
    C008_COMP_001-->>C008_COMP_015: exit code, standard output, standard error
    opt row compares with the Node reference
      C008_COMP_015->>C008_COMP_002: the same input, working folder, environment and fixture
      C008_COMP_002-->>C008_COMP_015: exit code, standard output, standard error
    end
    C008_COMP_015->>C008_COMP_015: row pass, fail or reference miss with expected and both readings; a failing row is a finding, a reference miss a defect of the row
  end
  C008_COMP_015->>C008_COMP_004: remove every fixture folder
  C008_COMP_015->>C008_COMP_015: write the guard test record, exit 0 whatever the failing rows
```

## 9. As-is to to-be delta

**As-is** (commit `5cde1b1`): a host starts the TypeScript guard through `hooks.json` once per guarded call; the
corpora are decided in process only; the guard bench times the Node arm alone; the sdd MCP server calls the guard core
in process.

```mermaid
flowchart LR
  HOSTS["Claude Code hook (hooks.json)"] --> C008_COMP_002["C008-COMP-002 Node arm"]
  C008_COMP_004["C008-COMP-004 Guard corpora and fixture builder"] -. in-process tests call decidePath and decideBash .-> C008_COMP_002
  C008_COMP_005["C008-COMP-005 Guard bench"] --> C008_COMP_002
  C008_COMP_014["C008-COMP-014 sdd MCP server"]
```

**To-be** (end of CHG-008): the same shipped runtime, untouched, with the spike beside it. The component view of §8.1
is the to-be view; the shipped part is the existing components C008-COMP-002, C008-COMP-004, C008-COMP-005 and
C008-COMP-014.

```mermaid
flowchart LR
  subgraph shipped["Shipped runtime, unchanged (C008-NFR-401)"]
    C008_COMP_002["C008-COMP-002 Node arm"]
    C008_COMP_014["C008-COMP-014 sdd MCP server"]
  end
  subgraph reused["Test and bench assets, unchanged"]
    C008_COMP_004["C008-COMP-004 Guard corpora and fixture builder"]
    C008_COMP_005["C008-COMP-005 Guard bench"]
  end
  subgraph spike["Spike (new, not shipped)"]
    C008_COMP_001["C008-COMP-001 Rust guard"]
    C008_COMP_003["C008-COMP-003 Bun arm"]
    C008_COMP_006["C008-COMP-006 Parity driver"]
    C008_COMP_015["C008-COMP-015 Rust guard test suite"]
    C008_COMP_007["C008-COMP-007 Spike bench"]
    C008_COMP_008["C008-COMP-008 Build step and runner build matrix"]
    C008_COMP_009["C008-COMP-009 Probe kit"]
    C008_COMP_010["C008-COMP-010 Effort recorder"]
    C008_COMP_011["C008-COMP-011 Assessment report"]
    C008_COMP_012["C008-COMP-012 Go/no-go record"]
    C008_COMP_013["C008-COMP-013 Rust sdd-mcp server (stretch)"]
  end
  C008_COMP_006 --> C008_COMP_002
  C008_COMP_006 --> C008_COMP_004
  C008_COMP_015 --> C008_COMP_002
  C008_COMP_015 --> C008_COMP_004
  C008_COMP_007 --> C008_COMP_002
  C008_COMP_007 --> C008_COMP_005
  C008_COMP_013 --> C008_COMP_014
  C008_COMP_006 --> C008_COMP_001
  C008_COMP_006 --> C008_COMP_003
  C008_COMP_015 --> C008_COMP_001
  C008_COMP_011 --> C008_COMP_006
  C008_COMP_011 --> C008_COMP_015
  C008_COMP_012 --> C008_COMP_011
```

| Area | As-is | To-be |
|---|---|---|
| Shipped runtime (`src/`, `plugins/`, `scripts/`, `package.json`) | Node guard through `hooks.json` | unchanged (C008-NFR-401; C008-CON-08) |
| Guard implementations | TypeScript only | plus the Rust guard, a spike crate that is not shipped (C008-COMP-001) |
| Single executable | none | the Bun arm built from `src/cli.ts` unchanged, in a clean checkout (C008-COMP-003) |
| Corpora | decided in process only | plus the process-level parity driver over the same files, which stay unchanged (C008-COMP-006; C008-CON-03) |
| Guard tests | in-process tests of the TypeScript guards | plus the Rust guard test suite against the Rust guard's release build and the Node reference, recorded as findings (C008-COMP-015) |
| Timing | Node arm, 50 warm runs, p95 | plus four configurations, warm and cold, with records (C008-COMP-007) |
| CI | the dormant check workflow, unchanged (ideation survey E-27) | plus a spike workflow started by hand on six runners (C008-COMP-008) |
| Hosts | Node hook commands of the plugin | plus hand-wired probe hooks in a scratch project, not shipped (C008-COMP-009) |
| Evidence and decision | none | records, assessment summary and report, go/no-go record (C008-COMP-010 to C008-COMP-012) |

## 10. Open points for 20-plan

1. The spike folder, the records folder and the workflow file name (C008-CON-08).
2. The form of the spike bench's copy of the eight inputs of `bench/guards.mjs`, which the module does not export, and
   how the copy is checked against the module at the comparison commit; `bench/` stays unchanged (C008-COMP-005;
   C008-DOD-017).
3. How the parity driver, the Rust guard test suite and the spike bench run TypeScript imports
   (`tests/guards/fixture.ts` imports `.ts` files): the transpile step of `scripts/test.mjs` or Node's type stripping,
   on REF-WIN's Node and on the runners.
4. How the blocked fail-safe case is produced on REF-WIN, whether the exit-3 stand-in is the Rust guard with
   `SDD_TEST_FAULT=hook-decision-throw` and how its hook entry sets the variable, and which tool downloads the runner
   build (C008-REQ-303, C008-REQ-306); any change to REF-WIN's security settings is P-01's to approve.
5. Versions of the Rust toolchain, Bun, `rmcp` and the licence-check tool (ideation §11).
6. The comparison commit: the working tree holds three uncommitted shell cases (spec evidence E-19; C008-AS-01), which
   C008-ERR-004 refuses, so the corpora and `sdd.mjs` are committed before the runs.
7. How the Rust guard test suite sits in a test runner while it ends with exit 0 on failing rows (Q-parity-01): a
   script of its own beside the parity driver, or a test-runner reporter that writes the guard test record; each row
   carries its TS ID either way.
