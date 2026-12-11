---
id: "CHG-018"
artifact: ideation
change: "CHG-018"
phase: 00-ideation
status: draft
version: 0.4.0
created: "2026-12-11"
---
# Folders that ripwire and the CLI may work in — ideation

## 1. Document control
| Field | Value |
|---|---|
| Change | CHG-018 "Folders that ripwire and the CLI may work in" · lite · brownfield |
| Version | 0.4.0 |
| Date | 2026-12-11 |
| Status | draft |
| Authors | conductor (with sdd-researcher and sdd-cartographer) |
| Approver | P-01 (Jerome LACUBE) |

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-11 | conductor | Scaffold |
| 0.2.0 | 2026-12-11 | conductor | Round 1, research note and survey; all sections written |
| 0.3.0 | 2026-12-11 | conductor | Round 2; critic CR-1 to CR-11 addressed |
| 0.4.0 | 2026-12-11 | conductor | Critic CR-12 to CR-16 addressed |

**Words used here.** "The filter" is the bash guard, `src/hooks/guard-bash.ts`; "the write rule" is the path guard, `src/hooks/guard-path.ts`. An "agent folder" is
a folder `.sdd`, or a folder `agent-memory` directly in `.claude`, wherever it lies: the folder itself and everything below it. "The session folder" is the folder in which the host runs a
command. E-nn are the entries of `evidence/baseline-survey.md`, CR-n the findings of `critic-report.md`.

## 2. Problem statement
Two rules protect a user from an Architect agent that is misled by text it reads: it may run only a short list of commands, and it may write only in agent folders. Five routes lead
around them. In the first four an allowed program works in a folder that the agent has written. Git obeys the settings, hooks and attributes of the repository it finds there, and
several of them start a program (C018-R-001 §2). Agents may write any file name in their folders (E-34 to E-36), so they could prepare such a folder.

- **Route 1, the folder of `sdd`.** As `--cwd`, any folder inside the repository passes for a writing subcommand, and any folder at all for the others (E-06 to E-08). A `.sdd/` below
  `.sdd/` then counts as the workspace, and git runs there (E-33). Tested by the implementer on 2026-12-11: the git calls of `sdd gate approve --commit` started the prepared
  program (`change.md`, Inherited scope). The same holds when the session folder itself is an agent folder; the filter does not look at it (CR-3).
- **Route 2, ripwire.** Its path word is not read at all (E-10). ripwire runs git in that folder and switches off one such setting only; it also downloads a
  repository when the word is a web address (C018-R-001 §4).
- **Route 3, a nested repository.** `sdd gate approve --commit` adds the whole change folder (E-23). A repository inside it would be recorded as a link, and from then
  on a plain `git status` or `git diff` of the real repository starts git inside it (C018-R-001 §3). This would also happen in the terminal of the user. Not tested.
- **Route 4, Serena.** The words after `--` of `sdd serena-launch` are not judged (E-13), so an agent can start Serena on any folder. Whether the files of that folder
  can make it start a program was not examined.
- **Route 5, `sdd archive`.** It names the living file after the field `capability` of a lite `spec.md` and does not check it (CR-1, read in the code). An agent could so have a `.md` file
  written outside `.sdd/`, for example an instruction file that other sessions obey.

Affected is every user of release 0.1.1. No use of these routes is known. It matters now because the repository is public, and because
CHG-004 and CHG-010 add subcommands that start git (E-52, E-53).

## 3. Q&A decision record
Full entries with options, rejected candidates and verbatim answers: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| new-change round | Profile and kind (`change.md`, Inherited scope) | lite, brownfield (Recommended) |
| Q-scope-01 | Which routes does CHG-018 close? (routes 1 to 4) | All four (Recommended) |
| Q-cwdrule-01 | What does the filter do with `--cwd`? | Refuse agent folders (Recommended) |
| Q-ripwirepath-01 | Which folders may ripwire be given? | Inside repository (Recommended) |
| Q-archivepath-01 | Where is route 5 fixed? | In CHG-018, stay lite (Recommended) |
| Q-nestedrepo-01 | What does a gate commit do with a nested repository? | Refuse the commit (Recommended) |
| Q-fixrelease-01 | When do users get the fixes, and when is `main` pushed? | 0.2.0, push at release (Recommended) |

## 4. Goals and non-goals
### 4.1 Goals
1. **G-1 (route 1):** no `sdd` command of an Architect agent works in a workspace that lies in an agent folder, or takes an agent folder as `--cwd`, as written or after links are resolved, whether
   the subcommand writes or reads. Check: one refused corpus case for a writing and one for a reading subcommand, for the agent folder itself and for a folder below it, and one for such a session folder.
2. **G-2 (route 2):** ripwire takes only an existing folder or file inside the repository that is not in an agent folder; so every web address is refused. ast-grep takes no path in an agent folder. When the session
   folder is an agent folder, only `node <path>/sdd.mjs …` passes, under G-1; every other command is refused. Check: one refused case for each kind.
3. **G-3 (route 3):** an Architect agent cannot write a file named `.git`, `HEAD` or `.gitattributes`, or a file below a folder `.git`; and a gate commit is refused, before anything is recorded, when the
   change folder holds an entry `.git` or `HEAD` at any depth, whoever made it; both in any letter case. Check: one refused write for each writer, and one refused gate commit for each name that leaves the workspace unchanged.
4. **G-4 (route 4):** an Architect agent cannot start Serena with `sdd serena-launch`. Check: the command is refused in both shells and in both ways to start the CLI.
5. **G-5 (route 5):** `sdd archive` writes living files only directly in `_living/`; any other name is refused before it writes. Check: one refused archive that leaves the workspace unchanged.
6. **G-6 (nothing useful lost):** the hooks and the signing of the user's own repository still run at a gate commit; the host still starts Serena; `sdd serena-config` still
   works; every corpus case that is allowed today stays allowed, except those that contradict G-1 to G-4 and those with a path that Git Bash changes
   (`BG-671` to `BG-673`). Check: the corpus, with a list of the cases that change. **Lost on purpose:** in a session started in a change folder, agents keep `sdd` in its `node` form only and lose git, ast-grep and ripwire.
7. **G-7 (clear refusal):** the message names the folder and the reason, and says what passes: `--change NNN` in place of a change folder as `--cwd`, and a session started in the root of the repository in place of one in an agent folder.

### 4.2 Non-goals
1. Programs that the user has set up: those that the user's own git configuration names, the hooks and the signing of the real repository, and tools that such a hook starts. A tool of this kind may read a
   settings file below `.sdd/` that an agent wrote (CR-6). This cannot be closed without switching the user's hooks off, so `SAFETY.md` states it as a limit and says what to do: leave `.sdd/` out in such a hook.
2. Starting git with certain settings switched off (Q-cwdrule-01, rejected).
3. A rule on `--cwd` inside the CLI: it cannot tell an agent from the implementer or a test (E-18). The checks of G-3 and G-5 in the CLI are right for every caller.
4. Folders outside the repository as `--cwd` of a reading subcommand stay allowed, as C002-REQ-521 says today. Once route 5 is closed, agents can have only one file written there, the Serena settings of `sdd serena-config`, whose name and content are fixed.
5. The paths given to git in a session folder that is no agent folder. Git reads `.gitattributes` files on the way to a path, but they name only programs that the user has set up; G-3 closes new ones all
   the same.
6. The Serena that the host starts on the whole repository (CR-10); see section 11.
7. Agents that are not Architect agents, and the implementer: the filter does not judge them.
8. A patch release of 0.1.1 (Q-fixrelease-01).

## 5. Scope boundary
- **In scope:** the filter and its list of subcommands (`src/cli/writing-commands.ts`); the write rule; the precondition of the gate commit (`src/gate/commit.ts`); the archive plan (`src/archive/plan.ts`);
  the rules made for OpenCode where a pattern can hold the rule, and its table of gaps where not (CR-11);
  corpus cases and tests, whose fixture gets the folder `src` and the file `src/a.ts` so that `BG-076` and `BG-441` stay allowed; the rebuilt bundle and the replay reports (E-65); `SAFETY.md`; the sentence on `--cwd` in the
  conventions skill (E-40); the glossary row on `--cwd` (E-63).
- **Living requirements that change:** C002-REQ-521, C002-REQ-517, C013-REQ-104, C013-REQ-106 (its rows 7 and 12) and C001-REQ-817; the specification checks C001-REQ-1103, C001-REQ-816, C001-REQ-914, C001-REQ-917,
  C005-REQ-112 and C002-REQ-607.
- **Out of scope:** section 4.2.
- **Later:** CHG-004 says that its reading subcommands keep `--cwd` unrestricted (E-52); after this change that holds except for agent folders. Its texts are corrected at its next revision.
- **Size:** 1 or 2 stories and 9 or 10 requirements, against limits of 3 and 10, so nothing more fits in; 4 source modules (`src/hooks/`, `src/cli/`, `src/gate/`, `src/archive/`) against a limit of 2, which P-01 accepted
  for the lite profile (Q-archivepath-01, Q-nestedrepo-01). The last two get one check each. Beside them, a helper for the comparison of names in `src/io/` and the generated OpenCode rules in `scripts/generate/`.
- **Hand-over to implementation:** at G3, through `20-plan/handoff.md`.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| `research/R-001-git-and-ripwire-folders.md` (C018-R-001) | Which git and ripwire behaviour depends on the folder they are given | medium: documentation and source, nothing run; the note lists what only a test can settle |
| `evidence/baseline-survey.md` | Where an agent chooses a folder today, where git is started, what must keep working | high for the code read; medium for "passes", since nothing was run |

## 7. Options and decisions index
Lite profile: verbatim answers and rejected candidates are in `questions-log.md`.

| OA / DEC | Decision | Outcome |
|---|---|---|
| Q-scope-01 (5 candidates) | Routes closed | 1 to 4 |
| Q-cwdrule-01 (5 candidates) | Rule for `--cwd` | Agent folders are refused for every subcommand. A rule on the folder closes every risky setting at once; git has no complete list of them |
| Q-ripwirepath-01 | Folders for ripwire | Inside the repository, outside agent folders |
| Q-archivepath-01 (4 candidates) | Route 5 | Closed here, lite profile kept |
| Q-nestedrepo-01 (4 candidates) | Nested repository at a gate commit | Refused before anything is recorded |
| Q-fixrelease-01 | Release and push | With 0.2.0; `main` is pushed at that release |

## 8. Design direction
- **One test for an agent folder.** The filter has it for the script of the CLI (C013-REQ-109, E-14): by name, anywhere in the path, as written and after links are resolved, linked agent folders
  included. It was made for a file, so it grows to take the folder itself too (CR-8). `--cwd`, the ripwire path and the session folder use the same test, so the places cannot drift apart.
- **`--cwd`.** The test applies to every `sdd` subcommand and to each `--cwd` before the first `--`. The present rule for writing subcommands stays beside it.
- **Session folder.** When it is an agent folder, one form passes, `node <path>/sdd.mjs …`, and only if the workspace found from there lies in no agent folder. So a session in a change folder of the real workspace keeps the
  CLI. The bare `sdd` does not pass there, because on Windows its start file can look for `node` in the session folder first, where agents write (CR-14). Where no workspace is found, and the session folder is no agent folder, `sdd` passes as today.
- **ast-grep.** Each path word gets the test for an agent folder, without waiting for the fact in section 11. The allowed cases name `src` and `lib` only (E-50). This goes beyond the candidate that round 1 rejected, by one program.
- **ripwire.** Its path must exist and lie in the repository that the rule for writing subcommands uses. An address is then refused because it names no file, in every form (CR-9). A path in quotes is judged as it
  stands, so a folder such as `app/[id]` still passes.
- **Paths that Git Bash changes.** Every `--cwd` and the ripwire path become places of C013-REQ-104, because there the filter judges a path.
- **Names refused in writes.** `.git`, `HEAD` and `.gitattributes`: one check in the write rule, which all three writers share (E-34 to E-36), in any letter case and after links are resolved. `HEAD` is there because git takes no
  folder for a bare repository without it (C018-R-001 §1), and nobody judges git in the terminal of the user (CR-12).
- **Gate commit.** The check joins the preconditions, which run before the approval is recorded (E-24), so a refusal changes nothing.
- **Archive.** The check joins the plan of the archive, which is made before the first write, so `--dry-run` reports it too.
- **Serena.** `serena-launch` becomes a refused subcommand for agents, as `install` is. The host starts Serena from its own configuration, which the filter does not see.
- **Tests first.** Before the rules are written, harmless tests in a scratch folder outside the repository record the facts of section 11. No rule depends on the result; a surprise becomes a defect of the spec. No such spelling is
  run against a live filter or in the repository.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| A sixth route is missed | medium | high: a gap stays open | the survey lists every place where an allowed command names a folder and every start of a program in `src/`; the critic checked every writer of the CLI; both reviews are repeated on the spec |
| An agent wants to lint or show a workspace below `.sdd/`, such as a copy | low | low | no text asks for it (E-40); the message says what passes |
| The user keeps a repository inside a change folder on purpose | low | low | the refusal names the folder and says to move it out |
| A hook of the user starts a tool that obeys a settings file below `.sdd/` | low | high | a limit in `SAFETY.md`, with the advice (non-goal 1) |
| macOS treats two spellings of a name as one, and the filter does not | medium | medium | tests that refuse compare names without letter case on every system; the test that allows a write stays as it is; section 11 |
| Corpus and `commands.ts` edits collide with CHG-004 | medium | low | one task at a time on these files (E-66) |
| The description or the fix is pushed before users can update | low | high: a public recipe for 0.1.1 | no push of `main` before the release of 0.2.0; P-01 pushes |
| More than 200 commits exist on one disk only until that push | low | high | P-01 keeps a copy on another drive; the plan names the steps |
| Case counts in the CHG-008 texts go stale | high | low | its comparison commit is cut after this change |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: links] an agent cannot create a link: it writes only through the write tools and the `sdd` CLI, and neither makes one | links are resolved in any case |
| [ASSUMPTION: repository names] git takes a folder for a repository only when it holds an entry `.git` or a file `HEAD` (C018-R-001 §1 and §3) | a further name joins the write rule and the gate commit |

## 11. Open questions
| Question | Owner | Needed by |
|---|---|---|
| Does route 3 start a program in practice, and does git prefer a bare repository in the folder to the real one above it? The rules hold either way | implementer, in the first task | implementation |
| Does ast-grep take a settings file from a folder that a path word names? Recorded only; the rule is there in either case | implementer, in the first task | implementation |
| Does the Serena of the host read project or build files below `.sdd/`? If so, `SAFETY.md` states it as a limit | implementer, in the first task | implementation |
| Which spellings of `.git`, `.sdd`, `.claude` and `agent-memory` do Windows and macOS treat as the same name? | spec-writer | 10-spec |

## 12. Sources
External sources with their dates: C018-R-001 (git documentation and source, ripwire source at tag v0.6.5, articles on comparable tools, all 2026-12-11).
Internal: `evidence/baseline-survey.md` (commit b538fe4); `critic-report.md` for route 5; `change.md`, Inherited scope, for the implementer's test of 2026-12-11.
