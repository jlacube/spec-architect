---
id: "C008-IF-001"
artifact: spec/interface
change: "CHG-008"
phase: 10-spec
status: draft
kind: CLI
---
# C008-IF-001 — Guard forms CLI contract

The contract that the Rust guard (C008-COMP-001) implements as a drop-in for `sdd guard-path` and `sdd guard-bash` in
their Claude Code form, the only guard forms of the spike (Q-scope-01). The Node arm (C008-COMP-002) is the reference
implementation and the Bun arm (C008-COMP-003) runs the same TypeScript code. The parity driver (C008-COMP-006), the
Rust guard test suite (C008-COMP-015), the spike bench (C008-COMP-007) and the probe hosts wired by the probe kit
(C008-COMP-009) start every arm through this contract. Evidence: "E-nn" is spec evidence
(`../evidence/spec-evidence.md`). Process lifecycle: `../40-domain/state-machines.md` §4.

## Synopsis

```text
<rust guard executable> guard-path   (hook JSON on standard input)
<rust guard executable> guard-bash   (hook JSON on standard input)
```

The same contract, per arm (arm descriptor: C008-IF-010 `$defs/arm`):

| Arm | Command line |
|---|---|
| Rust guard (C008-COMP-001) | `<executable> guard-path` or `<executable> guard-bash` |
| Bun arm (C008-COMP-003) | `<executable> guard-path` or `<executable> guard-bash` |
| Node arm (C008-COMP-002) | `node <path>/sdd.mjs guard-path` or `node <path>/sdd.mjs guard-bash` (E-30) |

### Inputs

Everything that can change a decision. No other input does (C008-REQ-101, C008-REQ-102: "the same hook input, working
folder, environment variables and file system").

| Input | Rule | Evidence |
|---|---|---|
| Standard input | Read to its end and decoded as UTF-8, an invalid byte sequence replaced by U+FFFD, as `readFileSync(0, "utf8")` does; a read failure counts as empty input | E-4 |
| Hook input | The text parsed as JSON, with `JSON.parse` as the reference where a parser differs (duplicate keys keep the last value; a lone surrogate escape is accepted; a byte-order mark is no whitespace). Only an object that is not an array is a hook input; any other text (empty, not JSON, an array, `null`, a number, a string) is no hook input and is denied | E-6; cases PG-245 to PG-248, BG-271 to BG-273 |
| Fields read | `agent_type`, `tool_name`, `tool_input` (`file_path`, else `notebook_path`, for the path form; `command` for the bash form) and `cwd`; every other key is ignored | E-6, E-7, E-8 |
| Working folder of the process | Base of a relative `cwd` | E-29 |
| Platform | Windows or another operating system: selects the per-platform rules (the `{win32, posix}` expectations of the path corpus) | E-18; `src/io/paths.ts:22` |
| File system | From `cwd`: the first folder with `.sdd/`, the repository root, the real and the physical reading of the target, the hard-link count | E-7, E-28, E-29 |
| Environment | `CLAUDE_PLUGIN_DATA` only, read for a Serena command whose data folder is the literal `${CLAUDE_PLUGIN_DATA}` in the Bash dialect. The test switch `SDD_TEST_FAULT` (§Fault injection) changes no decision: it only forces exit 3 | E-31 |

The Rust guard starts no child process and opens no network connection, like the guard modules it ports (the executable
resolver of `src/io/paths.ts:193` only reads the file system).

## Commands

| Command | Arguments / options | Effect | Requirements |
|---|---|---|---|
| `guard-path` | none | Decides the hook input as `sdd guard-path` does: the decision order of `decidePath` with the memory folder on (E-7, E-25); rule code `GUARD-PATH-001` | C008-REQ-101, C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-119, C008-REQ-120 |
| `guard-bash` | none | Decides the hook input as `sdd guard-bash` does: the decision order of `decideBash`, the dialect taken from the tool (`Bash`: bash, `PowerShell`: powershell), the expansion of `${CLAUDE_PLUGIN_DATA}` on (E-8, E-10 to E-12, E-31); rule codes `GUARD-BASH-001` (allowlist) and `GUARD-BASH-002` (compound or unsafe) (E-9) | C008-REQ-102, C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-119, C008-REQ-120 |
| Any other argument vector: none, an unknown form, or a form followed by more arguments | — | Rust guard: deny with C008-ERR-001 (exit 2). Outside the drop-in surface: hosts and the spike tools pass the form alone. The Node and Bun arms answer through the sdd CLI's own option parsing (E-3), which no corpus case exercises | C008-REQ-420 |

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Allow. Standard output and standard error stay empty (C008-REQ-103) |
| 2 | Deny. Standard output stays empty; standard error holds one line that begins with the rule code and a colon (C008-REQ-104). Also the usage deny C008-ERR-001 of the Rust guard (C008-REQ-420) |
| 3 | Internal fault before a decision, a panic included. Standard output stays empty; standard error holds one line `C008-ERR-002: Internal error: <detail>` (C008-REQ-105). The test switch of §Fault injection forces it |
| any other | Not produced by the contract. A caller reads it as no decision: an error reading for the parity driver (C008-REQ-109), the abnormal-exit fail-safe case for a host (C008-REQ-303). Known limit: an abort or a stack overflow ends the process with the operating system's code, which no handler in the process can turn into 3 |

## Output

- **Standard output** is never written.
- **One line.** Standard error holds no line feed (U+000A) and no carriage return (U+000D) other than one line feed at
  its end, which a reader does not require (C008-TS-131). The parity driver, the Rust guard test suite and the probes
  count lines by this rule only; U+0085, U+2028 and U+2029 are no line breaks for the contract.
- **Standard error on a deny** is exactly one line: `<rule code>: <message>`, then one line feed (no carriage return).
  The rule code is the text before the first colon, as the shell corpus test reads it (E-23). The message follows the
  TypeScript templates (path guard E-7, E-17; bash guard E-9). It is outside the parity verdict (C008-REQ-104): a
  different message is no differing decision, and the assessment report lists the differences found (C008-IF-009 §2,
  Limits).
- **Line breaks from the hook input are escaped** (C008-REQ-119). A deny message holds text taken from the hook input:
  the target path, the `cwd` and the agent name in the allowed folders of the path guard, the command of the bash
  guard. Before it writes the line, the Rust guard replaces in the whole message each line feed (U+000A) by the two
  characters `\n` and each carriage return (U+000D) by the two characters `\r`, the escapes `JSON.stringify` writes for
  them. Every other character stays as the Node arm writes it, backslashes, double quotes and other control characters
  included; only a lone surrogate, which UTF-8 cannot encode, is written as U+FFFD, as Node writes it. Example: the
  path `{repo}/src/a`, a line feed, `b.ts` gives the one line `GUARD-PATH-001: Write on <target> denied — …` where
  `<target>` holds `src/a\nb.ts` (a backslash and the letter n), then one line feed (C008-TS-118, C008-TS-153). The escape is for
  display: it is not reversible (a literal `\n` in a Windows path reads the same) and no reader parses the message
  after the rule code. The bash guard's command is already quoted by `JSON.stringify`, so the escape changes nothing
  there. The C008-ERR-001 and C008-ERR-002 lines follow the same rule.
- **The Node arm on the same input.** The bash guard quotes the command with `JSON.stringify`
  (`src/hooks/guard-bash.ts:397`); the path guard writes the target path, the `cwd`-based folders and the agent name as
  given (`src/hooks/guard-path.ts:52`, `:70`, `:77`), so a path with a line feed gives a deny of two lines, which the
  parity driver reads as an error reading. No path case holds a line break (Grep of `tests/guards/path-corpus.json` for
  `\n` and `\r` outside the fixture file contents, 2026-11-28), so the Node arm's corpus readings stay one line and
  C008-NFR-301 is not affected; the Rust guard tests check the escape against the Rust guard alone (C008-TS-118).
- **Standard error on a fault** is one line, C008-ERR-002, whose detail is the fault's message with its line breaks
  escaped as above.
- **`SDD_DEBUG`** makes the Node and Bun arms write trace lines to standard error (E-32). The Rust guard ignores the
  variable; the parity driver removes it from every case's environment (C008-REQ-108), the spike bench from every
  run's environment (C008-REQ-214), and the Rust guard test suite from every run's environment (C008-COMP-015).

## Fault injection (test only)

The seam that forces the exit-3 path for C008-TS-119 (C008-REQ-105); C008-TS-154 and C008-TS-155 check the seam itself
(C008-REQ-120).

| Item | Rule |
|---|---|
| Variable | `SDD_TEST_FAULT`, a comma-separated list of switch names, the convention of the sdd CLI's test seams (`src/hooks/copilot.ts:59-61` › `fault`; `src/io/atomic.ts:30-34`) |
| Switch | `hook-decision-throw`, the name of the TypeScript `hook guard` seam (`src/hooks/copilot.ts:244`), matched as a whole item of the list, as the regular expression `(?:^\|,)hook-decision-throw(?:,\|$)` of the TypeScript seams (pipes escaped for the table); an unset or empty variable, or a list without that item, changes nothing. `sdd guard-path` and `sdd guard-bash` read no switch, so the Node and Bun arms have no such point |
| Point | In the binary of C008-COMP-001, after standard input has been read and parsed and before the decision of the guard form is called (`../40-domain/state-machines.md` §4, Parsed to Faulted); the library that the Rust sdd-mcp server links holds no seam (C008-COMP-013) |
| Effect | The guard raises an error that it does not handle, in Rust a panic with the message `SDD_TEST_FAULT: decision failure`, the message of the TypeScript seam; the panic hook writes the one line `C008-ERR-002: Internal error: SDD_TEST_FAULT: decision failure` and exits with 3, whatever the guard form and the hook input |
| Builds | Read in the release build, which the Rust guard tests spawn (C008-CAP-01 acceptance, Method), as the TypeScript seams ship in the production bundle (`plugins/architect/scripts/sdd.mjs:12735`) |
| Who sets it | The Rust guard test suite, for the Rust guard in the rows that name it, C008-TS-119, C008-TS-154 and C008-TS-155, only. The parity driver removes it from every case's environment (C008-REQ-108), and the spike bench removes it from every run's environment (C008-REQ-214). 20-plan may use it as the stand-in of the exit-3 fail-safe case (C008-REQ-303) |
| Limit | Whoever sets the environment of a host can turn every call of this executable into exit 3, which a host may treat as fail open (C008-REQ-303). The spike's executables are not shipped (C008-CON-01, C008-CON-05); whether a shipped Rust guard keeps the switch is for the migration change to decide |

## Conformance

- Verdict per case: the exit code and, on a deny, the rule code (C008-REQ-109); a path case compares the decision only
  (glossary delta, Differing decision).
- Evidence: the parity results (C008-IF-003) of the Rust guard on REF-WIN and on each runner (C008-REQ-113,
  C008-REQ-114) and of the Node arm (C008-NFR-301), and the guard test record (C008-IF-011) of the Rust guard on
  REF-WIN; DOD-G-04 reads them. A differing case or a failing row is a finding of its record, which the assessment
  report weighs; it is not a failure of the run that found it (Q-parity-01). A comparing row whose fixed value the
  Node reference misses is a reference miss, a defect of the row that the report generator refuses (C008-ERR-014;
  C008-DOD-019), not a finding of the Rust guard.
