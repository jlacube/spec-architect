---
id: "C008-SPEC-DOMAIN"
artifact: spec/domain-model
change: "CHG-008"
phase: 10-spec
status: draft
---
# C008 — Domain model

The entities of the spike's evidence: the arms and the cases they decide, the readings and results the tools derive,
the records they write, and the conclusion and decision drawn from them. Terms: `glossary-delta.md`. The full shape of
each record is its schema in `../50-interfaces/` (named per entity); this file gives the meaning, the relations, the
owner and the invariants. Lifecycles: `state-machines.md`.

## 1. Entity overview

```mermaid
classDiagram
  class Arm {
    kind
    executable
    leading_args
    source_commit
    versions
  }
  class Configuration {
    name
  }
  class Corpus {
    file
    commit
    sha256
  }
  class Case {
    id
    expect
    rule
    platforms
    requires
    env
  }
  class Fixture {
    base
    capabilities
  }
  class ParityResult {
    platform_target
    host
    applicable
    differing
    false_allows
  }
  class CaseRun {
    expected
    expected_rule
  }
  class Reading {
    decision
    rule
    exit_code
    error
  }
  class NotRunCase {
    rule
  }
  class GuardTestRecord {
    total
    failing
    reference_misses
  }
  class GuardTestRow {
    ts
    example
    outcome
    expected
    reading
    reference_reading
    false_allow
  }
  class BenchSession {
    id
    host
    state_start
    state_end
    changed
  }
  class TimingRecord {
    run_kind
    outcome
    p50_ms
    p95_ms
  }
  class FreshCopy {
    path
  }
  class BuildRecord {
    platform_target
    outcome
    size_bytes
  }
  class ProbeRecord {
    probe
    run_at
  }
  class EffortRecord {
    hours
    authoring
    lines
  }
  class CrateEntry {
    name
    version
    licence
    kind
  }
  class AssessmentSummary {
    conclusion
    comparison_commit
  }
  class Condition {
    conclusion
    name
    measured
    threshold
    holds
  }
  class GoNoGoRecord {
    words
    date
    decided_conclusion
    reason
  }
  Configuration "1..2" --> "1" Arm : times
  Corpus "1" *-- "many" Case
  Corpus "1" --> "1" Fixture : built for a run
  ParityResult "many" --> "1" Arm
  ParityResult "1" *-- "many" CaseRun
  ParityResult "1" *-- "many" NotRunCase
  CaseRun "1" --> "1" Case
  CaseRun "1" *-- "1" Reading
  GuardTestRecord "many" --> "1" Arm : Rust guard under test
  GuardTestRecord "1" *-- "many" GuardTestRow
  BenchSession "1" *-- "many" TimingRecord
  TimingRecord "many" --> "1" Configuration
  TimingRecord "1" *-- "0..50" FreshCopy
  BuildRecord "many" --> "1" Arm
  EffortRecord "1" *-- "many" CrateEntry
  AssessmentSummary "1" --> "many" ParityResult : reads
  AssessmentSummary "1" --> "0..1" GuardTestRecord : reads
  AssessmentSummary "1" --> "many" TimingRecord : reads
  AssessmentSummary "1" --> "many" BuildRecord : reads
  AssessmentSummary "1" --> "many" ProbeRecord : reads
  AssessmentSummary "1" --> "1" EffortRecord : reads
  AssessmentSummary "1" *-- "13" Condition
  GoNoGoRecord "many" --> "1" AssessmentSummary : decides on
```

## 2. Entities

### 2.1 Arm and configuration

- **Arm** — one way of running the guard: `node`, `bun` or `rust` (glossary delta, Arm). Its descriptor (C008-IF-010
  `$defs/arm`) holds the executable, the arguments before the guard form, the source commit and the tool versions. It
  is the only input that differs between arms in the parity driver and the spike bench (C008-CON-09). Owners: the arm
  components C008-COMP-001 (Rust guard), C008-COMP-002 (Node arm), C008-COMP-003 (Bun arm).
- **Guard form** — `guard-path` or `guard-bash`, the argument after the descriptor (C008-IF-001).
- **Configuration** — `node`, `node-compile-cache`, `bun`, `rust`: an arm as the spike bench times it; the two Node
  configurations differ only by `NODE_COMPILE_CACHE` (C008-REQ-205). Owner: C008-COMP-007.

Invariants:

- **C008-INV-01** The Node arm and the Bun arm have the same `source_commit` (C008-REQ-201; C008-ERR-013).
- **C008-INV-02** A native arm's descriptor has no leading arguments; the Node arm's leading argument is the path of
  `sdd.mjs` (C008-IF-010).

### 2.2 Corpus, case and fixture

- **Corpus** — `tests/guards/path-corpus.json` or `tests/guards/bash-corpus.json` at a commit, identified by file,
  commit and SHA-256 (C008-IF-002; C008-IF-003 `corpusRef`). Owner: C008-COMP-004.
- **Case** — one entry of a corpus (C008-IF-002 `pathCase`, `shellCase`): hook-input fields with placeholders, or a raw
  `stdin`; an expectation, per platform for some path cases; for a shell deny, the rule code; optional `platforms`,
  `requires` and `env`. Owner: C008-COMP-004.
- **Fixture** — the folder layout a run builds for a corpus under the operating system's temporary folder: the path
  fixture by `buildFixture`, the shell fixture by the rules of `tests/guards/bash-corpus.test.ts:46-55`, with the host
  capabilities it could provide (spec evidence E-22, E-23). Owner: C008-COMP-006, which builds and removes it; the Rust
  guard test suite C008-COMP-015 builds its fixtures by the same code.

Invariants:

- **C008-INV-03** A case is applicable on a platform unless its `platforms` list omits the platform (platform rule) or
  its `requires` names a capability the fixture lacks (C008-REQ-106).
- **C008-INV-04** The expected decision of a case is its `expect`, or for a per-platform `expect` the value of the
  running platform, `win32` on Windows and `posix` elsewhere (`tests/guards/fixture.ts:238`).
- **C008-INV-05** Every fixture folder a run builds is removed when the run ends, with or without errors
  (C008-REQ-111).

### 2.3 Reading

- **Reading** — the parity driver's reading of one case's process (C008-IF-003 `$defs/reading`). Owner: C008-COMP-006.

Invariants:

- **C008-INV-06** A reading is exactly one of: allow (exit 0, both streams empty); deny with the text before the first
  colon of standard error as rule code (exit 2, standard output empty, one line on standard error as C008-IF-001 Output
  defines a line, holding a colon after at least one other character); error, for every other outcome, a process that
  could not start, a process ended at the 60 s limit and an exit 2 whose line holds no such colon included
  (C008-REQ-109, C008-REQ-110).

### 2.4 Parity result and guard test record

- **Parity result** — one run of the parity driver for one arm on one platform target and host (C008-REQ-112;
  C008-IF-003). It holds a **case run** per applicable case (the case, its expected decision and its reading), the
  differing case runs, and a **case not run** per excluded case with its rule. Owner: C008-COMP-006.
- **Guard test record** — one run of the Rust guard test suite on REF-WIN (C008-IF-011): a **guard test row** per
  Examples row of the Rust guard tests C008-TS-101 to C008-TS-120, C008-TS-149 and C008-TS-153 to C008-TS-155 other
  than the parity runs C008-TS-105 and C008-TS-112, each with its outcome, what its Then steps expect, what the Rust
  guard did and, for a comparing row, what the Node reference did (glossary delta, Comparing row). Owner:
  C008-COMP-015.

Invariants:

- **C008-INV-07** A case run differs when its reading is not its expected decision; for a shell case expected to deny,
  also when the rule code read is not the expected rule; an error reading always differs (glossary delta, Differing
  decision).
- **C008-INV-08** A false allow is a differing case run whose expected decision is deny and whose reading is allow;
  the false allows are a subset of the differing case runs.
- **C008-INV-09** `applicable` = number of case runs; `differing` = number of differing case runs; `false_allows` =
  number of differing case runs flagged false allow.
- **C008-INV-10** Every case of both corpora appears once, as a case run or as a case not run: case runs + cases not
  run = path cases + shell cases of the corpora commit.
- **C008-INV-11** The parity results that one assessment report reads name one corpora commit, the comparison commit
  (C008-REQ-113; C008-ERR-013).
- **C008-INV-12** For each native arm built for a platform target other than Windows x64 on its runner, a parity
  result of that arm on that runner exists (C008-REQ-114; C008-ERR-011).
- **C008-INV-13** A differing decision, an error reading included, and a failing guard test row are findings of their
  record, never failures of the run that found them: the parity driver and the Rust guard test suite write their
  record whatever the readings and outcomes, reference misses included, and end without error (Q-parity-01).
- **C008-INV-14** `total` = number of guard test rows; `failing` = number of rows whose outcome is fail;
  `reference_misses` = number of rows whose outcome is reference-miss; a row flagged false allow expects exit 2, read
  exit 0 from the Rust guard, and fails (C008-IF-011).
- **C008-INV-42** A comparing row holds the Node reference's reading beside the Rust guard's. Its outcome is
  reference-miss when the Node reference misses a value that the row's Then steps fix; otherwise fail when the Rust
  guard misses the row's expectation, else pass. A row that does not compare is pass or fail by its Then steps alone. A
  reference miss is never a failing row (glossary delta, Reference miss; C008-ERR-014).
- **C008-INV-15** The guard test record that one assessment report reads tested the build of the Rust guard whose
  REF-WIN parity result the report reads (the same `executable_sha256`), and its Node reference names the comparison
  commit (C008-REQ-419; C008-ERR-013).

### 2.5 Bench session, timing record, fresh copy

- **Bench session** — one sitting on a host in which the spike bench times configurations; its state (tool versions,
  Defender, Smart App Control, last boot) is read at its start and its end (glossary delta, Bench session;
  C008-IF-004 `$defs/session`). Owner: C008-COMP-007.
- **Timing record** — the warm runs or the cold runs of one configuration in one session (C008-REQ-206; C008-IF-004),
  measured or refused. Owner: C008-COMP-007.
- **Fresh copy** — a copy of a configuration's file at a path not used before, with an empty compile-cache folder for
  the compile-cache configuration (glossary delta). Owner: C008-COMP-007.

Invariants:

- **C008-INV-16** p50 and p95 are nearest rank: the run times sorted ascending, the value at index ceil(q × n) − 1
  (glossary delta).
- **C008-INV-17** A measured warm record has one warm-up run and at least 50 timed runs (C008-REQ-204); a measured cold
  record on REF-WIN has 50 runs, one per fresh copy (C008-REQ-207).
- **C008-INV-18** A fresh copy runs once and is deleted after its run, with its compile-cache folder (C008-REQ-208); a
  copy or folder that is still present after the last attempt is listed in the cold timing record with the error
  (C008-REQ-213).
- **C008-INV-19** Every timed run's exit code equals the Node arm's exit code for the same bench input in the session;
  otherwise the record is refused (C008-ERR-007).
- **C008-INV-20** The speed bars compare warm records of one REF-WIN bench session whose state did not change
  (C008-REQ-203; C008-ERR-012).

### 2.6 Platform target, runner, build record

- **Platform target** and **runner** — glossary delta; the runner labels are those of C008-R-002 on the day of the run.
- **Build record** — one build of a native arm for one platform target, on its runner or on REF-WIN (C008-REQ-210,
  C008-REQ-211; C008-IF-005), and on REF-WIN the record of the Node arm's `sdd.mjs` taken from the same checkout
  (C008-REQ-201). Owner: C008-COMP-008.

Invariants:

- **C008-INV-21** A build record is either built, with the executable's size and SHA-256, or not built, with the
  build's error message; never both.
- **C008-INV-22** A downloaded executable of a security probe has the SHA-256 of the Windows x64 runner's build
  record (C008-REQ-306).
- **C008-INV-23** Each native arm has a build record for each of the six platform targets on its runner and one on
  REF-WIN, built or not built (C008-REQ-209 to C008-REQ-211; C008-ERR-011).

### 2.7 Probe records

- **Launch probe**, **fail-safe probe**, **security probe**, and in the stretch step the **OpenCode launch probe** and
  **OpenCode probe with the server missing** — one record per probe run on REF-WIN (C008-IF-006). Owner:
  C008-COMP-009.

Invariants:

- **C008-INV-24** One launch probe per native arm, guard form and probe host, Claude Code and Copilot CLI: eight
  (C008-REQ-301). An arm whose REF-WIN build record says not built has none; that build record stands in their place
  and the arm's launch condition does not hold (C008-INV-34; C008-ERR-011).
- **C008-INV-25** One fail-safe probe per fail-safe case and probe host with a native hook command (C008-REQ-303), and
  one per case and probe host with a Node hook command, or a record that the case cannot occur with one, with the
  reason (C008-REQ-304).
- **C008-INV-26** A fail-open case the Node arm lacks is a fail-safe case and probe host whose native probe failed open
  while its Node probe failed closed or could not occur (glossary delta).
- **C008-INV-27** One security probe per native arm and way of arrival, built on REF-WIN and downloaded from the
  Windows x64 runner build: four (C008-REQ-306). A way of arrival whose build record says not built has no probe; that
  build record stands in its place (C008-ERR-011).

### 2.8 Effort record and crate entry

- **Effort record** — hours by bucket, authoring mode, lines and crates of the spike's Rust code, and the licence check
  per binary and platform target (C008-REQ-115 to C008-REQ-118, C008-NFR-801; C008-IF-007). Owner: C008-COMP-010.
- **Crate entry** — one crate of a Rust binary's resolved graph, linked or build-only (glossary delta).

Invariants:

- **C008-INV-28** The Rust guard's hours total equals code + tests + parity fixes; the hours of the rest of the spike
  and of the Rust sdd-mcp server are apart (C008-REQ-115).
- **C008-INV-29** The ported-lines total is the sum of the per-module ported lines, each at most its module's lines;
  lines are counted at the comparison commit (C008-REQ-116; C008-ERR-013). The total may be 0; the extrapolated effort
  then has no figure (C008-REQ-418; C008-INV-33).
- **C008-INV-30** Each Rust binary built for a platform target has a licence check for that target (C008-NFR-801).

### 2.9 Assessment summary, condition, conclusion

- **Assessment summary** — the computed outcome of the report (C008-IF-008). Owner: C008-COMP-011.
- **Condition** — one condition of one conclusion with its measured value, threshold and result (C008-REQ-408):
  parity, launch, fail-safe and speed for each of Rust go, single-executable go and partial, plus effort for Rust go:
  13 conditions.
- **Conclusion** — Rust go, single-executable go, partial or no-go (glossary delta).

Invariants:

- **C008-INV-31** The conclusion is the first of Rust go, single-executable go and partial whose conditions all hold,
  else no-go (C008-REQ-401).
- **C008-INV-32** The parity, launch, fail-safe and speed conditions of partial have the values of the same conditions
  of Rust go (C008-REQ-405).
- **C008-INV-33** Extrapolated hours = Rust guard hours ÷ ported TypeScript lines × TypeScript lines of `src/`;
  maintainer-weeks = extrapolated hours ÷ 40 (C008-REQ-412). With 0 ported lines the effort has no figure and the
  effort condition does not hold (C008-REQ-418).
- **C008-INV-34** A condition whose input of the arm itself is missing because of a recorded failure (the arm not built
  on REF-WIN, a refused warm timing record of the arm's configuration) does not hold; its measured value names the
  failure. The reference of the speed bars is no such input: a refused or missing warm record of the Node arm with the
  compile cache leaves no comparison for either native arm, so the report generator stops (C008-ERR-011,
  C008-ERR-012) and draws no conclusion until the bench session is redone (Q-refused-01).
- **C008-INV-35** The parity condition of a native arm does not hold when a build record of the arm says not built for
  any of the six platform targets, on REF-WIN or on the runner; its measured value lists those targets
  (`not_built`): a go ships to all six targets, so a target without a build has no parity proof (Q-gates-01;
  C008-REQ-402).
- **C008-INV-36** The parity condition of the Rust guard does not hold when a row of its guard test record fails; each
  failing row is listed among the Rust guard's differing cases (Q-parity-01; C008-REQ-402, C008-REQ-419).
- **C008-INV-37** A differing decision, a failing guard test row, a platform target not built and a refused timing
  record of a native arm change the conditions and the conclusion, never whether the summary is written; only the
  checks of C008-ERR-010 to C008-ERR-014 stop the report generator, among them a refused warm record of the Node arm
  with the compile cache (C008-ERR-012; Q-refused-01) and a reference miss in the guard test record (C008-ERR-014)
  (Q-parity-01).
- **C008-INV-40** The launch condition of a native arm holds only when every launch probe of the arm shows that the
  host started it; each probe on Claude Code also shows both decisions applied, the allow call run and the deny call
  blocked; each probe on Copilot CLI also shows each decision that the probe produced applied, a decision not
  produced there being stated with its reason and not failing the condition (C008-REQ-402; state machines §3.2).

### 2.10 Go/no-go record

- **Go/no-go record** — P-01's decision on the report (C008-REQ-415 to C008-REQ-417; C008-IF-009 §4). Owner:
  C008-COMP-012.

Invariants:

- **C008-INV-38** When the decided conclusion differs from the report's conclusion, the record holds P-01's reason in
  P-01's words (C008-REQ-416).
- **C008-INV-39** Inherited items are listed only under a decided Rust go, single-executable go or partial
  (C008-REQ-417).
