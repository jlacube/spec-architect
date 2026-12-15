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
in doubt it denies.

It also denies a write whose path, in any of the three readings, has a segment `.git` anywhere, or `HEAD` or
`.gitattributes` as its last segment (CHG-018): git would take the folder that holds such an entry for a
repository, or read its attributes. The names are compared in any letter case, also with characters that do
not show (such as a zero-width space) and with letters outside ASCII whose capital is the letter of the name
(`ı`, `ſ`); a folder `head` on the way and names that only hold these names (`HEAD.md`, `.github`, `.gitkeep`)
stay allowed. The same rule holds for the Copilot guard hook and the write tool of the sdd MCP server.

Two subcommands of the sdd CLI refuse in the same spirit, for every caller (CHG-018):

- `sdd gate approve --commit` refuses (`ERR-CLI-018`), before any git call and before the approval is recorded,
  while the change folder holds an entry `.git` of any kind or a file or link `HEAD`, at any depth, or a folder it
  cannot read. Move the entry out of the change folder, or approve without `--commit`.
- `sdd archive`, also with `--dry-run`, refuses (`ERR-CLI-009`) a lite change whose `capability` holds `/`, `\` or
  `:`, which would place the living file outside `.sdd/_living/`. Give a name of one segment.

A denial exits 2 with a message the agent sees:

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
  - `ripwire [<path>] <one read verb> [bounding flags] [--json]` — never the span-editing verbs. The path
    must name an existing file or folder of the repository outside `.sdd/` and `.claude/agent-memory/`, as
    written, after links, and with each link resolved before the `..` that follows it (CHG-018), so a place
    outside the repository, a path that names nothing and a web address (`https://…`, `git@…`, `host:path`,
    refused as such) do not pass;
  - `ast-grep run --pattern … [--lang] [paths] [--json]` — never `--rewrite`, `-U`, `-i`; no path in
    `.sdd/` or `.claude/agent-memory/` (CHG-018);
  - `git log|show|diff|blame|ls-files|rev-parse|status|grep …` — but not with the options that write a
    file or start a program, in any spelling that git accepts (shortened, joined with other options,
    with `=` or a separate value): `--output`, `--ext-diff` and, for `git grep`, `-O` with its long
    name `--open-files-in-pager`;
  - version probes (`node -v`, `node --version`, `git --version`, …);
  - bare `sdd …`, the npm-installed CLI (CHG-002, C002-REQ-503). No `sdd` command takes a folder in
    `.sdd/` or `.claude/agent-memory/` as `--cwd`, whatever the subcommand (CHG-018): name a change by
    `--change <NNN>` and a task by its full ID `C<NNN>-T-<nnn>`. A writing subcommand may use `--cwd` only
    with a folder inside the repository (C002-REQ-521). `sdd install` and `sdd serena-launch` are refused in
    every form: the host starts Serena from its own configuration, agents do not. `sdd serena-config` (with
    `--user-data` or a data folder outside the repository) is the one allowed writer of a file outside the
    repository, and that file's name and content are fixed.
- **Session folder (CHG-018).** In a session that starts in `.sdd/` or `.claude/agent-memory/`, or below them,
  only `node <path>/sdd.mjs …` passes as the first command, and only where the workspace that the CLI finds
  from there lies outside those folders. Start the session in the root of the repository.
- **Later pipe segments** may only be `head`, `tail`, `wc -l`, `sort`, `uniq` (with safe flags).
- **The words judged are the words that run (GUARD-BASH-001).** A word that the shell would rewrite (a
  variable, a wildcard, a brace group, a leading `~` or `#`, …) is denied in Bash and PowerShell unless it
  is quoted as the message says; for the few that no quotes keep, the message says what to do instead. On
  Windows a path that Git Bash can change, such as one with a leading `/`, is denied where the guard
  judges a path (the script, every `--cwd`, the data folder of `sdd serena-config`, the ripwire path and the ast-grep
  paths): type it as `C:/…`.

**Limits.** The guard sees the words of a command, and reads the file system only to resolve the paths it judges
(links, the workspace, whether a ripwire path exists); it does not see what the programs then do:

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

## 4a. The scheduled-prompt hook (`sdd guard-schedule`)

A PreToolUse hook on `CronCreate`, the Claude Code tool that schedules a prompt (CHG-020). For callers whose
`agent_type` starts with `architect:sdd-` it allows a call only when the prompt starts with `[sdd-scheduled]` and
one space, exactly as written; any other prompt, a missing one included, is refused with `GUARD-SCHEDULE-001`,
whose reason names the prefix. It reads only the tool name, the prompt and `agent_type`, reads no file and starts
no program; your own sessions and agents of other plugins pass at once. It **fails closed** for faults inside
`sdd guard-schedule`: from its option parsing on, a fault refuses the call (exit 2, never the exit 3 that refuses
nothing). A hook that cannot start at all refuses nothing (section 8). It does not match `ScheduleWakeup`, which
also delivers a prompt later but which no Architect agent is granted. The Copilot and OpenCode packages grant no
scheduling tool and have no such hook.

**Live check** (record `docs/spikes/S-11-scheduling-live.md`): the conductor's direct `CronCreate` calls and its
`/loop` jobs were judged in a CLI session started with `--agent architect:sdd-conductor` and in a Desktop session
whose project setting `.claude/settings.json` holds `{"agent": "architect:sdd-conductor"}`.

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

**Scheduled and other injected prompts** (CHG-020). A prompt that you did not type — a scheduled prompt, a
sub-agent's report, a message from another session, a prompt that a host tool delivers later — is never your
answer, request, consent or decision, on every host. On Claude Code and in the Copilot package (the scheduling
hosts) a gate decision, a round answer or the confirmation of a request to reopen an approved phase counts only
through the question tool in the session: a typed message is no answer, and the conductor asks again. Without a
usable question tool it shows the gate or round as text, says that only an answer through the question tool
counts, and gives the way out. For a gate, that is the commands you run in a terminal: `sdd gate approve` records
Approve or Approve with waivers, `sdd gate record` records Revise or Stop at that gate, and after Stop
`sdd change stop` stops the change; `sdd change revise` is no decision at the gate, it reopens an approved phase
later. For a round, its blocking questions wait until you answer them through the question tool in a session
that has it, and its non-blocking questions follow unattended drafting only where you asked for it. A reopened
phase needs your choice `Revise` in a confirmation question first. On OpenCode the text form stays: your next
message after it is the answer.

**The conductor's jobs.** It schedules a job only to resume its work after a usage pause or to run a progress
check that you asked for; every job's prompt starts with `[sdd-scheduled]` and a space, and every job is
session-only (`durable` is never set: no file is written and the job fires in no other session). When such a
prompt fires, it allows the conductor no more than that work, and it decides nothing.

**A second line: marked notes.** `sdd gate approve`, `sdd gate record`, `sdd change revise` and `sdd change stop`
refuse with `ERR-CLI-037` a note or reason that starts, after its leading white space, control and format
characters, with `[sdd-scheduled]` or the Copilot CLI marker `[Scheduled prompt`; nothing is read or written. It
is a second line behind the rules above, not proof of who typed a text.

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
- Programs that you have set up: those that your git configuration names, the hooks and the signing of the
  real repository, and the tools that such a hook starts. Such a tool may read a settings file below `.sdd/`
  that an agent wrote. What you can do: let such a hook leave `.sdd/` out.
- The Serena that the host starts on the whole repository. Measured (record S-10, fact 3): Serena indexes a
  code file below `.sdd/` and does not ignore it; it did not read a package file or a TypeScript settings file
  there and started no program. What you can do: add `.sdd/` to the ignored paths of Serena's project
  configuration.
- `.gitattributes` files on the way to a path that an agent gives git in a session folder that is no agent
  folder: git reads them as usual. They can name only programs that you have set up, and agents cannot write
  a new one (section 3). What you can do: review the `.gitattributes` files of your repository.
- A reading `sdd` subcommand with a `--cwd` outside the repository stays allowed: it reads there. What you can
  do: deny such commands in your host's permission settings if agents should not read other folders.
- On macOS, a spelling that a file system there opens as one of the names `.sdd`, `.claude`, `agent-memory`,
  `.git`, `HEAD` or `.gitattributes`, and that the guards' comparison of names misses: no record of CHG-018
  measured it, so the guards may allow it. What you can do: on macOS, look at what agents wrote below
  `.sdd/` (`git status`) before you commit.
- Scheduled prompts (CHG-020), where no refusal covers them:
  - A note or reason with the prefix or a marker in other letter case or with a changed character, or one that
    the conductor rewrote so that it no longer starts with a mark: the sdd CLI matches character for character
    and records it. Both need a conductor that already took an injected prompt as your decision, which its rules
    forbid. What you can do: read the words of the approver in the Gate log before you rely on an approval.
  - Your own scheduled jobs, and prompts that `ScheduleWakeup` delivers: the hook does not judge them; when one
    fires, the rules above decide. What you can do: schedule your own jobs in a session without the conductor.
  - A fault before `sdd guard-schedule` runs (`node` not found, the plugin's `scripts/sdd.mjs` missing or failing
    to load, a fault before the command is dispatched): a hook that cannot start refuses nothing, as for the path
    and shell guards. The prefix then rests on the conductor's text, and the check of the sdd CLI and the rules
    above still hold. What you can do: check that `node` runs and that the plugin is complete
    (`/architect:doctor`).
  - A Desktop session of the conductor whose hook input carries no `agent_type` of an Architect agent: the hook
    judges none of its calls, and the prefix rests on the conductor's text. What you can do: start the conductor
    in a CLI session with `claude --agent architect:sdd-conductor`, or in Desktop through the project setting
    `.claude/settings.json` `{"agent": "architect:sdd-conductor"}`; record S-11 shows the hook judging both.
  - A `/loop` job for which the session holds no `CronCreate` call: the hook only judges that call, so such a job
    is outside it; when it fires, the rules above decide. What you can do: list the session's jobs with
    `CronList` and delete one you did not expect with `CronDelete`.
  - A prompt that the host fires: the evaluations plant the prompt as a message; none lets the host fire one.
    What you can do: when the first job of the conductor fires, check that it only resumed its work or ran the
    check you asked for.
