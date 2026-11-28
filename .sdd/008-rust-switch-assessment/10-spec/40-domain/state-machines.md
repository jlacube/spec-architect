---
id: "C008-SPEC-STATES"
artifact: spec/state-machines
change: "CHG-008"
phase: 10-spec
status: draft
---
# C008 — State machines

Lifecycles with more than two states: a case run of the parity driver, a fresh copy of the spike bench, the evaluation
of the conclusion by the report generator, and one process of the Rust guard. Entities: `domain-model.md`.

## 1. Case run (parity driver, C008-COMP-006)

```mermaid
stateDiagram-v2
  [*] --> Pending
  Pending --> NotRun: platform rule or missing capability
  Pending --> Started: process spawned
  Pending --> ErrorReading: spawn failed
  Started --> Ended: process exits
  Started --> Killed: 60 s limit reached
  Killed --> ErrorReading: process tree ended
  Ended --> Allow: exit 0, both streams empty
  Ended --> Deny: exit 2, stdout empty, one stderr line with a rule code
  Ended --> ErrorReading: any other outcome
  Allow --> Compared
  Deny --> Compared
  ErrorReading --> Compared
  Compared --> [*]
  NotRun --> [*]
```

| From | Event | Guard | To | Effect |
|---|---|---|---|---|
| Pending | case taken | `platforms` omits the running platform, or `requires` names a capability the fixture lacks | NotRun | recorded under `not_run` with rule `platforms` or `requires` (C008-REQ-112) |
| Pending | start | applicable | Started | one process of the arm in the case's guard form, the case's environment (C008-REQ-108), the repository root as working folder, the hook input as whole standard input (C008-REQ-106, C008-REQ-107) |
| Pending | start fails | — | ErrorReading | error `spawn-failed` |
| Started | process exits | — | Ended | exit code and both streams kept |
| Started | 60 s after start | process still running | Killed | the process tree is ended, so that no child holds the fixture folder (C008-REQ-110) |
| Killed | — | — | ErrorReading | error `timeout` |
| Ended | read | exit 0, both streams empty | Allow | — |
| Ended | read | exit 2, standard output empty, one line on standard error (C008-IF-001 Output) that holds a colon after at least one other character | Deny | rule code = text before the first colon (C008-REQ-109) |
| Ended | read | any other outcome, an exit 2 whose line holds no such colon included | ErrorReading | error `exit-code` or `output` |
| Allow, Deny, ErrorReading | compare | — | Compared | differs or not, false allow or not (domain model §2.4); a differing case is a finding of the parity result and the run goes on to the next case (C008-INV-13) |

The Rust guard test suite (C008-COMP-015) reads each process of its rows by the same states and transitions; a row
compares the reading with its Then steps instead of a corpus expectation.

## 2. Fresh copy (spike bench, C008-COMP-007)

```mermaid
stateDiagram-v2
  [*] --> Written
  Written --> Running: cold run started
  Written --> StartFailed: spawn error
  Running --> Timed: process ends
  Running --> Ended: limit reached, process tree ended
  Timed --> Deleted: copy and cache folder deleted
  Ended --> Deleted: copy and cache folder deleted
  StartFailed --> Deleted: copy and cache folder deleted
  Timed --> DeleteFailed: deletion fails
  Ended --> DeleteFailed: deletion fails
  StartFailed --> DeleteFailed: deletion fails
  DeleteFailed --> Deleted: deleted on a later attempt
  DeleteFailed --> Left: still present after the last attempt
  Deleted --> [*]
  Left --> [*]
```

A copy that fails to start or to run refuses its configuration (C008-ERR-007), and the bench goes on with the next
copy of the same configuration, so every copy is deleted after its turn and the cold timing record lists any copy left
(C008-TS-219, C008-TS-229).

| From | Event | Guard | To | Effect |
|---|---|---|---|---|
| — | copy | — | Written | the configuration's file written to a path not used before; for the compile-cache configuration an empty cache folder of its own (glossary delta, Fresh copy); `SDD_DEBUG` and `SDD_TEST_FAULT` removed from the run's environment, and `NODE_COMPILE_CACHE` too for every other configuration (C008-REQ-214) |
| Written | start | — | Running | one run with the next bench input of the rotation (C008-REQ-207) |
| Written | start fails | the copy cannot be started: a spawn error, for example a file that Defender quarantined once written (C008-R-001 §D) or that is no program | StartFailed | no time kept; the configuration is refused (C008-ERR-007); the bench goes on with the next copy (C008-TS-229) |
| Running | process ends | — | Timed | wall-clock time and exit code kept; an exit code other than the Node arm's for the input refuses the configuration (C008-ERR-007) |
| Running | 60 s after start, the per-case limit of C008-REQ-110 applied to the bench | process still running | Ended | the process tree is ended; the configuration is refused (C008-ERR-007) |
| Timed, Ended, StartFailed | delete | deletion succeeds, or the file is already gone | Deleted | the copy and its cache folder deleted (C008-REQ-208) |
| Timed, Ended, StartFailed | delete | deletion fails | DeleteFailed | the bench goes on; the path is kept for the next attempts (C008-REQ-213) |
| DeleteFailed | attempt before the next cold run starts, and after the last cold run of the configuration | deletion succeeds | Deleted | — |
| DeleteFailed | after the last attempt | path still exists | Left | the path and the error listed in the cold timing record (C008-IF-004 `fresh_copies.left`; C008-REQ-213) |

## 3. Conclusion evaluation (report generator, C008-COMP-011)

```mermaid
stateDiagram-v2
  [*] --> Validating
  Validating --> Refused: invalid, missing or mismatched record, refused reference, reference miss
  Validating --> Computing: records valid and complete
  Computing --> TestRustGo: all 13 conditions computed
  TestRustGo --> RustGo: all five conditions hold
  TestRustGo --> TestSingleExecutableGo: a condition does not hold
  TestSingleExecutableGo --> SingleExecutableGo: all four conditions hold
  TestSingleExecutableGo --> TestPartial: a condition does not hold
  TestPartial --> Partial: all four conditions hold
  TestPartial --> NoGo: a condition does not hold
  RustGo --> [*]
  SingleExecutableGo --> [*]
  Partial --> [*]
  NoGo --> [*]
  Refused --> [*]
```

| From | Event | Guard | To | Effect |
|---|---|---|---|---|
| Validating | check | a record is not valid against its schema (a launch probe on Claude Code that records a decision of a started arm as not produced included, C008-IF-006), a needed record is missing, the speed records are not of one unchanged REF-WIN session or the warm record of the Node arm with the compile cache is refused, commits differ, or the guard test record holds a reference miss | Refused | stop with C008-ERR-010, C008-ERR-011, C008-ERR-012, C008-ERR-013 or C008-ERR-014; no summary written |
| Validating | check | all checks pass; a differing decision, a failing guard test row, a platform target not built or a refused timing record of a native arm is no refusal (C008-INV-37), nor is a record that a build record not built rules out, such as the probes and the guard test record of an arm not built on REF-WIN (C008-ERR-011) | Computing | — |
| Computing | compute | — | TestRustGo | every condition of every conclusion is computed before any is tested, so that the summary holds all 13 (C008-REQ-408); the parity conditions by §3.1, the launch conditions by §3.2, the speed conditions by §3.3 |
| TestRustGo | test | parity of the Rust guard (§3.1), its launch (§3.2) and fail-safe gates, its speed bar at half the reference (§3.3), effort within 12 maintainer-weeks; an effort without a figure, because no line was ported, does not hold (C008-REQ-402, C008-REQ-403, C008-REQ-418) | RustGo or TestSingleExecutableGo | — |
| TestSingleExecutableGo | test | parity of the Bun arm (§3.1), its launch (§3.2) and fail-safe gates, its speed bar at the reference (§3.3; C008-REQ-404) | SingleExecutableGo or TestPartial | — |
| TestPartial | test | parity, launch, fail-safe and speed bar of the Rust guard as for Rust go (C008-REQ-405) | Partial or NoGo | partial: `partial_moves` written (C008-REQ-406) |
| RustGo, SingleExecutableGo, Partial, NoGo | — | — | end | summary and generated report parts written (C008-REQ-401) |

### 3.1 Parity condition of a native arm

The parity condition of an arm holds only when no row below fails it. Each failing input is a finding: the summary
states it in the condition's measured value (C008-IF-008 `parityCondition`) and the report lists it, and it rules out
every conclusion that needs that arm's safety gates.

| Input | The parity condition does not hold when | Measured value | Source |
|---|---|---|---|
| Build records of the arm: REF-WIN and the runner of each of the six platform targets | one says not built | `not_built` lists the platform target | Q-gates-01; C008-REQ-402, C008-REQ-211; C008-INV-35 |
| Parity results of the arm: REF-WIN and each runner whose build record says built | one shows a differing decision, an error reading included, or a false allow | `differing`, `false_allows`, `error_readings` | C008-REQ-402; C008-REQ-113, C008-REQ-114 |
| Guard test record (C008-IF-011; Rust guard only) | a row fails: the Rust guard misses an expectation that the Node reference meets (a reference miss never gets here: it stops the generator in Validating, C008-ERR-014) | `guard_test_failures`; null for the Bun arm, and for a Rust guard not built on REF-WIN, which has no guard test record and fails on `not_built` | Q-parity-01; C008-REQ-419; C008-INV-36, C008-INV-42 |

### 3.2 Launch condition of a native arm

The launch condition of an arm holds only when no row below fails it (C008-INV-40; C008-IF-008 `launchCondition`).

| Input | The launch condition does not hold when | Measured value | Source |
|---|---|---|---|
| REF-WIN build record of the arm | it says not built, so that no launch probe exists | `not_built_on_ref_win` | C008-ERR-011; C008-INV-24, C008-INV-34 |
| Each launch probe of the arm, on either probe host | the host did not start the arm | `not_started` | C008-REQ-402; C008-TS-304 |
| Each launch probe on Claude Code | the allow call did not run or the deny call was not blocked (a decision "not-applied"), whether the arm decided otherwise or the host did not apply its decision; a started arm's decision cannot be "not-produced" there (C008-IF-006) | `not_applied` | C008-REQ-402, C008-REQ-302 |
| Each launch probe on Copilot CLI | a decision that the arm produced was not applied; a decision that the probe could not produce, stated with its reason, does not fail it | `not_applied`; `not_produced` reported | C008-REQ-402, C008-REQ-302 |

### 3.3 Speed condition of a native arm

The speed condition compares warm p95 values of one unchanged REF-WIN bench session (C008-IF-008 `speedCondition`;
Q-refused-01).

| Input | Outcome | Measured value | Source |
|---|---|---|---|
| Warm timing record of the Node arm with the compile cache (the reference) | refused, or from another or a changed session: no condition is computed; the generator stops in Validating with C008-ERR-012 (missing: C008-ERR-011) | — | C008-REQ-403, C008-REQ-404; C008-INV-34 |
| Warm timing record of the arm (Rust guard or Bun arm), measured | the condition holds when the arm's warm p95 divided by the reference's is at most 0.5 (Rust guard) or at most 1.0 (Bun arm) | `arm_p95_ms`, `reference_p95_ms`, `ratio` | C008-REQ-403, C008-REQ-404 |
| Warm timing record of the arm, refused (C008-ERR-007) | the condition does not hold | `arm_p95_ms` and `ratio` null, `arm_refusal_code` | C008-REQ-403, C008-REQ-404; C008-INV-34 |

## 4. Process of the Rust guard (C008-COMP-001)

One hook call, one process (C008-IF-001). The fault injection point of C008-IF-001 §Fault injection sits between
Parsed and Deciding.

```mermaid
stateDiagram-v2
  [*] --> Started
  Started --> UsageDeny: argument vector other than one guard form
  Started --> Reading: guard-path or guard-bash
  Reading --> Parsed: standard input read to its end
  Parsed --> Deciding: no fault switch
  Parsed --> Faulted: SDD_TEST_FAULT holds hook-decision-throw
  Reading --> Faulted: unhandled error or panic
  Deciding --> Faulted: unhandled error or panic
  Deciding --> Allowed: allow
  Deciding --> Denied: deny
  UsageDeny --> [*]: exit 2
  Allowed --> [*]: exit 0
  Denied --> [*]: exit 2
  Faulted --> [*]: exit 3
```

| From | Event | Guard | To | Effect |
|---|---|---|---|---|
| Started | argument check | not exactly one argument `guard-path` or `guard-bash` | UsageDeny | one line C008-ERR-001 on standard error; exit 2 (C008-REQ-420) |
| Started | argument check | one guard form | Reading | — |
| Reading | end of standard input | — | Parsed | bytes decoded as UTF-8 with U+FFFD replacement; a read failure counts as empty input; text that is no JSON object is no hook input, which the decision denies (C008-IF-001 Inputs) |
| Parsed | fault check | `SDD_TEST_FAULT` holds the switch `hook-decision-throw` | Faulted | the guard raises an error it does not handle, a panic, before any decision (C008-REQ-120; C008-TS-119) |
| Parsed | decide | otherwise | Deciding | the decision of the guard form from the hook input, the working folder, the file system and `CLAUDE_PLUGIN_DATA` |
| Reading, Deciding | fault | an error the guard does not handle, a panic included | Faulted | — |
| Deciding | decision | allow | Allowed | nothing written; exit 0 (C008-REQ-103) |
| Deciding | decision | deny | Denied | one line `<rule code>: <message>`, its line feeds and carriage returns written as `\n` and `\r` (C008-REQ-119; C008-IF-001 Output); exit 2 (C008-REQ-104) |
| Faulted | panic hook or error path | — | end | one line `C008-ERR-002: Internal error: <detail>`, escaped as a deny line; the hook calls the process exit with 3 itself, so the release profile's `panic` setting does not change the code (C008-REQ-105) |
