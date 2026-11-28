---
id: "C008-CAP-01"
artifact: spec/requirements
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Rust guard spike and parity"
---
# C008-CAP-01 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: "spec evidence E-nn" is `../../evidence/spec-evidence.md`, "ideation
survey E-nn" is `../../../00-ideation/evidence/baseline-survey.md`. Every requirement is ADDED: the change alters no living
requirement (`../../10-context/current-state.md`). The guard forms are the Claude Code forms only (Q-scope-01, which
settles Q-entry-01). Components: `../../60-architecture/architecture.md` §2. Acceptance: `acceptance.md`.

The requirements of the Rust guard (C008-REQ-101 to C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420) are
targets of the port, not conditions for closing the change (Q-parity-01; C008-CON-06): a miss at the end of the spike is
a differing decision of a parity result (C008-REQ-112) or a failing case of the Rust guard tests (C008-REQ-419); the
report lists it (C008-REQ-409, C008-REQ-419) and it rules out a go for the Rust guard (C008-REQ-402). All of them are
Must: each has finding scenarios whose failing rows rule out Rust go and partial. C008-REQ-420 carries the ledger's
next REQ number, outside the 1xx block of this capability.

### C008-REQ-101 — Path-guard form: the decisions of `sdd guard-path` as target
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the Rust guard is started with the argument `guard-path` and a hook input on standard input, THE Rust guard SHALL return the decision, allow or deny, that `sdd guard-path` returns for the same hook input, working folder, environment variables and file system.
- **Rationale:** target of the port, not a condition for closing the change (Q-parity-01; C008-CON-06): a case on which the Rust guard misses this decision is a differing decision, listed by the report and ruling out a go for the Rust guard (C008-REQ-402, C008-REQ-409, C008-REQ-419). Source: ideation §8 bullet 2; C008-DEC-002; Q-scope-01. Contract reproduced: spec evidence E-1, E-4, E-6, E-7; inputs outside the hook JSON: E-28, E-29. Covers the deny of an empty or malformed input (E-6; path cases PG-245 to PG-248). The path corpus records the decisions (E-18), checked through C008-REQ-112.
- **Stories:** C008-US-101
- **Components:** C008-COMP-001
- **Priority:** Must
- **Acceptance:** C008-AC-101.1, C008-AC-101.2, C008-AC-101.3

### C008-REQ-102 — Bash-guard form: the decisions of `sdd guard-bash` as target
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the Rust guard is started with the argument `guard-bash` and a hook input on standard input, THE Rust guard SHALL return the decision that `sdd guard-bash` returns for the same hook input, working folder, environment variables and file system, with the same rule code on a deny.
- **Rationale:** target of the port, as C008-REQ-101 (Q-parity-01; C008-CON-06); for a shell case, another rule code is a differing decision too (glossary delta). Source: spec evidence E-2, E-8 to E-12 (decision order, tokeniser, allowlist constants, writing-commands table), E-29, E-31 (`CLAUDE_PLUGIN_DATA`); rule codes `GUARD-BASH-001` and `GUARD-BASH-002` (E-9). Covers the raw inputs BG-271 to BG-273 and the case without `cwd` BG-277 (E-19). The shell corpus records decision and rule code (E-19, E-23).
- **Stories:** C008-US-101
- **Components:** C008-COMP-001
- **Priority:** Must
- **Acceptance:** C008-AC-102.1, C008-AC-102.2, C008-AC-102.3

### C008-REQ-103 — Silent allow
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the Rust guard allows a tool call, THE Rust guard SHALL exit with code 0 and write nothing to standard output or standard error.
- **Rationale:** target of the port, as C008-REQ-101 (Q-parity-01). Spec evidence E-1, E-2; exit 0 allows the call on Claude Code (E-39, the comment at `src/cli/commands.ts:486`). The parity driver reads any other output as an error reading (C008-REQ-109).
- **Stories:** C008-US-101
- **Components:** C008-COMP-001
- **Priority:** Must
- **Acceptance:** C008-AC-103.1

### C008-REQ-104 — Deny with exit code 2 and the rule code on standard error
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the Rust guard denies a tool call, THE Rust guard SHALL exit with code 2, write nothing to standard output, and write one line to standard error that begins with the rule code of the decision followed by a colon.
- **Rationale:** target of the port, as C008-REQ-101 (Q-parity-01). Spec evidence E-1, E-2, E-9, E-17; the corpus test reads the rule code as the text before the first colon (E-23). The rest of the message is not compared: the parity verdict is the exit code and the rule code (Q-scope-01, recommended option). Line breaks in the message: C008-REQ-119.
- **Stories:** C008-US-101
- **Components:** C008-COMP-001
- **Priority:** Must
- **Acceptance:** C008-AC-104.1

### C008-REQ-105 — Exit code 3 on an internal fault
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an error that the Rust guard does not handle occurs before it has decided, THEN THE Rust guard SHALL exit with code 3, write nothing to standard output, and write one line to standard error that names the fault.
- **Rationale:** target of the port, as C008-REQ-101 (Q-parity-01). The TypeScript guard ends such a fault with exit 3 and an `Internal error:` line (spec evidence E-5); an empty or malformed input is no fault but a deny (E-6; C008-REQ-101, C008-REQ-102). A Rust panic ends with another exit code unless the guard handles it, so this keeps the exit codes of the Node arm. Fault injection point of its scenario: C008-REQ-120. What each probe host does with exit code 3 is a fail-safe case (C008-REQ-303). Must, not Should: the rows of C008-TS-119 are finding scenarios, so leaving this out fails the Rust guard's parity gate and rules out Rust go and partial (Q-parity-01; C008-REQ-402).
- **Stories:** C008-US-101
- **Components:** C008-COMP-001
- **Priority:** Must
- **Acceptance:** C008-AC-105.1

### C008-REQ-106 — One process per case
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the parity driver runs an arm over the guard corpora, THE parity driver SHALL start one process of the arm for each applicable case, in the guard form of the case's corpus, with the case's hook input as its whole standard input.
- **Rationale:** ideation §8 bullet 3; C008-CON-03; the process boundary that a host uses (spec evidence E-4). Precedents: E-26, E-27 (no test runs a whole corpus through a spawned `guard-path` or `guard-bash`). Applicable case: constitution glossary; for the guard forms every case applies except those of the platform rule and those whose host capability the platform lacks (spec evidence E-18, E-21).
- **Stories:** C008-US-102
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-106.1

### C008-REQ-107 — Hook input, fixture and working folder, the same for every arm
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE parity driver SHALL give each case, by the same rules for every arm, the hook input and the fixture that the in-process corpus test of its corpus builds for it, and the repository root, the folder from which the in-process corpus tests run, as the working folder of its process.
- **Rationale:** spec evidence E-20 to E-23 (`hookInput`, `buildFixture`, `bashHookInput`; `buildFixture` is reusable unchanged, E-22); a relative `cwd` resolves against the guard process's working folder (E-29), so every arm gets the one folder in which the in-process tests resolve it. The same rules for every arm leave the executable as the only difference between arms (C008-CON-09). The corpora at the comparison commit are the single reference (C008-CON-03).
- **Stories:** C008-US-102
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-107.1

### C008-REQ-108 — Environment of a case's process
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the parity driver starts the process of a case, THE parity driver SHALL give it the parent's environment without `SDD_DEBUG` and `SDD_TEST_FAULT`, with each variable of the case's `env` object set to its value, or removed where the value is null.
- **Rationale:** the stub of a case must reach the child's environment, null meaning absent (spec evidence E-24); 12 shell cases carry `env`, on `CLAUDE_PLUGIN_DATA` (E-19, E-31); `SDD_DEBUG` adds trace lines to standard error, and the precedent `runBundled` removes both variables (E-27, E-32). Removing `SDD_TEST_FAULT` keeps the fault seam of the Rust guard (C008-REQ-120) out of every parity run.
- **Stories:** C008-US-102
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-108.1

### C008-REQ-109 — Reading of a case's process
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE parity driver SHALL read a case's process as allow when it exits with code 0 with both output streams empty; as deny, with the text before the first colon of standard error as rule code, when it exits with code 2 with standard output empty and standard error one line, with or without a final line feed, that holds a colon after at least one other character; and as an error reading otherwise, an exit with code 2 whose standard-error line holds no such colon included.
- **Rationale:** the output of the guard forms (C008-REQ-103, C008-REQ-104; spec evidence E-1, E-2); rule code read as the corpus test reads it (E-23), and a deny line without a rule code before a colon does not meet C008-REQ-104, so it is no deny; every other outcome an error, as in the replay precedent (E-26). The reading checks the output of the Rust guard as well as its decision.
- **Stories:** C008-US-102
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-109.1

### C008-REQ-110 — Limit per case
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a case's process has not ended 60 s after its start, THEN THE parity driver SHALL end the process and record an error reading for the case.
- **Rationale:** the limit of the spawn precedent, `HOOK_TIMEOUT_MS = 60_000` (spec evidence E-26); one process that does not end must not stop the run.
- **Stories:** C008-US-102
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-110.1

### C008-REQ-111 — Fixture folders removed
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a run of the parity driver ends, with or without errors, THE parity driver SHALL remove every fixture folder that it built.
- **Rationale:** `buildFixture` builds in a new folder under the operating system's temporary folder, and its cleanup removes the base (spec evidence E-22); the driver runs every arm on REF-WIN and the native arms on five runners (C008-REQ-113, C008-REQ-114).
- **Stories:** C008-US-102
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-111.1

### C008-REQ-112 — Parity result of a run
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the parity driver finishes a run of an arm on a platform, THE parity driver SHALL write the parity result: the arm with the versions that built and ran it, the platform, the commit given for the run, with which both corpus files agree, the number of applicable cases, the number of differing decisions, the number of false allows, each differing case with its expected decision and its reading, and each case not run with the rule that excluded it.
- **Rationale:** ideation §4.1 item 3; C008-DEC-002 consequences (zero differing decisions and zero false allows); platform rule and host capability: constitution glossary, spec evidence E-18, E-21. The commit matters: the shell corpus holds 453 cases at commit 5cde1b1 and 456 in the working tree of 2026-11-27 (spec evidence E-19; C008-AS-01), so the corpora are committed before a run and a corpus file that differs from the named commit stops the run (C008-REQ-121).
- **Stories:** C008-US-103
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-112.1

### C008-REQ-113 — Every built arm on REF-WIN
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE parity driver SHALL produce a parity result on REF-WIN at the comparison commit for the Node arm and for each native arm built on REF-WIN.
- **Rationale:** C008-CON-03, C008-CON-04. The Node arm's result checks the driver (C008-NFR-301); the Bun arm's result shows whether Bun's Node compatibility holds for the guard code on Windows (C008-US-201; ideation §9 row 4); the Rust guard's result is the parity of the port (C008-US-103). A native arm that did not build on REF-WIN has no parity result there, so it fails its safety gates (C008-REQ-402; Q-gates-01); its failed build is recorded (C008-REQ-211) and the spike goes on (C008-REQ-202). The report generator asks for the same results (C008-ERR-011).
- **Stories:** C008-US-102, C008-US-103, C008-US-201
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-113.1

### C008-REQ-114 — Native arms on the runners
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the Rust guard or the Bun arm has been built for a platform target other than Windows x64 on its runner, THE parity driver SHALL produce a parity result for that arm on that runner.
- **Rationale:** per-platform expectations and platform-bound fixtures make parity a per-platform fact (spec evidence E-18, E-22); ideation §8 bullet 7. The safety gates read the parity results of an arm on every platform target, so a platform target for which the arm did not build fails the arm's parity gate (C008-REQ-402; Q-gates-01). Windows x64 is measured on REF-WIN (C008-REQ-113).
- **Stories:** C008-US-103
- **Components:** C008-COMP-006, C008-COMP-008
- **Priority:** Must
- **Acceptance:** C008-AC-114.1

### C008-REQ-115 — Hours in the effort record
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE effort record SHALL state the working hours spent on the Rust guard's code, its tests and its parity fixes, apart from the hours spent on the rest of the spike and, if the stretch step is reached, from those spent on the Rust sdd-mcp server.
- **Rationale:** C008-DEC-002 consequences ("hours spent"); the hours of the Rust guard are the input of the extrapolated effort (C008-REQ-412); the parity driver, the spike bench, the probes and the report are no part of a port. The time box and the stop limit of the spike are set in 20-plan (C008-CON-07).
- **Stories:** C008-US-104
- **Components:** C008-COMP-010
- **Priority:** Must
- **Acceptance:** C008-AC-115.1

### C008-REQ-116 — Lines in the effort record
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE effort record SHALL state, for each module of ideation survey §8.1, the non-empty TypeScript lines ported beside the module's total of non-empty lines, and the non-empty lines of Rust written, product code and tests apart, all counted at the comparison commit.
- **Rationale:** C008-DEC-002 consequences ("lines ported"); counted as the ideation survey counts them (non-empty lines, ideation survey header), so that they scale over its module sizes (C008-REQ-412). The ported lines of a module are those of the functions, constants and types that the Rust code reproduces; the module's total beside them shows how much of it is ported (C008-IF-007 `lines.typescript_ported`). Their sum divides the hours in C008-REQ-412; a sum of 0: C008-REQ-418.
- **Stories:** C008-US-104
- **Components:** C008-COMP-010
- **Priority:** Must
- **Acceptance:** C008-AC-116.1

### C008-REQ-117 — Authoring mode in the effort record
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE effort record SHALL state the authoring mode of the spike's Rust code and, when both ways of writing were used, the share of the hours of each.
- **Rationale:** Q-effort-02 (the plan sets the mode with P-01; the record states the mode used); C008-AS-03 reads the hours as the effort of one fluent maintainer, which agent-written code changes.
- **Stories:** C008-US-104
- **Components:** C008-COMP-010
- **Priority:** Must
- **Acceptance:** C008-AC-117.1

### C008-REQ-118 — Crates and licences in the effort record
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE effort record SHALL list every linked crate of the Rust guard, and of the Rust sdd-mcp server if built, with its version and its licence expression, and the build-only crates apart.
- **Rationale:** C008-DEC-002 consequences ("crates pulled in with their licences"); input for C001-REQ-1114 in a migration (`../../10-context/current-state.md`); the check against the licence allowlist is C008-NFR-801.
- **Stories:** C008-US-104
- **Components:** C008-COMP-010
- **Priority:** Must
- **Acceptance:** C008-AC-118.1

### C008-REQ-119 — Line breaks of a deny message escaped
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the Rust guard denies a tool call whose deny message holds a carriage return or a line feed, THE Rust guard SHALL write each of them on standard error as the two-character escape `\r` or `\n`.
- **Rationale:** target of the port, as C008-REQ-101 (Q-parity-01). Keeps the deny on one line (C008-REQ-104) when the target path or the command holds a line break. The bash guard already quotes the command with `JSON.stringify`, which writes these escapes (C008-IF-001 Output), so the bash form's message stays that of the Node arm. The path guard writes the target path as given (C008-IF-001 Output), so the Node arm's deny of a path that holds a line feed takes two lines; no path case holds a line break, so that difference lies outside the corpora and outside the parity verdict, and the report records it with the other deny-message differences (C008-IF-009 §2, Limits). Escaping these two characters only keeps every other message as the Node arm writes it.
- **Stories:** C008-US-101
- **Components:** C008-COMP-001
- **Priority:** Must
- **Acceptance:** C008-AC-119.1

### C008-REQ-120 — Fault seam of the Rust guard
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE the Rust guard's environment sets `SDD_TEST_FAULT` to a comma-separated list that holds `hook-decision-throw`, THE Rust guard SHALL raise an error that it does not handle after it has read the hook input and before it decides.
- **Rationale:** the fault injection point of the scenario of C008-REQ-105 (C008-AC-105.1), named and read as the fault seam of the TypeScript `hook guard` is (spec evidence E-32). `guard-path` and `guard-bash` read no `SDD_TEST_FAULT`, so the Node reference has no such point and that scenario runs on the Rust guard alone. Read from the environment, the seam lets the Rust guard tests run against the release build. The parity driver removes `SDD_TEST_FAULT` from every case's environment (C008-REQ-108), so no parity run reaches the seam; the binary is not shipped (C008-NG-03). Target of the port, as C008-REQ-101 (Q-parity-01). Must, not Should: without the seam the rows of C008-TS-119 and C008-TS-154 fail, and those finding scenarios rule out Rust go and partial (Q-parity-01; C008-REQ-402).
- **Stories:** C008-US-101
- **Components:** C008-COMP-001
- **Priority:** Must
- **Acceptance:** C008-AC-120.1, C008-AC-120.2

### C008-REQ-121 — Corpora that differ from the commit of the run
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a corpus file differs from the same file at the commit given for the run, THEN THE parity driver SHALL stop with the error C008-ERR-004 before it starts the first case, writing no parity result.
- **Rationale:** the parity result names that commit (C008-REQ-112), so its cases must be the committed ones: the corpora are the single reference (C008-CON-03), and the working tree of 2026-11-27 holds three uncommitted shell cases (spec evidence E-19; C008-AS-01). Error catalogue: C008-ERR-004.
- **Stories:** C008-US-102
- **Components:** C008-COMP-006
- **Priority:** Must
- **Acceptance:** C008-AC-121.1

### C008-REQ-420 — Argument vector other than one guard form
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the Rust guard is started with an argument vector other than the single argument `guard-path` or the single argument `guard-bash`, THEN THE Rust guard SHALL exit with code 2, write nothing to standard output, and write one line to standard error that begins with `C008-ERR-001:`.
- **Rationale:** C008-IF-001 Commands, last row; error catalogue C008-ERR-001. A deny, not a fault: a hook command wired with a wrong argument then blocks the call instead of letting it through, on a host that fails open on other exit codes (C008-REQ-303). No host and no spike tool passes another vector, and the Node and Bun arms answer through the sdd CLI's own option parsing (spec evidence E-3), so no corpus case and no Node reference covers it. Target of the port, as C008-REQ-101 (Q-parity-01): C008-TS-149 is a finding scenario, its rows recorded in the guard test record (C008-IF-011) and counted in the Rust guard's parity condition (C008-REQ-402), because a Rust guard that allowed an unknown argument vector would let a miswired hook call through. Must for the same reason as C008-REQ-105. Number: the ledger's next REQ, outside the 1xx block of this capability.
- **Stories:** C008-US-101
- **Components:** C008-COMP-001
- **Priority:** Must
- **Acceptance:** C008-AC-420.1
