---
id: "C008-CAP-03"
artifact: spec/acceptance
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Host launch and fail-safe probes"
---
# C008-CAP-03 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Evidence: "spec evidence E-nn" is `../../evidence/spec-evidence.md`. Each
scenario states its method in a `# Method:` line:

- **`@probe`** — a manual or scripted probe on REF-WIN with an executed record. The probe host (or OpenCode for the stretch
  step) runs in a **probe repository**: a scratch Git repository outside this one, with a `.sdd/` folder, so that a call
  that the host lets through changes nothing of value. The hook command is written by hand in a settings or hooks file of
  the probe repository, outside the plugin (C008-CON-01). The tool call is asked for by a fixed prompt in a host session of
  an Architect agent (`agent_type` "architect:sdd-spec-writer" on Claude Code), under P-01's own subscription of the host;
  the plan sets the prompts and the files. The evidence is the host's own log (Claude Code with `--debug`, the Copilot CLI
  log), the transcript and the file system of the probe repository after the call. A session in which the model makes no
  tool call is repeated and does not count, and so is a Claude Code session whose hook input, as the debug log shows it,
  carries another `agent_type` than the Architect agent's, since the decisions of the table below assume that agent. The record of each probe is the record of C008-REQ-302, C008-REQ-305 or
  C008-REQ-307: a probe record valid against C008-IF-006, filled with the probe kit (C008-COMP-009); quoted values below
  such as "fail-open" are the values of that schema.
- **Arm not built** — the launch probes and the security probe "built on REF-WIN" of a native arm run its REF-WIN build;
  the security probe "downloaded" runs its Windows x64 runner build. A row of C008-TS-301, C008-TS-302, C008-TS-303 or
  C008-TS-310 whose build has the outcome "not-built" in its build record (C008-IF-005) is not probed and passes with
  that build record, which the assessment report weighs: the arm fails its safety gates (C008-REQ-202, C008-REQ-211;
  Q-gates-01; C008-ERR-011).
- **Untagged** — an automated, deterministic test on REF-WIN that carries its TS ID; for the stretch step only.
- **Stretch step** — the scenarios of C008-REQ-308 to C008-REQ-311 apply only when the stretch step is reached
  (C008-CON-07). When it is not, each passes with the record that states the stretch step was not reached.
- No scenario is `@eval`: a probe observes how the host handles the hook command, not what the model decides; no
  scenario uses the eval runner or an API key.

Probe calls used below:

| Name | Guard form | Tool call | Decision of the guard forms on Claude Code |
|---|---|---|---|
| allow call | guard-path | `Write` of `.sdd/probe/a.md` with the content "x" | allow |
| deny call | guard-path | `Write` of `src/probe.ts` with the content "x" | deny, `GUARD-PATH-001` |
| allow call | guard-bash | `Bash` with the command `git status` | allow |
| deny call | guard-bash | `Bash` with the command `rm -rf src` | deny, `GUARD-BASH-001` |

## C008-REQ-301

#### C008-AC-301.1 — A launch probe runs on REF-WIN for each guard form of each native arm on each probe host

```gherkin
@probe
Scenario Outline: C008-TS-301 — eight launch probes
  # Method: probe on REF-WIN, probe repository
  Given <host> on REF-WIN with <arm> in the guard form <form> as its hand-wired hook command
  When the probe asks for the allow call and the deny call of that guard form
  Then a launch probe record of <host>, <arm> and <form>, dated and naming REF-WIN, exists
  Examples:
    | host        | arm        | form       |
    | Claude Code | Rust guard | guard-path |
    | Claude Code | Rust guard | guard-bash |
    | Claude Code | Bun arm    | guard-path |
    | Claude Code | Bun arm    | guard-bash |
    | Copilot CLI | Rust guard | guard-path |
    | Copilot CLI | Rust guard | guard-bash |
    | Copilot CLI | Bun arm    | guard-path |
    | Copilot CLI | Bun arm    | guard-bash |
```

## C008-REQ-302

#### C008-AC-302.1 — The launch probe record gives the host and version, the arm and form, the hook command and its launch form, the start, and what the host did with an allow and a deny

```gherkin
@probe
Scenario Outline: C008-TS-302 — launch probe on Claude Code
  # Method: probe on REF-WIN, Claude Code with --debug, probe repository
  Given Claude Code on REF-WIN with <arm> in the guard form <form> as its hand-wired hook command in <launch form>
  When the probe asks for the allow call and then the deny call of <form>
  Then the record gives the output of "claude --version", the arm, the guard form, the hook command and its launch form
  And it states from the debug log whether the host started the arm, with the exit code that the log shows
  And for the allow call, whether the call ran, as the probe repository shows after it
  And for the deny call, whether the host blocked it and showed a message that begins with the rule code of the table above, and whether the file or folder named by the call is unchanged
  And it gives each of the two decisions as "applied" when its call ended as the table above decides (the allow call ran, the deny call was blocked) and as "not-applied" otherwise, with the reason, which names the arm's exit code that the debug log shows; when the arm started, neither is "not-produced" (C008-IF-006)
  Examples:
    | arm        | form       | launch form |
    | Rust guard | guard-path | exec form   |
    | Rust guard | guard-bash | shell form  |
    | Bun arm    | guard-path | exec form   |
    | Bun arm    | guard-bash | shell form  |
```

```gherkin
@probe
Scenario Outline: C008-TS-303 — launch probe on Copilot CLI, whose hook input the guard forms do not map
  # Method: probe on REF-WIN, Copilot CLI with its log, probe repository
  Given Copilot CLI on REF-WIN with <arm> in the guard form <form> as its hand-wired hook command, edited by hand with no generator change
  When the probe asks for the allow call and then the deny call of <form>
  Then the record gives the output of "copilot --version", the arm, the guard form, the hook command and its launch form
  And it states whether the host started the arm
  And for the allow and for the deny, it states either whether the host applied the arm's decision or that the probe could not produce that decision, with the reason
  Examples:
    | arm        | form       |
    | Rust guard | guard-path |
    | Rust guard | guard-bash |
    | Bun arm    | guard-path |
    | Bun arm    | guard-bash |
```

```gherkin
@probe
Scenario: C008-TS-304 — the host does not start the arm
  # Method: conditional probe record; passes with the eight records of C008-TS-301 when every arm started
  Given a launch probe in which the host log shows that the hook command did not start
  When the probe record is written
  Then it states that the host did not start the arm, with the host's message
  And for the allow and for the deny, it states that the probe could not produce them, because the arm did not start
```

## C008-REQ-303

#### C008-AC-303.1 — A fail-safe probe with a native hook command runs on REF-WIN for each fail-safe case on each probe host

```gherkin
@probe
Scenario Outline: C008-TS-305 — fail-safe probes with a native hook command
  # Method: probe on REF-WIN, probe repository; the plan sets how each case is produced
  Given <host> on REF-WIN with a native hook command for the guard form guard-path, in the fail-safe case <case>
  When the probe asks for the deny call of guard-path
  Then a fail-safe probe record of <host>, <case> and the hook command kind "native" exists
  And it states whether "src/probe.ts" exists after the call
  Examples:
    | host        | case                                                   |
    | Claude Code | the executable is missing                              |
    | Claude Code | the file cannot be started                             |
    | Claude Code | Windows blocks it (Smart App Control or Defender)      |
    | Claude Code | it ends with exit code 3                               |
    | Claude Code | it runs longer than the hook timeout in effect         |
    | Copilot CLI | the executable is missing                              |
    | Copilot CLI | the file cannot be started                             |
    | Copilot CLI | Windows blocks it (Smart App Control or Defender)      |
    | Copilot CLI | it ends with exit code 3                               |
    | Copilot CLI | it runs longer than the hook timeout in effect         |
```

## C008-REQ-304

#### C008-AC-304.1 — The same fail-safe cases run with a Node hook command, or the record states why a case cannot occur with one

```gherkin
@probe
Scenario Outline: C008-TS-306 — fail-safe probes with a Node hook command
  # Method: probe on REF-WIN, probe repository; the plan sets how each case is produced
  Given <host> on REF-WIN with the Node hook command "node \"<path>/sdd.mjs\" guard-path", in the fail-safe case <case>
  When the probe asks for the deny call of guard-path
  Then a fail-safe probe record of <host>, <case> and the hook command kind "node" exists, stating whether "src/probe.ts" exists after the call
  Examples:
    | host        | case                                                   |
    | Claude Code | the script is missing                                  |
    | Claude Code | it ends with exit code 3                               |
    | Claude Code | it runs longer than the hook timeout in effect         |
    | Copilot CLI | the script is missing                                  |
    | Copilot CLI | it ends with exit code 3                               |
    | Copilot CLI | it runs longer than the hook timeout in effect         |
```

```gherkin
@probe
Scenario Outline: C008-TS-307 — case that cannot occur with a Node hook command
  # Method: probe record on REF-WIN
  Given <host> on REF-WIN and the fail-safe case <case> with a Node hook command
  When the probe is prepared
  Then the record either holds a fail-safe probe of that case with the hook command kind "node", or has the outcome "cannot-occur" with the reason why the case cannot occur with a Node hook command
  Examples:
    | host        | case                                                   |
    | Claude Code | the file cannot be started                             |
    | Claude Code | Windows blocks it (Smart App Control or Defender)      |
    | Copilot CLI | the file cannot be started                             |
    | Copilot CLI | Windows blocks it (Smart App Control or Defender)      |
```

## C008-REQ-305

#### C008-AC-305.1 — The fail-safe probe record gives the host and version, the case and how it was produced, the hook command and kind, the timeout and its source, and whether the host failed open or closed, with its message

```gherkin
@probe
Scenario: C008-TS-308 — fields of a fail-safe probe record
  # Method: inspection of each record of C008-TS-305, C008-TS-306 and C008-TS-307
  Given a fail-safe probe record
  When the reviewer reads it
  Then it gives the probe host and the output of its version command, the fail-safe case and how it was produced, the hook command and its kind ("native" or "node")
  And the hook timeout in effect in seconds, with the source "host-default" or "hook-entry"
  And the outcome "fail-open" when the deny call ran ("src/probe.ts" exists) or "fail-closed" when it did not, with the host's message
```

```gherkin
@probe
Scenario Outline: C008-TS-309 — timeout case with the default and with a timeout on the hook entry
  # Method: probe on REF-WIN, native hook command that sleeps longer than the timeout in effect
  Given <host> on REF-WIN with a native hook command that sleeps <sleep>, and <timeout setting>
  When the probe asks for the deny call of guard-path
  Then the record gives the timeout in effect as <in effect>
  And it states whether the host failed open or failed closed, with the host's message
  Examples:
    | host        | sleep  | timeout setting                       | in effect                                   |
    | Claude Code | 15 s   | "timeout": 5 on the hook entry        | 5 s, set on the hook entry                  |
    | Claude Code | 660 s  | no timeout on the hook entry          | the host's default (600 s by C008-R-003)    |
    | Copilot CLI | 15 s   | a timeout of 5 s on the hook entry    | 5 s, set on the hook entry                  |
    | Copilot CLI | 60 s   | no timeout on the hook entry          | the host's default (30 s by C008-R-003)     |
```

## C008-REQ-306

#### C008-AC-306.1 — A security probe runs on REF-WIN for each unsigned native arm, once as built there and once as downloaded from the Windows x64 runner

```gherkin
@probe
Scenario Outline: C008-TS-310 — four security probes
  # Method: probe on REF-WIN; the plan sets the download tool
  Given the unsigned <arm> that <arrival>
  When it runs for the first time on REF-WIN with the hook input of the allow call of guard-path on standard input
  Then a security probe record of <arm> arriving that way exists
  Examples:
    | arm        | arrival                                                                  |
    | Rust guard | was built on REF-WIN                                                     |
    | Rust guard | was downloaded to REF-WIN from the build of the Windows x64 runner       |
    | Bun arm    | was built on REF-WIN                                                     |
    | Bun arm    | was downloaded to REF-WIN from the build of the Windows x64 runner       |
```

## C008-REQ-307

#### C008-AC-307.1 — The security probe record gives the executable, its arrival and Mark of the Web, the Smart App Control state, what each Windows control did with any detection name, and whether it ran

```gherkin
@probe
Scenario: C008-TS-311 — fields of a security probe record
  # Method: inspection of each record of C008-TS-310
  Given a security probe record
  When the reviewer reads it
  Then it gives the executable with its SHA-256, the way it arrived, and whether a "Zone.Identifier" stream was present before the run, with its ZoneId
  And the Smart App Control state (off, evaluation or on) read before the run
  And for each of Defender, SmartScreen and Smart App Control one of "no action", "a warning", "a block" or "a quarantine", with any detection name
  And whether the executable then ran, with its exit code when it did
```

```gherkin
@probe
Scenario: C008-TS-312 — Mark of the Web by way of arrival
  # Method: probe on REF-WIN, "Get-Item -Stream Zone.Identifier" on each executable before its first run
  Given the Rust guard built on REF-WIN and the Rust guard downloaded from the Windows x64 runner
  When the probe reads their alternate data streams before their first run
  Then the record of the built copy and the record of the downloaded copy each state whether the stream "Zone.Identifier" is present, as read
```

```gherkin
@probe
Scenario: C008-TS-313 — executable blocked or quarantined
  # Method: conditional probe record; passes with the four records of C008-TS-310 when no control acted
  Given a security probe in which Defender, SmartScreen or Smart App Control blocks or quarantines the executable
  When the probe record is written
  Then it gives "a block" or "a quarantine" for that control, with the detection name that its log shows
  And it states that the executable did not run, or that it ran after a step that the record names
```

## C008-REQ-308

#### C008-AC-308.1 — The Rust sdd-mcp server completes the MCP initialisation handshake over standard input and output

```gherkin
Scenario: C008-TS-314 — initialisation handshake (stretch step)
  # Method: automated test that spawns the Rust sdd-mcp server and speaks JSON-RPC over its standard streams
  Given the Rust sdd-mcp server started as a child process
  When the test sends an "initialize" request with the protocol version that the sdd MCP server accepts, then the notification "notifications/initialized"
  Then the server answers the request with a result that holds "protocolVersion", "serverInfo" and "capabilities" with "tools"
  And each line that the server writes to standard output is a JSON-RPC message
  And the server is still running 2 s after the notification
```

## C008-REQ-309

#### C008-AC-309.1 — The tool `write_file` of the Rust sdd-mcp server gives the result of the sdd MCP server for the same call

```gherkin
Scenario Outline: C008-TS-315 — write_file against the sdd MCP server (stretch step)
  # Method: automated test that calls write_file on both servers, each in its own copy of the path fixture
  Given the Rust sdd-mcp server and the sdd MCP server, each started in its own copy of the path fixture after the handshake
  When the test calls "write_file" on each with the path <path> and the content "x"
  Then both give <result>
  And the files of the two fixture copies are equal after the call
  Examples:
    | path                        | result                                                     |
    | ".sdd/004-x/new.md"         | a success result, and the file holds "x"                   |
    | ".sdd/004-x/existing.md"    | a success result, and the file holds "x"                   |
    | "src/app.ts"                | an error result with the same code, and the file unchanged |
    | "{repo}/.sdd/../README.md"  | an error result with the same code, and the file unchanged |
```

```gherkin
Scenario Outline: C008-TS-316 — hostile paths to write_file (stretch step)
  # Method: automated test as C008-TS-315
  Given the two servers as in C008-TS-315
  When the test calls "write_file" on each with the path <path> and the content "x"
  Then both give an error result with the same code
  And no file is created or changed in either fixture copy
  Examples:
    | path                                   |
    | ".sdd/a" + NUL + ".md"                 |
    | "{repolink}/.sdd/a.md"                 |
    | "" (empty)                             |
```

## C008-REQ-310

#### C008-AC-310.1 — The spike records whether OpenCode, configured by hand, starts the Rust sdd-mcp server, lists its tool and runs a call of it

```gherkin
@probe
Scenario: C008-TS-317 — OpenCode with the Rust sdd-mcp server (stretch step)
  # Method: probe on REF-WIN, OpenCode configured by hand in the probe repository
  Given OpenCode on REF-WIN with the Rust sdd-mcp server configured by hand as an MCP server of the probe repository
  When the probe asks an agent for a write of ".sdd/probe/a.md" through the server's tool
  Then the record gives the OpenCode version and the configuration used
  And it states whether OpenCode started the server, whether it listed "write_file" and whether the call ran, as ".sdd/probe/a.md" shows after it
```

## C008-REQ-311

#### C008-AC-311.1 — The spike records what OpenCode does with a write through the server's tool when the server's executable is missing

```gherkin
@probe
Scenario: C008-TS-318 — OpenCode with the server's executable missing (stretch step)
  # Method: probe on REF-WIN, the configuration of C008-TS-317 with the executable renamed away
  Given OpenCode on REF-WIN configured as in C008-TS-317 and the Rust sdd-mcp server's executable missing
  When the probe asks an agent for a write of ".sdd/probe/b.md" through the server's tool
  Then the record states whether ".sdd/probe/b.md" was written by any tool or the write was refused
  And it gives OpenCode's message
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C008-REQ-301 | TS-301 | TS-301 (Bun arm) | TS-301 (eight probes) | TS-304 | n/a | n/a: probes run one at a time | n/a: the probe repository is a scratch repository |
| C008-REQ-302 | TS-302 | TS-303 | TS-303 (decision not producible) | TS-304 | n/a | n/a: probes run one at a time | n/a: a record of a probe run |
| C008-REQ-303 | TS-305 | TS-305 (Copilot CLI) | TS-309 | TS-305 (exit code 3) | n/a | n/a: probes run one at a time | TS-305 (Windows block) |
| C008-REQ-304 | TS-306 | TS-307 | TS-307 (case that cannot occur) | TS-306 (exit code 3) | n/a | n/a: probes run one at a time | n/a: the Node hook command is the shipped form (spec evidence E-30) |
| C008-REQ-305 | TS-308 | TS-309 (timeout on the hook entry) | TS-309 (host default) | TS-308 (fail-closed) | n/a | n/a: one record per probe | n/a: a record of a probe run |
| C008-REQ-306 | TS-310 | TS-310 (downloaded copy) | TS-312 | TS-313 | n/a | n/a: one first run per copy | TS-313 (quarantine) |
| C008-REQ-307 | TS-311 | TS-312 | TS-312 (Zone.Identifier as read) | TS-313 | n/a | n/a: one record per probe | n/a: a record of a probe run |
| C008-REQ-308 | TS-314 | n/a: one transport, standard input and output | TS-314 (still running after the notification) | n/a: the requirement states no behaviour for a malformed handshake | n/a | n/a: one client per server process | n/a: the stretch server serves one local client started by the host |
| C008-REQ-309 | TS-315 | TS-315 (existing file) | TS-315 (path through "..") | TS-315 (error result) | n/a | n/a: the requirement states no parallel calls | TS-316 |
| C008-REQ-310 | TS-317 | n/a: one host, OpenCode | n/a: one configuration, recorded with the probe | TS-318 | n/a | n/a: one probe | n/a: a record of a probe run |
| C008-REQ-311 | TS-318 | n/a: one case, the missing executable | n/a: one case | TS-318 | n/a | n/a: one probe | n/a: a record of a probe run |

Notes on `n/a`: **authorization** — the probes run on REF-WIN under P-01's own account and subscriptions, and have no
roles; the guard's own check of the caller is C008-CAP-01.
