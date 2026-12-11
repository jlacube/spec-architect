---
artifact: critic-report
change: CHG-018
phase: 00-ideation
reviewed_ids: [C001-REQ-816, C001-REQ-817, C001-REQ-917, C001-REQ-1103, C002-REQ-503, C005-REQ-112, C013-REQ-104, C013-REQ-106, C013-REQ-109, C018-R-001]
---
# Critic report — CHG-018 00-ideation

**Round 3 (2026-12-11), focused.** Reviewed: `ideation.md` 0.4.0, for CR-12 to CR-16 and for contradictions that this edit brought in, and nothing else. Code read at commit b538fe4 (no uncommitted change in
`src/`, `tests/`, `scripts/`, `plugins/`, `docs/`, `SAFETY.md`). `sdd lint 018 --phase 00-ideation`: 0 findings. Nothing that shows a gap was run: each statement on the code is a reading of it. The set of round 2 was C001-REQ-816,
C001-REQ-817, C001-REQ-914, C002-REQ-517, C002-REQ-521, C005-REQ-112, C013-REQ-104, C013-REQ-106, C013-REQ-109 and C018-R-001.

**Reading the older findings.** The line numbers of CR-1 to CR-11 are those of version 0.2.0, and their G-5 and G-6 are now G-6 and G-7 (the new G-5 is route 5). The line numbers of CR-12 to CR-16 are those of 0.3.0, those of CR-17 and CR-18 and of every status
line of round 3 are those of 0.4.0. E-nn are the entries of the survey. The status word `resolved` stands where rounds 1 and 2 wrote `closed`, because the CLI reads only `open`, `resolved` and `waived` (`src/gate/critic-parse.ts:39`).

**Publication.** This file describes gaps of release 0.1.1. `main` is not pushed before the release of 0.2.0 (Q-fixrelease-01), and this file goes out with that push, not earlier.

## Summary
| | blocker | major | minor |
|---|---|---|---|
| open | 0 | 0 | 3 |
| resolved | 2 | 8 | 5 |

## Findings

### CR-1 — A further route: `sdd archive` writes where a field written by an agent says, also outside `.sdd/`
- **Severity:** blocker
- **Refs:** G-1, G-3, C001-REQ-914, C001-REQ-1103, C001-NFR-201
- **Evidence:**
  - "an agent cannot create a link, because it writes files only through the write tools" — `00-ideation/ideation.md:132`
  - "agents cannot write there" (folders outside the repository) — `00-ideation/ideation.md:75`
  - "return [{ req: lite, acc: lite, slug: typeof cap === "string" && cap !== "" ? cap : folder.replace(/^\d{3}-/, "") }];" — `src/archive/plan.ts:144`; `cap` is the frontmatter key `capability` of `10-spec/spec.md` of a lite change
  - "const fileOf = (slug: string) => `CAP-${slug}.md`;" — `src/archive/plan.ts:244`; the name is joined to `_living/` at lines 376 and 379 without a check
  - "mkdirSync(dirname(path), { recursive: true });" and "writeTextAtomic(path, text);" — `src/archive/apply.ts:19-20`
- **Why it matters:** the filter allows `sdd archive <NNN>` for agents, without `--cwd`. The key is free text in a file that agents write, and no code or lint rule limits it to a name. With path parts
  in it, the CLI writes its living file in another folder of the repository or outside it, and creates the folders on the way. A file of that name outside `_living/` is replaced, not merged.
  The conditions of the archive (plan approved, tasks done, no open defect: `src/archive/plan.ts:121-131`) are read from files that agents may write too. Limits: the name ends in `.md`, and part
  of the content is fixed. So no git folder can be made this way and routes 1 to 3 do not open again. But instruction files that a host obeys are `.md` files: agent, command and skill files below
  `.claude/`, `CLAUDE.md`. The sessions that read them are not judged by the filter. The rule on which all four goals rest, "agents write only in agent folders" (`SAFETY.md` section 1), does not hold.
  P-01 chose to close the whole group at once (Q-scope-01) without knowing of this one.
- **Suggested fix:** ask P-01 (Q-archivepath-01) whether CHG-018 takes it as route 5 or a separate change does, in both cases before the next push. The rule is small: the living file must lie
  directly in `_living/`, else the archive is refused before it writes. It touches `src/archive/`, a third module against the limit of 2 (`_constitution/constitution.md:84`), so P-01 confirms the profile in the
  same answer. Correct lines 75 and 132, and add `sdd` itself to the writers in section 3 of the survey.
- **Status:** resolved. P-01 took it into CHG-018 (Q-archivepath-01): route 5, G-5, `src/archive/plan.ts` in scope, survey row added. The claim on the order holds (see "Answers", 2). One half-sentence is left: CR-16.

### CR-2 — An open question decides the scope, and a non-goal already answers it the other way
- **Severity:** blocker
- **Refs:** G-3, C018-R-001, C001-REQ-816
- **Evidence:**
  - "Is a nested repository already below `.sdd/` refused at a gate commit, or only named in the release notes? | spec-writer, with P-01 if it adds a rule to the CLI | 10-spec" — `00-ideation/ideation.md:139`
  - "A rule inside the CLI: it cannot tell an agent from the implementer or a test (E-18)." — `00-ideation/ideation.md:74`, a non-goal
  - "**In scope:** the filter and its list of subcommands (`src/cli/writing-commands.ts`); the write rule;" — `00-ideation/ideation.md:81`, no word of `src/gate/`
- **Why it matters:** the answer decides whether `src/gate/commit.ts` is in scope. The conventions make such a question blocking, and only P-01 can answer it. G-3 stops new `.git` entries by agents.
  A repository that exists already, or that a session outside the filter made, is still recorded by the next gate commit, and route 3 is then open in the terminal of the user. The reason of the
  non-goal does not apply here: a gate commit should record a nested repository for nobody, so the CLI need not know who calls.
- **Suggested fix:** ask P-01 now (Q-nestedrepo-01). Recommended: the gate commit refuses before it records anything when the change folder holds an entry `.git`. Then narrow non-goal 3 to the
  `--cwd` rule and name `src/gate/` in section 5.
- **Status:** resolved. P-01 chose the refusal (Q-nestedrepo-01); G-3, non-goal 3 and section 5 agree now.

### CR-3 — The folder of the session gets no test, and the assumption covers only half of the case
- **Severity:** major
- **Refs:** G-1, G-2, C002-REQ-521, C018-R-001
- **Evidence:**
  - "[ASSUMPTION: session folder] an agent cannot change the folder of its session: `cd` and `git -C` are refused (E-16)" — `00-ideation/ideation.md:131`
  - "Without a path word ripwire works in the folder of the session, which stays allowed." — `00-ideation/ideation.md:108-109`
  - "(a Bash `cd` may move `cwd`)" — `src/hooks/guard-path.ts:65`
  - "const cwd = typeof input.cwd === "string" && input.cwd !== "" ? input.cwd : null;" — `src/hooks/guard-bash.ts:715`; no line after it tests the place of this folder
- **Why it matters:** the agent need not change the folder. The user can start a session in a change folder, or the main session, which the filter does not judge, can have moved there. Then `git status`,
  ripwire without a path, and `sdd` without `--cwd` work in a folder that agents write. `sdd` takes a nested `.sdd/` there as the workspace (`src/cli/run.ts:151-154`). G-3 does not help against a bare
  repository, which section 8 leaves writable because "G-1 and G-2 keep programs from working in it" (line 111). Both goals judge only a folder that is typed. The result is also uneven: in such a
  session `ripwire .` is refused and `ripwire` without a path is allowed. The sdd MCP server is not affected: its folder is always the workspace root (`src/mcp/server.ts:74-77`).
- **Suggested fix:** make it part of G-1 and G-2. For git, ast-grep and ripwire without a path: refuse when the `cwd` of the hook input lies in an agent folder. For `sdd` without `--cwd`: refuse only when the
  workspace found from it lies in an agent folder. A session in `.sdd/004-x/` then keeps `sdd lint` and the choice of the change by folder (`src/cli/commands.ts:384-395`). Add one refused corpus case for each.
- **Status:** resolved. G-1, G-2 and section 8 hold the rule, and the wrong assumption is gone. The exception for `sdd`, which I proposed here, is too wide on Windows: CR-14. What the rule costs: CR-15.

### CR-4 — The rule on Git Bash paths changes more allowed cases than stated, and for reading subcommands it is left open
- **Severity:** major
- **Refs:** G-1, G-2, G-5, C013-REQ-104, C013-REQ-106
- **Evidence:**
  - "so the rule on paths that Git Bash changes (C013-REQ-104) holds there too" — `00-ideation/ideation.md:108`, on ripwire only
  - "every corpus case that is allowed today stays allowed, except those that contradict G-1 to G-4" — `00-ideation/ideation.md:68`
  - "only 1 allowed test case changes" — `00-ideation/questions-log.md:29`, as told to P-01
  - "`git grep '/api'`, `sdd lint 001 --cwd /c/repo`, `git grep '(/x)'`" — `.sdd/_living/CAP-packaging-safety.md:1266`, row 7 of the spellings that stay allowed
- **Why it matters:** `BG-671` (`ripwire /c/repo --callers=createIntent`) names the repository itself, so it does not contradict G-2, yet section 8 makes it a refused case. For `--cwd` of a reading subcommand
  the ideation says nothing. Without the rule a variant of G-1 stays open on Windows: the filter reads such a path as another folder, so a short name or a link in it is not resolved, and G-1
  promises "or after links are resolved". With the rule, `BG-672` and `BG-673` become refused as well. Both ways C013-REQ-106 changes, and neither the ideation nor the list in section 5 of the survey names it.
  Its row 12 and C013-TS-122 also hold two allowed `serena-launch` commands that G-4 refuses.
- **Suggested fix:** decide that each `--cwd` and the ripwire path are places of C013-REQ-104. List `BG-671`, `BG-672`, `BG-673` beside `BG-360`, name C013-REQ-106 as changed, and add this reason to the exception in
  G-5. P-01's choice stands; report the corrected number to P-01 at the gate.
- **Status:** resolved. Section 8 makes both words places of C013-REQ-104, G-6 and section 5 name the cases and the rows, and the log corrects the number.

### CR-5 — The reason to leave out git and ast-grep paths is wrong for git and untested for ast-grep
- **Severity:** major
- **Refs:** G-2, C018-R-001, C002-REQ-503
- **Evidence:**
  - "The paths given to ast-grep and to git: both take their settings from the folder in which they run, which agents cannot choose (E-11, E-12, E-16)." — `00-ideation/ideation.md:76`
  - "`.gitattributes` is read from the working tree, with the index as fallback, so an agent that writes the folder controls the attribute side too" — `00-ideation/research/R-001-git-and-ripwire-folders.md:43`
  - "(`sgconfig.yml` is read from the folder where ast-grep runs, not from the path words) is from general knowledge, untested (E-39)" — `00-ideation/evidence/baseline-survey.md:265`
- **Why it matters:** git also reads a `.gitattributes` file in each folder on the way to a file. An agent may write one below `.sdd/`, and git in the real repository obeys it. It can name only drivers that the configuration
  of the user defines, so it adds no program. But it lets an agent choose for which of its own files such a program runs, in `git diff`, `git log -p`, `git status` and in the `git add` of a gate commit. This
  is a settings file written by an agent that works today and that no goal and no limit names. For ast-grep the claim carries the whole exclusion, and its three sources do not state it: they say what the filter reads, not where
  ast-grep looks. P-01 read the same claim as the reason for a rejected candidate of Q-scope-01.
- **Suggested fix:** correct the non-goal: agents can choose attributes, and only programs that the user has configured can run. State this in `SAFETY.md`, or let the write rule refuse `.gitattributes` with `.git`: one
  more name in the same check. Add ast-grep to the "Tests first" item (which settings file it takes when a path word names a folder that has its own), with a source or a record.
- **Status:** resolved. The write rule refuses `.gitattributes` (G-3), non-goal 5 gives the right reason, and ast-grep is an open question. Only the date of its answer is late: CR-13.

### CR-6 — Programs started by the user's hooks obey settings files below `.sdd/`, and `SAFETY.md` does not state this limit
- **Severity:** major
- **Refs:** G-3, G-5, C001-REQ-816, C013-REQ-107
- **Evidence:**
  - "Programs that the user's own git configuration or the real repository names. `SAFETY.md` already states this limit." — `00-ideation/ideation.md:72`
  - "It does not stop programs that your own git configuration names (an external diff, a text converter, a" / "file monitor), nor the index refresh that `git status` writes." — `SAFETY.md:76-77`
  - "const add = git(root, ["add", "--", ...paths]);" — `src/gate/commit.ts:36`; the change folder is one of the paths
- **Why it matters:** `SAFETY.md` names the git configuration, not hooks, signing or "the real repository". G-5 keeps the hooks running at a gate commit, and rightly so. A hook often starts a formatter or a lint tool on
  the committed files, and several such tools take the settings file nearest to each file; some of these files are programs (general knowledge, not checked here). With `sdd gate approve --commit` an allowed command then runs
  the user's own tool with a settings file that an agent wrote. The real repository names the tool, but not its settings. This variant cannot be closed without breaking G-5, so it must at least be written down.
- **Suggested fix:** reword non-goal 1: the limit is extended, not already stated. Add to the `SAFETY.md` part of section 5: hooks and signing run at a gate commit, and a tool started by a hook may read settings below `.sdd/`;
  a user with such a hook excludes `.sdd/` in it. Add a row to section 9.
- **Status:** resolved by non-goal 1 and the row in section 9.

### CR-7 — "No patch of 0.1.1" is a material choice that P-01 was not asked about
- **Severity:** major
- **Refs:** G-5, C018-R-001, C010-REQ-501
- **Evidence:**
  - "No release of its own and no patch of 0.1.1; it ships with 0.2.0." — `00-ideation/ideation.md:78`, no source given
  - "## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)" — `change.md:29`, the only place with this order
  - "Affected is every user of release 0.1.1." — `00-ideation/ideation.md:46`
  - "The description is pushed before the fix | low | high: a public recipe for 0.1.1 | no push before the guard commits are on `main`; P-01 pushes" — `00-ideation/ideation.md:125`
- **Why it matters:** CHG-013 took the same line from an answer of P-01 (Q-guardhole-01), but that question was about one git option. Here there are four routes, or five with CR-1, and one was seen to start programs. The
  risk row covers only a push before the fix. A push after the fix also publishes the fix, the corpus cases and these files, while the released version is still 0.1.1. That time lasts until 0.2.0, and
  no risk row names it.
- **Suggested fix:** record P-01's answer (Q-fixrelease-01, not blocking), or cite an answer that covers CHG-018. Add the time between push and release to section 9 with a mitigation, such as no push of `main` before
  the release commit of 0.2.0.
- **Status:** resolved by Q-fixrelease-01, non-goal 8 and two rows in section 9. "More than 200 commits" is right: 211 are not pushed.

### CR-8 — The test to be shared does not cover the agent folder itself, and its letter case is open on macOS
- **Severity:** minor
- **Refs:** G-1, G-2, C013-REQ-109
- **Evidence:**
  - "`--cwd` and the ripwire path use the same test, so the three places cannot drift apart." — `00-ideation/ideation.md:105`
  - "const AGENT_FOLDER = /\/(\.sdd|\.claude\/agent-memory)\//;" — `src/hooks/guard-bash.ts:165`
  - "Which spellings of `.git` do Windows and macOS treat as the same name?" — `00-ideation/ideation.md:140`
- **Why it matters:** the test was made for a file, so it needs a `/` after the name. The folder `.sdd` itself does not match, and `BG-360`, which must become a refused case, would stay allowed. For ripwire the folder itself counts:
  a bare repository can lie directly in `.sdd/`. The present test also has a third part, for a linked agent folder (`src/hooks/guard-bash.ts:181`), which section 8 leaves out. Names are compared without letter case
  on Windows only (`src/io/paths.ts:86-90`); on macOS the file system ignores it too, and the question on spellings asks about `.git` only.
- **Suggested fix:** say that the shared test takes the folder itself and everything below it. In the checks of G-1 and G-2 ask for both cases per agent folder. Widen the open question to `.sdd`, `.claude` and `agent-memory`.
- **Status:** resolved by the definition in section 1, G-1, section 8 and the wider question. Where the comparison for macOS may live: CR-16.

### CR-9 — The ripwire rule rests on a closed list of addresses and can refuse ordinary folder names
- **Severity:** minor
- **Refs:** G-2, G-5, C018-R-001
- **Evidence:**
  - "one refused case each for an agent folder, a folder outside and each form of address that ripwire knows" — `00-ideation/ideation.md:63-64`
  - "`parseArgs` was not in the windows read, so the word `-` rule and a file root are **[test]**" — `00-ideation/research/R-001-git-and-ripwire-folders.md:92`
  - "A path that the filter cannot resolve is refused where it could hide an agent folder." — `00-ideation/ideation.md:106-107`
- **Why it matters:** read as a path, an address is a relative path inside the repository. So only the list of forms refuses it, and that list comes from a source that was read in part; capital letters are not settled. In the other direction, the
  present test for words that cannot be resolved refuses `[`, `]`, `$` and `%` also in quotes (`src/hooks/guard-bash.ts:223-225`). Folders such as `app/[id]` are common in web projects, and ripwire takes them today when
  they are quoted. The answer to Q-ripwirepath-01 keeps narrow searches.
- **Suggested fix:** require that the ripwire path names an existing folder or file; every address then fails, known form or not. Judge a quoted path as it stands, and refuse only what the shell would change. Check the fixture of `BG-076` and
  `BG-441` for the existing paths.
- **Status:** resolved by G-2 and section 8. The fixture does not hold the two paths: CR-16.

### CR-10 — Serena as the host starts it also works on the files below `.sdd/`
- **Severity:** minor
- **Refs:** G-4, C002-REQ-517
- **Evidence:**
  - "Whether the files of that folder can make it start a program was not examined." — `00-ideation/ideation.md:43-44`
  - ""--project", "."," — `plugins/architect/.mcp.json:25-26`
- **Why it matters:** G-4 closes the start by an agent, and no agent text needs that start. The question that was not examined stays for the Serena that the host starts on the whole repository, `.sdd/` included: its language servers
  may read project or build files that an agent wrote there, and some languages run such files (general knowledge, not checked). The same holds for the LSP tool of the cartographer. Two agents call Serena's tools.
- **Suggested fix:** state it as not examined in section 11 or as a limit in `SAFETY.md`. Check in the first task whether Serena leaves out folders whose name starts with a dot.
- **Status:** resolved by non-goal 6 and the question in section 11, whose answer changes a sentence in `SAFETY.md` and no rule.

### CR-11 — Gaps of the survey that the specification will inherit
- **Severity:** minor
- **Refs:** G-3, G-5, G-6, C002-REQ-206, C002-REQ-401
- **Evidence:**
  - "MCP `write_file`, `edit_file`" — `00-ideation/evidence/baseline-survey.md:66`; the tool is named `replace_text` (`src/mcp/tools/files.ts:162`)
  - "Check: one refused write for each of the three writers." — `00-ideation/ideation.md:65`
  - "return [rule("*", "deny"), rule(SDD_PATTERN, "allow")];" — `scripts/generate/emit/opencode-permissions.ts:45`
  - "The change a command acts on: `--change NNN`, else the change folder containing the current" — `src/cli/commands.ts:385`
- **Why it matters:** the native rules of OpenCode are a fourth writer. They are not shipped (`enforcement_mode` is `sdd-mcp-server`), but they are generated and replayed, and for `.git` and for the ripwire path they will differ from the core.
  The CLI also takes the change from `--cwd` when it names a change folder. Agents lose this use with G-1; the survey does not list it. `--change NNN` or a full ID does the same.
- **Suggested fix:** correct the tool name. Say for OpenCode: a deny rule for `.git` where a pattern can hold it, and a row in the gap table for the ripwire path. Name `--change NNN` and full IDs as the way out in the message of G-6.
- **Status:** resolved by section 5, G-7 and the survey row. `sdd task set` has no `--change`; the specification adds the full ID as the way out there.

### CR-12 — A bare repository below `.sdd/` stays possible, and in the terminal of the user nothing stops it
- **Severity:** major
- **Refs:** G-3, C018-R-001, C001-REQ-1103, C001-REQ-816
- **Evidence:**
  - "A bare repository has no such name and stays" / "writable; git does not record one as a nested repository, and G-1 and G-2 keep programs from working in it." — `00-ideation/ideation.md:130-131`
  - "This would also happen in the terminal of the user." — `00-ideation/ideation.md:43`, a reason to take route 3 in
  - "A rule on what may be written has to name more than a `.git` file" — `00-ideation/research/R-001-git-and-ripwire-folders.md:109`
  - "a valid Git repository must have the HEAD file" — `00-ideation/research/R-001-git-and-ripwire-folders.md:30`
- **Why it matters:** G-1 and G-2 judge the commands of Architect agents only. The user, or the main session, who runs git in a change folder is not judged. Git looks at the working folder itself before it goes up (R-001, line 31, to be
  tested), so it would take the repository that an agent wrote there, with its settings. To the gate commit these are ordinary files: it records them, and each clone gets them (general knowledge, not checked). No goal,
  non-goal, risk or planned line of `SAFETY.md` names this, although the same effect is the reason for route 3.
- **Suggested fix:** add `HEAD` to the names that the write rule refuses, in any letter case: without that file git takes no folder for a repository. It is one more name in the same check, and no file below `.sdd/` has it today. Let the gate
  commit look for it too. If it stays out, state the limit in `SAFETY.md` with the advice to set `safe.bareRepository` to `explicit` (R-001, line 110), and add a row to section 9.
- **Status:** resolved. G-3 and section 8 (lines 72, 73 and 134) refuse `HEAD` both in the write rule and at the gate commit, in any letter case, and section 10 states what this rests on (line 159). The gate commit names it a little too widely: CR-18.

### CR-13 — Two rules wait for facts that are tested only after both gates, and the text says both that they do and that they do not
- **Severity:** major
- **Refs:** G-2, G-3, C018-R-001, C002-REQ-503
- **Evidence:**
  - "The rules do not depend on the result, except for ast-grep." — `00-ideation/ideation.md:135`
  - "the write rule and the gate commit must also refuse a bare repository; the test before the rules shows it" — `00-ideation/ideation.md:155`
  - "The rules hold either way | implementer, in the first task | implementation" — `00-ideation/ideation.md:160`
  - "If so, its paths get the rule of ripwire | implementer, in the first task | implementation" — `00-ideation/ideation.md:161`
- **Why it matters:** line 155 contradicts lines 135 and 160. Two rules, one on ast-grep paths and one on bare repositories, exist or not depending on a test that runs after G2 and G3. The specification must then hold a requirement under a
  condition, or the first task sends an approved specification back into revision. P-01 need not decide anything here; only the date is wrong.
- **Suggested fix:** the cheapest way is to write both rules without a condition. ast-grep paths get the test for an agent folder: the five allowed cases name `src` and `lib` (E-50), so nothing is lost; the reason given for the rejected candidate of
  Q-scope-01 is then noted as superseded. CR-12 settles the bare repository. Otherwise set "Needed by" to 10-spec and have the sources read, or the harmless test run, before G2. Correct lines 135, 155 and 160 in either case.
- **Status:** resolved. Both rules stand without a condition (lines 70, 72 and 130), and lines 139, 159, 164 and 165 agree that no rule waits for a test. Two words of section 8 on ast-grep are not right yet: CR-17.

### CR-14 — In a session in a change folder, the start of `sdd` itself can pick up a file that an agent wrote (Windows)
- **Severity:** major
- **Refs:** G-1, G-2, G-6, C002-REQ-503, C013-REQ-109
- **Evidence:**
  - "For `sdd` without `--cwd` it looks at the workspace found from there, so that a session in a change folder of the" / "real workspace keeps `sdd` (CR-3)." — `00-ideation/ideation.md:125-126`
  - "ripwire without a path, git and ast-grep are refused" / "when the session folder is an agent folder." — `00-ideation/ideation.md:69-70`; ripwire with a path stays allowed there
  - "on Windows `cmd.exe`, and Node.js's process start without" / "a shell, look for a bare name in the working folder before the PATH folders" — `src/io/paths.ts:178-179`
  - "npm installs sdd as sdd.cmd on Windows, which runs only through the shell" — `scripts/generate/emit/opencode-quicklint.ts:45`
- **Why it matters:** the rule looks at the workspace of `sdd`, not at the folder in which its start file runs. That folder is one where agents may write any file name. A `.cmd` start file calls `node` by its bare name when `node` does not lie beside it
  (general knowledge of npm, not checked here), and Windows then looks in the session folder first. The same can hold for version probes that start through a `.cmd` file, and for the git that ripwire starts (not checked). The code
  already guards its own starts against this. I proposed the exception in CR-3 and did not see this then.
- **Suggested fix:** in a session whose folder is an agent folder, allow one form only: `node <path>/sdd.mjs …`, with the test on the workspace. Bash and PowerShell do not look for `node` in the working folder. Refuse bare `sdd`, ripwire with or
  without a path, git, ast-grep and the probes there. This is a shorter rule than the present one, and it costs little: the agents on Claude Code use the `node` form (`plugins/architect/agents/sdd-conductor.md:19`). Adapt G-2 and the clause in G-6.
- **Status:** resolved. G-2 (lines 70 and 71), G-6 (line 78) and section 8 (lines 128 and 129) hold the one form, the test on the workspace and the reason, and they agree.

### CR-15 — The goals do not say what a session in a change folder loses, and the message gives no way out
- **Severity:** minor
- **Refs:** G-2, G-6, G-7, C002-REQ-503
- **Evidence:**
  - "a session in a change folder of the real workspace can still run `sdd`" — `00-ideation/ideation.md:76`
  - "the message names the folder and the reason, and says what passes, such as `--change NNN` in place of a change folder as `--cwd`." — `00-ideation/ideation.md:78`
- **Why it matters:** in `.sdd/018-x/` of the real repository, `git log` and ast-grep work today on that repository. After this change each agent that such a session starts is refused, and it cannot move: `cd` and `git -C` are refused (E-16). The loss
  is justified, but G-6 names only what stays. The example in G-7 does not fit this case. Section 8 also leaves open what happens to `sdd` when no workspace is found, as before `sdd init`.
- **Suggested fix:** name the loss in G-6. In G-7 add the second message: start the session in the root of the repository. Say that `sdd` passes as today when no workspace is found and the session folder is no agent folder.
- **Status:** resolved. G-6 names the loss as intended (line 78), G-7 holds the second message (line 79), and line 129 settles the case without a workspace.

### CR-16 — Small errors in the scope and in two statements
- **Severity:** minor
- **Refs:** G-3, G-5, G-6, C001-REQ-817, C005-REQ-112, C001-REQ-917
- **Evidence:**
  - "the specification checks C001-REQ-1103, C001-REQ-816, C001-REQ-914 and C002-REQ-607." — `00-ideation/ideation.md:96`; the preconditions stand in "### C001-REQ-817 — Commit preconditions" (`.sdd/_living/CAP-gates.md:395`)
  - "4 source modules (`src/hooks/`, `src/cli/`, `src/gate/`, `src/archive/`) against a limit of 2" — `00-ideation/ideation.md:99`
  - "Platform-specific code outside `src/io/paths.ts`" — `_constitution/constitution.md:73`, a prohibited item
  - "change folder holds an entry `.git`, whoever made it" — `00-ideation/ideation.md:72`
  - "Agents cannot write there once route 5 is closed." — `00-ideation/ideation.md:85`
  - "mkdirSync(join(repo, ".sdd"), { recursive: true });" — `tests/guards/bash-corpus.test.ts:55`; the fixture holds `.sdd`, `.git` and one link, no `src`
- **Why it matters:**
  - C001-REQ-817 gets the new refusal. C005-REQ-112 lists the preconditions of the archive, and C001-REQ-917 moves an entry to a file named from the same field.
  - The comparison on macOS (section 9) belongs in `src/io/`, and the OpenCode rules are made in `scripts/generate/`. The path guard uses the same comparison to allow a write, so a general change there would allow `.SDD/` on a volume that tells the two apart.
  - "holds" can be read as "directly". A nested repository can lie deeper.
  - `sdd serena-config` writes a fixed `serena/serena_config.yml` in any folder outside the repository (`src/workspace/serena-config.ts:34-44`). It is harmless, but the sentence, and "below `.sdd/`" in line 68 of the survey, are not exact.
  - `BG-076` (`ripwire src …`) and `BG-441` (`src/a.ts`) become refused when the path must exist, against G-6, unless the fixture gets both.
- **Suggested fix:** add the three requirements to section 5, and `src/io/` and `scripts/generate/` to the size. Say "at any depth, in any letter case" in G-3, and "ignored letter case only in tests that refuse" in section 9. Correct the two sentences. Name the fixture in section 5.
- **Status:** open, for two remains. Done: the three requirements (lines 98 and 99), the size (103), depth and letter case (73), the comparison (149) and the sentence in non-goal 4 (86). Left:
  (a) the survey still says of the CLI "fixed or cleaned names below `.sdd/`, except the living file of `sdd archive`" (`00-ideation/evidence/baseline-survey.md:68`), without the settings file of `sdd serena-config`, so it now disagrees with non-goal 4;
  (b) line 96 says "whose fixture gets the folder `src` and the file `src/a.ts`", but four fixtures decide these two commands: `tests/guards/bash-corpus.test.ts:55` and `:132`, `tests/integration/cap11/TS-1125.test.ts:13` (its row at line 22 must pass), and the one of the
  replay reports, taken from `tests/guards/path-corpus.json:17-45`, which has `src/app.ts` and no `src/a.ts`. Write "every fixture that decides them".

### CR-17 — The new rule on ast-grep paths is missing where section 8 lists the paths that are judged, and its relation to round 1 is stated the wrong way round
- **Severity:** minor
- **Refs:** G-2, C013-REQ-104, C013-REQ-106
- **Evidence:**
  - "Each path word gets the test for an agent folder, without waiting for the fact in section 11." — `00-ideation/ideation.md:130`
  - "Every `--cwd` and the ripwire path become places of C013-REQ-104, because there the filter judges a path." — `00-ideation/ideation.md:133`
  - "that can spoil a search or a text, and the bash guard judges none of them as a path" — `.sdd/_living/CAP-packaging-safety.md:1266`, on every place that C013-REQ-104 does not name
  - "This goes beyond the candidate that round 1 rejected, by one program." — `00-ideation/ideation.md:130`
  - "Every path given to any program, ast-grep and git included — these programs take their settings from the folder they run in, not from the paths they are given." — `00-ideation/questions-log.md:20`, the rejected candidate
- **Why it matters:** since 0.4.0 the filter judges an ast-grep path too, so the reason in line 133 holds for it, but the line leaves it out. The specification takes the table of C013-REQ-104 from this line. On Windows the new rule would then have the gap that CR-4
  closed for `--cwd`: the filter reads a path that Git Bash changes as another folder, so a short name in it is not resolved. Whether ast-grep can be harmed by such a folder is not known (section 11), hence minor. The sentence on round 1 says that the rule is wider
  than the rejected candidate. It is narrower: it is wider than the option P-01 chose, by one part of the rejected candidate. P-01 should read this correctly at the gate.
- **Suggested fix:** line 133: "Every `--cwd`, the ripwire path and each ast-grep path". No allowed case is lost, because the five cases name `src` and `lib`. Line 130: "This goes beyond the option chosen in round 1: it takes one program, ast-grep, from the candidate that was
  rejected there; the reason given then is untested for it." Say it in one sentence when the gate is presented.
- **Status:** open

### CR-18 — At the gate commit `HEAD` means any entry, elsewhere a file, and the question on spellings leaves the two new names out
- **Severity:** minor
- **Refs:** G-3, C018-R-001, C001-REQ-817, C001-REQ-1103
- **Evidence:**
  - "cannot write a file named `.git`, `HEAD` or `.gitattributes`, or a file below a folder `.git`" — `00-ideation/ideation.md:72`
  - "change folder holds an entry `.git` or `HEAD` at any depth, whoever made it; both in any letter case." — `00-ideation/ideation.md:73`
  - "git takes a folder for a repository only when it holds an entry `.git` or a file `HEAD`" — `00-ideation/ideation.md:159`
  - "Which spellings of `.git`, `.sdd`, `.claude` and `agent-memory` do Windows and macOS treat as the same name?" — `00-ideation/ideation.md:167`
- **Why it matters:** an agent may write `head/notes.md`, because the write rule names the file only. The gate commit then refuses the change, although a folder `head` makes no repository. No change folder has one today (`git ls-files`, files that git ignores not looked at).
  The rule on `HEAD` and `.gitattributes` depends on the spelling of the name as much as the one on `.git`, and the specification answers only what line 167 asks. On Windows the write rule refuses a dot, a blank or a colon at the end of a name already
  (`src/io/paths.ts:153-167`), so macOS and short names are what is left.
- **Suggested fix:** G-3: "holds an entry `.git`, or a file or link `HEAD`, at any depth". Add `HEAD` and `.gitattributes` to the question in line 167.
- **Status:** open

## What round 3 checked

- **CR-12 to CR-16 against the text:** four are resolved, CR-16 keeps two remains. The lines are in each status.
- **Agreement after the edit:** G-1, G-2, G-6, G-7 and the item "Session folder" say the same about a session in an agent folder. G-3, "Names refused in writes", "Gate commit" and section 10 agree except for CR-18. "Tests first", section 10 and section 11 no longer contradict each
  other. Non-goals 3, 4 and 5 fit the goals. P-01's six answers are unchanged. The refusal of `HEAD` follows the answer to Q-nestedrepo-01; the rule on ast-grep goes one step beyond the answer to Q-scope-01 (CR-17).
- **Size:** "9 or 10 requirements" (line 102) still holds, with none to spare. I count 10: five changed (C002-REQ-521, C002-REQ-517, C013-REQ-104, C013-REQ-106, C001-REQ-817) and five new (ripwire path, ast-grep path, session folder, refused names, archive name), if C002-REQ-521 also takes
  the reading subcommands.
- **For the specification, no finding:** `BG-360` is one of the 197 cases of C013-TS-124, whose text says "Then each of the 197 cases is allowed" (`.sdd/_living/CAP-packaging-safety.md:1396`). So C013-AC-106.2 changes too, not only rows 7 and 12 of C013-REQ-106.

## Answers from round 2 (written on version 0.3.0)

**1. Does the rule on the session folder break a normal session?** No.

| Session | `sdd` | git, ast-grep, ripwire without a path |
|---|---|---|
| root or subfolder of the repository; a worktree below `.claude/worktrees/` | as today | as today: no agent folder in the path |
| a fixture with its own `.sdd/`, such as `tests/lint-fixtures/…/bad` | as today: the workspace is the fixture, which lies in no agent folder | as today |
| a change folder of the real workspace | stays, since 0.4.0 in the `node` form only (CR-14): the search starts in the folder, finds no `.sdd` in it or in `.sdd/`, and ends at the repository (`src/workspace/find.ts:6-15`) | refused; intended, and named since 0.4.0 (CR-15) |
| a folder below `.sdd/` or a memory folder that holds its own `.sdd/` | refused, as G-1 wants | refused |
| the sdd MCP server | as today: its folder is the workspace root | as today |
| no workspace yet | as today, stated since 0.4.0 (CR-15) | as today |

The corpus can hold such cases: a case has its own `cwd` (`tests/guards/bash-corpus.test.ts:8-9`).

**2. Do the claims on the order hold in the code?** Yes, both.
- Gate commit: `commitPreconditions` runs at `src/cli/commands.ts:151`, `approve` at line 158, the rebuild of the status files at line 160. A refusal before line 158 changes nothing. The function gets only the root today, so it needs the change folder too. The new check
  reads names only and should come first, before the git calls.
- Archive: `planArchive` (line 525) only reads and collects its blockers (`src/archive/plan.ts:367`); the dry run ends at line 529; the first write is in `applyArchive` (line 530). So `--dry-run` reports the refusal too. In a full change the name comes from one
  folder name, so only the lite field needs the check.

**3. Contradictions brought in by the rewrite.** One between sections 8, 10 and 11 (CR-13, resolved), and two inexact statements (CR-16).

**4. Other routes (round 1, still valid).** Checked by reading and closed: the templates (`src/workspace/templates.ts:65`, held inside their folder); `sdd lint --file` and `sdd hook guard --classes` (data only); `sdd host-version` (does not run in `--cwd`); `sdd trace`, `task set`,
`defect`, `change new` and `change profile` (fixed or cleaned names); the Copilot hook, whose terminal tools pass only the command (`dist/copilot/hooks/tool-classes.json`); the Serena tools given to agents, none of which changes the project.

## Rubric
| Rubric | Item | Result |
|---|---|---|
| ideation | I1 Problem stated and evidenced | pass (five routes, each with its source and "tested" or "not tested") |
| ideation | I2 Goals measurable | pass (G-1 to G-6 have a check; G-7 names what the message holds); one word of G-3: CR-18 |
| ideation | I3 Non-goals and scope boundary explicit | pass; the fixtures: CR-16 |
| ideation | I4 Material decisions with at least 2 presented options | pass (six questions with options; the rejected candidates have reasons); the step beyond Q-scope-01: CR-17 |
| ideation | I5 Open questions classified, with an owner | pass (none is for P-01, so none blocks); two names missing in one question: CR-18 |
| ideation | I6 Key risks and assumptions listed | pass (nine risks, two assumptions, each with its consequence) |
| ideation | I7 Baseline survey exists and is cited | pass; one inexact row: CR-16 |
| ideation | I8 Sources cited for external claims | pass (C018-R-001; what is untested is marked) |
| ideation | I9 Answers logged verbatim, with embedded instructions | pass (no new answer since round 2) |
| ideation | I10 Profile confirmed by P-01 | pass (lite kept in Q-archivepath-01; the number of modules is stated in section 5) |

## Verdict
**go**

- No blocker and no major finding is open. CR-12 to CR-15 are settled by the text of 0.4.0.
- Three minor findings are open: CR-16 (two remains), CR-17 and CR-18. Each is a change of a few words. None reopens a choice of P-01 and none stands in the way of the approval. They are best corrected before it, because the specification takes its tables and its
  questions from these lines, and an approved phase cannot be edited without a revision.
- P-01 should hear one thing at the gate: the rule on ast-grep paths goes one step beyond the option chosen in Q-scope-01 (CR-17).
