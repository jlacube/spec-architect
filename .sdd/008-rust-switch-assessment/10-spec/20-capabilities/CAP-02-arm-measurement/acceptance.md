---
id: "C008-CAP-02"
artifact: spec/acceptance
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Measurement of the arms"
---
# C008-CAP-02 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Evidence: "spec evidence E-nn" is `../../evidence/spec-evidence.md`. Each
scenario states its method in a `# Method:` line:

- **Untagged** — an automated, deterministic test on REF-WIN that carries its TS ID, one case per Examples row. A **bench
  test** runs the spike bench (C008-COMP-007) in a bench session with the Node arm and a stub configuration, and reads the
  timing records it writes (C008-IF-004) and its standard error. The stub configuration is a test executable, named by an
  arm descriptor (C008-IF-010), that at each start appends its start time, path, working folder and standard input to a
  log, sleeps the time that the scenario sets and ends with empty output streams and, unless the scenario sets another
  exit code, the exit code that the Node arm gives for the same bench input in the session, so that the bench does not
  refuse it (C008-ERR-007). It starts no host and no model session.
- **`@record`** — inspection of a recorded artefact (timing record C008-IF-004, build record C008-IF-005 with the size of
  a successful build, runner workflow run and its artefacts): an executed review record names the reviewer, the date, the
  path of each record read and the result of each Then step. A **conditional** `@record` scenario whose Given did not
  occur passes with a record that shows it did not occur (for example a Bun parity result with 0 differing decisions).
- No scenario is `@eval`.
- Error codes: `../../50-interfaces/errors.md` (C008-ERR-007 to C008-ERR-009 for the spike bench). A **refused** timing
  record has the outcome "refused", the refusal code and no p50 or p95; the bench writes one line on standard error that
  begins with the code and a colon.

The speed figures are inputs of the assessment report; the thresholds that turn them into a conclusion are criteria of
C008-CAP-04, so no scenario here sets a speed threshold (C008-CON-06).

## C008-REQ-201

#### C008-AC-201.1 — The Bun arm is compiled from `src/cli.ts` at the commit of the Node arm's `sdd.mjs`, with no change under `src/`

```gherkin
@record
Scenario: C008-TS-201 — build record of the Bun arm on REF-WIN
  # Method: inspection of the Bun arm's build record and "git" output at the commit it names
  Given the build record of the Bun arm on REF-WIN and the build record of the Node arm's "sdd.mjs"
  When the reviewer reads them
  Then the Bun arm's command is "bun build --compile" with the entry "src/cli.ts" and the options it records
  And both name the same commit
  And "git status --porcelain -- src" run in the build's checkout just before the build printed nothing
```

```gherkin
@record
Scenario: C008-TS-202 — build from a clean checkout while the working tree holds other edits
  # Method: inspection of the Bun arm's build record
  Given a working tree with uncommitted edits under "src/", as the CHG-004 edits of 2026-11-27
  When the Bun arm is built
  Then its build record names a checkout of the commit, other than that working tree, in which "git status --porcelain -- src" printed nothing
```

## C008-REQ-202

#### C008-AC-202.1 — A Bun failure on REF-WIN leaves the measures of the Node arm and the Rust guard complete

```gherkin
@record
Scenario Outline: C008-TS-203 — measures complete after a Bun failure
  # Method: conditional inspection of the parity results, timing records and build records on REF-WIN
  Given <failure>
  When the reviewer reads the records of REF-WIN at the end of the spike
  Then the parity result, the warm timing records and the cold timing records of the Node arm and of the Rust guard exist
  And <failure record>
  Examples:
    | failure                                                    | failure record                                                                  |
    | the Bun arm failed to build on REF-WIN                     | the Bun arm's build record gives the build's error message                       |
    | the Bun arm differed from the corpus on at least one case on REF-WIN | the Bun arm's parity result lists each such case with its expected decision and its reading |
```

```gherkin
@record
Scenario: C008-TS-204 — Bun failure on one runner only
  # Method: conditional inspection of the build records and of the REF-WIN records
  Given the Bun arm built on REF-WIN and failed to build for Linux arm64
  When the reviewer reads the records
  Then the build record of the Bun arm for Linux arm64 has the outcome "not-built", with the build's error message
  And the Bun arm's parity result and timing records on REF-WIN exist
```

```gherkin
Scenario: C008-TS-224 — a configuration whose exit codes differ from the Node arm's is refused, the others are measured
  # Method: bench test (C008-ERR-007); the Bun configuration is a stub configuration set to end with exit code 1 at each start
  Given a bench session with the two Node configurations, the Rust configuration as a stub configuration and the Bun configuration as a stub configuration that ends with exit code 1 at each start
  When the spike bench times the warm runs of the session
  Then the warm timing record of the Bun configuration is refused with the code "C008-ERR-007"
  And standard error holds a line that begins with "C008-ERR-007: bun run" and gives "exit 1" and the Node arm's exit code for that bench input as expected
  And the warm timing records of the two Node configurations and of the Rust configuration have the outcome "measured", each with 50 run times
```

## C008-REQ-203

#### C008-AC-203.1 — The four configurations are timed warm in one bench session on REF-WIN with Defender real-time protection on

```gherkin
@record
Scenario: C008-TS-205 — one bench session for the four warm records
  # Method: inspection of the four warm timing records and of the REF-WIN System event log
  Given the four warm timing records on REF-WIN that the assessment report uses
  When the reviewer compares them
  Then they cover the Node arm without the compile cache, the Node arm with the compile cache, the Bun arm and the Rust guard
  And they give the same Node, Bun and Rust toolchain versions and the same Smart App Control state
  And each gives Defender real-time protection as on
  And the System event log of REF-WIN holds no event 6005 (event log service started) between the first and the last run time of the four records
```

```gherkin
Scenario: C008-TS-226 — session state that changes during the run
  # Method: bench test (C008-ERR-009); the Bun toolchain executable from which the bench reads the Bun version is a stub that prints "1.1.0" at its first "--version" call and "1.1.1" at the later ones
  Given a bench session whose Bun version reads "1.1.0" at the start
  And reads "1.1.1" at the end
  When the spike bench times the warm runs of the four configurations
  Then every timing record of the session gives its session as changed ("changed": true)
  And standard error holds a line that begins with "C008-ERR-009: bench session" and gives "1.1.0 to 1.1.1"
```

```gherkin
@record
Scenario: C008-TS-206 — a session broken between configurations is no bench session
  # Method: conditional inspection of the warm timing records
  Given warm timing records of which one gives Defender real-time protection as off, or one gives another Node version than the others
  When the reviewer compares them
  Then those records are not the bench session of the assessment report
  And the assessment report cites four warm records that pass C008-TS-205
```

## C008-REQ-204

#### C008-AC-204.1 — Each warm run is the wall-clock time of one spawned process, over the eight hook inputs in rotation, after one warm-up run, at least 50 runs

```gherkin
Scenario: C008-TS-207 — warm runs of a stub configuration
  # Method: bench test, stub configuration that sleeps 200 ms
  Given the stub configuration that sleeps 200 ms at each start
  When the spike bench times its warm runs with 50 timed runs
  Then the stub log holds 51 starts and the timing record holds 50 run times, the first start being the untimed warm-up run
  And each of the 50 run times is at least 200 ms
  And the standard inputs of the 50 timed runs are the eight hook inputs of "bench/guards.mjs" in rotation: consecutive runs take consecutive inputs, two inputs 7 times and six inputs 6 times
  And each start's working folder is the repository root
```

```gherkin
Scenario: C008-TS-208 — run time includes the start of the process
  # Method: bench test, stub configuration that ends at once
  Given the stub configuration that sleeps 0 ms
  When the spike bench times its warm runs with 50 timed runs
  Then each run time is greater than 0 ms
  And each run time is at least the time from the bench's spawn of that run to the start time that the stub logged, both read on the same monotonic clock of REF-WIN
```

```gherkin
@record
Scenario: C008-TS-209 — warm records of the bench session
  # Method: inspection of the four warm timing records on REF-WIN
  Given the four warm timing records of the bench session
  When the reviewer reads them
  Then each holds at least 50 run times and names the eight hook inputs of "bench/guards.mjs" and the one warm-up run
```

## C008-REQ-205

#### C008-AC-205.1 — The compile-cache configuration starts each run with NODE_COMPILE_CACHE naming its cache folder, and `sdd.mjs` stays unchanged

Strict, as every bench test: the compile-cache configuration is the reference of both speed bars, so a cache that does
not engage on REF-WIN's Node is no finding to weigh but a set-up to repair. Its refused warm record stops the report
generator until the bench session is redone (C008-ERR-012; Q-refused-01; C008-TS-406), and this scenario fails
C008-DOD-006 until the cache engages.

```gherkin
Scenario: C008-TS-210 — compile cache filled by the warm-up run
  # Method: bench test with Node v22.13.0 of REF-WIN, or the Node version then installed, and the Node arm's "sdd.mjs"
  Given an empty cache folder F for the compile-cache configuration and the SHA-256 of "sdd.mjs"
  When the spike bench times the warm runs of the compile-cache configuration
  Then F holds at least one file after the warm-up run
  And the SHA-256 of "sdd.mjs" after the runs equals the one before
```

```gherkin
Scenario: C008-TS-225 — compile cache that does not engage
  # Method: bench test (C008-ERR-008); the compile-cache configuration's Node executable is a stub configuration that writes no file to the folder that NODE_COMPILE_CACHE names
  Given the compile-cache configuration whose arm descriptor names that stub as its Node executable, and its empty cache folder F
  When the spike bench times the warm runs of that configuration
  Then the warm timing record of the compile-cache configuration is refused with the code "C008-ERR-008"
  And standard error holds a line that begins with "C008-ERR-008: compile cache folder" and names F
```

## C008-REQ-206

#### C008-AC-206.1 — A timing record gives the configuration, the kind of run, the identifier of its bench session, p50 and p95 by nearest rank, every run time, the machine, the versions, the security state and the commits

```gherkin
Scenario Outline: C008-TS-212 — nearest-rank percentiles
  # Method: automated test of the percentile computation of the spike bench
  Given the run times <times>
  When the spike bench computes p50 and p95
  Then p50 is <p50> and p95 is <p95>
  Examples:
    | times                    | p50 | p95 |
    | 1, 2, …, 50 ms           | 25  | 48  |
    | 1, 2, …, 51 ms           | 26  | 49  |
    | 50, 49, …, 1 ms          | 25  | 48  |
    | 1, 2, …, 20 ms           | 10  | 19  |
    | 1, 2, …, 19 ms           | 10  | 19  |
```

```gherkin
Scenario Outline: C008-TS-213 — fields of a timing record
  # Method: bench test, stub configuration
  Given the stub configuration in a bench session with the identifier S
  When the spike bench finishes its <kind> runs
  Then the timing record gives the configuration, the kind "<kind>", the bench session identifier S, p50, p95 and each run time
  And the operating system, the processor, the number of cores and the memory of the machine
  And the versions of Node, Bun and the Rust toolchain, the state of Defender real-time protection and of Smart App Control, and the commit of each arm
  And <cold field>
  Examples:
    | kind | cold field                                       |
    | warm | no description of fresh copies                   |
    | cold | how the fresh copies were made                   |
```

```gherkin
@record
Scenario: C008-TS-214 — fields of the REF-WIN timing records
  # Method: inspection of the eight timing records of REF-WIN (four warm, four cold)
  Given the timing records of REF-WIN that the assessment report uses
  When the reviewer reads them
  Then each gives every field of C008-TS-213 with a value, the identifier of its bench session included, Node "v22.13.0" or the version then installed among them
  And the four warm records give one and the same bench session identifier
```

## C008-REQ-207

#### C008-AC-207.1 — Each configuration's cold run is timed on 50 fresh copies, Defender on, with the warm hook inputs in rotation

```gherkin
Scenario: C008-TS-215 — cold runs of a stub configuration
  # Method: bench test, stub configuration
  Given the stub configuration and the list of paths under the bench's copy folder before the run
  When the spike bench times its cold runs
  Then the stub log holds 50 starts, each from a different file path that did not exist before the run
  And each copy has the SHA-256 of the stub configuration's file
  And the standard inputs of the 50 starts are the eight hook inputs of "bench/guards.mjs" in rotation
```

```gherkin
Scenario: C008-TS-216 — fresh copies of the Node configurations
  # Method: bench test with Node v22.13.0 of REF-WIN
  Given the two Node configurations
  When the spike bench times their cold runs
  Then each of the 100 cold runs starts the same Node executable with a copy of "sdd.mjs" at a path not used before
  And each cold run of the compile-cache configuration starts with NODE_COMPILE_CACHE naming a folder of its own that is empty at its start
```

```gherkin
@record
Scenario: C008-TS-217 — cold records of REF-WIN
  # Method: inspection of the four cold timing records on REF-WIN
  Given the four cold timing records that the assessment report uses
  When the reviewer reads them
  Then each holds 50 run times, 200 over the four configurations
  And each gives Defender real-time protection as on and states how the fresh copies were made
```

## C008-REQ-208

#### C008-AC-208.1 — A fresh copy, and its cache folder for the compile-cache configuration, is deleted when its cold run has ended

```gherkin
Scenario: C008-TS-218 — copies deleted run by run
  # Method: bench test, stub configuration and the compile-cache configuration
  Given the stub configuration and the compile-cache configuration
  When the spike bench times their cold runs
  Then at the start of each cold run, the copy of the previous cold run and its cache folder no longer exist
  And after the last cold run, the bench's copy folder holds no file and no folder
```

```gherkin
Scenario: C008-TS-219 — copy deleted after a run that fails
  # Method: bench test, stub configuration that ends with exit code 1
  Given the stub configuration that ends with exit code 1 at each start
  When the spike bench times its cold runs
  Then after each cold run its copy no longer exists
  And its cold timing record is refused with the code "C008-ERR-007"
```

```gherkin
Scenario: C008-TS-229 — fresh copy that cannot be started
  # Method: bench test (C008-ERR-007; state machines §2, Written to StartFailed); the Rust configuration's file is an existing file that holds the 13 bytes "not a program", so that no copy of it can start, as a copy that Defender quarantines once written
  Given a bench session with the Rust configuration whose file is that non-program, and the stub configuration timed after it
  When the spike bench times the cold runs of both
  Then the cold timing record of the Rust configuration is refused with the code "C008-ERR-007"
  And standard error holds a line that begins with "C008-ERR-007: rust run"
  And the bench's copy folder holds no copy of the non-program after its cold runs, and its cold timing record gives "deleted": true
  And the cold timing record of the stub configuration has the outcome "measured" with 50 run times
```

## C008-REQ-209

#### C008-AC-209.1 — The Rust guard and the Bun arm are built for each of the six platform targets on that target's runner

```gherkin
@record
Scenario: C008-TS-220 — twelve builds on their runners
  # Method: inspection of the runner workflow run on the public repository
  Given the workflow run that the build records name
  When the reviewer reads its jobs
  Then it holds one build of the Rust guard and one of the Bun arm for each of Windows x64, Windows arm64, macOS x64, macOS arm64, Linux x64 and Linux arm64
  And each build ran on the runner label of its platform target in C008-R-002
```

## C008-REQ-210

#### C008-AC-210.1 — Each successful build has a record of its size with the platform target, the runner label, the toolchain version and the build settings

```gherkin
@record
Scenario: C008-TS-221 — size in the build record against the built file
  # Method: inspection of the build records (C008-IF-005) and of the artefacts of the workflow run
  Given the build record of a successful build, with the outcome "built"
  When the reviewer downloads the built executable from the workflow run and reads its length in bytes
  Then the record gives that length in bytes
  And it gives the platform target, the runner label, the toolchain version and the build settings: for the Rust guard the values of its release profile, for the Bun arm the options of "bun build"
```

## C008-REQ-211

#### C008-AC-211.1 — A failed build is recorded as not built for that arm, with its error message

```gherkin
@record
Scenario: C008-TS-222 — platform target not built
  # Method: conditional inspection of the build records (C008-IF-005) and the job log; passes with twelve successful builds when none failed
  Given a build of an arm that failed for a platform target
  When the reviewer reads the build records
  Then the build record of that arm and platform target has the outcome "not-built", with no size
  And it gives the error message that the job log of that build shows
```

## C008-REQ-212

#### C008-AC-212.1 — On each runner with a native arm built for its platform target, other than Windows x64, the configurations that run there are timed warm by the method of C008-REQ-204

```gherkin
@record
Scenario Outline: C008-TS-223 — warm records on the runners
  # Method: inspection of the timing records of the runner workflow run
  Given the platform target <target> with the builds <built>
  When the reviewer reads the timing records of its runner
  Then there is a warm timing record for each of <configurations>, each with at least 50 run times over the eight hook inputs and one warm-up run
  Examples:
    | target       | built                         | configurations                                                                         |
    | Linux x64    | Rust guard and Bun arm        | the two Node configurations, the Bun arm and the Rust guard                             |
    | macOS arm64  | Rust guard and Bun arm        | the two Node configurations, the Bun arm and the Rust guard                             |
    | Linux arm64  | Rust guard only               | the two Node configurations and the Rust guard, the record naming the Bun arm as not built |
```

## C008-REQ-213

#### C008-AC-213.1 — A fresh copy or cache folder whose deletion fails is tried again, and each path still present after the last attempt is listed in the cold timing record with its error

```gherkin
Scenario Outline: C008-TS-227 — fresh copy or cache folder that cannot be deleted at once
  # Method: bench test; a holder process keeps a file open without delete sharing, so that Windows refuses its deletion while it is open
  Given <configuration> and <held> of cold run 3 kept open in that way from the end of that run until <release>
  When the spike bench times its cold runs
  Then its cold timing record holds 50 run times
  And <result>
  Examples:
    | configuration                    | held                                    | release                                    | result                                                                                                                  |
    | the stub configuration           | the copy's executable file              | the stub logs the start of cold run 10     | that copy no longer exists after the last cold run, and the record gives "deleted": true with no path left               |
    | the stub configuration           | the copy's executable file              | the bench has written the cold timing record | the record gives "deleted": false and lists the path of that copy, under the named root "<tmp>", with the error of the last attempt |
    | the compile-cache configuration  | a file of the cache folder of that copy | the bench has written the cold timing record | the record gives "deleted": false and lists the path of that cache folder, under "<tmp>", with the error of the last attempt |
```

## C008-REQ-214

#### C008-AC-214.1 — Every run starts without SDD_DEBUG and SDD_TEST_FAULT, and every run of a configuration other than the compile-cache one also without NODE_COMPILE_CACHE, from the inherited environment

```gherkin
Scenario: C008-TS-211 — no cache for the configuration without the compile cache
  # Method: bench test with Node v22.13.0 of REF-WIN
  Given the parent environment with NODE_COMPILE_CACHE naming an empty folder G
  When the spike bench times the warm runs of the Node arm without the compile cache
  Then G holds no file after the runs
```

```gherkin
Scenario Outline: C008-TS-228 — variables removed from the environment of every run
  # Method: bench test; the stub configuration also logs its environment at each start
  Given the parent environment with NODE_COMPILE_CACHE naming a folder G, SDD_DEBUG "1" and SDD_TEST_FAULT "hook-decision-throw"
  And <configuration>, as a stub configuration that logs its environment
  When the spike bench times its <kind> runs
  Then no start in the stub log has the variable SDD_DEBUG or the variable SDD_TEST_FAULT
  And at each start in the stub log NODE_COMPILE_CACHE is <cache variable>
  And the timing record lists <removed> as its removed variables
  Examples:
    | configuration                                                              | kind | cache variable                                  | removed                                       |
    | the Node arm without the compile cache, whose Node executable is the stub  | warm | absent                                          | NODE_COMPILE_CACHE, SDD_DEBUG and SDD_TEST_FAULT |
    | the Node arm without the compile cache, whose Node executable is the stub  | cold | absent                                          | NODE_COMPILE_CACHE, SDD_DEBUG and SDD_TEST_FAULT |
    | the Bun configuration                                                      | warm | absent                                          | NODE_COMPILE_CACHE, SDD_DEBUG and SDD_TEST_FAULT |
    | the Rust configuration                                                     | cold | absent                                          | NODE_COMPILE_CACHE, SDD_DEBUG and SDD_TEST_FAULT |
    | the Node arm with the compile cache, whose Node executable is the stub, which also writes one file into the folder that NODE_COMPILE_CACHE names | warm | the configuration's own cache folder, not G | SDD_DEBUG and SDD_TEST_FAULT |
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C008-REQ-201 | TS-201 | TS-202 | TS-202 (dirty working tree) | n/a: a failed build is C008-REQ-202 (C008-TS-203) | n/a | n/a: one build per commit | n/a: a source change made for Bun is caught by C008-NFR-401 |
| C008-REQ-202 | TS-203 | TS-204 | TS-204 (failure on one runner only) | TS-203, TS-224 (C008-ERR-007) | n/a | n/a: one spike run | n/a: a record inspection |
| C008-REQ-203 | TS-205 | TS-206 | TS-206 | TS-206, TS-226 (C008-ERR-009) | n/a | TS-205 (no restart between configurations) | n/a: a record inspection |
| C008-REQ-204 | TS-207 | TS-209 (REF-WIN records) | TS-208 | TS-224 (a run whose exit code differs from the Node arm's is refused, never timed) | n/a | n/a: a warm run times one process at a time | n/a: the hook inputs are the eight fixed inputs of `bench/guards.mjs` |
| C008-REQ-205 | TS-210 | TS-216 (cold runs, an empty folder per copy) | TS-210 (cache filled by the warm-up run) | TS-225 (C008-ERR-008) | n/a | n/a: one folder per configuration | n/a: an inherited NODE_COMPILE_CACHE is C008-REQ-214 (C008-TS-211) |
| C008-REQ-206 | TS-213 | TS-213 (cold record) | TS-212 | n/a: a record without a field fails TS-213 and TS-214 | n/a | TS-212 (order of the run times), TS-214 (one session identifier for the four warm records) | n/a: the bench writes the record from its own measures |
| C008-REQ-207 | TS-215, TS-217 | TS-216 | TS-215 (paths not used before) | TS-219 (cold record refused with C008-ERR-007) | n/a | n/a: a cold run times one process at a time | n/a: the copies are made by the bench from the arms' own files |
| C008-REQ-208 | TS-218 | TS-218 (cache folder) | TS-218 (last run) | TS-219, TS-229 (copy that cannot start) | n/a | TS-218 (copy gone before the next run) | TS-229 (a copy that Windows will not start) |
| C008-REQ-209 | TS-220 | TS-220 (Bun arm) | TS-220 (arm64 targets) | n/a: a failed build is C008-REQ-211 (C008-TS-222) | n/a | n/a: one build per arm and target | n/a: a record inspection |
| C008-REQ-210 | TS-221 | TS-221 (Bun options) | TS-221 (length in bytes) | n/a: a failed build has no size (C008-TS-222) | n/a | n/a: one record per build | n/a: a record inspection |
| C008-REQ-211 | TS-222 | TS-204 (Bun on one runner) | TS-222 (no size) | TS-222 | n/a | n/a: one record per build | n/a: a record inspection |
| C008-REQ-212 | TS-223 | TS-223 (macOS arm64) | TS-223 (Bun not built) | n/a: a target without a build is C008-REQ-211 | n/a | n/a: a warm run times one process at a time | n/a: a record inspection |
| C008-REQ-213 | TS-227 | TS-227 (cache folder of the compile-cache configuration) | TS-227 (still held after the last attempt) | TS-227 (path listed with the error of the last attempt) | n/a | TS-227 (a second process holds the file) | n/a: the copies are the bench's own files |
| C008-REQ-214 | TS-211, TS-228 | TS-228 (Bun and Rust configurations, cold runs, compile-cache configuration) | TS-228 (variables present in the inherited environment) | n/a: removing a variable from a child's environment has no failure path | n/a | n/a: one run at a time | TS-211 (inherited NODE_COMPILE_CACHE), TS-228 (inherited fault switch) |

Notes on `n/a`: **authorization** — the spike bench and the builds run as P-01's own commands and workflows and have no
roles.
