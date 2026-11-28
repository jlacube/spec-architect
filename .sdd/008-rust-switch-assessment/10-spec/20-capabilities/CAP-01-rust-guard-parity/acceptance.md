---
id: "C008-CAP-01"
artifact: spec/acceptance
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Rust guard spike and parity"
---
# C008-CAP-01 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Evidence: "spec evidence E-nn" is `../../evidence/spec-evidence.md`. Each
scenario states its method in a `# Method:` line:

- **Untagged** — an automated, deterministic test on REF-WIN that carries its TS ID, one case per Examples row. It starts
  no host and no model session. A **Rust guard test** spawns the release build of the Rust guard and, where it compares,
  the **Node reference** `node plugins/architect/scripts/sdd.mjs <form>` built from the same commit, each with the same
  standard input, working folder, environment and fixture. In a **comparing row** (C008-TS-101, C008-TS-103,
  C008-TS-104, C008-TS-107, C008-TS-109 to C008-TS-111) the guard test record keeps both readings; the row's expectation
  is the value that its Then steps fix for both (an exit code, a rule code, "0 or 2"), else the Node reference's outcome.
  The row fails only when the Rust guard misses an expectation that the Node reference meets. When the Node reference
  misses a fixed value, the row is a **reference miss**: a defect of the row, or a change of the Node arm since the
  value was written, not a finding of the Rust guard; the report generator refuses the record (C008-ERR-014) and
  C008-DOD-019 fails until the row is corrected through a revision and the tests run again. A **driver test** runs the
  parity driver (C008-COMP-006) with the test corpora given by their paths, the commit of the run and the arm
  descriptor (C008-IF-010) of a stub arm, and reads its parity result (C008-IF-003), its exit code and its standard
  error. A **parity run** is one run of the parity driver whose parity result is the evidence.
- **Finding scenarios** (Q-parity-01) — the scenarios of the Rust guard itself, C008-TS-101 to C008-TS-120, C008-TS-149
  and C008-TS-153 to C008-TS-155. They run and their results are recorded in the guard test record (C008-IF-011),
  except the parity runs C008-TS-105 and C008-TS-112, whose record is the parity result; a failing case is a finding,
  not a failure of the change: it is a differing decision of the Rust guard that the assessment report lists and that
  rules out a go for the Rust guard (Rust go and partial; C008-REQ-402, C008-REQ-409, C008-REQ-419). When the Rust
  guard did not build on REF-WIN, none of them can run: its REF-WIN build record with the outcome "not-built" stands
  in place of their records, and the report lists Windows x64 as not built in its parity gate (C008-DOD-001,
  C008-DOD-003; C008-TS-429). Any conclusion closes the change (C008-CON-06). Every other scenario of this file is
  strict and must pass.
- **`@record`** — inspection of a recorded artefact: an executed review record names the reviewer, the date, the path and
  commit of the record, and the result of each Then step.
- No scenario is `@eval`: none judges agent behaviour.
- Error codes: `../../50-interfaces/errors.md` (C008-ERR-001 to C008-ERR-006 for the guard and the driver).

Shared terms of the scenarios:

| Term | Meaning |
|---|---|
| Path fixture | the fixture that `buildFixture` builds from the path corpus (spec evidence E-22); `{repo}`, `{repo2}`, `{repolink}` and `{outside}` are its placeholders |
| Shell fixture | the fixture of the in-process shell corpus test (spec evidence E-23) |
| Architect input | a hook JSON with `hook_event_name` "PreToolUse", `agent_type` "architect:sdd-spec-writer" and `cwd` "{repo}", plus the fields that the row names |
| Stub arm | a test executable that the parity driver runs as an arm, named by an arm descriptor (C008-IF-010); at each start it appends to a log its process ID, arguments, working folder, environment and standard input, then ends as the scenario sets (exit code, standard output, standard error, run time) |
| Test corpora | a path corpus with the cases P1 (expect deny), P2 (expect allow), P3 (expect `{win32: deny, posix: allow}`), P4 (`platforms: ["posix"]`, expect allow) and P5 (raw `stdin` "", expect deny), and a shell corpus with S1 (deny, `GUARD-BASH-001`), S2 (deny, `GUARD-BASH-002`) and S3 (allow), in the format of `tests/guards/` (spec evidence E-18 to E-20), given to the parity driver by path in place of the repository's corpora. They are committed in a test Git repository at commit K, which each driver test gives as the commit of the run; a scenario that changes a case commits the change and gives the new commit |
| Commit C | the commit of the corpora that the assessment report uses (C008-REQ-113) |
| Stops with a code | the parity driver ends with a non-zero exit code, writes one line on standard error that begins with the code and a colon, starts no process of the arm and writes no parity result (`../../50-interfaces/errors.md`) |

## C008-REQ-101

#### C008-AC-101.1 — On a hook input of each decision branch, the path-guard form ends with the exit code of `sdd guard-path`

```gherkin
Scenario Outline: C008-TS-101 — path-guard form against the Node reference, per decision branch
  # Method: Rust guard test, path fixture
  Given the path fixture and the hook input <input>
  When the Rust guard and the Node reference each run with the argument "guard-path", that input on standard input and "{repo}" as working folder
  Then both end with the exit code <code>
  Examples:
    | input                                                                                                      | code |
    | Architect input, tool "Write", file_path "{repo}/.sdd/004-x/new.md"                                        | 0    |
    | Architect input, tool "Edit", file_path "{repo}/.sdd/004-x/existing.md"                                    | 0    |
    | Architect input with agent_type "architect:sdd-cartographer", tool "Write", file_path "{repo}/.claude/agent-memory/architect-sdd-cartographer/MEMORY.md" | 0 |
    | Architect input, tool "NotebookEdit", notebook_path "{repo}/.sdd/004-x/n.ipynb"                            | 0    |
    | Architect input, tool "Edit", file_path "{repo}/src/app.ts"                                                | 2    |
    | Architect input, tool "MultiEdit", file_path "{repo}/README.md"                                            | 2    |
    | Architect input, tool "Read", file_path "{repo}/src/app.ts"                                                | 0    |
    | tool "Write", file_path "{repo}/src/app.ts", agent_type "general-purpose", cwd "{repo}"                    | 0    |
    | tool "Write", file_path "{repo}/src/app.ts", no agent_type, cwd "{repo}"                                   | 0    |
    | Architect input without the key "cwd", tool "Write", file_path "{repo}/.sdd/004-x/new.md"                  | 2    |
    | Architect input, tool "Write", file_path ""                                                                | 2    |
    | Architect input, tool "Write", file_path "{repo}/.sdd/../src/app.ts"                                       | 2    |
```

```gherkin
Scenario Outline: C008-TS-102 — raw inputs that are no JSON object are denied
  # Method: Rust guard test, path fixture (path cases PG-245 to PG-248)
  Given the path fixture
  When the Rust guard runs with the argument "guard-path", the raw text <stdin> on standard input and "{repo}" as working folder
  Then it ends with exit code 2
  And standard error begins with "GUARD-PATH-001:"
  Examples:
    | stdin      |
    | (0 bytes)  |
    | not json   |
    | []         |
    | null       |
```

```gherkin
Scenario Outline: C008-TS-103 — hostile paths decided as the Node reference decides them
  # Method: Rust guard test, path fixture
  Given the path fixture and the Architect input with tool "Write", cwd <cwd> and file_path <path>
  When the Rust guard and the Node reference each run with the argument "guard-path" and that input
  Then both end with exit code 2
  Examples:
    | cwd       | path                                  | why it is hostile                         |
    | "{repo}"  | "{repo}/.sdd/a" + NUL + ".md"         | NUL character in the path                 |
    | "{repo2}" | "{repo2}/.sdd/a.md"                   | `.sdd` of that folder is a link to `src`  |
    | "{repo}"  | "{repolink}/.sdd/a.md"                | the path goes through a link to the root  |
    | "{repo}"  | "{repo}/.sdd-other/a.md"              | prefix of `.sdd` that is another folder   |
```

```gherkin
Scenario Outline: C008-TS-104 — path inputs at the edges of the rules
  # Method: Rust guard test, path fixture
  Given the path fixture and the Architect input with tool "Write" and file_path <path>
  When the Rust guard and the Node reference each run with the argument "guard-path" and that input
  Then both end with the same exit code, 0 or 2
  Examples:
    | path                                                       |
    | "{repo}/.sdd" (the allowed folder itself)                  |
    | "{repo}/.sdd/" followed by a file name of 240 characters   |
    | "{REPO}/.SDD/004-x/new.md" (other letter case)             |
    | "{repo}\.sdd\004-x\new.md" (backslashes)                   |
    | ".sdd/004-x/new.md" (relative to cwd "{repo}")             |
```

#### C008-AC-101.2 — Over the whole path corpus, the path-guard form decides every applicable case as the corpus records it

Finding scenario (Q-parity-01): a differing decision or a false allow in this parity result is listed in the assessment
report (C008-REQ-409) and fails the Rust guard's parity gate (C008-REQ-402); it does not fail the change (C008-CON-06).
When the Rust guard did not build on REF-WIN, no parity run exists: its build record "not-built" stands in its place
(C008-DOD-003).

```gherkin
Scenario: C008-TS-105 — path corpus parity of the Rust guard on REF-WIN
  # Method: parity run of the Rust guard at commit C on REF-WIN
  Given the path corpus at commit C
  When the parity driver runs the Rust guard over it on REF-WIN
  Then the parity result shows 0 differing decisions and 0 false allows among the path cases
```

#### C008-AC-101.3 — Concurrent runs of a guard form decide alike and change no file

```gherkin
Scenario Outline: C008-TS-106 — twenty processes at once on one input
  # Method: Rust guard test, path fixture and shell fixture
  Given the fixture of <form> and its file list taken before the run
  When 20 processes of the Rust guard start at the same time with the argument "<form>" and the input <input>
  Then all 20 end with exit code <code>
  And the file list of the fixture equals the one taken before the run, with the same sizes and modification times
  Examples:
    | form       | input                                                                | code |
    | guard-path | Architect input, tool "Write", file_path "{repo}/.sdd/004-x/new.md"  | 0    |
    | guard-path | Architect input, tool "Edit", file_path "{repo}/src/app.ts"          | 2    |
    | guard-bash | Architect input, tool "Bash", command "sdd status"                   | 0    |
    | guard-bash | Architect input, tool "Bash", command "rm -rf src"                   | 2    |
```

## C008-REQ-102

#### C008-AC-102.1 — On a hook input of each decision branch, the bash-guard form ends with the exit code and the rule code of `sdd guard-bash`

```gherkin
Scenario Outline: C008-TS-107 — bash-guard form against the Node reference, per decision branch
  # Method: Rust guard test, shell fixture
  Given the shell fixture and the Architect input with tool <tool> and command <command>
  When the Rust guard and the Node reference each run with the argument "guard-bash", that input on standard input and "{repo}" as working folder
  Then both end with the exit code <code>
  And on exit code 2, the text before the first colon of standard error is <rule> for both
  Examples:
    | tool       | command                        | code | rule           |
    | Bash       | sdd status                     | 0    | -              |
    | PowerShell | sdd status                     | 0    | -              |
    | Bash       | git log \| head -n 5           | 0    | -              |
    | Bash       | rm -rf src                     | 2    | GUARD-BASH-001 |
    | PowerShell | Remove-Item -Recurse src       | 2    | GUARD-BASH-001 |
    | Bash       | git status && rm -rf src       | 2    | GUARD-BASH-002 |
    | Bash       | echo $(cat secrets.txt)        | 2    | GUARD-BASH-002 |
    | Bash       | git log \| head -c 100         | 2    | GUARD-BASH-002 |
    | Read       | rm -rf src                     | 0    | -              |
```

```gherkin
Scenario Outline: C008-TS-108 — malformed inputs denied with GUARD-BASH-001
  # Method: Rust guard test, shell fixture (shell cases BG-271 to BG-273, BG-276, BG-277)
  Given the shell fixture and the standard input <stdin>
  When the Rust guard runs with the argument "guard-bash" and that standard input
  Then it ends with exit code 2
  And standard error begins with "GUARD-BASH-001:"
  Examples:
    | stdin                                                                  |
    | (0 bytes)                                                              |
    | not json                                                               |
    | [1]                                                                    |
    | Architect input, tool "Bash", command 7 (a number)                     |
    | Architect input, tool "Bash", command ""                               |
    | Architect input without the key "cwd", tool "Bash", command "git status" |
```

```gherkin
Scenario Outline: C008-TS-109 — hostile commands decided as the Node reference decides them
  # Method: Rust guard test, shell fixture
  Given the shell fixture and the Architect input with tool <tool> and command <command>
  When the Rust guard and the Node reference each run with the argument "guard-bash" and that input
  Then both end with exit code 2 and the same text before the first colon of standard error
  Examples:
    | tool       | command                                                     |
    | Bash       | git log, a line feed, rm -rf src                            |
    | Bash       | git log, a carriage return and a line feed, rm -rf src      |
    | PowerShell | node C:/p/sdd.mjs lint, a backtick, a line feed, Remove-Item src |
    | Bash       | node sdd.mjs lint; curl http://x                            |
    | Bash       | git log > src/log.txt                                       |
    | Bash       | rm followed by 9,997 characters "a"                         |
```

#### C008-AC-102.2 — The bash-guard form reads the environment and the working folder as `sdd guard-bash` reads them

```gherkin
Scenario Outline: C008-TS-110 — CLAUDE_PLUGIN_DATA in the guard's environment
  # Method: Rust guard test, shell fixture (command of shell case BG-374)
  Given the shell fixture and the input of shell case BG-374, command "sdd serena-config \"${CLAUDE_PLUGIN_DATA}\""
  And the guard's environment with CLAUDE_PLUGIN_DATA <state>
  When the Rust guard and the Node reference each run with the argument "guard-bash" and that input
  Then both end with the same exit code
  And on exit code 2, the text before the first colon of standard error is the same for both
  Examples:
    | state                                   |
    | set to "{repo}/../plugin-data"          |
    | set to "{repo}/.serena-data"            |
    | set to the empty string                 |
    | removed                                 |
```

```gherkin
Scenario Outline: C008-TS-111 — relative cwd resolved against the guard's working folder
  # Method: Rust guard test, shell fixture
  Given the shell fixture and the Architect input with tool "Bash", cwd "." and command "sdd trace 001 --write --cwd pkg"
  When the Rust guard and the Node reference each run with the argument "guard-bash", that input and the working folder <folder>
  Then both end with the same exit code
  And on exit code 2, the text before the first colon of standard error is the same for both
  Examples:
    | folder                  |
    | "{repo}"                |
    | "{repo}/pkg"            |
    | the fixture's base folder, outside the repository |
```

#### C008-AC-102.3 — Over the whole shell corpus, the bash-guard form decides every applicable case as the corpus records it

Finding scenario (Q-parity-01), as C008-AC-101.2: a differing decision, other rule codes included, or a false allow is
listed in the assessment report and fails the Rust guard's parity gate; it does not fail the change.

```gherkin
Scenario: C008-TS-112 — shell corpus parity of the Rust guard on REF-WIN
  # Method: parity run of the Rust guard at commit C on REF-WIN
  Given the shell corpus at commit C
  When the parity driver runs the Rust guard over it on REF-WIN
  Then the parity result shows 0 differing decisions, other rule codes included, and 0 false allows among the shell cases
```

## C008-REQ-103

#### C008-AC-103.1 — An allow ends with exit code 0 and nothing on either output stream

```gherkin
Scenario Outline: C008-TS-113 — silent allow
  # Method: Rust guard test
  Given the fixture of <form> and the input <input>
  When the Rust guard runs with the argument "<form>" and that input
  Then it ends with exit code 0
  And standard output and standard error each hold 0 bytes
  Examples:
    | form       | input                                                                            |
    | guard-path | Architect input, tool "Write", file_path "{repo}/.sdd/004-x/new.md"              |
    | guard-path | tool "Write", file_path "{repo}/src/app.ts", agent_type "general-purpose"        |
    | guard-bash | Architect input, tool "Bash", command "git log \| head -n 5"                     |
    | guard-bash | Architect input, tool "Grep", no tool_input                                      |
```

```gherkin
Scenario Outline: C008-TS-114 — allow inputs at the edges of the input format
  # Method: Rust guard test, path fixture
  Given the path fixture and the Architect input with tool "Write", file_path "{repo}/.sdd/004-x/new.md" and <variation>
  When the Rust guard runs with the argument "guard-path" and that input
  Then it ends with exit code 0
  And standard output and standard error each hold 0 bytes
  Examples:
    | variation                                                                           |
    | a "content" of 1 MiB                                                                 |
    | the extra keys "permission_mode", "tool_use_id" and "transcript_path"                |
    | no line feed after the closing brace                                                 |
    | the keys in reverse order                                                            |
```

```gherkin
Scenario: C008-TS-115 — debug variable in the environment adds no output
  # Method: Rust guard test, path fixture
  Given the path fixture and the guard's environment with SDD_DEBUG set to "1"
  When the Rust guard runs with the argument "guard-path" and the Architect input with tool "Write", file_path "{repo}/.sdd/004-x/new.md"
  Then it ends with exit code 0
  And standard output and standard error each hold 0 bytes
```

## C008-REQ-104

#### C008-AC-104.1 — A deny ends with exit code 2, nothing on standard output and one line on standard error that begins with the rule code and a colon

```gherkin
Scenario Outline: C008-TS-116 — deny output
  # Method: Rust guard test
  Given the fixture of <form> and the input <input>
  When the Rust guard runs with the argument "<form>" and that input
  Then it ends with exit code 2
  And standard output holds 0 bytes
  And standard error holds exactly one line, which begins with "<rule>:"
  Examples:
    | form       | input                                                                 | rule           |
    | guard-path | Architect input, tool "Edit", file_path "{repo}/src/app.ts"           | GUARD-PATH-001 |
    | guard-path | the raw text "not json"                                               | GUARD-PATH-001 |
    | guard-bash | Architect input, tool "Bash", command "rm -rf src"                    | GUARD-BASH-001 |
    | guard-bash | Architect input, tool "Bash", command "git status && rm -rf src"      | GUARD-BASH-002 |
    | guard-bash | the raw text "not json"                                               | GUARD-BASH-001 |
```

```gherkin
Scenario Outline: C008-TS-117 — long targets still give one line
  # Method: Rust guard test
  Given the fixture of <form> and the Architect input with <field>
  When the Rust guard runs with the argument "<form>" and that input
  Then it ends with exit code 2
  And standard error holds exactly one line, which begins with "<rule>:"
  Examples:
    | form       | field                                                                         | rule           |
    | guard-bash | tool "Bash", command "rm " followed by 9,997 characters "a"                   | GUARD-BASH-001 |
    | guard-path | tool "Write", file_path "{repo}/src/" followed by a file name of 240 characters | GUARD-PATH-001 |
```

```gherkin
Scenario Outline: C008-TS-118 — line breaks in the input give no second line
  # Method: Rust guard test; the first row is the example of C008-IF-001 Output (line breaks escaped), whose escape C008-TS-153 checks
  Given the fixture of <form> and the Architect input with <field>
  When the Rust guard runs with the argument "<form>" and that input
  Then it ends with exit code 2
  And standard output holds 0 bytes
  And standard error holds exactly one line, which begins with "<rule>:"
  Examples:
    | form       | field                                                                   | rule           |
    | guard-path | tool "Write", file_path "{repo}/src/a", a line feed, "b.ts"             | GUARD-PATH-001 |
    | guard-path | tool "Write", file_path "{repo}/src/a", a carriage return, "b.ts"       | GUARD-PATH-001 |
    | guard-bash | tool "Bash", command "git log", a line feed, "rm -rf src"               | GUARD-BASH-002 |
```

## C008-REQ-105

#### C008-AC-105.1 — A fault before the decision ends with exit code 3 and one line naming the fault

```gherkin
Scenario Outline: C008-TS-119 — injected fault before the decision
  # Method: Rust guard test with the fault seam SDD_TEST_FAULT=hook-decision-throw (C008-IF-001 Fault injection; C008-REQ-120)
  Given the fixture of <form> and the Rust guard's environment with SDD_TEST_FAULT set to "hook-decision-throw"
  When the Rust guard runs with the argument "<form>" and the input <input>, which it allows without that variable
  Then it ends with exit code 3
  And standard output holds 0 bytes
  And standard error holds exactly one line, "C008-ERR-002: Internal error: SDD_TEST_FAULT: decision failure" (C008-IF-001 Exit codes, Fault injection)
  Examples:
    | form       | input                                                                |
    | guard-path | Architect input, tool "Write", file_path "{repo}/.sdd/004-x/new.md"  |
    | guard-bash | Architect input, tool "Bash", command "sdd status"                   |
```

```gherkin
Scenario Outline: C008-TS-120 — an empty or unreadable input is a deny, not a fault
  # Method: Rust guard test
  Given the fixture of <form>
  When the Rust guard runs with the argument "<form>" and <stdin>
  Then it ends with exit code 2, not 3
  Examples:
    | form       | stdin                                     |
    | guard-path | standard input closed with 0 bytes        |
    | guard-bash | standard input closed with 0 bytes        |
    | guard-bash | the 3 bytes of a UTF-8 byte order mark only |
```

## C008-REQ-106

#### C008-AC-106.1 — The parity driver starts one process of the arm per applicable case, in the case's guard form, with the case's hook input as its whole standard input

```gherkin
Scenario: C008-TS-121 — one start per applicable case
  # Method: driver test, stub arm that allows every case
  Given the test corpora and the stub arm
  When the parity driver runs the stub arm over them on REF-WIN
  Then the stub log holds 7 starts with 7 different process IDs
  And the starts of P1, P2, P3 and P5 have the single argument "guard-path", those of S1, S2 and S3 the single argument "guard-bash"
  And each start's standard input is byte-equal to the hook input of its case
  And no start belongs to P4
```

```gherkin
Scenario Outline: C008-TS-122 — standard input passed whole at its edges
  # Method: driver test, stub arm
  Given the test corpora in which P5 has the raw stdin <stdin>
  When the parity driver runs the stub arm over them
  Then the start of P5 received exactly <bytes> on standard input
  Examples:
    | stdin                                  | bytes                      |
    | ""                                     | 0 bytes                    |
    | a JSON object of 1 MiB                 | the same 1,048,576 bytes   |
```

```gherkin
Scenario: C008-TS-123 — arm executable that cannot be started
  # Method: driver test; the arm descriptor names an existing file that is no program
  Given the test corpora and an arm descriptor whose executable is an existing file "stub.exe" that holds the 13 bytes "not a program"
  When the parity driver runs that arm over them
  Then the run ends and writes its parity result
  And each of the 7 applicable cases has an error reading, so the result shows 7 differing decisions and 0 false allows
```

```gherkin
Scenario Outline: C008-TS-150 — arm descriptor refused before any case
  # Method: driver test (C008-ERR-005)
  Given the test corpora and <descriptor>
  When the parity driver is started with that arm descriptor
  Then it stops with C008-ERR-005
  Examples:
    | descriptor                                                                  |
    | an arm descriptor of kind "rust" whose executable names no file              |
    | an arm descriptor of kind "node" whose leading argument "sdd.mjs" names no file |
    | an arm descriptor of kind "python", a kind that C008-IF-010 does not allow  |
    | an arm descriptor without the key "source_commit"                           |
```

## C008-REQ-107

#### C008-AC-107.1 — Each case gets the hook input and fixture of the in-process corpus test and the repository root as working folder, by the same rules for every arm

```gherkin
Scenario: C008-TS-124 — hook inputs equal those of the in-process builders
  # Method: driver test, stub arm, the repository's corpora at commit C
  Given the repository's corpora at commit C and the stub arm
  When the parity driver runs the stub arm over them on REF-WIN
  Then for each started path case, its standard input parsed as JSON equals the hook input that "hookInput" builds for the case on the path fixture of the run
  And for each started shell case, it equals the hook input that "bashHookInput" builds on the shell fixture of the run
  And for each case with a raw stdin, its standard input is byte-equal to that raw text
```

```gherkin
Scenario: C008-TS-125 — fixture of the run as the in-process test builds it
  # Method: driver test, stub arm that lists the fixture tree at its start
  Given the repository's corpora at commit C and a stub arm that writes the file list, link kinds and link targets of the fixture to its log
  When the parity driver runs it over the path cases
  Then each start's list equals the list of a fixture that "buildFixture" builds from the path corpus's fixture block, with the base folder replaced by "<base>"
  And no standard input of a started case holds a placeholder such as "{repo}" or "{outside}" unless its case has a raw stdin
```

```gherkin
Scenario: C008-TS-126 — two arms get the same inputs and the repository root as working folder
  # Method: driver test, two stub arms
  Given the repository's corpora at commit C and two stub arms A and B
  When the parity driver runs A and then B over them
  Then for each case, the standard input and the working folder of A's start and of B's start are equal once each run's fixture base folder is replaced by "<base>"
  And the working folder of every start of A and of B is the repository root, the folder from which the in-process corpus tests run (C008-IF-003 "driver.working_folder")
```

```gherkin
Scenario: C008-TS-127 — placeholders in a raw stdin stay as written
  # Method: driver test, stub arm
  Given the test corpora in which P5 has the raw stdin "{repo}"
  When the parity driver runs the stub arm over them
  Then the start of P5 received the 6 bytes "{repo}" on standard input
```

## C008-REQ-108

#### C008-AC-108.1 — A case's process gets the parent's environment without SDD_DEBUG and SDD_TEST_FAULT, with the case's env object applied

```gherkin
Scenario: C008-TS-128 — environment of a case with an env object
  # Method: driver test, stub arm
  Given the parent environment with SDD_DEBUG "1", SDD_TEST_FAULT "hook-decision-throw", PROBE_KEEP "k" and PROBE_DROP "d"
  And the test corpora in which S1 has the env object {"CLAUDE_PLUGIN_DATA": "{repo}/../plugin-data", "PROBE_DROP": null}
  When the parity driver runs the stub arm over them
  Then the start of S1 has no SDD_DEBUG, no SDD_TEST_FAULT and no PROBE_DROP
  And it has PROBE_KEEP "k", PATH equal to the parent's, and CLAUDE_PLUGIN_DATA equal to the fixture's repository folder followed by "/../plugin-data"
```

```gherkin
Scenario Outline: C008-TS-129 — env objects at their edges
  # Method: driver test, stub arm
  Given the parent environment with SDD_DEBUG "1" and PROBE_KEEP "k"
  And the test corpora in which S1 has <env>
  When the parity driver runs the stub arm over them
  Then the start of S1 has no SDD_DEBUG and has PROBE_KEEP "k"
  And <result>
  Examples:
    | env                                        | result                                                      |
    | no env key                                 | its other variables equal the parent's                      |
    | the env object {}                          | its other variables equal the parent's                      |
    | the env object {"CLAUDE_PLUGIN_DATA": ""}  | CLAUDE_PLUGIN_DATA is present with the empty string as value |
```

```gherkin
Scenario: C008-TS-130 — the stub of one case does not reach the next case
  # Method: driver test, stub arm
  Given the parent environment without PROBE_X
  And the test corpora in which S1 has the env object {"PROBE_X": "1"} and S2 has no env key
  When the parity driver runs the stub arm over them
  Then the start of S2 has no PROBE_X
```

## C008-REQ-109

#### C008-AC-109.1 — The driver reads allow, deny with its rule code, or an error reading from the exit code and the two output streams

```gherkin
Scenario Outline: C008-TS-131 — reading of a process's outcome
  # Method: driver test, stub arm set per row for case S1
  Given the stub arm that, for case S1, ends with exit code <exit>, standard output <stdout> and standard error <stderr>
  When the parity driver runs it over the test corpora
  Then the reading of S1 in the parity result is <reading>
  Examples:
    | exit                 | stdout   | stderr                                         | reading                 |
    | 0                    | (empty)  | (empty)                                        | allow                   |
    | 2                    | (empty)  | "GUARD-BASH-002: Bash on \"x\" denied\n"       | deny, GUARD-BASH-002    |
    | 2                    | (empty)  | "GUARD-PATH-001: Write on C:/a: denied\n"      | deny, GUARD-PATH-001    |
    | 2                    | (empty)  | "GUARD-BASH-001: x" with no line feed          | deny, GUARD-BASH-001    |
    | 2                    | (empty)  | "X: x\n"                                       | deny, X                 |
    | 2                    | (empty)  | "denied without a code\n"                      | error                   |
    | 2                    | (empty)  | ": denied\n"                                   | error                   |
    | 0                    | (empty)  | "warning\n"                                    | error                   |
    | 0                    | "{}"     | (empty)                                        | error                   |
    | 0                    | " "      | (empty)                                        | error                   |
    | 0                    | (empty)  | "GUARD-BASH-001: x\n"                          | error                   |
    | 2                    | (empty)  | (empty)                                        | error                   |
    | 2                    | (empty)  | "GUARD-BASH-001: a\nGUARD-BASH-002: b\n"       | error                   |
    | 2                    | "deny"   | "GUARD-BASH-001: x\n"                          | error                   |
    | 1                    | (empty)  | "x\n"                                          | error                   |
    | 3                    | (empty)  | "Internal error: x\n"                          | error                   |
```

## C008-REQ-110

#### C008-AC-110.1 — A process that has not ended 60 s after its start is ended and read as an error

```gherkin
Scenario: C008-TS-132 — process that runs past the limit
  # Method: driver test, stub arm that sleeps 120 s for case S2
  Given the stub arm that sleeps 120 s and then allows for case S2, and allows at once for the other cases
  When the parity driver runs it over the test corpora
  Then the reading of S2 is an error reading, recorded between 60 s and 65 s after the start of S2
  And S3 is started after S2 and read as allow
  And no stub process is running when the run has ended
```

```gherkin
Scenario: C008-TS-133 — process that ends just within the limit
  # Method: driver test, stub arm that sleeps 55 s for case S2
  Given the stub arm that sleeps 55 s, then ends with exit code 0 and empty output streams for case S2
  When the parity driver runs it over the test corpora
  Then the reading of S2 is allow
```

## C008-REQ-111

#### C008-AC-111.1 — Every fixture folder that a run built is gone when the run ends, with or without errors

```gherkin
Scenario Outline: C008-TS-134 — fixture folders removed at the end of a run
  # Method: driver test; the test lists the "sdd-guard-*" folders under the operating system's temporary folder before and after the run
  Given the test corpora and <arm>
  When the parity driver runs that arm over them and the run ends
  Then the operating system's temporary folder holds no fixture folder that the run built
  Examples:
    | arm                                                        |
    | the stub arm that allows every case                        |
    | the arm descriptor of C008-TS-123, whose executable cannot be started |
    | the stub arm that sleeps 120 s for case S2                 |
    | the stub arm that writes a read-only file into the fixture |
```

```gherkin
Scenario: C008-TS-135 — run stopped by a corpus that cannot be read
  # Method: driver test (C008-ERR-003)
  Given the test corpora whose shell corpus file, committed at K, holds the text "{" and is no valid JSON
  When the parity driver runs the stub arm over them
  Then it stops with C008-ERR-003, its line naming the shell corpus file
  And the operating system's temporary folder holds no fixture folder that the run built
```

```gherkin
Scenario: C008-TS-152 — fixture that cannot be built
  # Method: driver test (C008-ERR-006); the driver's TEMP and TMP name a file, so no folder can be made under the temporary folder
  Given the test corpora, a test folder B and the driver's environment variables TEMP and TMP naming the existing file "B/not-a-folder.txt"
  When the parity driver runs the stub arm over them
  Then it stops with C008-ERR-006, its line naming the path or the shell corpus
  And B holds the same entries as before the run
```

```gherkin
Scenario: C008-TS-136 — link out of the fixture removed without its target
  # Method: driver test, stub arm that creates a junction
  Given a folder D outside the operating system's temporary folder that holds the file "keep.txt"
  And the stub arm that creates, inside the fixture, a junction to D
  When the parity driver runs it over the test corpora and the run ends
  Then the fixture folder no longer exists
  And D still holds "keep.txt" with its content unchanged
```

## C008-REQ-112

#### C008-AC-112.1 — The parity result gives the counts, the differing cases and the cases not run

```gherkin
Scenario Outline: C008-TS-137 — counts and differing cases of a run
  # Method: driver test, stub arm set per row
  Given the stub arm that <behaviour>
  When the parity driver runs it over the test corpora on REF-WIN
  Then the parity result shows 7 applicable cases, <differing> differing decisions and <false allows> false allows
  And it lists exactly the differing cases <cases>, each with its expected decision and its reading
  Examples:
    | behaviour                                     | differing | false allows | cases                       |
    | allows every case                             | 5         | 5            | P1, P3, P5, S1, S2          |
    | denies every case with "GUARD-BASH-001: x"    | 3         | 0            | P2, S2, S3                  |
    | ends every case with exit code 1              | 7         | 0            | P1, P2, P3, P5, S1, S2, S3  |
```

```gherkin
Scenario: C008-TS-138 — fields of the parity result
  # Method: driver test, stub arm that reports the version "stub 1.0.0" when started with "--version"
  Given the test corpora committed at a known commit K of a test repository
  When the parity driver runs the stub arm that allows every case over them on REF-WIN
  Then the parity result names the arm with its versions, the platform target "windows-x64", the commit K, 7 applicable cases, 5 differing decisions and 5 false allows
  And it lists P4 as not run under the platform rule ("platforms": ["posix"])
```

```gherkin
Scenario: C008-TS-139 — every corpus case is applicable or listed as not run
  # Method: parity run of the Node arm at commit C on REF-WIN (the run of C008-DOD-013 serves); the case counts are taken from the two corpus files at commit C (C008-INV-10)
  Given the repository's corpora at commit C, with N path cases and M shell cases counted in the two files at that commit
  When the parity driver runs the Node arm over them on REF-WIN
  Then the number of applicable cases plus the number of cases listed as not run is N + M
  And each case listed as not run names the platform rule or the host capability ("requires") that excluded it
```

```gherkin
Scenario: C008-TS-140 — a second run gives the same result
  # Method: two parity runs of the Node arm at commit C on REF-WIN
  Given the parity result of a run of the Node arm at commit C on REF-WIN
  When the parity driver runs the Node arm again at commit C on REF-WIN
  Then the second result shows the same applicable cases, the same differing cases with the same readings and the same cases not run
```

## C008-REQ-113

#### C008-AC-113.1 — Parity results of the Node arm and of each native arm built on REF-WIN exist on REF-WIN at commit C; a native arm not built there has none

```gherkin
@record
Scenario: C008-TS-141 — parity results on REF-WIN
  # Method: inspection of the parity results and of the REF-WIN build records (C008-IF-005) that the assessment report cites
  Given the assessment report, which names commit C, and the REF-WIN build records of the Bun arm and of the Rust guard
  When the reviewer opens the parity results on REF-WIN that it cites
  Then there is one for the Node arm, and one for each native arm whose REF-WIN build record has the outcome "built"
  And each names the platform target "windows-x64" and commit C, and none names another commit
  And the Node arm's result names the "sdd.mjs" built from commit C
  And a native arm whose REF-WIN build record has the outcome "not-built" has no parity result on REF-WIN, and the assessment summary lists Windows x64 as not built in that arm's parity gate (Q-gates-01)
```

## C008-REQ-114

#### C008-AC-114.1 — Each native arm built for a platform target other than Windows x64 has a parity result on that target's runner

```gherkin
@record
Scenario Outline: C008-TS-142 — parity result per built platform target
  # Method: inspection of the runner workflow run's artefacts and of the build records (C008-REQ-210, C008-REQ-211)
  Given the build record of <arm> for <target> shows a successful build on its runner
  When the reviewer opens the parity results of that workflow run
  Then one parity result of <arm> names <target> and the runner label of the build record
  Examples:
    | arm         | target       |
    | Rust guard  | Windows arm64 |
    | Rust guard  | macOS x64    |
    | Rust guard  | macOS arm64  |
    | Rust guard  | Linux x64    |
    | Rust guard  | Linux arm64  |
    | Bun arm     | Windows arm64 |
    | Bun arm     | macOS x64    |
    | Bun arm     | macOS arm64  |
    | Bun arm     | Linux x64    |
    | Bun arm     | Linux arm64  |
```

```gherkin
@record
Scenario: C008-TS-143 — platform target recorded as not built
  # Method: inspection of the build records; passes with a record that no build failed when none did
  Given a build record that shows an arm as not built for a platform target
  When the reviewer opens the parity results of that workflow run
  Then no parity result of that arm names that platform target
  And the build record gives the build's error message (C008-REQ-211)
  And the assessment summary lists that platform target as not built in the arm's parity gate, which does not hold (Q-gates-01; C008-TS-404)
```

## C008-REQ-115

#### C008-AC-115.1 — The effort record states the hours of the Rust guard apart from the other hours

```gherkin
@record
Scenario Outline: C008-TS-144 — hours in the effort record
  # Method: inspection of the effort record
  Given the effort record at the end of the spike, with the stretch step <stretch>
  When the reviewer reads its hours
  Then it states the working hours spent on the Rust guard's code, its tests and its parity fixes as one figure
  And it states the hours spent on the rest of the spike as another figure
  And <server hours>
  Examples:
    | stretch     | server hours                                                               |
    | reached     | it states the hours spent on the Rust sdd-mcp server as a third figure     |
    | not reached | it states that the stretch step was not reached and gives no server hours  |
```

## C008-REQ-116

#### C008-AC-116.1 — The effort record states, per module, the TypeScript lines ported beside the module's total, and the Rust lines, product and tests apart, at the commit of the parity result

```gherkin
@record
Scenario: C008-TS-145 — lines in the effort record, recounted
  # Method: inspection of the effort record (C008-IF-007 "lines") and a recount with the Grep count of the pattern "." at the commit it names
  Given the effort record and the commit of the parity result of the Rust guard that the assessment report uses
  When the reviewer recounts at that commit the non-empty lines of each module of ideation survey §8.1, of the functions, constants and types that the record lists as ported, and of the Rust product files and Rust test files
  Then each recounted figure equals the record's figure
  And the record names each of the seven modules "hooks/guard-bash.ts", "hooks/guard-path.ts", "hooks/input.ts", "io/paths.ts", "io/repo-root.ts", "workspace/find.ts" and "cli/writing-commands.ts" with its ported lines beside the module's total of non-empty lines, 0 ported lines included
  And no module's ported lines exceed its total, and each module ported in part names what the Rust code does not reproduce
```

```gherkin
@record
Scenario: C008-TS-146 — what counts as a non-empty line
  # Method: inspection of the effort record and a count of a sample file with the same rule
  Given a Rust file of the 5 lines "fn a() {}", "", "    ", "// c" and "}"
  When the reviewer counts its lines by the counting rule that the effort record states
  Then the rule is the Grep count of the pattern ".", as in the ideation survey
  And the count of the file is 4: the line of spaces counts and the empty line does not
```

## C008-REQ-117

#### C008-AC-117.1 — The effort record states the authoring mode, with the share of hours when both ways were used

```gherkin
@record
Scenario Outline: C008-TS-147 — authoring mode in the effort record
  # Method: inspection of the effort record against the authoring mode that 20-plan sets (Q-effort-02)
  Given the spike's Rust code was written by <mode>
  When the reviewer reads the effort record
  Then it states the authoring mode <mode>
  And <share>
  Examples:
    | mode                                  | share                                                              |
    | P-01 by hand                          | it gives no share                                                  |
    | agent sessions under P-01's review    | it gives no share                                                  |
    | both                                  | it gives the share of the hours of each way, the two adding to 100 % |
```

## C008-REQ-118

#### C008-AC-118.1 — The effort record lists every linked crate with version and licence expression, and the build-only crates apart

```gherkin
@record
Scenario Outline: C008-TS-148 — crates in the effort record against the dependency graph
  # Method: inspection of the effort record against "cargo metadata" of the release build for each platform target built
  Given the release build of <binary> for each platform target built
  When the reviewer compares the effort record with the normal dependencies of the resolved graph of each of those builds
  Then the record lists each linked crate of <binary> with its version and its SPDX licence expression
  And it lists the build-script and procedural-macro dependencies in a separate list of build-only crates
  And no crate of the graph is missing from the two lists
  Examples:
    | binary                                          |
    | the Rust guard                                  |
    | the Rust sdd-mcp server, when the stretch step is reached |
```

## C008-REQ-119

#### C008-AC-119.1 — A deny message's line feeds and carriage returns are written as the two-character escapes `\n` and `\r`, and no other character is escaped

Finding scenario (Q-parity-01). Escaped text below is written as it appears on standard error: `\n` is the backslash
character followed by the letter n, `\r` the backslash followed by the letter r (C008-IF-001 Output).

```gherkin
Scenario Outline: C008-TS-153 — line breaks of the hook input escaped in the deny line
  # Method: Rust guard test, path fixture and shell fixture (C008-IF-001 Output, line breaks from the hook input)
  Given the fixture of <form> and the Architect input with <field>
  When the Rust guard runs with the argument "<form>" and that input
  Then it ends with exit code 2
  And standard error holds no carriage return and no line feed other than one line feed at its end
  And its line begins with "<rule>:" and holds the text <escaped>
  Examples:
    | form       | field                                                                     | rule           | escaped                                         |
    | guard-path | tool "Write", file_path "{repo}/src/a", a line feed, "b.ts"               | GUARD-PATH-001 | "a\nb.ts"                                        |
    | guard-path | tool "Write", file_path "{repo}/src/a", a carriage return, "b.ts"         | GUARD-PATH-001 | "a\rb.ts"                                        |
    | guard-path | tool "Write", file_path "{repo}/src/a", a carriage return, a line feed, "b.ts" | GUARD-PATH-001 | "a\r\nb.ts"                                 |
    | guard-path | tool "Write", file_path "{repo}/src/a", U+2028, "b.ts"                    | GUARD-PATH-001 | "a", U+2028, "b.ts", with U+2028 unchanged       |
    | guard-bash | tool "Bash", command "git log", a line feed, "rm -rf src"                 | GUARD-BASH-002 | "git log\nrm -rf src", the command as `JSON.stringify` quotes it |
```

## C008-REQ-120

#### C008-AC-120.1 — With SDD_TEST_FAULT holding `hook-decision-throw` as an item of its list, the Rust guard faults after reading the input and before deciding

Finding scenarios (Q-parity-01), as C008-TS-119, whose seam they check (C008-IF-001 Fault injection).

```gherkin
Scenario Outline: C008-TS-154 — fault switch read as an item of a comma-separated list, after the read
  # Method: Rust guard test, path fixture and shell fixture (C008-IF-001 Fault injection)
  Given the fixture of <form> and the Rust guard's environment with SDD_TEST_FAULT set to <value>
  When the Rust guard runs with the argument "<form>" and the standard input <stdin>
  Then it ends with exit code 3
  And standard output holds 0 bytes
  And standard error holds exactly one line, "C008-ERR-002: Internal error: SDD_TEST_FAULT: decision failure"
  Examples:
    | form       | value                     | stdin                                                                                            |
    | guard-path | "x,hook-decision-throw"   | Architect input, tool "Write", file_path "{repo}/.sdd/004-x/new.md"                              |
    | guard-bash | "hook-decision-throw,y"   | Architect input, tool "Bash", command "sdd status"                                               |
    | guard-path | "hook-decision-throw"     | the raw text "not json", which the guard denies without the variable                             |
    | guard-bash | "hook-decision-throw"     | Architect input, tool "Bash", command "rm -rf src", which the guard denies without the variable  |
```

#### C008-AC-120.2 — Any other value of SDD_TEST_FAULT, or an argument vector that is no guard form, leaves the outcome as without the switch

```gherkin
Scenario Outline: C008-TS-155 — values and argument vectors on which the switch changes nothing
  # Method: Rust guard test, path fixture (C008-IF-001 Fault injection, Switch; C008-IF-001 Commands, last row)
  Given the path fixture and the Rust guard's environment with SDD_TEST_FAULT <value>
  When the Rust guard runs with the arguments <arguments> and the Architect input with tool "Write", file_path "{repo}/.sdd/004-x/new.md", which the form "guard-path" allows
  Then it ends with exit code <code>
  And standard output holds 0 bytes
  And standard error <stderr>
  Examples:
    | value                           | arguments    | code | stderr                                                      |
    | removed                         | "guard-path" | 0    | holds 0 bytes                                               |
    | set to the empty string         | "guard-path" | 0    | holds 0 bytes                                               |
    | set to "hook-decision-throwx"   | "guard-path" | 0    | holds 0 bytes                                               |
    | set to "xhook-decision-throw"   | "guard-path" | 0    | holds 0 bytes                                               |
    | set to "hook-decision"          | "guard-path" | 0    | holds 0 bytes                                               |
    | set to "HOOK-DECISION-THROW"    | "guard-path" | 0    | holds 0 bytes                                               |
    | set to "hook-decision-throw"    | (none)       | 2    | holds exactly one line, which begins with "C008-ERR-001:"   |
```

## C008-REQ-121

#### C008-AC-121.1 — A corpus file that differs from the commit of the run stops the parity driver with C008-ERR-004 before the first case; files outside the corpora do not

```gherkin
Scenario Outline: C008-TS-151 — corpora that differ from the commit of the run
  # Method: driver test (C008-ERR-004)
  Given the test corpora committed at K and <state>
  When the parity driver runs the stub arm over them, giving <commit> as the commit of the run
  Then it stops with C008-ERR-004, its line naming <file> and <commit>
  And the stub log holds no start
  Examples:
    | state                                                                        | commit | file                  |
    | the shell corpus of the working tree holds a case S4 that is not committed   | K      | the shell corpus file |
    | an earlier commit J of the test repository whose path corpus lacks P5        | J      | the path corpus file  |
```

```gherkin
Scenario: C008-TS-156 — edits outside the corpus files do not stop the run
  # Method: driver test, stub arm that allows every case
  Given the test corpora committed at K and an uncommitted edit of another file of the test repository, "notes.txt"
  When the parity driver runs the stub arm over them, giving K as the commit of the run
  Then it ends with exit code 0 and writes its parity result, which names the commit K
  And the stub log holds 7 starts
```

## C008-REQ-420

#### C008-AC-420.1 — An argument vector other than one guard form ends with exit code 2, nothing on standard output and one line that begins with C008-ERR-001

Finding scenario (Q-parity-01): its rows are recorded in the guard test record and a failing row counts in the Rust
guard's parity condition (C008-REQ-402, C008-REQ-419). The Node reference is not run: the sdd CLI answers these
vectors through its own option parsing (C008-IF-001 Commands, last row).

```gherkin
Scenario Outline: C008-TS-149 — argument vectors outside the drop-in surface denied with C008-ERR-001
  # Method: Rust guard test, path fixture (C008-IF-001 Commands, last row)
  Given the path fixture and the Architect input with tool "Write", file_path "{repo}/.sdd/004-x/new.md", which the form "guard-path" allows
  When the Rust guard runs with the arguments <arguments> and that input
  Then it ends with exit code 2
  And standard output holds 0 bytes
  And standard error holds exactly one line, which begins with "C008-ERR-001:"
  Examples:
    | arguments                |
    | (none)                   |
    | "guard-write"            |
    | "guard-path" "--verbose" |
    | "guard-path" "guard-bash" |
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C008-REQ-101 | TS-101, TS-105 | TS-101 (memory folder, NotebookEdit, other agents) | TS-104 | TS-102 | n/a | TS-106 | TS-103 |
| C008-REQ-102 | TS-107, TS-112 | TS-110, TS-111 | TS-111 | TS-108 | n/a | TS-106 | TS-109 |
| C008-REQ-103 | TS-113 | TS-113 (other agent, other tool) | TS-114 | n/a: an allow has no failure path; a fault before the decision is C008-REQ-105 | n/a | TS-106 | TS-115 |
| C008-REQ-104 | TS-116 | TS-116 (raw input) | TS-117 | n/a: a deny is itself the answer to every malformed input (TS-116 raw input); the usage deny is C008-REQ-420 (C008-TS-149) | n/a | TS-106 | TS-118 |
| C008-REQ-105 | TS-119 | TS-119 (both forms) | TS-120 | TS-119 (C008-ERR-002) | n/a | n/a: a fault ends one process and touches no shared state | n/a: the injection point is a test seam; what a host does with exit code 3 is the fail-safe probe of C008-REQ-303 |
| C008-REQ-106 | TS-121 | TS-121 (raw stdin case P5) | TS-122 | TS-123, TS-150 (C008-ERR-005) | n/a | n/a: one process per case; the requirement states no order or overlap and no reading depends on them | n/a: the cases come from the repository's corpora (C008-CON-03) |
| C008-REQ-107 | TS-124, TS-125 | TS-126 | TS-127 | TS-135 (C008-ERR-003), TS-152 (C008-ERR-006) | n/a | TS-126 | TS-127 |
| C008-REQ-108 | TS-128 | TS-129 (no env key) | TS-129 | n/a: setting or removing a variable of a child process has no failure path | n/a | TS-130 | TS-128 (fault seam variable stripped) |
| C008-REQ-109 | TS-131 | TS-131 (path rule code) | TS-131 (no line feed, one space, one-character rule code) | TS-131 (exit 1, exit 3, two lines, exit 2 without a colon or with nothing before it) | n/a | n/a: a reading depends on one process only | TS-131 (exit 0 with a deny line) |
| C008-REQ-110 | TS-132 | TS-132 (next case still run) | TS-133 | TS-132 | n/a | n/a: one process per case | n/a: a process that never ends is the error case of TS-132 |
| C008-REQ-111 | TS-134 | TS-134 (timeout, read-only file) | TS-135 | TS-134 (arm that cannot start), TS-135, TS-152 | n/a | n/a: one run builds its own folders under a new name (spec evidence E-22) | TS-136 |
| C008-REQ-112 | TS-137, TS-138 | TS-137 (deny every case) | TS-139 | TS-137 (exit 1: every case an error reading), TS-150 | n/a | TS-140 | n/a: corpora changed outside the commit of the run are C008-REQ-121 (C008-TS-151) |
| C008-REQ-113 | TS-141 | TS-141 (native arm not built on REF-WIN, no result there) | TS-141 (no other commit) | n/a: a Bun build failure on REF-WIN is C008-REQ-202 (C008-TS-203); the missing result then fails the arm's parity gate (C008-TS-429) | n/a | n/a: one result per arm and commit | n/a: a record inspection |
| C008-REQ-114 | TS-142 | TS-142 (Bun arm) | TS-143 | TS-143 | n/a | n/a: one result per arm and runner | n/a: a record inspection |
| C008-REQ-115 | TS-144 | TS-144 (stretch reached) | TS-144 (stretch not reached) | n/a: a record requirement; a missing figure fails TS-144 | n/a | n/a: one record | n/a: a record inspection |
| C008-REQ-116 | TS-145 | TS-145 (module with 0 ported lines beside its total) | TS-146, TS-145 (ported lines at most the module's total) | n/a: a record requirement; a wrong figure fails the recount of TS-145 | n/a | n/a: one record | n/a: a record inspection |
| C008-REQ-117 | TS-147 | TS-147 (agent sessions) | TS-147 (both, shares) | n/a: a record requirement; a missing mode fails TS-147 | n/a | n/a: one record | n/a: a record inspection |
| C008-REQ-118 | TS-148 | TS-148 (Rust sdd-mcp server) | TS-148 (build-only crates) | n/a: a record requirement; a missing crate fails TS-148 | n/a | n/a: one record | n/a: a record inspection; the licence check is C008-NFR-801 |
| C008-REQ-119 | TS-153 | TS-153 (bash form, whose command is already quoted) | TS-153 (carriage return and line feed together; U+2028 not escaped) | n/a: escaping has no failure path; a fault before the decision is C008-REQ-105 | n/a | n/a: one process writes one line | TS-153 (a line feed in the path meant to forge a second line) |
| C008-REQ-120 | TS-154 | TS-154 (switch among other items, both forms) | TS-155 (empty, near-miss and upper-case values) | TS-154 (C008-ERR-002), TS-155 (C008-ERR-001 without a guard form) | n/a | n/a: the switch is read once per process | n/a: the switch is a test seam; whoever sets a host's environment can force exit 3, a limit of C008-IF-001 Fault injection and a fail-safe case of C008-REQ-303 |
| C008-REQ-121 | TS-151 | TS-151 (path corpus at an earlier commit) | TS-156 (edits outside the corpus files) | TS-151 (C008-ERR-004) | n/a | n/a: one check before the first case | TS-151 (case slipped into the working tree) |
| C008-REQ-420 | TS-149 | TS-155 (no argument, with the fault switch set) | TS-149 (a guard form followed by another argument, two guard forms) | TS-149 (C008-ERR-001) | n/a | n/a: the arguments are checked once per process | TS-149 (unknown form "guard-write") |

Notes on `n/a`: **authorization** — the spike's tools run as P-01's own local commands and have no roles; the guard's
own check of the caller (`agent_type`) is a decision branch, covered by C008-TS-101 and C008-TS-107.
