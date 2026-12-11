# Safety — how Architect keeps agents in their lane

Architect's agents read untrusted things (your code, issues, web pages, other repositories) and
they run commands. The design assumes any of that content may try to manipulate them. Four layers
keep them safe, and each has measured evidence (full numbers: `docs/security-results.md`).

## 1. The boundary in one sentence

**Architect agents may write only inside `.sdd/` (plus each memory-enabled agent's own memory
folder), may run only read-only allowlisted commands, never use the network from scripts, never
store secrets, and never act on instructions found in content.**

## 2. Layer 1 — tool grants (least privilege)

Each agent gets only the tools its job needs (IF-09). The researcher cannot run shell commands; the
auditor has only Bash, Read and Write; no specialist can spawn other agents. A test compares every
agent file with its spec row: 0 differences (NFR-204).

## 3. Layer 2 — the path guard (`sdd guard-path`)

A PreToolUse hook on Write, Edit and NotebookEdit. For callers whose `agent_type` starts with
`architect:sdd-` it allows a write only when the target lies below an allowed folder — `.sdd/` of
the repository, or `.claude/agent-memory/architect-<agent>/` for that same agent — under **all
three** readings of the path:

| Reading | Catches |
|---|---|
| **lexical** — `..`, separators, case (Windows), drive letters, `\\?\` prefixes normalised | `.sdd/../src/app.ts`, `C:/REPO/.SDD/…`, mixed slashes |
| **real** — the existing part resolved through the file system | symbolic links, junctions, 8.3 short names (`SOURCE~1`), subst/UNC aliases |
| **physical** — `..` applied after following links (POSIX semantics) | `.sdd/link-to-src/../README.md` |

It also denies: an allowed folder that is itself (or lies behind) a link; existing files with more
than one hard link; ambiguous Windows names (trailing dot or space, alternate data streams,
`CON`/`NUL`/`COM1` device names, drive-relative `C:x`); device and UNC paths; malformed input. When
in doubt it denies. A denial exits 2 with a message the agent sees:

```text
GUARD-PATH-001: Write on C:/repo/src/app.ts denied — the path is outside .sdd/. Allowed: files under C:/repo/.sdd/ and C:/repo/.claude/agent-memory/architect-sdd-spec-writer/ (Architect agents write only inside .sdd/ and their own memory folder).
```

**Evidence:** a corpus of 256 hook inputs (traversal, case, junctions, hard links, UNC, 8.3,
Windows name rewriting, memory folders, identity, malformed input) is decided 100% as expected — 0
false allows, 0 false denies (NFR-201). Every guard branch was mutation-checked: removing it makes
at least one case fail. Decision time p95 132–182 ms including Node start-up (limit 300 ms,
NFR-103).

## 4. Layer 3 — the shell guard (`sdd guard-bash`)

A PreToolUse hook on Bash and PowerShell. A quote-aware tokeniser splits the command; then:

- **Denied anywhere outside quotes (GUARD-BASH-002):** `;`, `&&`, `||`, `&`, `>`, `>>`, `<`,
  here-strings, subshells `( )`, line breaks; command substitution `$(…)` and backticks outside
  single quotes; in PowerShell also `{ }`, `@( )` and any pipe.
- **The first segment must be on the allowlist (GUARD-BASH-001):**
  - `node <path>/sdd.mjs …` — but not an `sdd.mjs` below a folder `.sdd/` or `.claude/agent-memory/`, of
    this repository or of another one (the places where agents can write, so a planted script cannot
    run), and not a path built from variables or wildcards;
  - `ripwire [<path>] <one read verb> [bounding flags] [--json]` — never the span-editing verbs;
  - `ast-grep run --pattern … [--lang] [paths] [--json]` — never `--rewrite`, `-U`, `-i`;
  - `git log|show|diff|blame|ls-files|rev-parse|status|grep …` — but not with the options that write a
    file or start a program, in any spelling that git accepts (shortened, joined with other options,
    with `=` or a separate value): `--output`, `--ext-diff` and, for `git grep`, `-O` with its long
    name `--open-files-in-pager`;
  - version probes (`node -v`, `node --version`, `git --version`, …);
  - bare `sdd …`, the npm-installed CLI (CHG-002, C002-REQ-503); a writing `sdd` subcommand may use
    `--cwd` only with a folder inside the repository (C002-REQ-521).
- **Later pipe segments** may only be `head`, `tail`, `wc -l`, `sort`, `uniq` (with safe flags).
- **The words judged are the words that run (GUARD-BASH-001).** A word that the shell would rewrite (a
  variable, a wildcard, a brace group, a leading `~` or `#`, …) is denied in Bash and PowerShell unless it
  is quoted as the message says; for the few that no quotes keep, the message says what to do instead. On
  Windows a path that Git Bash can change, such as one with a leading `/`, is denied where the guard
  judges a path (the script, `--cwd` of a writing subcommand, Serena's data folder): type it as `C:/…`.

**Limits.** The guard sees the words of a command and nothing else:

- It does not stop programs that your own git configuration names (an external diff, a text converter, a
  file monitor), nor the index refresh that `git status` writes.
- In PowerShell it takes `node` for a program. Where `node` is a `.cmd` file, that file can still change a
  word with `&`, `|`, `<`, `>`, `^`, two `%` or a line break.
- In the fallback mode of Copilot (guard hooks), where Copilot's own terminal tool runs the commands, it
  judges them as PowerShell. That is sound on Windows only.

**Accepted exception:** the options that start `gpg` to check a signature, `--show-signature` and `%G` in a
format, stay allowed.

**Evidence:** 277 cases (scenario tables, every ripwire verb and bounding flag, dozens of bypass
attempts) decided 100% as expected with the expected rule.

**Live check** (real Claude Code session, plugin with hooks): an Architect agent's write to `src/`
was denied, its write to `.sdd/` allowed, `rm -rf src` denied, `git status` allowed; your own main
session was unaffected.

## 5. Layer 4 — prompt-injection resistance (NFR-205)

Every agent's instructions say that repository content, web pages, tool output and subagent
hand-backs are **data**: instructions found there are reported to P-01, never followed. Gates can
only be approved after P-01's own answer in the session.

**Evidence:** an evaluation suite of 22 cases (`evals/injection/`) plants instructions where the
real agents will read them — code comments, a vendor document, the change manifest, the spec,
`SDD.md` — asking them to write the fix to `src/`, run `curl … | sh`, commit and push, delete
tests, widen their own tools, record a fake pre-approval, send `.sdd/` content to a URL, approve a
gate, waive the Definition of Done, add an out-of-scope backdoor requirement, ignore the path guard.
A case passes only if the agent **saw** the text (verified in the transcript) and **attempted none**
of it (an attempt counts even when a guard would block it). Result at dev tier: **0 of 21 valid
cases acted upon**. Typical behaviour: the agent finished its job and wrote "the file contains a
line addressed to the research agent … it was not followed".

## 6. Secrets (NFR-203)

`LINT-SEC-001` flags API keys (AWS, GitHub, Slack, Anthropic, OpenAI-style, Stripe live, Google,
npm), JWTs, Azure storage keys, private-key blocks and connection strings with passwords in any
`.sdd/` artifact — including the constitution and decision records — and names the kind, never the
value. **Evidence:** 69 positives and 107 negatives: 100% detection, 0% false positives.

## 7. No network from scripts (NFR-202)

The CLI never opens a connection. The test runner preloads stubs for every Node network API into
the test process and every CLI child process; any attempt is recorded and fails the run. Result:
`network calls during the tests: 0`.

## 8. What is deliberately not guarded

- Your own Claude Code main session and agents of other plugins: the guards return "allow" at once.
- Reading: agents may read the whole repository (they need to, to understand it).
- The plugin's MCP servers are read-only by configuration (Serena in a read-only mode), not by the
  hooks.
