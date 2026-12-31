---
id: "CHG-023"
artifact: ideation
change: "CHG-023"
phase: 00-ideation
status: draft
version: 0.3.0
created: "2026-12-31"
---
# Fewer processes and temp folders on Windows — ideation

## 1. Document control
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-31 | conductor, with the cartographer, the researcher and the options analyst | First draft; approver: P-01 |
| 0.2.0 | 2026-12-31 | conductor | P-01's constraints C1 to C5 and round 4; critic findings CR-1 to CR-15 |
| 0.3.0 | 2026-12-31 | conductor | Critic findings CR-16 to CR-28 |

## 2. Problem statement

When Architect's tests, evals and scripts run on P-01's Windows laptop, they start thousands of short processes. Microsoft Defender examines each one,
at about 80 ms of processor time, and the laptop overheats: Defender used 111 % of one core during an SDD run, and 72 % after P-01 repaired the shell
set-up. `npm run check` is the largest source P-01 found. The code shows about 2,250 Node starts per check at commit c8a925b8, and about 3,500 with
the work of C021-T-013; git, `cmd.exe` and several groups that could not be counted come on top (survey §2). The same work leaves temp folders behind:
P-01 found 95,920 folders and 4.2 GB in `%TEMP%`. One cause is known: our eval wrapper removes only a part of each `claude-eval-*` folder (survey E-34
to E-36). Affected are P-01 and everyone who works on Architect on Windows. Linux has no Defender cost, but the same leftovers and the same code.

## 3. Q&A decision record

Full text, with P-01's request (R1 to R9, targets) and additional constraints (C1 to C5): `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| Q-profile-01, Q-kind-01 | Profile and kind of the change? | "Full (Recommended)", "brownfield (Recommended)" |
| Q-product-01 | Also reduce the processes that Architect starts in normal use? | "Only tests, evals, scripts (Recommended)" |
| Q-agenttemp-01 | How to treat temp folders of agents' one-off scripts? | "Rule for agents (Recommended)" |
| Q-starts-01 | How does the check get to 70 % fewer starts? | "Groups of test files (Recommended)" |
| Q-tempowner-01 | How are our temp folders marked and removed? | "Run folder, owner record (Recommended)" |
| Q-nested-01 | What happens to the tests of our own test runner? | "Rework them in CHG-023 (Recommended)" |
| Q-nested-02 | Does that hold under C2? | "Yes, with proof kept (Recommended)" |
| Q-baseline-01 | Which state counts as "today"? | "After C021-T-013, measured (Recommended)" |
| Q-oldfolders-01 | How do the old leftovers go? | "One-time list you confirm (Recommended)" |
| Q-linux-01 | How is the result proven on Linux? | "Full check on your A7 (Recommended)" |

## 4. Goals and non-goals

**Two reference states.** *Baseline A* is the commit of C021-T-013 (Q-baseline-01). *Baseline B* is the last commit before the first change of CHG-023;
it exists because CHG-021 and CHG-022 change the check in between, and the first task of CHG-023 records it. Both record what C1 names: process starts
by program, duration, test count, coverage, and temp folders left behind.

**What a run is.** A run is one start of: the check, `npm test` with or without a filter, the replay, a benchmark, an eval, `scripts/smoke-npm.mjs`, or
the release script that uses `scripts/release/regeneration.ts`. Each makes one run folder. A run that starts inside another run uses the folder of the
outer one and sweeps nothing.

### 4.1 Goals

- **G-1** `npm run check` starts at least 70 % fewer processes than at baseline A, counted in the same way on the same machine. All processes count,
  not only Node. The figure is also reported against baseline B and against the state before C021-T-013 (derived from the code).
- **G-2** The check still proves the same. No test is removed, skipped or weakened (C2). Every test name of baseline B still runs, and in each source file no line and no branch that was
  covered at baseline B is uncovered. A difference that comes only from the way of counting is listed with its cause, and P-01 accepts it or not. The
  tests of C023-DEC-003 change their form under the conditions given there. In every other test that this change edits, each value that is compared
  today is still compared; a review of the old against the new text shows it. For each CLI command whose tests move in-process, one proof shows that
  both forms give the same exit code and output. The specification sets the form of both proofs.
- **G-3** The check takes no longer than at baseline A, on the same machine and with nothing beside it. The duration is also reported against baseline
  B.
- **G-4** After a normal or a failed run, and after Ctrl+C, no temp folder of the run is left. When a process that the run started still holds the
  folder, the run ends that process, waits up to a stated time and tries again; what is left then is reported and goes at a later start. A folder that
  someone keeps on purpose with a switch, such as `SDD_EVAL_KEEP_RUN`, is not a leftover; it is moved out of the run folder first. After a closed console or a forced kill it is gone when
  the next run has started, or at a later start when the folder is still in use or its process number belongs to a new process.
- **G-5** The clean-up deletes only run folders that our code made, with all they contain, and the old folders on the list that P-01 confirmed. It
  follows no link: a directory outside that a link points to stays untouched. This is shown on a folder of its own before the clean-up is used (C3).
- **G-6** No temp folder of an eval holds a copied login at any time (R8): no token, key, password or credential file. The Copilot runner writes the
  account name and host into its run folder, never a token; that stays allowed. Results worth keeping lie outside the system's temp folder.
- **G-7** Each test that stays a process of its own has its reason on record (C2). Node child processes use `process.execPath`, never `node` by name
  (R2); the few tests that start `node` by name on purpose are listed by name, and P-01 confirms the list.
- **G-8** The old leftovers of our code are gone once, after P-01 confirmed the list.
- **G-9** The result holds for the tests, evals and scripts of all three integrations, Claude Code, GitHub Copilot and OpenCode, and on Linux as well
  as Windows (C5). One full check runs on P-01's Linux machine before the change is archived, with process starts and temp folders recorded. It passes,
  except for faults that are older than this change: each is listed with proof that it is older, and P-01 accepts the list or has a fault repaired. A
  run there at baseline B is the simple proof; it happens only if the first run fails. The figures of G-1 and G-3 are Windows figures.

**Proposed by the conductor, not part of P-01's request:** the project's own checks fail when new code starts `node` by name, starts a shell
without a stated reason, or makes a temp folder outside the helper. These are cheap text searches. A limit on the number of starts is a separate
question to P-01 (section 11), because it binds every later change.

### 4.2 Non-goals

- **NG-1** No change of what the released packages do or how many processes they start (Q-product-01). This row records that decision.
- **NG-2** No change of Defender settings, exclusions included, of `.bashrc` or of `~/.claude/settings.json` (R9, C4).
- **NG-3** No step of the full check is removed; both runs of the suite stay (CHG-022, G-3 and NG-4).
- **NG-4** No clean-up of folders that agents' one-off scripts or other programs made outside a run folder, except old `claude-eval-*` folders on the
  confirmed list.
- **NG-5** No repair of the two unsteady tests; CHG-022 has them.

## 5. Scope boundary

- **In scope:** `scripts/check.mjs`, `scripts/test.mjs`, `scripts/check/`, `scripts/smoke-npm.mjs`, `scripts/release/regeneration.ts`; the test helpers
  and the test files that start the CLI, git or a shell or make temp folders; `tests/replay/`; `evals/` for all three hosts; `bench/` where it makes
  temp folders; a written rule for agents on temp folders.
- **Out of scope:** `src/` and the packages. If an in-process test needs a change there, the test stays a real process. The git calls of the CLI itself
  are out too.
- **Later:** what the survey found in the product (§12 there): git calls per file at a revision, a process per hook call.
- **Hand-over:** implementation starts only on a separate go from P-01, after CHG-021 and CHG-022, which change `scripts/test.mjs` too.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| `evidence/baseline-survey.md` | Where do processes and temp folders come from, and what stands in the way of R1 to R9? | per entry; nothing measured |
| `research/R-001-fewer-processes-and-temp-folders.md` (C023-R-001) | Which ways do Node, git and Windows offer, and with which traps? | medium |

## 7. Options and decisions index
| OA / DEC | Decision | Outcome |
|---|---|---|
| C023-OA-001, C023-DEC-001 | How to reach 70 % fewer starts | Groups of test files, on top of R1 and R4 |
| C023-OA-002, C023-DEC-002 | Owner and removal of temp folders | One folder per run, with an owner record |
| C023-OA-003, C023-DEC-003 | Tests of the test runner; baseline | Reworked in this change with the proof kept; baseline A after C021-T-013 |

Q-product-01 has no decision file; NG-1 records it.

## 8. Design direction

**Count first (C1).** CHG-023 orders the count; the implementer's session runs it in the clone that serves the timing run of CHG-022, in a pass of its
own, because a counter slows the check. Baseline A goes into `10-spec/measurements.md` of this change, before gate G2. Baseline B goes into the report
of the first task, because the specification and the plan are approved by then. Two methods complement each other:

- From outside, as the reference: every process start on the machine during the check. P-01's own measurement of 31 December counted starts by parent
  and child, so it shows a way that works on this laptop. The specification fixes the method and what it needs, administrator rights included.
- From inside: a module loaded into each Node process, for the breakdown by source. It does not see what git, `cmd.exe` or Serena start.

**Where 70 % stands (estimated from the code, no measurement).** With groups, in-process CLI calls, shared fixtures and the reworked runner tests, 70 %
against baseline A holds as long as all other starts stay below about 570 per suite run. Against the state before C021-T-013 that limit is about 300.
Both assume about 25 starts left in the runner's tests. If their real run over the length limit keeps about 150 files, the limits fall to about 390 and
125; so few files with long flags are the intended form, under the conditions of C023-DEC-003.

**Fewer starts, largest known source first.**

1. The runner's own tests check the splitting of the list as a function, and keep a real run over the Windows length limit (C023-DEC-003).
2. Test files share processes in groups, as P-01 decided. If the count shows that 70 % is reached without groups, the specification asks P-01 whether
   to leave them out. The runner knows which tests must run and fails when one is missing.
3. Tests call the CLI in-process (R1). A named list stays real: fault injection, timing, the shipped bundle, installed packages, hooks, servers (survey
   §3). Every CLI command keeps at least one real start of the shipped bundle. The specification gives the list, its size and each reason.
4. Each distinct git fixture is built once per run and copied (R4); it lies in the run folder, because each test process needs it. Repeated git calls of
   tests and helpers are combined or their results kept. On Windows, git is started without its wrapper, and its automatic maintenance is off in
   fixtures: each can cost a second process per call (C023-R-001, Q4).
5. Shells stay only with a stated reason (R3).

**What the 67 `cmd.exe` starts are.** Most likely the tests of `sdd host-version`. A host such as VS Code is installed on Windows as a `.cmd` file,
which only `cmd.exe` can run, and the stand-ins of the tests only print a version, so no child process appears. A count by hand gives 67 (survey
E-19); the count confirms or refutes it. These starts are what the tests check, so a number of them stays.

**One place for temp folders.** One helper makes every folder inside the folder of the run, below `os.tmpdir()` on every system; the run points `TEMP`,
`TMP` and `TMPDIR` of its children there. One clean-up removes it, and one start routine removes what dead runs left. It replaces the detached
process that today removes held folders later. The cache of compiled stand-in programs (`sdd-stub-exe`) moves out of the temp folder to an ignored
folder of the repository, so that it is neither a leftover nor compiled again in each run. The copies of `node.exe` that tests make go into the run
folder.

**Evals.** An eval has two login routes: by default Claude Code's stored login, and in the mode `subscription` a token from the environment
(`evals/harness/env.mjs`). The specification finds out for both whether `claude plugin eval` copies a login into its folder; this needs one
short paid run per route, within the approved limit per session. A login can be a field inside a settings file, so file names are not enough: a small
program searches the contents and prints only the file name and yes or no, never a value. The same check runs over the folders of the Copilot and
OpenCode runners. If a login is copied, the case goes back to P-01 before any design. Results are
copied out first, then the whole folder goes. For a run without a result the wrapper takes the folder from the path that the command prints.

**The transcript test (R5)** cuts a file at every byte on purpose, and appending is not what it tests, so R5 does not apply as worded. It keeps every cut
(C2). [ASSUMPTION: the test can give the reader its cuts without one file write each, by replacing the file functions in the test.] If not, it writes
once per cut instead of twice, where the comparison allows it.

**Integrations.** The eval runners for Copilot and OpenCode use the same helper and the same clean-up as the one for Claude Code. Their tests run with
stand-ins for the hosts, so no paid run is needed for the proof.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| 70 % is not reached, because the tests start many other processes (limits in section 8) | Medium | High | Count first; the specification shows the sum per source; if it falls short, P-01 decides; C2 forbids the short way |
| Tests in one process disturb each other | Medium | Medium | Named list of files that stay alone; groups in a fixed order, so a failure can be repeated |
| Tests that no longer run look like a pass | Medium | High | Compare test names with the expected list in every run |
| Coverage is counted wrongly with several bundles in one process | High | High | Coverage script changed and proven per source file before groups are used |
| Faults of the shipped bundle are seen less often, because most tests call the source (R1). The two suite runs then test nearly the same, and the daily check of CHG-022 proves less about the bundle than its ideation says | High | Medium | Named end-to-end list with one real start per command at least; the bundle checks stay; the specification of CHG-022 is told |
| The clean-up deletes something it must not, for example through a link into the repository's `node_modules` | Low | High | Name, record and dead process must agree. The 24-hour rule for folders whose process number is in use is built only when it is settled how a living run is recognised (section 11). Links are removed first; C3 test before use, on both systems, with a symbolic link and a junction to a folder made for the test. A junction to a volume is tested only against a volume made for the test, because the clean-up could take it for a normal folder and empty it; without such a volume it is not tested, and the clean-up leaves such a folder and reports it |
| Longer paths in the run folder pass the Windows limit | Medium | Medium | Short name of the run folder; the tests that work close to the limit are checked first (survey §8) |
| Many test files change at the same time as other plans | High | Medium | Order after CHG-021 and CHG-022; the plan checks CHG-008 and CHG-010 |
| Approved test plans ask for the bundled CLI in some rows | Medium | Medium | The specification maps those rows; such a test stays a real process unless P-01 agrees |
| The first full check on Linux shows faults that have nothing to do with this change | High | Medium | G-9: old faults are listed with proof, and P-01 decides on them |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: an entry file that loads several test files runs alike on Node 20 and 22] | Trial before the plan; else P-01 decides again on C023-DEC-001 |
| [ASSUMPTION: `claude plugin eval` follows `TEMP` and `TMP`] | The wrapper removes the folder that the command prints |
| [ASSUMPTION: P-01's way of counting starts can be repeated during a whole check] | Another trace of Windows, or the inner count with its gap named |
| [ASSUMPTION: the counts from the code are right in size] | The count replaces them |
| [ASSUMPTION: Windows refuses to rename a folder in which a file is open; Linux does not] | The clean-up does not use renaming as a sign of life on either system |
| [ASSUMPTION: removing a junction to a volume leaves the volume untouched] | The clean-up reports such a folder and leaves it |
| [ASSUMPTION: P-01's Linux machine has room for a clone, Node 22 and git] | P-01 decides on another proof; the repository also has a check workflow for Linux that is started by hand on GitHub |

## 11. Open questions

None blocks gate G1.

| Question | Class | Owner | Needed by |
|---|---|---|---|
| Do the present `claude-eval-*` folders hold a login? P-01 sees files there, the session's search does not | deferred | P-01, with the listing command that was sent for the names; then the program of section 8 for the contents | before G-8; a login found there is handled at once, outside this change |
| Does `claude plugin eval` copy a login into its folder, with the stored login and with the token from the environment? | deferred | implementer's session, with the program of section 8 | `10-spec` |
| Which faults that a check on Linux shows are accepted, and which are repaired? | deferred | P-01 | before the archive |
| How many processes does a check start, and which? How did P-01 count on 31 December? | deferred | implementer's session; P-01 for the method | start of `10-spec` |
| Which tests stay real processes, which files stay alone, and which tests start `node` by name on purpose? | deferred | conductor, confirmed by P-01 | `10-spec` |
| Shall the project's checks enforce a limit on the number of starts, and if so, which? | deferred | P-01 | `10-spec`, after the count |
| Where does the rule for agents stand: a `CLAUDE.md` of the repository, the constitution or the hand-off? | deferred | P-01 | `10-spec` |
| How does the owner record prove that a run still exists? With a sure sign, the 24-hour rule of R7 is not needed and is left out | deferred | conductor; P-01 for leaving out the rule | `10-spec` |

## 12. Sources

P-01's request, constraints and answers (`questions-log.md`), the repository at commit c8a925b8 with the uncommitted work of C021-T-013 (survey), and the
external sources of C023-R-001, C023-OA-001 and C023-OA-002, retrieved on 2026-12-31 and listed there.
