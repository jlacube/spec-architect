---
id: "C008-SPEC-GLOSSARY"
artifact: spec/glossary-delta
change: "CHG-008"
phase: 10-spec
status: draft
---
# C008 — Glossary delta

Terms and system names that CHG-008 adds to `_constitution/glossary.md`. Two readings differ from the constitution
glossary in this change: "target" in the stories of C008-CAP-02 means a platform target (below), not the glossary's
Target (a host with a package); and Copilot CLI, which is not a target (C002-NG-01), is a probe host. Evidence
references follow `../10-context/current-state.md`.

## 1. Domain terms
| Term | Definition |
|---|---|
| Arm | One way of running the guard that the spike measures: the Node arm, the Bun arm or the Rust guard (C008-DEC-002) |
| TypeScript guard | The path guard and the bash guard as implemented in `src/` and run by `sdd guard-path` and `sdd guard-bash` (spec evidence E-1 to E-12) |
| Node arm | The TypeScript guard run as `node <path>/sdd.mjs guard-path` or `node <path>/sdd.mjs guard-bash` from the committed bundle `plugins/architect/scripts/sdd.mjs`; timed in two configurations, without and with the compile cache. Q-thresholds-01 calls it "the Node guard" |
| Bun arm | The executable that `bun build --compile` writes from `src/cli.ts`, unchanged, run with the argument `guard-path` or `guard-bash` (C008-DEC-002; Q-bunarm-01) |
| Native arm | The Rust guard or the Bun arm: an arm that a host starts as an executable of its own, without Node |
| Arm descriptor | The description of one arm that the parity driver and the spike bench take as their only arm-specific input: the arm, the executable and the arguments before the guard form, the commit of its source and the versions that built and run it (C008-IF-010 `$defs/arm`; C008-CON-09) |
| Guard form | The path-guard form or the bash-guard form of an arm, selected by the argument `guard-path` or `guard-bash`: the Claude Code forms of spec evidence §1. The Copilot form `sdd hook guard --host copilot` is no guard form of the spike (Q-scope-01) |
| Deny message | The text of a deny's standard-error line after the rule code and its colon; outside the parity verdict (C008-REQ-104; C008-IF-001 Output) |
| Fault seam | The environment variable `SDD_TEST_FAULT`, a comma-separated list of fault names, each of which makes the program raise an error at a named point; the TypeScript `hook guard` has two such points (spec evidence E-32), the Rust guard one, `hook-decision-throw` (C008-REQ-120) |
| Configuration (timing) | One of the four set-ups that the spike bench times: the Node arm without the compile cache, the Node arm with the compile cache, the Bun arm, the Rust guard |
| Compile cache | Node's on-disk cache of compiled code, switched on for a process by the environment variable `NODE_COMPILE_CACHE`, which names its folder, with no change to the script (C008-R-003) |
| Bench session | One sitting on REF-WIN in which the spike bench times configurations, with no restart of the machine and no change of the Node, Bun or Rust toolchain version, nor of the state of Defender or Smart App Control, between them; each has an identifier that its timing records carry (C008-REQ-206) |
| Bench input | One of the eight hook inputs of `bench/guards.mjs`, which the spike bench gives to the runs of a configuration in rotation (C008-REQ-204; spec evidence E-33) |
| Warm-up run | The untimed run of a configuration before its timed warm runs (spec evidence E-33) |
| Warm run | A timed run of a configuration after its warm-up run in the same bench session; for the compile-cache configuration, with the cache filled by the earlier runs |
| Fresh copy | A copy of a configuration's file written to a path not used before: the executable for the Rust guard and the Bun arm; `sdd.mjs` for the two Node configurations, with, for the compile-cache configuration, an empty compile-cache folder of its own. Node's own executable is not copied |
| Cold run | The first run of a fresh copy (C008-US-203) |
| p50, p95 (nearest rank) | The percentiles of a set of run times as `bench/lib.mjs` computes them: values sorted in ascending order, the value at index ceil(q × n) − 1, so the 48th of 50 values for p95 (spec evidence E-33) |
| Warm p95 | The p95 of the warm runs of one configuration in one bench session |
| Refused timing record | A timing record with the outcome refused and no figures: the spike bench writes it when a run of the configuration cannot start, does not end within 60 s or gives an exit code other than the Node arm's for the same bench input (C008-ERR-007), or when the compile cache did not engage (C008-ERR-008), so that the missing figure stays visible (C008-REQ-202; C008-IF-004). A refused warm record of a native arm leaves that arm's speed condition not holding; a refused warm record of the Node arm with the compile cache, the reference of both speed bars, stops the report generator until the bench session is redone (C008-ERR-012; Q-refused-01) |
| Platform target | One of the six operating-system and processor pairs of the spike: Windows x64, Windows arm64, macOS x64, macOS arm64, Linux x64, Linux arm64 (C008-R-002) |
| Runner | The GitHub-hosted runner that builds and measures one platform target (C008-R-002; Q-repo-01) |
| Parity result | The outcome of one run of the parity driver for one arm on one platform: the applicable cases, the differing decisions, the false allows, each differing case and each case not run (C008-US-103) |
| Case not run | A corpus case that the parity driver does not start on a platform, because of the platform rule or because the fixture lacks the host capability it requires; the parity result lists it with that rule (C008-REQ-112; constitution glossary, Applicable case) |
| Error reading | The parity driver's reading of a case whose process could not start, ended with an output that is neither the allow nor the deny of the guard forms, or did not end within the per-case limit (C008-REQ-109, C008-REQ-110) |
| Differing decision | A case of a parity result whose reading differs from the decision that the corpus records for the running platform: the other decision, an error reading, or, for a shell case that the corpus denies, another rule code. In the assessment report, the failing cases of the Rust guard tests count as differing decisions of the Rust guard too (C008-REQ-419; Q-parity-01) |
| False allow | A differing decision in which the corpus records deny and the arm allowed (C008-US-103) |
| Comparison commit | The one commit that the assessment report compares at: the corpora of every parity result it reads, the source of the Node arm's `sdd.mjs` and of the Bun arm, and the line counts of the effort record (C008-REQ-113, C008-REQ-116, C008-REQ-201; C008-ERR-013). The scenarios call it commit C |
| Rust guard test | An automated test that starts the release build of the Rust guard and, where it compares, the Node arm built from the same commit, each with the same standard input, working folder, environment and fixture: the untagged scenarios of the Rust guard's requirements other than the parity runs (`../20-capabilities/CAP-01-rust-guard-parity/acceptance.md`). Each Examples row, or a scenario without Examples, is one case (C008-REQ-419) |
| Node reference | The Node arm as a Rust guard test compares with it: `node` with the `sdd.mjs` of the comparison commit (C008-IF-011 `reference`) |
| Comparing row | A case of a Rust guard test that runs the Node reference beside the Rust guard: the rows of C008-TS-101, C008-TS-103, C008-TS-104, C008-TS-107, C008-TS-109, C008-TS-110 and C008-TS-111. Its expectation is the value that its Then steps fix (an exit code, a rule code, or "0 or 2"), else the Node reference's outcome; the guard test record keeps the Node reference's reading beside the Rust guard's (C008-IF-011) |
| Reference miss | The outcome of a comparing row whose Node reference does not meet a value that the row's Then steps fix: the row then tests no expectation of the Node arm, so it is a defect of the row, or a change of the Node arm since the value was written, never a finding of the Rust guard. The report generator refuses a guard test record that holds one (C008-ERR-014), and C008-DOD-019 requires none |
| Failing guard test row | A case of the Rust guard tests whose Rust guard reading misses an expectation that the Node reference meets, or, for a row that does not compare, misses the row's Then steps (C008-IF-011 outcome fail; C008-REQ-419) |
| Rust guard test suite | The spike's tool that runs the Rust guard tests on REF-WIN and writes the guard test record (C008-COMP-015) |
| Guard test record | The record of one run of the Rust guard test suite on REF-WIN: one guard test row per case of the Rust guard tests, with its TS ID and Examples row, its outcome (pass, fail or reference miss), the outcome expected, the outcome observed and, for a comparing row, the Node reference's reading; the assessment report lists its failing rows among the Rust guard's differing decisions (C008-IF-011; C008-REQ-402, C008-REQ-419) |
| Finding | A result that a spike record states and the assessment report weighs, never a failure of the run that found it: a differing decision, an error reading included, a failing guard test row, a build record not built, a refused timing record or a session marked changed (Q-parity-01; `../50-interfaces/errors.md`, Findings and errors). The report generator does not weigh three results that a tool writes into its record, and stops on them instead, because they leave no valid reference: a session marked changed and a refused warm record of the Node arm with the compile cache (C008-ERR-012; Q-refused-01), and a reference miss of the guard test record (C008-ERR-014) |
| Run error | A condition that stops a spike tool before it writes its record, with a code of the error catalogue and a non-zero exit code (C008-ERR-003 to C008-ERR-006, C008-ERR-010 to C008-ERR-014; `../50-interfaces/errors.md`) |
| Probe host | Claude Code or Copilot CLI, run on REF-WIN for the launch probes and the fail-safe probes |
| Hand-wired hook command | A PreToolUse hook command written by hand outside the plugin for a probe: on Claude Code in place of `node "<path>/sdd.mjs" guard-path` or `… guard-bash` (spec evidence E-30), on Copilot CLI in place of the generated `node "<path>" hook guard …` command, with no generator change (spec evidence E-37; Q-scope-01) |
| Native hook command | A hook command that names an executable file directly, in exec form or in shell form, without `node` |
| Node hook command | A hook command of the form `node "<path to a script>" <arguments>`, the form of the shipped Claude Code hooks (spec evidence E-30) |
| Launch form | The way a hook entry names the command that a probe host runs: on Claude Code the exec form or the shell form, on Copilot CLI `exec` with `args`, `bash`, `powershell` or `command` (C008-R-001 §A, §B); a launch probe records the one it used (C008-REQ-302) |
| Launch probe | A run of a probe host with a native arm as its hand-wired hook command, which shows whether the host starts the arm and applies its decisions (C008-US-301) |
| Allow call, deny call | The two tool calls that a launch probe asks for in a guard form: one that the guard forms allow and one that they deny with a Claude Code hook input (`../20-capabilities/CAP-03-host-launch-probes/acceptance.md`, Probe calls). On Claude Code a decision is applied when its call ends as the guard forms decide (the allow call runs, the deny call is blocked) and not applied otherwise; on Copilot CLI, whose hook input the guard forms do not map, the probe may be unable to produce a decision, which the record states with its reason (C008-IF-006; C008-REQ-302, C008-REQ-402) |
| Scratch project | A folder outside this repository, with a hook configuration of its own, in which a probe runs a probe host, so that the shipped plugin and this repository's hook configuration stay unchanged (C008-COMP-009; C008-CON-01); `70-dod.md` calls it a probe repository |
| Fail-safe case | One of five conditions in which the guard gives no decision: the executable is missing; the file cannot be started; Windows blocks it (Smart App Control, Defender); it ends with an exit code other than 0 and 2; it runs longer than the host's hook timeout (C008-US-302) |
| Fail-safe probe | A run of a probe host in one fail-safe case, which shows whether the guarded tool call runs (C008-US-302) |
| Fail open | The host lets the guarded tool call run although the guard gave no allow (no exit code 0) |
| Fail closed | The host blocks the guarded tool call when the guard gave no allow |
| Fail-open case the Node arm lacks | A fail-safe case in which a probe host fails open with a native hook command, while in that case it fails closed with a Node hook command or the case cannot occur with one (Q-thresholds-01) |
| Security probe | The first run on REF-WIN of an unsigned native arm's executable, which shows what Defender, SmartScreen and Smart App Control do (C008-US-303) |
| Defender, SmartScreen, Smart App Control | The Windows antivirus; the Windows reputation check of downloaded files; the Windows 11 control that blocks unsigned files without a positive reputation (C008-R-001 §D) |
| Mark of the Web | The `Zone.Identifier` alternate data stream that Windows attaches to a file downloaded from the internet; whether a file carries it depends on how the file arrived (C008-R-001 §D) |
| Effort record | The spike's record of the hours, the lines, the authoring mode and the crates of the Rust guard and, if built, of the Rust sdd-mcp server (C008-US-104) |
| Authoring mode | Who wrote the spike's Rust code: P-01 by hand, agent sessions under P-01's review, or both; set in the plan and stated in the effort record (Q-effort-02) |
| Linked crate, build-only crate | A crate compiled into a Rust binary of the spike (a normal dependency for the platform target), and a crate used only to build it (a build-script or procedural-macro dependency) |
| Conclusion | The one outcome that the assessment report reaches: Rust go, single-executable go, partial or no-go (Q-outcome-02) |
| Condition (of a conclusion) | One measured test that a conclusion needs, stated with its measured value, its threshold and whether it holds: parity, launch, fail-safe and speed for each of Rust go, single-executable go and partial, and effort for Rust go (C008-REQ-408; domain model §2.9) |
| Assessment summary | The JSON document that the report generator computes from the records: the conditions, the conclusion, the extrapolated effort, the measured inputs and the records read, by path and SHA-256 (C008-IF-008); the generated parts of the assessment report reproduce it (C008-IF-009 §3) |
| Rust go | The conclusion to migrate the shipped runtime by the full Rust rewrite of C008-DEC-001 (ideation §4.1 item 1) |
| Single-executable go | The conclusion to ship the TypeScript runtime compiled with Bun, one executable per platform target, instead (ideation §4.1 item 1) |
| Partial | The conclusion to move the path guard and the bash guard to a native Rust binary run by the hook commands, while the sdd CLI, the other hooks and the sdd MCP server stay on Node (Q-partial-01) |
| No-go | The conclusion to stay on TypeScript and Node (ideation §4.1 item 1) |
| Safety gates | The three conditions that every go needs for its arm: parity on every platform target (and, for the Rust guard, no failing case of the Rust guard tests), launch (on Claude Code both probe calls applied; on Copilot CLI each decision produced applied) and fail-safe (C008-REQ-402; Q-thresholds-01, Q-gates-01, Q-parity-01) |
| Speed bar | The warm p95 condition of a go (C008-REQ-403, C008-REQ-404; Q-thresholds-01) |
| Extrapolated effort | The effort of a full port of the shipped runtime that the assessment report computes from the effort record (C008-REQ-412); it has no figure when no line was ported (C008-REQ-418) |
| Effort limit | 12 maintainer-weeks: the highest extrapolated effort that a Rust go may cost (Q-effort-01, Q-effort-03) |
| Maintainer-week | A week of work of one maintainer, converted from hours by C008-REQ-412 |
| Stretch step | The minimal Rust sdd-mcp server and its OpenCode probes, built only when the guard spike finishes within its time box (C008-CON-07; Q-spikesize-01) |
| Named root | One of `<repo>`, `<tmp>` and `<home>`: the placeholder that replaces the repository root, the operating system's temporary folder or the user's profile folder at the start of a path in a committed record or in the report, so that no absolute path of REF-WIN is published in the public repository (C008-IF-009 §1; C008-IF-010 `rootedPath`; Q-repo-01) |

## 2. System names (allowed after `THE` in EARS statements)
| Name | Component |
|---|---|
| spike | The evidence work of CHG-008 outside the shipped runtime: the Rust guard's crate, the parity driver, the spike bench, the builds of the native arms, the probes and their records (C008-CON-01, C008-CON-02); not spike S-07 or S-08 of CHG-002. Components: `60-architecture/` |
| Rust guard | The spike's Rust binary with the path-guard form and the bash-guard form (C008-US-101); C008-COMP-001 |
| parity driver | The spike's process-level driver that runs the guard corpora against one arm (C008-US-102); C008-COMP-006 |
| spike bench | The spike's timing runs of the configurations (C008-CAP-02); C008-COMP-007 |
| effort record | The effort record of section 1; C008-COMP-010 |
| assessment report | The report that gives the measured inputs, applies the criteria of C008-CAP-04 and states the conclusion (C008-US-402); C008-COMP-011 |
| go/no-go record | P-01's recorded decision on the assessment report (C008-US-404); C008-COMP-012 |
| Rust sdd-mcp server | The Rust MCP stdio server of the stretch step (C008-US-304); C008-COMP-013 |
