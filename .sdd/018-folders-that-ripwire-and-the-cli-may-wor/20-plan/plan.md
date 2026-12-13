---
id: "C018-PLAN"
artifact: plan/lite
change: "CHG-018"
phase: 20-plan
status: draft
---
# CHG-018 — Plan (lite)

## Strategy

### Approach
The rules live in the two guard cores, two checks of the sdd CLI and the generated OpenCode rules (`../10-spec/spec.md`, Architecture notes).
One new module, `src/io/agent-folder.ts` (C018-COMP-001; C018-ADR-001), holds the comparison of the six names, the walk of the physical reading
with its two reports, the readings of a word from one start or two, and the test for an agent folder; every rule that refuses calls it
(C018-CON-01). The work runs: facts, then the module and the fixtures, then the path guard and the two checks of the sdd CLI (small and
independent), then the bash guard in five slices, each from the typed command to the answer of every caller, then texts, evidence and the
archive. "E-nn" is an entry of `00-ideation/evidence/baseline-survey.md` (E-01 to E-68), of `10-spec/evidence/spec-evidence.md` (E-69 to
E-131) or of `30-impact/` (E-132 to E-225); "step n" is a step of C018-IF-001,
"Order of the checks"; "row n" is a row of the table "Refusal texts" (spec, Interfaces).

- **Facts first (C018-NFR-002).** C018-T-001 commits the record of the four facts before any commit of CHG-018 that changes a file below
  `src/`. No rule waits for a result; "What a result of the record leads to" (below) says what each kind of result starts.
- **Tests first, in the same commit.** A task writes its tests and corpus cases, runs them, sees the new refused rows fail, then changes the
  code. No commit holds a failing test, so `npm run check` passes at each one.
- **Allowed cases pinned before the stricter rules come.** C018-T-004 gives every fixture that decides `BG-076` or `BG-441` the folder `src`
  and the file `src/a.ts`, points the readers of the allowed spellings at C018-TS-137 to C018-TS-139 and pins the 186 allowed cases of
  C018-TS-140, all on the guard of today.
- **One chain for the guard files.** C018-T-005 and C018-T-007 to C018-T-011 change the guard cores, the corpora, the bundle and the four
  replay reports, so each depends on the one before. C018-T-006 (sdd CLI) and C018-T-002 (the sentence of the conventions) stand beside the
  chain.
- **A scenario is registered by the task that builds it.** A task whose change makes a row of a replaced scenario fail (spec, Acceptance,
  "Scenarios replaced") points that reader at the C018 scenario that replaces it in the same commit, and registers only the rows that pass
  at that commit; the rows that a later task builds are registered by that task. The tasks below name the readers as far as they are known.
- **The two starts** (Q-linkgap-02, Q-linkgap-03) are built once, in C018-COMP-001 (C018-T-003), and used first for the workspace root and
  the script word of the `node` form (C018-T-007), then for `--cwd` (C018-T-009) and the data folder of `sdd serena-config` (C018-T-010).
  Linux rows run on REF-WIN with `windows: false` and junctions (spec, "What the plan must know").

### Decisions of the plan
- **`physicalPath()` stays as it is.** C018-COMP-001 gets a walk of its own that gives the reading of `physicalPath()` (`src/io/paths.ts:121`)
  and the two reports (C018-IF-001, step 3). `src/io/paths.ts`, with 23 importers, is not edited and imports nothing new, so no import cycle
  arises; a unit test of C018-T-003 holds the reading of the walk equal to that of `physicalPath()` for every path of the path-corpus fixture
  and every link row of C018-TS-153 to C018-TS-155.
- **The linked-folder test of the script word** (`src/hooks/guard-bash.ts:177-181`; C018-IF-001, "The test for an agent folder", step 4)
  moves into C018-COMP-001 in C018-T-007 as the spec states it: it compares the real path of the script word with the real path of each
  folder that a linked `.sdd` or `.claude/agent-memory` of the workspace leads to, as whole paths with `pathKey()`, and compares no name
  there (C018-CON-01, which allows `pathKey()` for a whole-path test whether it allows or refuses; C018-COMP-001; C018-DOD-013).
  `AGENT_FOLDER` (`:165`) goes; no segment is compared with one of the six names other than through C018-COMP-001.
- **Replay expectation of a case with a session folder** (`30-impact/hotspots.md` §5 item 1; regression set R3-05). The row is the
  contract of C018-IF-001, "Contract texts that change", bullet "C002-IF-009 §2.1 and §2.2", with its sub-bullets; the release check applies
  it (`scripts/release/replay.ts:4`). C018-T-004 builds it as one rule of `expectationOf()` (`tests/replay/expect.ts`) at the place that
  bullet gives the row: after rule 7 (`{repolink}`) and before rule 8 (`form_only`). The rule returns source `corpus`, as rule 8 does
  (sub-bullet "The recorded source stays `corpus`"); the type `ExpectedSource` gains no value, so the schema
  `docs/releases/release-record.schema.json` that `tests/integration/contracts/schema-copies.test.ts` pins does not change. The second
  decision of the corpus test is that of the sub-bullet "Only commands that the server allows". The comment at the head of `expect.ts` lists
  the row with C018-REQ-102 as its rule and cites the bullet, as it cites C013-IF-002 for rule 8. Rejected:
  keeping the cases with a session folder out of the replayed corpus (a corpus of their own, read by the corpus test only), because the
  replay of the Copilot guard hook would then miss them, count (a) of C018-NFR-001 asks for that replay, and the release check requires every
  case of `tests/guards/bash-corpus.json` in each report (C018-DOD-005).
- **`tests/guards/writing-commands.test.ts`** compares `WRITING_COMMANDS` with the archived table of `C002-IF-008` §1.2 (E-142). C018-T-010 adds
  in that test one override for the row `serena-launch`, guard `deny`, citing C018-IF-001, "Contract texts that change"; the archive stays.
- **The summary after "Allowed:"** is written once, in C018-T-010, with all its pins (`tests/integration/cli/guard-message.test.ts` lines 29,
  30 and 38; `tests/guards/serena.test.ts` 44; `tests/guards/install.test.ts` 59; `tests/guards/writing-commands.test.ts` 135). By then every
  rule that the summary names is built; the places of C018-REQ-104 (C018-T-011) are not part of it. `tests/guards/shell-reasons.test.ts`
  keeps its comparison (regression set R1-09).
- **Rule 6 of `expectationOf()`** keeps `serena-launch` in its regular expression: after C018-T-010 every caller refuses `BG-384` and `BG-389`,
  so the expected value equals the corpus value and `tests/unit/replay/expect.test.ts` holds (regression set R3-04).
- **Corpus IDs** are the next free `BG-` numbers when a task starts; the shell corpus ends at `BG-793` today. The cases `BG-788` to `BG-793` of
  CHG-004 change no result under CHG-018.
- **D-001 is closed by the conductor** with `sdd defect close`, the revised spec as its resolution, when G2 of the revision is approved and
  before G3. No task closes it.

### Milestones
Milestones and rollback steps carry the labels M1 to M4 and RB1 to RB3: the sdd CLI defines milestone and rollback IDs only in the files
`10-strategy.md` and `75-rollout.md` of a full plan, so the IDs allocated for them are tombstoned.

| ID | Goal | Exit criterion | Tasks |
|---|---|---|---|
| M1 | Facts, shared module, fixtures and the sentence of the conventions in place before any rule | The record of C018-NFR-002 is committed and reviewed, and `git log` shows no CHG-018 commit below `src/` before it; C018-TS-148, C018-TS-149 and the sweep test of C018-ADR-001 pass; C018-TS-116 and C018-TS-137 to C018-TS-140 pass on the guard of today; the sentence of C018-DOD-009 is committed before `C004-T-022` starts | C018-T-001, C018-T-002, C018-T-003, C018-T-004 |
| M2 | Path guard and the two refusals of the sdd CLI | C018-TS-126 to C018-TS-136 pass; the path corpus holds the cases of C018-DOD-004 with 0 false allows; the replays of the Copilot guard hook and the sdd MCP server report 0 differing | C018-T-005, C018-T-006 |
| M3 | Bash guard rules for every caller | C018-TS-101 to C018-TS-125, C018-TS-137 to C018-TS-147 and C018-TS-150 to C018-TS-160 pass; counts (a), (b) and (c) of C018-NFR-001 are 0 in the corpus test and the replay reports | C018-T-007, C018-T-008, C018-T-009, C018-T-010, C018-T-011 |
| M4 | Texts, evidence and archive | `docs/chg018-evidence.md` holds the evidence of C018-DOD-001 to C018-DOD-011 and C018-DOD-013 on the final implementation commit, which is an ancestor of the commit of `C004-T-042`; `sdd archive 018` has run with the glossary rows of C018-DOD-010; C018-DOD-012 follows the push of 0.2.0 | C018-T-012, C018-T-013, C018-T-014 |

### Checkpoints
| After | Steps | Expected result | Scenarios |
|---|---|---|---|
| C018-T-005 | 1. Ask the path hook for a `Write` of `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/notes/.git/config`<br>2. Ask it for a `Write` of `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/head/notes.md` | 1. Exit code 2; the message starts with `GUARD-PATH-001` and names the segment `.git` (row 16); no file is written, because the hook only decides<br>2. Exit code 0 | C018-TS-126, C018-TS-128 |
| C018-T-006 | 1. In a scratch copy of the fixture "A change ready for G2" with a folder `.sdd/001-x/nested/.git/`, run `sdd gate approve 001 10-spec --note Approve --commit`<br>2. Run `git status --porcelain` there<br>3. In a scratch lite change whose `capability` is `"../../CLAUDE"`, run `sdd archive 001 --dry-run` | 1. Exit code 2, `ERR-CLI-018` with row 19 naming `.sdd/001-x/nested/.git`<br>2. The same output as before step 1<br>3. `ERR-CLI-009` with row 21 among the unmet preconditions; no file written | C018-TS-130, C018-TS-134 |
| C018-T-007 | 1. Ask the bash hook for `git status` with `cwd` the change folder of CHG-018<br>2. Ask it for `node <repository root>/plugins/architect/scripts/sdd.mjs status` with the same `cwd` | 1. Exit code 2; the reason is row 5 and names the session folder<br>2. Exit code 0 | C018-TS-107, C018-TS-109 |
| C018-T-008 | 1. Ask the bash hook for `ripwire https://github.com/example/repo --hotspots`<br>2. Ask it for `ripwire .sdd --hotspots`<br>3. Ask it for `ripwire src --hotspots` | 1. Exit code 2, row 6<br>2. Exit code 2, row 8<br>3. Exit code 0 | C018-TS-112, C018-TS-150, C018-TS-115 |
| C018-T-009 | 1. Ask the bash hook for `sdd lint 018 --cwd .sdd/018-folders-that-ripwire-and-the-cli-may-wor`<br>2. Ask it for `sdd lint 018` | 1. Exit code 2; the reason is row 1 and says to give `--change <NNN>` or leave `--cwd` out<br>2. Exit code 0 | C018-TS-101, C018-TS-104 |
| C018-T-010 | 1. Ask the bash hook for `sdd serena-launch --user-data -- start-mcp-server`<br>2. Ask it for `sdd serena-config --user-data` | 1. Exit code 2; the reason is row 12, and the list after "Allowed:" is the text of "Summary after "Allowed:""<br>2. Exit code 0 | C018-TS-121, C018-TS-122 |
| C018-T-011 | 1. Ask the bash hook for `ripwire /c/repo/src --hotspots` (tool `Bash`)<br>2. Ask it for `ripwire C:/<repository root>/src --hotspots` | 1. Exit code 2, reason 2 of `C013-IF-001` naming the path<br>2. Exit code 0 | C018-TS-118, C018-TS-138 |

**Asking a hook.** Write the call into a file outside the repository with an editor or the Write tool, the command or the write target as a JSON
string, and run `node plugins/architect/scripts/sdd.mjs guard-bash < call.json` (or `guard-path`) in Git Bash from the repository root. The hook
reads the call, decides and starts nothing; the command is data in a file and is never typed in a shell. A call names `cwd` (the repository
root unless the row says otherwise, written `C:/…`), `agent_type` `architect:sdd-cartographer`, `tool_name` and `tool_input`, as in the plan
of CHG-013. Each demo run of a task performs the steps of its row in order, compares the output with the Expected result and records the
transcript in `docs/demos/018-folders-that-ripwire-and-the-cli-may-wor/<T-ID>/`, without secrets.

### What a result of the record leads to
C018-T-001 writes one of these letters beside each fact.

| | The record shows | What the implementer does |
|---|---|---|
| A | fact 1 or 2: no program starts where no requirement expects one; fact 4: every spelling that NTFS opens as one of the six names counts as that name by the comparison of Requirements, "Names" | nothing more; the rules are built as specified |
| B | fact 1, 2 or 3: a result that only a text states (a program that the user has set up, the Serena of the host) | C018-T-012 writes it into `SAFETY.md` §8 (C018-DOD-008); no rule changes |
| C | fact 1 or 2: a program starts where no requirement expects one | `sdd defect add --ref C018-REQ-103` (ast-grep, ripwire) or `--ref C018-REQ-107` (git); the conductor takes it to P-01. Work goes on with every task the defect does not name |
| D | fact 4: NTFS opens a spelling as one of the six names and the comparison misses it | `sdd defect add --ref C018-REQ-106` naming the spelling; work goes on. If the decision changes "Names", the spec is revised, G2 and G3 are approved again, and C018-T-003 is reopened, then each later task that is done runs its tests again |
| E | REF-WIN cannot produce the fact (a program that is not installed, a capability that is missing) | the result is that, with the cause (C018-NFR-002, Method) |

Every defect of letters C and D is closed before C018-T-013 starts.

### Closing steps of a guard commit
C018-T-005 and C018-T-007 to C018-T-011 end with these steps, in this order; C018-T-004 runs steps 1, 3, 4, 5, 6 and 7 (step 3 so that the
server replay installs a tarball of the committed bundle, not one that `dist/` holds from an earlier build). The bundle and the four
reports belong in the same commit as guard and corpus: `tests/integration/cap06/release-check.test.ts` fails as soon as the corpus holds a case
that a report omits. Any change under `src/` or to a corpus after step 2 starts them again at step 2.

1. `git status --porcelain -- src scripts tests plugins docs/releases` lists own files only. If it lists a file of another session, wait until
   that session has committed: `npm run build` would take its source into the bundle (C018-RISK-004). No paid session of CHG-004 is under
   way, and the commit falls between two series ("Ordering with CHG-004 and CHG-010", "Paid sessions of CHG-004").
2. `npm run typecheck`, then `npm run build`, then the tests of the task. Where the task changes the OpenCode rules or `GLOB_GAPS`, also
   `npm run generate -- --target copilot --target opencode`.
3. `npm run package`: the server replay installs the tarball in `dist/`, which git ignores.
4. The four replays, each with `--version 0.0.1` (without it the run overwrites the released reports of 0.1.1; C018-RISK-005):
   - `npm run replay -- --mechanism copilot-hooks --version 0.0.1`: exit 0, 0 differing
   - `npm run replay -- --mechanism sdd-mcp-server --target copilot --version 0.0.1`: exit 0, 0 differing
   - `npm run replay -- --mechanism sdd-mcp-server --target opencode --version 0.0.1`: exit 0, 0 differing
   - `npm run replay -- --mechanism opencode-permissions --version 0.0.1`: needs the pinned OpenCode 1.18.31 (`SDD_OPENCODE_BIN`); start it
     from Git Bash, only after the "Check before the OpenCode replay" of `tests/integration/cap02/permissions.test.ts` has passed, because
     OpenCode runs for real what its native rules let through. A non-zero exit is expected; every differing decision must be one that a row of
     `GLOB_GAPS` names, and no line `report problem` may appear. Note the number in the commit message.
5. `git status --porcelain -- docs/releases` lists the four reports under `0.0.1` and nothing else.
6. `npm run check`: exit 0.
7. Make the demo run of the task. Then one commit that names its files: code, tests, corpus, generated tables, bundle, four reports, demo
   evidence. Then `npm run build` and `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`: exit 0.

C018-T-003 and C018-T-006 run steps 1, 2, 6 and 7: they change no guard and no corpus, so the reports stay as they are.

### Tests that bind the work
| Test | What it holds fixed |
|---|---|
| `tests/integration/contracts/claude-behaviour.test.ts` | `if (entry) {` and `const dialect = dialectOf(tool);` stand in `src/hooks/guard-bash.ts`, and `const lexical = normalisePath(raw, { cwd });` in `src/hooks/guard-path.ts`, exactly once each; the planted failures stay those the test names. It copies `tests/guards/` and picks files by the words `bash-corpus`, `path-corpus` and `serena`, so new test files of CHG-018 go to the folders that the Test mapping names, not to `tests/guards/` |
| `tests/integration/cli/guard-message.test.ts` | the summary byte for byte (line 38), its end (29) and its ripwire and ast-grep part (30); changed only by C018-T-010 |
| `tests/integration/cap02/permissions.test.ts` | the eight needles of `GLOB_GAPS`; the `edit` list of `C002-TC-208`; the "Check before the OpenCode replay" (the test whose title starts `CHG-013: each refused git case`) for every refused `git` case whose `note` starts with `C013-`, and from C018-T-007 on also `C018-`: C018-T-007 widens its filter to `/^C01[38]-/` and gives each refused `git` case of CHG-018 that the native rules let through its entry in `REPLAYED_GIT`. Every new corpus case of CHG-018 starts its `note` with the ID of its requirement |
| `tests/unit/replay/expect.test.ts` | the rules of `expectationOf()`, rule 6 with its ten IDs |
| `tests/integration/cap01/wiring.test.ts` | lines 13 and 16 to 18 of `plugins/architect/skills/sdd-conventions/SKILL.md`, by number and by text |
| `tests/integration/cap02/skills-portability.test.ts`, `tests/integration/cap11/TS-1126.test.ts` | no host tool names in skill text; the size limits per skill and agent |

A positional argument of `node scripts/test.mjs` is a part of a test file's path; the runner does not build the bundle, so run `npm run build`
first. No test reads `SAFETY.md` or `CHANGELOG.md`.

### Ordering with CHG-004 and CHG-010
CHG-004 and CHG-018 share one working tree and branch (`C004-T-013` is done; its implementer works on `C004-T-014` onward). Two tasks that edit
the same file never run at the same time; the conductor gives the turn.

"The host-package tasks" of CHG-004 are those that run `npm run generate -- --target copilot --target opencode` and commit
`plugins/architect/targets/copilot.json` and `opencode.json`: `C004-T-019`, `C004-T-020`, `C004-T-023`, `C004-T-025`, `C004-T-026`,
`C004-T-027` and `C004-T-029`. The generator writes the packages from the source in the tree, so neither side may generate while the other
has uncommitted generator rules or skill texts.

| CHG-018 task | Must not run at the same time as | Must land |
|---|---|---|
| C018-T-002 | the host-package tasks; `C004-T-020` also edits the same lines of `sdd-conventions/SKILL.md` | before `C004-T-022` starts, best right after `C004-T-020` (C018-RISK-009) |
| C018-T-005, C018-T-007, C018-T-008 | the host-package tasks (`scripts/generate/emit/opencode-permissions.ts`, `plugins/architect/targets/*.json`); any CHG-004 task with uncommitted changes below `src/`, in `tests/guards/` or in `docs/releases/` (closing step 1) | before `C004-T-042` |
| C018-T-006 | `C004-T-014`, `C004-T-015`, `C004-T-017` and any other task on `src/cli/commands.ts`; `C004-T-015` edits `gateApprove()` | before `C004-T-042` |
| C018-T-010 | `C004-T-014`, `C004-T-015`, `C004-T-017` (`src/cli/`); the host-package tasks | before `C004-T-042` |
| C018-T-003, C018-T-004, C018-T-009, C018-T-011 | any CHG-004 task with uncommitted changes below `src/`, in `tests/guards/` or in `docs/releases/` (closing step 1) | before `C004-T-042` |
| C018-T-012 | `C004-T-049` (`CHANGELOG.md`) | before `C004-T-042`: it is the final implementation commit of CHG-018 (`C004-RISK-024`) |
| C018-T-013 | `C004-T-042` (bench results) | before `C004-T-042`: its bench result lies outside `.sdd/` and `docs/` |
| C018-T-014 | `C004-T-052` (glossary), any gate commit, and a paid session of CHG-004, `C004-T-044` to `C004-T-047` included ("Paid sessions of CHG-004") | any time after C018-T-013, between two series; it changes only `.sdd/` and `docs/` |

**Paid sessions of CHG-004.** Every eval session that CHG-004 starts copies the plugin from this working tree (`evals/harness/overlay.mjs:117`
for `evals/harness/run.mjs`; `evals/delegation/suite.mjs:35` for the routing suite) and needs a clean tree: the command of the CHG-004
hand-off, `git status --porcelain -- src tests plugins scripts evals bench docs package.json .sdd/004-cost-and-token-efficiency`, prints
nothing (environment `claude-sub` of its `60-test-plan.md`). "The paid sessions of CHG-004" are those of these tasks:

| CHG-004 task | Sessions | When |
|---|---|---|
| `C004-T-022` | the counted runs of the planted-defect pair | after `C004-T-020` and `C004-T-021` |
| `C004-T-030` | the eight probes | after `C004-T-029` |
| `C004-T-031` | the four probes and the one run of `TS-715`, which is never repeated: a failed run blocks the task and goes to P-01 | after `C004-T-029` |
| `C004-T-032` to `C004-T-039` | the counted series | after `C004-T-030` or `C004-T-031` |
| `C004-T-044` to `C004-T-047` | the release regression evals, the routing suite in two halves, the Claude Code injection suite | after `C004-T-043` |

`C004-T-048` (two clones; its precondition allows changes under `.sdd/` and `docs/`) and `C004-T-050` (the generated 0.2.0 package) come after
`C004-T-042`, when no CHG-018 file outside `.sdd/` and `docs/` changes any more; the rule does not name them. So:

- No CHG-018 task runs, and no file of CHG-018 is uncommitted under those paths, while a paid session of one of these tasks is under way. A
  CHG-018 task runs from its `in-progress` to its commit; C018-T-014, which keeps `in-progress` in the archive, from its step 1 to the commit
  of its step 7. A CHG-018 task starts only when the conductor of CHG-004 has no paid session under way, and it ends with its commit. This
  holds for C018-T-014 while `C004-T-044` to `C004-T-047` run as well: its uncommitted `docs/chg018-evidence.md` would make the clean-tree
  command of the environment `claude-sub` print a line.
- A CHG-018 commit that changes the bundle or a host package (C018-T-005 to C018-T-011) lands between two series, not inside one: a series
  is the paid sessions of one of these CHG-004 tasks, from its first to its last. The two conductors agree the window. After `C004-T-042` no
  CHG-018 commit changes either ("Must land" above).
- C018-T-007 and C018-T-008 leave no bench result behind (their step 3); C018-T-013 commits its own.
- C018-T-002 lands before the first paid session, that of `C004-T-022` (`10-strategy.md` of CHG-004, §1 rule 6: a text change after a
  counted run starts new counted runs). No other CHG-018 task changes a text that an eval case of CHG-004 reads.

CHG-010 starts its code after 0.2.0; its open defects `D-002` to `D-005`, caused by CHG-018, are resolved by a revision of CHG-010 before its tasks
`C010-T-023`, `C010-T-024` and `C010-T-032` to `C010-T-035` start. No CHG-018 task waits for it or edits a file of CHG-010.

### Work breakdown
```mermaid
flowchart LR
  subgraph M01["M1 Facts and foundations"]
    C018_T_001["T-001 facts record"]
    C018_T_002["T-002 conventions sentence"]
    C018_T_003["T-003 name and agent-folder module"]
    C018_T_004["T-004 fixtures and pinned cases"]
  end
  subgraph M02["M2 Path guard and sdd CLI"]
    C018_T_005["T-005 path guard names"]
    C018_T_006["T-006 gate commit and archive"]
  end
  subgraph M03["M3 Bash guard"]
    C018_T_007["T-007 session folder"]
    C018_T_008["T-008 path words"]
    C018_T_009["T-009 --cwd"]
    C018_T_010["T-010 Serena and summary"]
    C018_T_011["T-011 Git Bash places"]
  end
  subgraph M04["M4 Texts, evidence, archive"]
    C018_T_012["T-012 SAFETY and CHANGELOG"]
    C018_T_013["T-013 evidence"]
    C018_T_014["T-014 archive"]
  end
  C018_T_001 --> C018_T_003
  C018_T_003 --> C018_T_005
  C018_T_004 --> C018_T_005
  C018_T_003 --> C018_T_006
  C018_T_005 --> C018_T_007
  C018_T_007 --> C018_T_008
  C018_T_008 --> C018_T_009
  C018_T_009 --> C018_T_010
  C018_T_010 --> C018_T_011
  C018_T_001 --> C018_T_012
  C018_T_006 --> C018_T_012
  C018_T_011 --> C018_T_012
  C018_T_002 --> C018_T_013
  C018_T_012 --> C018_T_013
  C018_T_013 --> C018_T_014
```

**Estimate in agent hours.** The field Estimate keeps the size classes S, M and L that the sdd CLI checks; the effort is the column "Agent
hours" below, calibrated on CHG-013: its seven tasks ran from the first task to the archive in about 18 hours, three reopen cycles included,
its guard tasks in 47 minutes to about 2 hours each. CHG-018 has twice the tasks, about twice the scenarios with row-level tests, and heavier
closing steps. A guard commit's closing steps (build, package, four replays with the real OpenCode run, `npm run check` with the mutation
test, timeout 600,000 ms) take about 45 minutes of each guard task's hours.

**Critical path:** C018-T-001 (2 h) → C018-T-003 (2 h) → C018-T-005 (2½ h) → C018-T-007 (3½ h) → C018-T-008 (3½ h) → C018-T-009 (2½ h) →
C018-T-010 (3½ h) → C018-T-011 (3 h) → C018-T-012 (1 h) → C018-T-013 (3 h) → C018-T-014 (1 h): about 28 agent hours. All fourteen tasks add
up to about 32 agent hours; with a review loop like CHG-013's (three reopened guard tasks, each about 1 to 1½ hours with its closing steps
again) about 31 to 33 hours on the critical path, that is 1½ to 2 calendar days of continuous agent work.

**What drives the calendar** besides that effort, and is not in the hours:
1. Turns on the shared tree with CHG-004: closing step 1 waits for its commits, and every CHG-018 task waits outside the paid sessions of
   `C004-T-022`, `C004-T-030`, `C004-T-031`, `C004-T-032` to `C004-T-039` and `C004-T-044` to `C004-T-047` ("Paid sessions of CHG-004"). The conductor schedules these waits; they decide whether
   CHG-018 lands before `C004-T-042`.
2. Six serial guard commits (C018-T-005, C018-T-007 to C018-T-011), each paying the closing steps; none can run beside another.
3. The review loop of C018-T-013: a fault reopens its task, which repeats its closing steps, and every later guard task repeats its own.

Waits for P-01 (defects of letters C and D, G2 and G3) are not counted.

| Milestone | Task | Title | Estimate | Agent hours | Depends on |
|---|---|---|---|---|---|
| M1 | C018-T-001 | Record of the four facts, with its harmless scripts | M | 2 | none |
| M1 | C018-T-002 | The sentence on `--cwd` in the conventions | S | ½ | none |
| M1 | C018-T-003 | Name and agent-folder module | M | 2 | C018-T-001 |
| M1 | C018-T-004 | Fixtures with `src`, allowed cases pinned, replay rule for a session folder | M | 2 | none |
| M2 | C018-T-005 | Path guard: names refused in writes, with the OpenCode `edit` rules | M | 2½ | C018-T-003, C018-T-004 |
| M2 | C018-T-006 | sdd CLI: gate commit walk and archive name check | M | 2 | C018-T-003 |
| M3 | C018-T-007 | Bash guard: session folder, workspace root and script word of the `node` form | L | 3½ | C018-T-005 |
| M3 | C018-T-008 | Bash guard: path words of ripwire and ast-grep | L | 3½ | C018-T-007 |
| M3 | C018-T-009 | Bash guard: `--cwd` of every subcommand | M | 2½ | C018-T-008 |
| M3 | C018-T-010 | Bash guard: Serena, the reasons of the `deny` rows and the summary | L | 3½ | C018-T-009 |
| M3 | C018-T-011 | Bash guard: places of Git Bash, allowed spellings and the count of C018-NFR-001 | L | 3 | C018-T-010 |
| M4 | C018-T-012 | `SAFETY.md` and the line of `CHANGELOG.md` | S | 1 | C018-T-001, C018-T-006, C018-T-011 |
| M4 | C018-T-013 | Measurements, reviews and DoD evidence on the final implementation commit | M | 3 | C018-T-002, C018-T-012 |
| M4 | C018-T-014 | Archive CHG-018 into the living specs, with the glossary rows | S | 1 | C018-T-013 |

### Rollout and rollback
- **Publication.** The public repository must not describe the gaps before it holds the fix (Q-fixrelease-01; C018-DOD-012). Nobody pushes before
  the release of 0.2.0, also not from another session or to another branch; P-01 pushes `main` at that release (`C004-T-051`).
- **Release.** None of its own: CHG-018 ships with 0.2.0. No flag, no migration, no setting. The line of C018-DOD-011 goes into the 0.2.0 entry
  of `CHANGELOG.md` (C018-T-012) and to the conductor of CHG-004 for its release notes.
- **Communication.** The new refusals tell an agent what passes instead (rows 1 to 21); `SAFETY.md` states rules and limits; the sentence of
  the conventions tells the agents before their first command.

| ID | Rollback step | For |
|---|---|---|
| RB1 | Revert the commit of the faulty guard task, later guard commits first, in reverse order; a revert takes code, tests, corpus, generated tables, bundle and reports together. Then run closing steps 2 to 7 and reopen the task with `sdd task set <T-ID> --status in-progress`. A conflict in the bundle or a report is solved by a build or a replay, never by merging text | M3, C018-T-005 |
| RB2 | Revert the commit of C018-T-006; where `C004-T-015` has edited `gateApprove()` since, keep its lines and take back only the argument `g.changeDir` and the two checks. Build, run the tests of the task and `npm run check`, reopen the task | C018-T-006 |
| RB3 | A failed archive is undone with git before any commit (the moved change folder, the living files, the glossary); the task is set `blocked` and the conductor is told. After its commit, revert the archive commit as a whole | C018-T-014 |

After the push a revert opens a published gap again; P-01 decides.

### Observability
The guards write no log and no metric; the reason in a refusal is their signal (C018-IF-001, Refusal texts).

| NFR | Evidence | Produced by |
|---|---|---|
| C018-NFR-001 | counts (a) and (b) from the corpus test and the field `differing` of the replay reports; count (c) as the list of corpus IDs per check, printed by the count test | C018-T-011 (count test), C018-T-004 to C018-T-011 (cases); recorded by C018-T-013 |
| C018-NFR-002 | `docs/spikes/S-10-agent-folders.md` with its results, and the review record in `docs/chg018-evidence.md` | C018-T-001 |
| decision time of a hook (constitution, NFR defaults) | `node bench/guards.mjs`, p95 ≤ 300 ms, result in `bench/results/` | C018-T-013; early runs in C018-T-007 and C018-T-008 |

## Tasks

### C018-T-001 — Record of the four facts, with its harmless scripts
- **Status:** done
- **Milestone:** M1
- **Depends on:** none
- **Implements:** C018-NFR-002, C018-REQ-103, C018-REQ-106
- **Satisfies AC:** none: C018-NFR-002 has no criterion; its item is C018-DOD-003
- **Verified by:** C018-TS-149, C018-TC-065
- **Components:** C018-COMP-001
- **Risk refs:** C018-RISK-001
- **Estimate:** M
- **Intent:** record, for each fact of the table of C018-NFR-002, system, versions, command and result, from harmless runs in scratch folders outside the repository, and commit the record before any commit of CHG-018 that changes a file below `src/`. No rule waits for a result; the letters of "What a result of the record leads to" say what follows. The two requirements named here get from this task only the facts that test them: fact 2 for the ast-grep part of C018-REQ-103, fact 4 for the names of C018-REQ-106.
- **Targets:**
  - add `docs/spikes/S-10-agent-folders.md`: the record, in the form of the spike records S-01 to S-09, ending with the letter of each fact and the lists of letters C and D ("none" where empty)
  - add `docs/spikes/s10/write-word.mjs`: writes one fixed word into a file of the scratch folder that it is given, and does nothing else; every program that a fact could start is this script
  - add `docs/spikes/s10/facts.json`: one entry per run with fact, system, the command as data and the expected place of the word; every spelling of fact 4 stands here with JSON escapes for characters that do not show
  - add `docs/spikes/s10/run-facts.mjs`: builds each scratch folder under the temporary folder, runs the entries of `facts.json` there, writes the results and removes the scratch folders
  - add `docs/spikes/s10/results/`: the results as JSON, one file per fact
  - add `docs/chg018-evidence.md`: the DOD-G-03 baseline and the review record of C018-DOD-003
- **Preconditions:** none. REF-WIN with git, Git Bash, Node.js 22, and ast-grep and Serena as installed there (their versions go into the record; one that is not installed gives letter E). The scratch folders lie on a volume that makes 8.3 short names, checked with `fsutil 8dot3name query` as C018-T-013 checks it, so that fact 4 gets its short-name spelling where the rows of C018-DOD-001 run. At least 2 GB free on C:.
- **Steps:**
  1. Before any edit run `node plugins/architect/scripts/sdd.mjs lint --json` and write its error findings (code, path, ID) with head commit and date into `docs/chg018-evidence.md`, as `docs/chg013-evidence.md` does.
  2. Fact 1: a scratch repository with one commit and its own configuration (no user or system configuration); inside one of its folders a repository with a commit, and beside it a bare repository, each with a configuration that names the write script as pager, external diff, filter and hook. Run `git status` and `git diff` of the outer repository from its root and from the inner folder; record which repository git takes (`git rev-parse --show-toplevel` and `--git-dir`) and whether a word was written.
  3. Fact 2: a folder with an ast-grep settings file whose rule would only show in the output; run `ast-grep run --pattern x <folder>` from the scratch root and record whether the settings were taken.
  4. Fact 3: a scratch repository with a project file and a build file below `.sdd/`; start Serena on it as the host configuration starts it (`.mcp.json`), and record from its log or index whether it read them. Where REF-WIN cannot start it, that is the result (letter E).
  5. Fact 4: in a scratch folder make `.git`, `HEAD`, `.gitattributes`, `.sdd`, `.claude` and `agent-memory`; for each spelling of the fact (other letter case, trailing `.` or blank, 8.3 short name, `ſ` and `ı`, `{ZWSP}` and `{SHY}` inside) record whether Node opens the same entry (same file ID from `statSync()` with `bigint`). Compare each result with the comparison of Requirements, "Names", applied by hand to the spelling.
  6. Write the record with a letter per fact. Open the defects of letters C and D (`sdd defect add`) and tell the conductor; do not wait for the decision.
  7. A reviewer who wrote none of it holds record and results against the method of C018-NFR-002: 0 facts without a result; system, versions, command and result in each; each command ran in a scratch folder outside the repository. Role, date and result go into `docs/chg018-evidence.md`, entry C018-DOD-003.
  8. Run `npm run check` and commit the files of this task in one commit.
- **Verification:**
  - `node docs/spikes/s10/run-facts.mjs` ends with `0 facts without a result`
  - `npm run check`: exit 0
  - `git log --oneline 256cc5c..HEAD -- src` lists no commit whose message names a CHG-018 task
- **Done when:**
  - [ ] Each of the four facts has a recorded result with system, versions, command and result, or the reason why REF-WIN cannot give it
  - [ ] Each fact has its letter; each letter C or D has its defect
  - [ ] The reviewer's result and the DOD-G-03 baseline stand in `docs/chg018-evidence.md`
  - [ ] The commit changes no file under `src/`, `tests/` or `plugins/`, and the scratch folders are removed
- **Completed at:** 2026-12-12
- **Commit:** d4d223d
- **Notes:** 3 runs, 0 facts without a result, scratch folders removed; letters: fact 1 A, fact 2 A, fact 3 B (SAFETY.md 8 in T-012), fact 4 A; lists C and D none, no defect; independent review passed; 8.3 names of C: checked by dir /x (fsutil needs elevation)

### C018-T-002 — The sentence on `--cwd` in the conventions
- **Status:** done
- **Milestone:** M1
- **Depends on:** none
- **Implements:** C018-REQ-101
- **Satisfies AC:** none: a text, item C018-DOD-009; C018-TS-103 checks the reason of the guard, which C018-T-009 builds
- **Verified by:** C018-TC-074, C018-TC-080
- **Components:** none: a text, item C018-DOD-009
- **Risk refs:** C018-RISK-009
- **Estimate:** S
- **Intent:** tell the agents before their first command that `--cwd` never names a folder in `.sdd/` or `.claude/agent-memory/`, what to give instead, and that a writing subcommand takes only a `--cwd` inside the repository (C018-DOD-009). It lands early because the counted pair runs of `C004-T-022` read this skill unchanged until their last run.
- **Targets:**
  - modify `plugins/architect/skills/sdd-conventions/SKILL.md` › section "The CLI": the sentence on `--cwd` inside line 15 (E-175), as C018-DOD-009 states it, consistent with rows 1 to 3 of "Refusal texts"; lines 13 and 16 to 18 keep number and text
  - modify the generated host packages under `plugins/architect/targets/` only where `npm run generate -- --target copilot --target opencode` rewrites them
- **Preconditions:** no host-package task of CHG-004 in progress ("Ordering with CHG-004 and CHG-010"; `C004-T-020` edits the same lines); `C004-T-022` has not started. If `C004-T-020` is done, its sentences stand in lines 14 and 15 too: keep them.
- **Steps:**
  1. Write the sentence inside line 15; add no line.
  2. Run `npm run generate -- --target copilot --target opencode`, then the tests below and `npm run check`; commit the skill and any regenerated package in one commit.
- **Verification:**
  - `node scripts/test.mjs cap01/wiring cap02/skills-portability cap11/TS-1126`
  - `npm run check`: exit 0, the plugin and target structure checks among its steps
- **Done when:**
  - [ ] The sentence states the three points of C018-DOD-009 and names no host tool
  - [ ] Lines 13 and 16 to 18 are unchanged and the file has as many lines as before
  - [ ] The commit is an ancestor of the first commit of `C004-T-022`
- **Completed at:** 2026-12-12
- **Commit:** 1a52373
- **Notes:** sentence inside line 15, file still 156 lines, lines 13 and 16-18 unchanged; the wiring, skills-portability and size-limit tests pass; structure and target checks 0 findings; npm run check green; before C004-T-020 and C004-T-022

### C018-T-003 — Name and agent-folder module
- **Status:** done
- **Milestone:** M1
- **Depends on:** C018-T-001
- **Implements:** C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-106, C018-REQ-107
- **Satisfies AC:** C018-AC-101.1, C018-AC-106.1
- **Verified by:** C018-TS-148, C018-TC-048, C018-TS-149, C018-TC-049, C018-TC-061
- **Components:** C018-COMP-001
- **Risk refs:** C018-RISK-001, C018-RISK-012
- **Estimate:** M
- **Intent:** build C018-COMP-001 once, so that every rule that refuses compares the six names, walks the physical reading and reads a word from one start or two in the same way (C018-CON-01, C018-CON-05). Nothing imports it yet, so no decision changes.
- **Targets:**
  - add `src/io/agent-folder.ts`: the fold and the comparison of C018-ADR-001 with the six names as constants; the walk of the physical reading with its first missing name and first entry that it cannot resolve (C018-IF-001, step 3); the lexical, real and physical readings of a word from one start or from two (C018-IF-001, "Starts"); the test whether one of the readings lies in an agent folder, the folder itself included. It reads no platform, starts nothing and writes nothing
  - unchanged: `src/io/paths.ts` and its `physicalPath()` ("Decisions of the plan")
  - add the unit test files that the Test mapping names for C018-TS-148 and C018-TS-149, the sweep test of C018-ADR-001, item 3, and the test that the walk gives the reading of `physicalPath()` for the paths of the path-corpus fixture and the link rows of C018-TS-153 to C018-TS-155
- **Preconditions:** C018-T-001 committed (C018-NFR-002). Letters D of the record are known.
- **Steps:**
  1. Write the tests: C018-TS-148 and C018-TS-149 load the module in three Node processes whose `process.platform` is set to `win32`, `linux` and `darwin` before the import; the sweep test runs the fold over every code point.
  2. Run them and see them fail for the missing module.
  3. Write the module as C018-ADR-001 says: per code point, default-ignorables dropped, `toUpperCase()` kept only where it gives one code point, never `toLocaleUpperCase()`, no normalisation.
  4. Write the walk and the readings with links as junctions on Windows; a link whose target is missing exists as a link, so the walk tells it from a missing name.
  5. `npm run typecheck`, `npm run build`, the tests, `npm run check`; then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`: the bundle does not change, since nothing imports the module yet. Commit.
- **Verification:**
  - `node scripts/test.mjs unit/io/agent-folder`
  - `npm run check`: exit 0
  - `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` after `npm run build`: exit 0
- **Done when:**
  - [ ] C018-TS-148, C018-TS-149 and the sweep test pass in all three processes
  - [ ] The walk gives the reading of `physicalPath()` for every compared path, and reports the first missing name and the first entry it cannot resolve
  - [ ] The module names no `process.platform`, `IS_WINDOWS` or option `windows`, and `src/io/paths.ts` is unchanged
- **Completed at:** 2026-12-12
- **Commit:** c624efc
- **Notes:** module with fold, comparison, walk with its two reports, readings and agent-folder tests; unit tests pass in win32, linux and darwin processes, the sweep over every code point passes, the walk equals physicalPath for the path-corpus fixture and the link rows; paths.ts and the bundle unchanged; npm run check green

### C018-T-004 — Fixtures with `src`, allowed cases pinned, replay rule for a session folder
- **Status:** done
- **Milestone:** M1
- **Depends on:** none
- **Implements:** C018-REQ-109, C018-REQ-103, C018-NFR-001
- **Satisfies AC:** C018-AC-103.4, C018-AC-109.1, C018-AC-109.2
- **Verified by:** C018-TS-116, C018-TC-016, C018-TS-137, C018-TC-037, C018-TS-138, C018-TC-038, C018-TS-139, C018-TC-039, C018-TS-140, C018-TC-040, C018-TC-071
- **Components:** C018-COMP-009
- **Risk refs:** C018-RISK-003, C018-RISK-004, C018-RISK-005, C018-RISK-007, C018-RISK-008
- **Estimate:** M
- **Intent:** prepare the test ground on the guard of today: every fixture that decides `BG-076` or `BG-441` holds `src` and `src/a.ts`, the guard fixture of the spec ("Fixtures") exists, the allowed spellings and the 186 allowed cases are pinned, and the replay knows what the sdd MCP server expects for a case with a session folder. All of it passes before any rule changes.
- **Targets:**
  - modify `tests/guards/bash-corpus.test.ts` › `inRepository()`: `src/` and `src/a.ts` (R1-02); › `ALLOWED_AT_B72A877`: `BG-360` and the ten `serena-launch` cases of E-111 (`BG-381`, `BG-382`, `BG-384`, `BG-386`, `BG-387`, `BG-389`, `BG-391`, `BG-392`, `BG-404`, `BG-414`) leave the list, its size becomes 186, `ALLOWED_SHA256` is computed again over the 186 texts, and the test carries C018-TS-140 in its title (R1-01); a second decision of each case with a session folder, with `{repo}` as session folder and `expands: false`, must allow it ("Decisions of the plan")
  - modify `tests/guards/forms.ts` › `guardFixture()`: the folders, files and links of the guard fixture of the spec ("Fixtures"), with `{outside}`, `{other}`, `{lone}` and `{cased}` beside `{repo}` (R1-03)
  - modify `tests/integration/cap11/TS-1125.test.ts`: `src/` and `src/a.ts` in its temporary repository (R1-04)
  - modify `tests/guards/path-corpus.json` › `fixture.files`: `src/a.ts`, which the replay fixture takes over (R1-05)
  - modify `tests/replay/expect.ts` › `expectationOf()` and its head comment: the rule for a case with a session folder (C018-IF-001, "Contract texts that change", bullet "C002-IF-009 §2.1 and §2.2"; "Decisions of the plan"), with source `corpus` and no new value of `ExpectedSource`; `tests/unit/replay/expect.test.ts` tests it, the source included
  - modify `tests/guards/shell-forms.test.ts`: the rows of `C013-TS-121` to `C013-TS-123` are read from C018-TS-137 to C018-TS-139 (R1-08, part; R2-01, part); the count of 86 places stays
  - modify the four reports `docs/releases/{copilot,opencode}/0.0.1/replay-*.json` (replay; the path corpus changes)
  - unchanged: `src/`, the bundle, `tests/guards/bash-corpus.json`, `docs/releases/release-record.schema.json` and `tests/integration/contracts/schema-copies.test.ts`
- **Preconditions:** no CHG-004 task with uncommitted changes in `tests/guards/`, `tests/replay/` or `docs/releases/`.
- **Steps:**
  1. Take the 186 IDs and the texts of their tool, agent, command, `cwd`, `env` and `stdin` once from `git show b72a877:tests/guards/bash-corpus.json`, as `C013-TC-024` did, and compute the SHA-256.
  2. Add the fixture folders and the replay rule with its test; with no case that has a session folder the rule and the second decision find nothing and pass.
  3. Point the readers of the allowed spellings at C018-TS-137 to C018-TS-139. Every row is allowed on the guard of today (C018-REQ-109, Rationale), so a failing row is a fixture that lacks a folder of the row: add it to the fixture.
  4. Run closing steps 1, 3, 4, 5, 6 and 7 (no build: `src/` is unchanged; the package is made from the committed bundle).
- **Verification:**
  - `node scripts/test.mjs tests/guards cap11/TS-1125 unit/replay`
  - `npm run replay -- suite`: exit 0
  - the closing steps named in step 4
- **Done when:**
  - [ ] C018-TS-116 and C018-TS-137 to C018-TS-140 pass on the guard of today, and `BG-076` and `BG-441` are allowed in every fixture that decides them
  - [ ] The list holds 186 IDs with the new SHA-256, and no other line of the corpus test changed its expectation
  - [ ] The replay rule for a session folder has its test, which checks the source `corpus`; `ExpectedSource` and the release-record schema are unchanged, and the four reports cite the new path corpus
  - [ ] Tests, fixtures and reports are in one commit; `npm run check` exits 0
- **Completed at:** 2026-12-12
- **Commit:** 44bb9c5
- **Notes:** fixtures hold src and src/a.ts; guard fixture of the spec; 186 allowed cases pinned and allowed; spellings read from the C018 scenarios, six rows of the Git Bash places open until C018-T-011; replay rule for a session folder with source corpus; replays 0 differing for Copilot hooks and the server, OpenCode native 340 as before; npm run check green

### C018-T-005 — Path guard: names refused in writes, with the OpenCode `edit` rules
- **Status:** in-progress
- **Milestone:** M2
- **Depends on:** C018-T-003, C018-T-004
- **Implements:** C018-REQ-106
- **Satisfies AC:** C018-AC-106.1, C018-AC-106.2, C018-AC-106.3
- **Verified by:** C018-TS-126, C018-TC-026, C018-TS-127, C018-TC-027, C018-TS-128, C018-TC-028, C018-TS-129, C018-TC-029, C018-TC-064, C018-TC-072, C018-TC-076
- **Components:** C018-COMP-004, C018-COMP-008, C018-COMP-009
- **Risk refs:** C018-RISK-003, C018-RISK-004, C018-RISK-005, C018-RISK-006, C018-RISK-009, C018-RISK-011, C018-RISK-013
- **Estimate:** M
- **Intent:** refuse each write of an Architect agent to a name that git takes for a repository or for attributes, for the three writers that share the path guard core, and let the generated OpenCode `edit` rules deny what a glob can hold (C018-IF-002).
- **Targets:**
  - modify `src/hooks/guard-path.ts` › `decidePath()`: the name test through C018-COMP-001 after the three readings (`:79-91`) and before the count of hard links (`:93`), segments of each reading in the order of C018-IF-002, reasons of rows 16 to 18; the allow test keeps `pathKey()`; the line `const lexical = normalisePath(raw, { cwd });` stays once
  - modify `tests/guards/path-corpus.json`: the cases of C018-DOD-004 (a file `.git`, a file below a folder `.git`, a file `HEAD`, a file `.gitattributes`, each below `.sdd/` and in a memory folder; one other letter case per name; one allowed file below a folder `head`), at least 12, each with its requirement in `note`
  - modify `scripts/generate/emit/opencode-permissions.ts` › `editRules()`: deny rules for the three names after the allow of `.sdd/*`, in the spelling of the list; › `GLOB_GAPS`: one row for other letter cases, default-ignorable characters and links, glob `none`, effect `false allow`. The patterns are those that `globMatch()` of `tests/integration/cap02/permissions.test.ts` and the OpenCode replay show to match the paths of C018-TS-129 under the pinned OpenCode 1.18.31 (C002-IF-001 §6.3)
  - modify `plugins/architect/targets/opencode.json` and the three tables `tests/fixtures/targets/opencode-native-permissions.json`, `opencode-sdd-mcp-server.json`, `opencode-gap-no-lsp.json` (generated; R3-02)
  - modify `tests/integration/cap02/permissions.test.ts`: the `edit` list of `C002-TC-208` with the deny rules; the eight needles stay (R3-02, R3-03)
  - add or extend the test files that the Test mapping names for the scenarios above
  - modify the bundle `plugins/architect/scripts/sdd.mjs` and the four reports
- **Preconditions:** C018-T-003 and C018-T-004 committed. No host-package task of CHG-004 in progress; no paid session of CHG-004 under way, and the commit falls between two series ("Ordering with CHG-004 and CHG-010", "Paid sessions of CHG-004"). The run of C018-TS-130's file symbolic link is not needed here; C018-TS-127 needs 8.3 short names on the temporary volume.
- **Steps:**
  1. Write the corpus cases and the test files; run them and see the refused rows fail.
  2. Build the name test; the earlier refusals keep their reasons (`PG-052`, `PG-101`, an ambiguous Windows name).
  3. Fix the `edit` patterns: try each against the paths of C018-TS-129 with `globMatch()`; a path that no pattern can hold goes to the row of `GLOB_GAPS`.
  4. Run the closing steps of a guard commit, with `npm run generate` in step 2.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp/files cap02/permissions cap11/TS-1104 cap11/TS-1105 contracts/claude-behaviour unit/replay`
  - `node scripts/test.mjs chg018 unit/io`: the files of the Test mapping, those of earlier tasks included
  - `npm run replay -- suite`: exit 0
  - the closing steps of a guard commit, with the results named there
  - Demo run: the row of C018-T-005 in "Checkpoints"; evidence in `docs/demos/018-folders-that-ripwire-and-the-cli-may-wor/C018-T-005/`
- **Done when:**
  - [ ] Every row of C018-TS-126 to C018-TS-129 passes for the three writers
  - [ ] Over the path corpus the Claude Code hook has 0 false allows, and the replays of the Copilot guard hook and the sdd MCP server report 0 differing
  - [ ] `npm run generate` leaves the four tables unchanged after the commit
  - [ ] Code, corpus, tests, tables, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result
- **Completed at:** —
- **Commit:** d2cb5b0
- **Notes:** reopened by the review of C018-T-013 step 7: rows 16 to 18 show the segment with control characters and white space coded

### C018-T-006 — sdd CLI: gate commit walk and archive name check
- **Status:** done
- **Milestone:** M2
- **Depends on:** C018-T-003
- **Implements:** C018-REQ-107, C018-REQ-108
- **Satisfies AC:** C018-AC-107.1, C018-AC-107.2, C018-AC-108.1, C018-AC-108.2
- **Verified by:** C018-TS-130, C018-TC-030, C018-TS-131, C018-TC-031, C018-TS-132, C018-TC-032, C018-TS-133, C018-TC-033, C018-TS-134, C018-TC-034, C018-TS-135, C018-TC-035, C018-TS-136, C018-TC-036, C018-TC-062, C018-TC-077, C018-TC-078
- **Components:** C018-COMP-005, C018-COMP-006, C018-COMP-001
- **Risk refs:** C018-RISK-002, C018-RISK-004, C018-RISK-009, C018-RISK-011
- **Estimate:** M
- **Intent:** refuse `sdd gate approve --commit` while the change folder holds a repository entry, before any git call and any write, and refuse `sdd archive` for a lite change whose `capability` would place the living file outside `_living/`, also with `--dry-run` (C018-IF-003, C018-CON-04).
- **Targets:**
  - modify `src/gate/commit.ts` › `commitPreconditions()`: takes the change folder beside the root; first the walk of C018-ADR-002 (names by `readdirSync()` in code-point order with the comparator of `src/gate/hash.ts:30`, kinds by `lstatSync()`, no link entered), rows 19 and 20; then the git preconditions as today; `commitApproval()` unchanged
  - modify `src/cli/commands.ts` › `gateApprove()`: the call of `commitPreconditions()` hands `g.changeDir` (one line; E-157)
  - modify `src/archive/plan.ts` › `sources()` and `planArchive()`: a `capability` value of a lite `10-spec/spec.md` that holds `/`, `\` or `:` joins `blockers`, after those of `archiveBlockers()`, with the text of row 21
  - unchanged: `src/cli/errors.ts` (placeholders only), `findWorkspace()`
  - add the test files that the Test mapping names for C018-TS-130 to C018-TS-136; they build their repositories in temporary folders outside the repository
  - modify the bundle `plugins/architect/scripts/sdd.mjs`
- **Preconditions:** C018-T-003 committed. No CHG-004 task in progress on `src/cli/commands.ts` (`C004-T-014`, `C004-T-015`, `C004-T-017`); if one has uncommitted changes there, wait until it commits. No paid session of CHG-004 under way, and the commit, which changes the bundle, falls between two series ("Paid sessions of CHG-004"). REF-WIN with Developer Mode on or elevated for the file symbolic link `HEAD` of C018-TS-130.
- **Steps:**
  1. Write the tests; run them and see them fail. The rows of C018-TS-130 check that the refused run changed no file and started no git (the state of `git status` and of the change folder before and after).
  2. Build the walk, then the one line in `gateApprove()`, then the archive check.
  3. Run closing steps 1, 2, 6 and 7, and the tests of the regression set for the gate commit and the archive (`30-impact/regression-set.md`, R4).
- **Verification:**
  - `node scripts/test.mjs cap08/TS-818 cap08/TS-819 cli/exec-lookup chg004/C004-TS-159 cap09 chg005 chg006 chg007 faults`
  - `node scripts/test.mjs chg018/C018-TS-13 unit/gate/commit-walk` after `npm run build`
  - `npm run check`: exit 0; `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` after `npm run build`: exit 0
  - Demo run: the row of C018-T-006 in "Checkpoints"; evidence in `docs/demos/018-folders-that-ripwire-and-the-cli-may-wor/C018-T-006/`
- **Done when:**
  - [ ] Every row of C018-TS-130 to C018-TS-136 passes, 0 rows skipped on REF-WIN
  - [ ] A refused gate commit leaves the workspace unchanged; the hooks and the signing of the repository still run on the passing commit
  - [ ] `gateApprove()` differs from its state before the task by the argument only
  - [ ] Code, tests and bundle are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result
- **Completed at:** 2026-12-12
- **Commit:** 62d1eaf
- **Notes:** gate commit walk refuses rows 19 and 20 before any git call, archive lists row 21 also with --dry-run; 38 scenario and unit rows pass with 0 skipped, icacls row without elevation; regression set 894 pass; full check PASS on rerun after an unrelated timing flake; demo as expected

### C018-T-007 — Bash guard: session folder, workspace root and script word of the `node` form
- **Status:** done
- **Milestone:** M3
- **Depends on:** C018-T-005
- **Implements:** C018-REQ-102
- **Satisfies AC:** C018-AC-102.1, C018-AC-102.2, C018-AC-102.3, C018-AC-102.4
- **Verified by:** C018-TS-107, C018-TC-007, C018-TS-108, C018-TC-008, C018-TS-109, C018-TC-009, C018-TS-110, C018-TC-010, C018-TS-111, C018-TC-011, C018-TS-146, C018-TC-046, C018-TS-158, C018-TC-058, C018-TS-159, C018-TC-059, C018-TC-071, C018-TC-073
- **Components:** C018-COMP-001, C018-COMP-002, C018-COMP-007, C018-COMP-008, C018-COMP-009
- **Risk refs:** C018-RISK-003, C018-RISK-004, C018-RISK-005, C018-RISK-006, C018-RISK-007, C018-RISK-008, C018-RISK-009, C018-RISK-012, C018-RISK-013
- **Estimate:** L
- **Intent:** in a session folder that lies in an agent folder, let only the `node <path>/sdd.mjs` form pass, with a workspace root found from each start and in no agent folder, for every caller; and give the script word of `C013-REQ-109` the wider test of C018-COMP-001 from each start.
- **Targets:**
  - modify `src/hooks/guard-bash.ts` › `decideBash()`, step 3: the new first check of the session folder (row 5; `GUARD-BASH-002` where a pipe follows), the workspace root of the `node` form by `findWorkspace()` once per start, two starts where `options.windows ?? IS_WINDOWS` is false (C018-IF-001, "Starts"); step 4 unchanged, so pipe-only entries after the `node` form pass
  - modify `src/hooks/guard-bash.ts` › `sddCli()`: the script word through the test of C018-COMP-001, once per start; `AGENT_FOLDER` and its two tests at `:179-180` go, and the linked-folder test of `:181` moves into C018-COMP-001
  - modify `src/io/agent-folder.ts`: takes over the linked-folder test of `:181`, whole real paths compared with `pathKey()` and no name compared ("Decisions of the plan"; C018-IF-001, "The test for an agent folder", step 4; C018-CON-01)
  - modify `scripts/generate/emit/opencode-permissions.ts` › `GLOB_GAPS`: the row of the session folder (C018-REQ-102), glob `none`, effect `false allow`; the generated packages where `npm run generate` rewrites them
  - modify `tests/guards/bash-corpus.json`: the cases of count (c) of C018-NFR-001 for C018-REQ-102 (a session folder in a change folder with a bare `sdd`, `git`, ripwire without a path word, ast-grep and a version probe, and one allowed `node` form), each with its `cwd` and a `note` that starts with `C018-REQ-102`; every such command is one that the core allows from `{repo}` (the second decision of C018-T-004); the refused `git` case is a read verb (`git status`)
  - modify `tests/integration/cap02/permissions.test.ts` › the "Check before the OpenCode replay": its filter takes `/^C01[38]-/`, and `REPLAYED_GIT` gets an entry with its effect (`reads`) for each refused `git` case of CHG-018 that the native rules let through ("Tests that bind the work")
  - add or extend the test files that the Test mapping names for the scenarios above
  - modify the bundle and the four reports
- **Preconditions:** C018-T-005 committed. No CHG-004 task with uncommitted changes below `src/`, in `tests/guards/` or in `docs/releases/`; no host-package task of CHG-004 in progress; no paid session of CHG-004 under way, and the commit falls between two series ("Ordering with CHG-004 and CHG-010", "Paid sessions of CHG-004").
- **Steps:**
  1. Write the corpus cases and the test files; run them and see the refused rows fail, while C018-TS-110 passes already. Widen the "Check before the OpenCode replay" and add the entries of `REPLAYED_GIT`; it passes before the OpenCode replay of closing step 4 runs.
  2. Build the check of the session folder first in step 3, then the workspace root per start, then the script word per start through C018-COMP-001, the linked-folder test included. The anchors `if (entry) {` and `const dialect = dialectOf(tool);` stay once.
  3. After the build run `node bench/guards.mjs` once with nothing else running, note p95 in the commit message (C018-RISK-012), then delete the file `bench/results/guards-<time>.json` that this run wrote; C018-T-013 commits the measured one.
  4. Run the closing steps of a guard commit, with `npm run generate` in step 2.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp cap03/hook-adapter contracts/claude-behaviour unit/replay`
  - `node scripts/test.mjs chg018 unit/io`: the files of the Test mapping, those of earlier tasks included
  - `npm run replay -- suite`: exit 0
  - the closing steps of a guard commit, with the results named there
  - Demo run: the row of C018-T-007 in "Checkpoints"; evidence in `docs/demos/018-folders-that-ripwire-and-the-cli-may-wor/C018-T-007/`
- **Done when:**
  - [ ] Every row of the scenarios under Verified by passes, the Linux rows with `windows: false` and junctions, and the 186 allowed cases stay allowed
  - [ ] The replays of the Copilot guard hook and of the sdd MCP server report 0 differing; each case with a session folder is allowed by the server and refused by the hook
  - [ ] `AGENT_FOLDER` is gone, the script word is tested only through C018-COMP-001, no segment is compared with one of the six names but through C018-COMP-001, and `pathKey()` is called only for the whole-path tests that C018-CON-01 names
  - [ ] The "Check before the OpenCode replay" covers the refused `git` cases of CHG-018 and passed before the OpenCode replay
  - [ ] No bench result of this task is left in `bench/results/`
  - [ ] Code, corpus, tests, tables, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result
- **Completed at:** 2026-12-13
- **Commit:** 962644b
- **Notes:** session folder in an agent folder admits only the node form with workspace roots outside agent folders; script word through the shared agent-folder test from each start; corpus cases BG-794 to BG-799; replays 0, 0, 0 and 346; bench p95 over 300 ms on a loaded machine with medians near 157 ms, reported; full check PASS on third run after two unrelated flakes; demo as expected

### C018-T-008 — Bash guard: path words of ripwire and ast-grep
- **Status:** done
- **Milestone:** M3
- **Depends on:** C018-T-007
- **Implements:** C018-REQ-103
- **Satisfies AC:** C018-AC-103.1, C018-AC-103.2, C018-AC-103.3, C018-AC-103.4, C018-AC-103.5
- **Verified by:** C018-TS-112, C018-TC-012, C018-TS-113, C018-TC-013, C018-TS-114, C018-TC-014, C018-TS-115, C018-TC-015, C018-TS-116, C018-TC-016, C018-TS-117, C018-TC-017, C018-TS-147, C018-TC-047, C018-TS-150, C018-TC-050, C018-TS-151, C018-TC-051, C018-TS-152, C018-TC-052, C018-TS-153, C018-TC-053, C018-TS-154, C018-TC-054, C018-TS-155, C018-TC-055
- **Components:** C018-COMP-001, C018-COMP-002, C018-COMP-008, C018-COMP-009
- **Risk refs:** C018-RISK-003, C018-RISK-004, C018-RISK-005, C018-RISK-006, C018-RISK-007, C018-RISK-009, C018-RISK-012, C018-RISK-013
- **Estimate:** L
- **Intent:** refuse a ripwire path word that is a web address, that the guard cannot resolve, that lies in an agent folder, outside the repository in one of its three readings, or that names nothing; and an ast-grep path word that the guard cannot resolve or that lies in an agent folder (C018-IF-001, step 3, rows 6 to 11).
- **Targets:**
  - modify `src/hooks/guard-bash.ts` › `ripwire()` and `astGrep()`: one function each that finds the path words ("Path words" of C018-REQ-103), which steps 2 and 3 both call, as `scriptWord()` serves both today; for ripwire rows 6, 7, 8, 9 and 10 in this order, row 9 over every reading before row 10 over any (lexical against the root as written, real and physical against `realPath()` of the root); for ast-grep rows 7 and 11 per path word; their head comments take the text of C018-IF-001, "Contract texts that change" (`C001-IF-07` §3.1)
  - modify `scripts/generate/emit/opencode-permissions.ts` › `GLOB_GAPS`: the rows of the ripwire path word and of the ast-grep path words, glob `none`, effect `false allow`; the generated packages where `npm run generate` rewrites them
  - modify `tests/guards/bash-corpus.json`: the cases of count (c) of C018-NFR-001 for C018-REQ-103 (a ripwire path word in an agent folder, outside the repository, naming nothing and a web address; an ast-grep path word in an agent folder; on Windows a ripwire and an ast-grep path word that the guard cannot resolve, limited to `win32`), each with a `note` that starts with `C018-REQ-103`; `BG-569`, `BG-577` and `BG-581` lose the mark `form_only` (C018-TS-145, part); `BG-671` (`ripwire /c/repo --callers=createIntent`, `win32`) expects `deny` with `GUARD-BASH-001` for every caller, without the mark `form_only`: from this task on step 3 refuses it with row 9, since its path word read as written is the folder `c/repo` at the root of the drive, outside the repository root (C018-IF-001, "Cases that flip, by reading")
  - add or extend the test files that the Test mapping names for the scenarios above
  - modify the bundle and the four reports
- **Preconditions:** C018-T-007 committed. No CHG-004 task with uncommitted changes below `src/`, in `tests/guards/` or in `docs/releases/`; no host-package task of CHG-004 in progress; no paid session of CHG-004 under way, and the commit falls between two series ("Ordering with CHG-004 and CHG-010", "Paid sessions of CHG-004").
- **Steps:**
  1. Write the corpus cases and the test files and change the expectation of `BG-671`; run them: the refused rows and `BG-671` fail, C018-TS-115, C018-TS-116, C018-TS-151, C018-TS-152 and C018-TS-155 pass already.
  2. Build the web address first (row 6, from the word alone, before any read of the file system), then rows 7 to 10 on the walk of C018-COMP-001, then ast-grep.
  3. After the build run `node bench/guards.mjs` once with nothing else running, note p95 in the commit message, then delete the file `bench/results/guards-<time>.json` that this run wrote.
  4. Run the closing steps of a guard commit, with `npm run generate` in step 2. The OpenCode replay shows the ripwire and ast-grep cases as differing decisions named by the new gap rows.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp cap03/hook-adapter cap11/TS-1107 cap11/TS-1125 contracts/claude-behaviour unit/replay`
  - `node scripts/test.mjs chg018 unit/io`: the files of the Test mapping, those of earlier tasks included
  - `npm run replay -- suite`: exit 0
  - the closing steps of a guard commit, with the results named there
  - Demo run: the row of C018-T-008 in "Checkpoints"; evidence in `docs/demos/018-folders-that-ripwire-and-the-cli-may-wor/C018-T-008/`
- **Done when:**
  - [ ] Every row of the scenarios under Verified by passes, and the 186 allowed cases, `BG-076` and `BG-441` included, stay allowed
  - [ ] `BG-569`, `BG-577` and `BG-581` carry no mark `form_only` and are refused by every caller with `GUARD-BASH-001`
  - [ ] `BG-671` expects `deny` without the mark `form_only`, and every caller refuses it with row 9
  - [ ] The replays of the Copilot guard hook and of the sdd MCP server report 0 differing
  - [ ] No bench result of this task is left in `bench/results/`
  - [ ] Code, corpus, tests, tables, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result
- **Completed at:** 2026-12-13
- **Commit:** 94d19f03
- **Notes:** ripwire path word rows 6 to 10 and ast-grep path words rows 7 and 11; step 2 takes both path words by P-01 decision (from C018-T-011); corpus cases BG-800 to BG-806, three cases lose form_only, BG-671 deny; replays 0, 0, 0 and 354; bench p95 161 ms; full check PASS; demo step 1 refused at step 2 on REF-WIN, steps 2 and 3 as expected

### C018-T-009 — Bash guard: `--cwd` of every subcommand
- **Status:** done
- **Milestone:** M3
- **Depends on:** C018-T-008
- **Implements:** C018-REQ-101
- **Satisfies AC:** C018-AC-101.1, C018-AC-101.2, C018-AC-101.3
- **Verified by:** C018-TS-101, C018-TC-001, C018-TS-102, C018-TC-002, C018-TS-103, C018-TC-003, C018-TS-104, C018-TC-004, C018-TS-105, C018-TC-005, C018-TS-106, C018-TC-006, C018-TS-156, C018-TC-056, C018-TS-157, C018-TC-057
- **Components:** C018-COMP-001, C018-COMP-002, C018-COMP-009
- **Risk refs:** C018-RISK-003, C018-RISK-004, C018-RISK-005, C018-RISK-006, C018-RISK-007, C018-RISK-009
- **Estimate:** M
- **Intent:** judge every `--cwd` before the first `--` of every `sdd` subcommand: refused in an agent folder from either start, refused on Windows where the guard cannot resolve the word, and for a writing subcommand refused outside the repository root from either start (C018-IF-001, step 5, rows 1 to 4).
- **Targets:**
  - modify `src/hooks/guard-bash.ts` › `cwdViolation()` and `cwdWords()`: every subcommand, not only the rows with guard `cwd`; row 4 on the word as read, then rows 1 and 2 over every reading from each start, then for a writing subcommand row 3 over the lexical and the real reading from each start, the readings from the first start before any from the second ("Starts", "Root"); `writingCommand()` keeps its rows; step 5 keeps its order, a `deny` row first
  - modify `tests/guards/bash-corpus.json`: the cases of count (c) of C018-NFR-001 for C018-REQ-101 (a writing and a reading subcommand, each with `--cwd` naming `.sdd`, a folder below it, a folder below `.claude/agent-memory` and a folder with its own `.sdd/` below `.sdd/`; on Windows a reading subcommand with a `--cwd` that the guard cannot resolve, limited to `win32`); `BG-360` expects `deny` with row 1
  - add or extend the test files that the Test mapping names for the scenarios above
  - modify the bundle and the four reports
- **Preconditions:** C018-T-008 committed. No CHG-004 task with uncommitted changes below `src/`, in `tests/guards/` or in `docs/releases/`; no paid session of CHG-004 under way, and the commit falls between two series ("Ordering with CHG-004 and CHG-010", "Paid sessions of CHG-004").
- **Steps:**
  1. Write the corpus cases and the test files; run them and see the refused rows fail, while C018-TS-104 and C018-TS-105 pass already.
  2. Build the rule; a row that CHG-004 adds to `WRITING_COMMANDS` later gets these tests from the table, with no code of its own.
  3. Run the closing steps of a guard commit.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp cap03/hook-adapter cli/guard-message contracts/claude-behaviour unit/replay`
  - `node scripts/test.mjs chg018 unit/io`: the files of the Test mapping, those of earlier tasks included
  - `npm run replay -- suite`: exit 0
  - the closing steps of a guard commit, with the results named there
  - Demo run: the row of C018-T-009 in "Checkpoints"; evidence in `docs/demos/018-folders-that-ripwire-and-the-cli-may-wor/C018-T-009/`
- **Done when:**
  - [ ] Every row of the scenarios under Verified by passes, the Linux rows with `windows: false` and junctions, and the 186 allowed cases stay allowed
  - [ ] `BG-360` is refused by every caller with row 1 and carries no mark `form_only`
  - [ ] The replays of the Copilot guard hook and of the sdd MCP server report 0 differing
  - [ ] Code, corpus, tests, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result
- **Completed at:** 2026-12-13
- **Commit:** 78881b5a
- **Notes:** every --cwd of every subcommand: row 4, rows 1 and 2 from each start, row 3 for writing subcommands; corpus cases BG-807 to BG-819, BG-360 deny with row 1; 90 scenario rows pass with 0 skipped; replays 0, 0, 0 and 353; full check PASS; demo as expected

### C018-T-010 — Bash guard: Serena, the reasons of the `deny` rows and the summary
- **Status:** done
- **Milestone:** M3
- **Depends on:** C018-T-009
- **Implements:** C018-REQ-105, C018-REQ-110
- **Satisfies AC:** C018-AC-105.1, C018-AC-105.2, C018-AC-105.3, C018-AC-105.4, C018-AC-110.1
- **Verified by:** C018-TS-121, C018-TC-021, C018-TS-122, C018-TC-022, C018-TS-123, C018-TC-023, C018-TS-124, C018-TC-024, C018-TS-125, C018-TC-025, C018-TS-143, C018-TC-043, C018-TS-144, C018-TC-044, C018-TS-160, C018-TC-060, C018-TC-068, C018-TC-069, C018-TC-072, C018-TC-079
- **Components:** C018-COMP-002, C018-COMP-008, C018-COMP-009
- **Risk refs:** C018-RISK-003, C018-RISK-004, C018-RISK-005, C018-RISK-006, C018-RISK-007, C018-RISK-009, C018-RISK-013
- **Estimate:** L
- **Intent:** refuse every start of Serena through the sdd CLI with its own reason, read the data folder of `sdd serena-config` from each start, give each `deny` row its own reason, write the new summary after "Allowed:", and hold the corpus cases of C018-REQ-110 with their new decisions in the corpus and the OpenCode rules.
- **Targets:**
  - modify `src/cli/writing-commands.ts` › row `serena-launch`: guard `deny` (C018-IF-001, "Contract texts that change", `C002-IF-008` §1.2)
  - modify `src/hooks/guard-bash.ts` › `deniedCommand()`: rows 12 and 15, one reason per `deny` row; › `serenaViolation()`: `serena-launch` among the words before the first `--` refused with row 12, also where the first word names no row; the data folder of `serena-config`: row 14, then row 13 over the lexical and the real reading from each start; `SERENA_COMMANDS`; › `changedPath()`: the data folder of `serena-launch` is no place any more; › `ALLOWED`: the text of "Summary after "Allowed:""
  - modify `scripts/generate/emit/opencode-permissions.ts`: `bashRules()` denies `sdd serena-launch` in every form through the `deny` loop and writes the `--user-data` allow for `serena-config` only; › `GLOB_GAPS`: the row of the Serena data folder takes the new text, the row of `sdd *--cwd*` names C018-REQ-101; the eight needles stay
  - modify `plugins/architect/targets/opencode.json` and the three tables of `tests/fixtures/targets/` (generated; R3-02)
  - modify `tests/integration/cap02/permissions.test.ts`: the two `sdd serena-launch` commands of line 144 move to the denied list of line 148 (R1-07)
  - modify `tests/guards/corpus-format.test.ts`: the rows of lines 50 and 51 expect `deny`; it reads C018-TS-143 in place of `C002-TS-610` (R1-06, R2-03)
  - modify `tests/guards/writing-commands.test.ts`: the override of the row `serena-launch` ("Decisions of the plan"); the summary suffix of line 135; it reads C018-TS-144 in place of `C002-TS-636` (R1-13, R2-04)
  - modify `tests/guards/serena.test.ts` (lines 41 and 44: row 12 and the new summary), `tests/guards/install.test.ts` (line 59) and `tests/integration/cli/guard-message.test.ts` (lines 29, 30 and 38) (R1-10 to R1-12)
  - modify `tests/integration/mcp/shell.test.ts`: the Serena rows of lines 343 and 386 keep `GUARD-BASH-001`; a reason they name takes row 12 (R3-01)
  - modify `tests/guards/bash-corpus.json`: the ten `serena-launch` cases of E-111, `BG-675` and `BG-768` expect `deny` with row 12; `BG-664` loses the mark `form_only` (C018-TS-145, part); the cases of C018-REQ-110 that the corpus lacks (for `serena-launch` one case in Bash and one in PowerShell for each of the bare and the `node` form; for `serena-config` the `--user-data` form, a folder outside and one inside the repository; one `serena-launch` case with `--cwd {repo}/../` for the test of `deny` rows)
  - add or extend the test files that the Test mapping names for the scenarios above
  - modify the bundle and the four reports
  - unchanged: rule 6 of `tests/replay/expect.ts` ("Decisions of the plan"); `bench/guards.mjs`
- **Preconditions:** C018-T-009 committed. No CHG-004 task in progress on `src/cli/` (`C004-T-014`, `C004-T-015`, `C004-T-017`); no host-package task of CHG-004 in progress; no paid session of CHG-004 under way, and the commit falls between two series ("Ordering with CHG-004 and CHG-010", "Paid sessions of CHG-004").
- **Steps:**
  1. Write the corpus cases and the test files and change the pinned tests; run them and see the new refusals fail.
  2. Turn the row to `deny`, then build `deniedCommand()`, `serenaViolation()` with the two starts, `changedPath()` and the summary.
  3. Run the closing steps of a guard commit, with `npm run generate` in step 2.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp cap02/permissions cap03/hook-adapter cli/guard-message contracts/claude-behaviour unit/replay`
  - `node scripts/test.mjs chg018 unit/io`: the files of the Test mapping, those of earlier tasks included
  - `npm run replay -- suite`: exit 0
  - the closing steps of a guard commit, with the results named there
  - Demo run: the row of C018-T-010 in "Checkpoints"; evidence in `docs/demos/018-folders-that-ripwire-and-the-cli-may-wor/C018-T-010/`
- **Done when:**
  - [ ] Every row of the scenarios under Verified by passes, and the 186 allowed cases stay allowed
  - [ ] Every `serena-launch` case of the corpus is refused by every caller with row 12, and the host's Serena entries of `.mcp.json` and the host packages are unchanged
  - [ ] The texts pinned by the five tests are those of "Refusal texts" and "Summary after "Allowed:""
  - [ ] `npm run generate` leaves the four tables unchanged after the commit
  - [ ] Code, corpus, tests, tables, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result
- **Completed at:** 2026-12-13
- **Commit:** 7ed42677
- **Notes:** serena-launch denied with row 12 in every form, serena-config rows 13 and 14 from each start, one reason per deny row, new summary after Allowed; OpenCode tables follow; corpus cases BG-820 to BG-822, twelve serena-launch cases deny; 108 rows pass with 0 skipped; replays 0, 0, 0 and 344; full check PASS; demo as expected

### C018-T-011 — Bash guard: places of Git Bash, allowed spellings and the count of C018-NFR-001
- **Status:** done
- **Milestone:** M3
- **Depends on:** C018-T-010
- **Implements:** C018-REQ-104, C018-REQ-109, C018-NFR-001
- **Satisfies AC:** C018-AC-104.1, C018-AC-104.2, C018-AC-104.3, C018-AC-109.1, C018-AC-109.2, C018-AC-109.3
- **Verified by:** C018-TS-118, C018-TC-018, C018-TS-119, C018-TC-019, C018-TS-120, C018-TC-020, C018-TS-137, C018-TC-037, C018-TS-138, C018-TC-038, C018-TS-139, C018-TC-039, C018-TS-140, C018-TC-040, C018-TS-141, C018-TC-041, C018-TS-142, C018-TC-042, C018-TS-145, C018-TC-045, C018-TC-063, C018-TC-070, C018-TC-075
- **Components:** C018-COMP-002, C018-COMP-009
- **Risk refs:** C018-RISK-003, C018-RISK-004, C018-RISK-005, C018-RISK-006, C018-RISK-007, C018-RISK-009
- **Estimate:** L
- **Intent:** judge a path that Git Bash can change at every place where the guard now judges a path, keep every spelling of the table of C018-REQ-109, point the last readers of replaced scenarios at their C018 scenarios, and add the test of count (c) of C018-NFR-001 over all rules of the change.
- **Targets:**
  - modify `src/hooks/guard-bash.ts` › `changedPath()`: the places of the table of C018-REQ-104 (the script word, each `--cwd` of every subcommand before the first `--`, the data folder of `serena-config`, the ripwire path word, each ast-grep path word), each taken from the same function as in steps 3 and 5
  - modify `tests/guards/bash-corpus.json`: one case per new place, limited to `win32`, with a `note` that starts with `C018-REQ-104`; `BG-672` and `BG-673` refused with the mark `form_only` (C018-IF-001, "Cases that flip, by reading"). `BG-671` keeps the expectation that C018-T-008 gave it (`deny`, no mark); only its reading changes: the hooks now refuse it at step 2, the sdd MCP server still with row 9
  - modify `tests/guards/shell-forms.test.ts`: the rows of `C013-TS-112` and `C013-TS-113` are read from C018-TS-118 to C018-TS-120; the count of 86 places grows by the rows of the new places of C018-TS-118 only (R1-08, R2-01)
  - modify `tests/integration/mcp/shell.test.ts`: the rows of `C013-TS-125` and `C013-TS-126` are read from C018-TS-141 and C018-TS-142 (R2-02)
  - add the test of count (c) of C018-NFR-001: each check that the metric names has a refused case, found by its `note`; it prints the corpus IDs per check, which C018-T-013 records (C018-DOD-002)
  - add or extend the test files that the Test mapping names for the scenarios above
  - modify the bundle and the four reports
  - unchanged: `tests/guards/open-rows.ts` stays empty unless a defect enters a row
- **Preconditions:** C018-T-010 committed. No CHG-004 task with uncommitted changes below `src/`, in `tests/guards/` or in `docs/releases/`; no paid session of CHG-004 under way, and the commit falls between two series ("Ordering with CHG-004 and CHG-010", "Paid sessions of CHG-004").
- **Steps:**
  1. Write the corpus cases and the test files and point the readers at the C018 scenarios; run them and see the rows of the new places, `BG-672` and `BG-673` fail.
  2. Build the places in `changedPath()`.
  3. Run the count test: a check without its case fails it; add the case.
  4. Run the closing steps of a guard commit.
- **Verification:**
  - `node scripts/test.mjs tests/guards integration/mcp cap03/hook-adapter cap06/release-check cli/guard-message contracts/claude-behaviour unit/replay cap11/TS-11`
  - `node scripts/test.mjs chg018 unit/io`: the files of the Test mapping, those of earlier tasks included
  - `npm run replay -- suite`: exit 0
  - the closing steps of a guard commit, with the results named there
  - Demo run: the row of C018-T-011 in "Checkpoints"; evidence in `docs/demos/018-folders-that-ripwire-and-the-cli-may-wor/C018-T-011/`
- **Done when:**
  - [ ] Every row of the scenarios under Verified by passes, and the 186 allowed cases stay allowed
  - [ ] In the corpus `BG-569`, `BG-577`, `BG-581` and `BG-664` carry no mark `form_only`, and of the cases that flip exactly `BG-672` and `BG-673` carry it (C018-TS-145)
  - [ ] The count test passes and prints a case for each check of count (c)
  - [ ] The replays of the Copilot guard hook and of the sdd MCP server report 0 differing
  - [ ] Code, corpus, tests, bundle and reports are in one commit; `npm run check` and the byte check of the bundle exit 0
  - [ ] Demo run gave its Expected result
- **Completed at:** 2026-12-13
- **Commit:** dc67528e
- **Notes:** every --cwd of every subcommand is a place of step 2; one corpus case per row of the replaced scenarios, cases BG-823 to BG-841, BG-672 and BG-673 deny with form_only; open rows empty; count test 25 checks with a case each; replays 0, 0, 0 and 351; full check PASS; demo as expected

### C018-T-012 — `SAFETY.md` and the line of `CHANGELOG.md`
- **Status:** done
- **Milestone:** M4
- **Depends on:** C018-T-001, C018-T-006, C018-T-011
- **Implements:** C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-104, C018-REQ-105, C018-REQ-106, C018-REQ-107, C018-REQ-108
- **Satisfies AC:** none: the texts are items of `dod.md` (C018-DOD-007, C018-DOD-008, C018-DOD-011)
- **Verified by:** C018-TC-080
- **Components:** none: texts
- **Risk refs:** C018-RISK-009
- **Estimate:** S
- **Intent:** write down what the guards and the sdd CLI refuse since C018-T-011, the limits that no rule closes with what the user can do, and the line of the release notes. This commit is the final implementation commit of CHG-018.
- **Targets:**
  - modify `SAFETY.md` › section 4 (the shell guard): the statements of C018-DOD-007 on `--cwd`, the session folder, ripwire and ast-grep path words, Serena and the places of Git Bash; › section 3 (the path guard): the refusal of `.git`, `HEAD` and `.gitattributes` in any letter case, and the two refusals of the sdd CLI; › section 8: the five limits of C018-DOD-008, with the result of fact 3 of `docs/spikes/S-10-agent-folders.md`
  - modify `CHANGELOG.md`: the line of C018-DOD-011 in the entry of 0.2.0; where `C004-T-049` has not made that entry yet, this task makes it under the heading that `C004-T-049` will complete
  - only when C018-T-013 step 4 reopens this task: the four replay reports under `docs/releases/*/0.0.1/`, written again from the bundle in the tree by closing steps 1 to 6, in a new commit of this task, which becomes X
- **Preconditions:** C018-T-011 and C018-T-006 committed; the letters of the record known. `C004-T-049` not in progress.
- **Steps:**
  1. Write each statement and hold it against the tests that prove it and against the statements of `C013-REQ-107`; no number in an Evidence paragraph changes.
  2. Write the line of `CHANGELOG.md` and give its text to the conductor for the release notes of CHG-004.
  3. Run `npm run check` and commit both files in one commit.
- **Verification:**
  - `npm run check`: exit 0
  - `git log --oneline -1 -- SAFETY.md CHANGELOG.md` names this task
- **Done when:**
  - [ ] Each statement of C018-DOD-007 and each limit of C018-DOD-008 stands in its section
  - [ ] The line of C018-DOD-011 stands in the 0.2.0 entry
  - [ ] The commit is an ancestor of the commit of `C004-T-042`
- **Completed at:** 2026-12-13
- **Commit:** 99a6fc56
- **Notes:** SAFETY.md sections 3, 4 and 8 and the CHANGELOG 0.2.0 entry with the line of CHG-018; full check PASS; final implementation commit X of CHG-018

### C018-T-013 — Measurements, reviews and DoD evidence on the final implementation commit
- **Status:** blocked
- **Milestone:** M4
- **Depends on:** C018-T-002, C018-T-012
- **Implements:** C018-NFR-001, C018-REQ-109
- **Satisfies AC:** C018-AC-109.2
- **Verified by:** C018-TS-140, C018-TC-063, C018-TC-066, C018-TC-067, C018-TC-073, C018-TC-080
- **Components:** C018-COMP-001, C018-COMP-002, C018-COMP-009
- **Risk refs:** C018-RISK-009, C018-RISK-010, C018-RISK-011, C018-RISK-012
- **Estimate:** M
- **Intent:** run every scenario on REF-WIN with 0 skipped rows, measure C018-NFR-001 and the decision time, have the reviews done by someone who wrote none of it, and collect the evidence of every DoD item on the final implementation commit.
- **Targets:**
  - modify `docs/chg018-evidence.md`: one entry per item C018-DOD-001 to C018-DOD-013 and DOD-G-01 to DOD-G-07; C018-DOD-010, C018-DOD-012, DOD-G-03 and DOD-G-06 stay open here
  - add `bench/results/guards-<time>.json`, written by the bench
  - unchanged: the four committed replay reports. C018-T-011 wrote them; a commit of CHG-004 between C018-T-011 and X can have changed the bundle since without a new corpus case, and the release check compares corpus hashes and decisions only, so step 4 replays them from the bundle of X and compares
- **Preconditions:** C018-T-001 to C018-T-012 done; every defect of CHG-018 closed (D-001 by the conductor when G2 of the revised spec is approved, "Decisions of the plan"; the defects of letters C and D of the record) and G2 and G3 approved; no paid session of CHG-004 under way ("Paid sessions of CHG-004"); REF-WIN with Developer Mode on or elevated, its temporary folder on a volume that makes 8.3 short names (`fsutil 8dot3name query`); at least 2 GB free on C:; Node.js 22.
- **Steps:**
  1. Call the commit of C018-T-012 X. This task commits no report: step 4 replays the four reports from the bundle of X in the clean checkout and compares them with those committed at X. A later commit of another change that alters bundle or corpus writes the reports again in its own commit, as its rules say; it does not touch the evidence of X.
  2. In a clean checkout of X outside this work tree, with its own `npm ci`: `npm run build` and the byte check, `npm run generate -- --target copilot --target opencode` and `git diff --exit-code -- plugins/architect/targets/opencode.json`, `npm run check` (C018-DOD-005).
  3. Run every test of C018-TS-101 to C018-TS-160 there; the report lists 0 skipped rows (C018-DOD-001).
  4. There, record `git diff --stat <commit of C018-T-011> X -- plugins/architect/scripts/sdd.mjs tests/guards`: the bundle and corpus changes since the reports were written, none if empty. Run closing steps 3 and 4 in the checkout (package, then the four replays with `--version 0.0.1`, the OpenCode replay after its check), without a commit. Compare, case by case by `id`, the field `actual` of each report that the replays wrote with that of the report committed at X (`git show X:<path>`); `detail` holds the temporary folder of the run and is not compared. 0 differences: the reports of X describe the bundle and corpora of X. Then run the replay part of the release check (`scripts/release/replay.ts`) on the reports written in the checkout: no finding for `copilot-hooks` and `sdd-mcp-server`, for `opencode-permissions` only findings that a row of `GLOB_GAPS` names (C018-DOD-005). Record the diff, the four replay outputs and the comparison under C018-DOD-005, and remove the checkout's changes with `git checkout -- docs/releases`. A difference means that the bundle changed after C018-T-011: set this task `blocked`, reopen C018-T-012, which runs closing steps 1 to 6 and commits the four reports in a new commit of its own; that commit becomes X, and this task starts again.
  5. Record counts (a) and (b) of C018-NFR-001 from the corpus test and the reports, and for count (c) the list that the count test prints (C018-DOD-002).
  6. Run `node bench/guards.mjs` with nothing else running; p95 ≤ 300 ms (DOD-G-05).
  7. A reviewer who wrote neither code nor texts does the reviews of C018-TC-080: C018-DOD-006 (the diffs of the pinned tests), C018-DOD-007 and C018-DOD-008 (`SAFETY.md`), C018-DOD-009 (the sentence), C018-DOD-011 (the line of `CHANGELOG.md` against the item), C018-DOD-013 (as the item reads) and DOD-G-04 (C018-IF-001 to C018-IF-003 against the code), and signs each with role, date and result in `docs/chg018-evidence.md`. A fault reopens its task; this task then starts again.
  8. Prepare C018-DOD-012: `git fetch --all`, then `git log --oneline --remotes -- .sdd/018-folders-that-ripwire-and-the-cli-may-wor` prints nothing; write the output, the empty one too.
  9. Commit evidence and bench result in one commit, before `C004-T-042`. Report this task with `--commit` X and name the evidence commit in the note.
- **Verification:**
  - in the clean checkout of X: `npm run build`, `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`, `npm run check`, each exit 0
  - in the clean checkout of X: `npm run package` and the four replays of closing step 4, compared with the reports committed at X as step 4 says
  - `node scripts/test.mjs tests/guards cap06/release-check`
  - `node bench/guards.mjs`
  - `git log --oneline --remotes -- .sdd/018-folders-that-ripwire-and-the-cli-may-wor`, read as step 8 says
- **Done when:**
  - [ ] Every scenario passes on REF-WIN with 0 skipped rows
  - [ ] Counts (a), (b) and (c) of C018-NFR-001 are 0, with the list of cases per check
  - [ ] The replays from the bundle of X give every case the decision of the report committed at X; the reports hold every case, and the release check finds what step 4 allows only
  - [ ] The decision time is recorded with p95 ≤ 300 ms
  - [ ] The reviews of C018-TC-080 are recorded by someone who wrote none of it
  - [ ] Every DoD item but C018-DOD-010, C018-DOD-012, DOD-G-03 and DOD-G-06 has its evidence
- **Completed at:** —
- **Notes:** blocked: the review of step 7 found minor faults; P-01 chose to fix them: C018-T-005, C018-T-006, C018-T-008 and C018-T-012 reopen, then this task starts again on the new final commit

### C018-T-014 — Archive CHG-018 into the living specs, with the glossary rows
- **Status:** todo
- **Archive task:** true
- **Milestone:** M4
- **Depends on:** C018-T-013
- **Implements:** C018-REQ-108
- **Satisfies AC:** C018-AC-108.2
- **Verified by:** C018-TS-136, C018-TC-036, C018-TC-081
- **Components:** C018-COMP-006
- **Risk refs:** C018-RISK-009, C018-RISK-010
- **Estimate:** S
- **Intent:** run `sdd archive 018`, which adds the five ADDED requirements to `_living/CAP-packaging-safety.md` and lets each MODIFIED one replace the entry it cites in that entry's living file, and write the glossary rows of "Glossary delta" in the same commit (C018-DOD-010). This task carries the archive-task marker, so its own status does not block the archive.
- **Targets:**
  - modify `.sdd/_living/CAP-packaging-safety.md` and the living files of the entries that C018-REQ-101, C018-REQ-104, C018-REQ-105, C018-REQ-109 and C018-REQ-110 replace; move the change folder to `.sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor/`; all written by `sdd archive`
  - modify `.sdd/_constitution/glossary.md`: the rows "Repository root" and "`--cwd` option" changed and the rows of "Glossary delta" marked new added, by hand after `sdd archive 018` has run, where the archive merged none (C018-DOD-010)
  - modify `docs/chg018-evidence.md`: C018-DOD-010, DOD-G-03 and DOD-G-06
- **Preconditions:** every other task `done`; no open defect of CHG-018; `20-plan` approved. `C004-T-052` not in progress, and no gate commit of another change runs until this task has committed. No paid session of CHG-004 under way, `C004-T-044` to `C004-T-047` included, and none starts from step 1 until the commit of step 7 ("Paid sessions of CHG-004"). The push of 0.2.0 is no precondition.
- **Steps:**
  1. Set this task `in-progress`; it keeps that status in the archive. Run `node plugins/architect/scripts/sdd.mjs stale check 018`: all three phases are approved.
  2. Commit the state of the change folder (report fields, generated files), so that git can undo a failed archive.
  3. Run `node plugins/architect/scripts/sdd.mjs archive 018 --dry-run`, then without `--dry-run`.
  4. Write the glossary rows that the archive did not merge.
  5. Run `node plugins/architect/scripts/sdd.mjs lint --json` and compare its errors with the baseline of C018-T-001 by code, path and ID; only a finding in a file of CHG-018 or in a file that the archive wrote counts (DOD-G-03). If one counts, undo the archive with git before any commit (RB3), set this task `blocked` and tell the conductor.
  6. Before the commit, a reviewer who wrote neither the archive nor the rows holds each row of the glossary that this task changed or added against "Glossary delta" of the archived spec (C018-TC-081): each row there, with its definition; "Repository root" and "`--cwd` option" changed; no other row changed. Role, date and result go into `docs/chg018-evidence.md`, entry C018-DOD-010. A fault is fixed in the glossary before the commit, and the reviewer looks again.
  7. Record C018-DOD-010, DOD-G-03 and DOD-G-06; commit the files of the archive, the glossary and the evidence in one commit, the first of CHG-018 that changes the glossary.
- **Verification:**
  - `node plugins/architect/scripts/sdd.mjs archive 018 --dry-run`: exit 0 before step 3 goes on
  - `node plugins/architect/scripts/sdd.mjs status` lists CHG-018 as archived
  - the review of step 6, recorded in `docs/chg018-evidence.md`
- **Done when:**
  - [ ] `.sdd/_living/CAP-packaging-safety.md` holds C018-REQ-102, C018-REQ-103, C018-REQ-106, C018-REQ-107 and C018-REQ-108, and the change folder stands under `.sdd/_archive/`
  - [ ] The glossary holds every row of "Glossary delta" with its definition, and the reviewer of step 6 found no fault
  - [ ] C018-DOD-010, DOD-G-03 and DOD-G-06 have their evidence
  - [ ] The final report names the follow-up of `handoff.md`, "After the last task"

## Test mapping
C018-TC-001 to C018-TC-060 test C018-TS-101 to C018-TS-160 in order (C018-TC-0nn tests C018-TS-1nn). C018-TC-061 to C018-TC-079 hold the unit
tests that the two ADRs ask for, the measurements of the NFRs and DoD items, and the regression set (`30-impact/regression-set.md`);
C018-TC-080 and C018-TC-081 hold the reviews of the review-record items of `../10-spec/dod.md`. Their TS is the scenario closest to them.
Abbreviations of the table:

- **Kind:** `unit` (a module or a generator in process); `guard-core` (the core of a guard in process, with the options of each caller named
  in the row, "How the rows are tested"); `server` (the command or write tool of the sdd MCP server through its test harness);
  `corpus/replay` (the corpora, their tests and the replay); `integration CLI` (the built sdd CLI in a temporary git repository); `bundle`
  (the built `plugins/architect/scripts/sdd.mjs` as hook or bench); `review` (a person).
- **Location:** `chg018/` is the new folder `tests/integration/chg018/`, one file per scenario, `C018-TS-<nnn>.test.ts`.
- **Test data:** `GF` is the guard fixture of `../10-spec/spec.md`, Acceptance, "Fixtures" (`{top}`, `{repo}`, `{outside}`, `{other}`,
  `{lone}`, the change folders `001-x` and `018-x`, `.sdd/copy`, the links), built by `guardFixture()` of `tests/guards/forms.ts`; `G2` is "A
  change ready for G2", the fixture of `C001-TS-819` (`gitWorkspace()` of `tests/integration/cap08/git-fixture.ts`) with change `001` in
  `.sdd/001-x`; `L019` is an active lite change 019 built on `tests/integration/cap09/archive-fixture.ts`.
- **Environment:** `win` REF-WIN, Windows rows as REF-WIN decides them, with no option `windows` (its default); `linux` REF-WIN with
  `decideBash()` given `windows: false` (spec, Acceptance, "Systems"); `any` REF-WIN with a new `{cased}` per row, or a path that does not
  exist; `8.3` a temporary folder on a volume that makes 8.3 short names; `symlink` Developer Mode on or an elevated process; `3 proc` three
  Node processes; `build` `npm run build` before the test; `package` `npm run package` before the server replay; `git` Git for Windows.

| TC | TS | Level | Kind | Location | Test data | Environment |
|---|---|---|---|---|---|---|
| C018-TC-001 | C018-TS-101 | integration | guard-core, server | `chg018/C018-TS-101.test.ts` (new) | GF (`.sdd/copy`, `{other}/.sdd`); corpus: `BG-360` expects `deny` with row 1; the cases of count (c) of C018-NFR-001 for C018-REQ-101 | win |
| C018-TC-002 | C018-TS-102 | integration | guard-core, server | `chg018/C018-TS-102.test.ts` (new) | GF with `link-sdd` and `{short .sdd}`; `{cased}`; `{ZWSP}`, `{SHY}`, `ſ`; corpus: one case per Windows spelling, `platforms: ["win32"]` | win, any, 8.3 |
| C018-TC-003 | C018-TS-103 | unit | guard-core | `chg018/C018-TS-103.test.ts` (new) | GF; rows 1 and 2 of "Refusal texts" read from the spec | win |
| C018-TC-004 | C018-TS-104 | unit | guard-core | `chg018/C018-TS-104.test.ts` (new) | GF | win |
| C018-TC-005 | C018-TS-105 | unit | guard-core | `chg018/C018-TS-105.test.ts` (new) | GF with `{outside}`, `{other}`, `.claude/plugins`, `agent-memory`, `docs/.sdd-notes` | win |
| C018-TC-006 | C018-TS-106 | unit | guard-core | `chg018/C018-TS-106.test.ts` (new) | GF with `link-out` and `../other-repo`; corpus: a reading subcommand with a `--cwd` that the guard cannot resolve, `win32` | win |
| C018-TC-007 | C018-TS-107 | unit | guard-core (both hooks) | `chg018/C018-TS-107.test.ts` (new) | GF, session folders `.sdd/001-x`, `.sdd` and the memory folder; corpus: the cases of count (c) for C018-REQ-102, each with its field `cwd` (replay: C018-TC-071) | win |
| C018-TC-008 | C018-TS-108 | unit | guard-core | `chg018/C018-TS-108.test.ts` (new) | GF with `link-sdd`, `{short .sdd}`, `.CLAUDE/AGENT-MEMORY/…`; `{cased}` with `{ZWSP}` and `ſ` | win, any, 8.3 |
| C018-TC-009 | C018-TS-109 | integration | guard-core, server | `chg018/C018-TS-109.test.ts` (new); the two server rows start the server in `{repo}/.sdd/copy` and in `{repo}/.sdd/001-x` | GF with `.sdd/copy/.sdd/002-y` and `{lone}`; corpus: one allowed `node` form with a `cwd` in a change folder | win |
| C018-TC-010 | C018-TS-110 | unit | guard-core | `chg018/C018-TS-110.test.ts` (new) | GF; `{outside}` as a session folder without a workspace | win |
| C018-TC-011 | C018-TS-111 | unit | unit (generator) | `tests/integration/cap02/permissions.test.ts` (grows) | `GLOB_GAPS` and `globGaps("native-permissions")` | win |
| C018-TC-012 | C018-TS-112 | integration | guard-core, server | `chg018/C018-TS-112.test.ts` (new) | GF with `link-out`, `{other}/.sdd`, `src/a.ts`; `{repo//}`; corpus: the ripwire cases of count (c), the words that the guard cannot resolve with `win32`; `BG-671` expects `deny` (row 9 from C018-T-008 on) | win |
| C018-TC-013 | C018-TS-113 | integration | guard-core, server | `chg018/C018-TS-113.test.ts` (new) | GF with `link-out/fx-data`, `link-sdd`, `{short .sdd}`; `{cased}`; `{ZWSP}`, `ſ` | win, any, 8.3 |
| C018-TC-014 | C018-TS-114 | integration | guard-core, server | `chg018/C018-TS-114.test.ts` (new) | GF with `lib`; `{outside}/con` as a word only; corpus: the ast-grep cases of count (c) | win |
| C018-TC-015 | C018-TS-115 | unit | guard-core | `chg018/C018-TS-115.test.ts` (new) | GF with `src/a.ts`, `app/[id]`, `lib`, `.claude/plugins`; corpus: `BG-076`, `BG-096`, `BG-439` and `BG-441` keep `allow` | win |
| C018-TC-016 | C018-TS-116 | integration | corpus/replay, bundle | `tests/guards/bash-corpus.test.ts` (main and form-only runs; `inRepository()`, R1-02), the test of C018-TC-040, `tests/integration/cap11/TS-1125.test.ts` row 22 (R1-04), `tests/replay/suite.ts` `buildReplayFixture()` (R1-05); `chg018/C018-TS-116.test.ts` (new): each of the four fixtures holds `src` and `src/a.ts`, and each of the four reports decides `BG-076` and `BG-441` `allow` | the fixtures of E-69 to E-73 with `src/` and `src/a.ts`; `fixture.files` of `tests/guards/path-corpus.json`; the four reports under `docs/releases/{copilot,opencode}/0.0.1/` | win, build, package |
| C018-TC-017 | C018-TS-117 | unit | unit (generator) | `tests/integration/cap02/permissions.test.ts` (grows) | `GLOB_GAPS` | win |
| C018-TC-018 | C018-TS-118 | unit | guard-core, corpus/replay | `tests/guards/shell-forms.test.ts` (reads C018-TS-118 in place of `C013-TS-112`) | GF; one corpus case per row with `platforms: ["win32"]` and C018-REQ-104 in `note`; `BG-672` and `BG-673` flip with `form_only`; `BG-671`, refused since C018-T-008, is now refused by the hooks at step 2 | win |
| C018-TC-019 | C018-TS-119 | integration | guard-core, server | `tests/guards/shell-forms.test.ts` (hook rows; reads C018-TS-119 in place of `C013-TS-113`); `tests/integration/mcp/shell.test.ts` (grows, the two server rows) | GF; no corpus case for a Linux row | win, linux |
| C018-TC-020 | C018-TS-120 | unit | guard-core | `tests/guards/shell-forms.test.ts` (reads C018-TS-120) | GF; `BG-675` expects `deny` with row 12 | win, linux |
| C018-TC-021 | C018-TS-121 | integration | guard-core, server | `chg018/C018-TS-121.test.ts` (new) | GF; `CLAUDE_PLUGIN_DATA` = `{outside}/fx-data` through `withEnv()` of `tests/guards/fixture.ts`, for the server in the environment of its process; corpus: the ten `serena-launch` cases of E-111 and `BG-768` expect `deny` with row 12, and the four cases of C018-REQ-110 | win |
| C018-TC-022 | C018-TS-122 | unit | guard-core | `chg018/C018-TS-122.test.ts` (new) | GF with the junction `{outside}/to-repo` and `{outside}/fx-data` | win |
| C018-TC-023 | C018-TS-123 | integration | bundle | `chg018/C018-TS-123.test.ts` (new), through `sdd guard-bash` of the bundle; `tests/guards/serena.test.ts` keeps its test of `C002-TS-528` and its title (C018-TC-073) | GF; step 1 of `plugins/architect/commands/doctor.md`, read from the file; agent `architect:sdd-conductor`; `CLAUDE_PLUGIN_DATA` = `{outside}/fx-data` in the environment of the hook | win, build |
| C018-TC-024 | C018-TS-124 | unit | unit (text) | `chg018/C018-TS-124.test.ts` (new) | the entry `serena` of the three files; its arguments at commit `be27acb`, copied once into the test, which runs no git | win |
| C018-TC-025 | C018-TS-125 | unit | unit (generator) | `tests/integration/cap02/permissions.test.ts` (grows), with the rule evaluator that its test of `C002-REQ-207` uses | `bashRules()` | win |
| C018-TC-026 | C018-TS-126 | integration | guard-core, server (three writers) | `chg018/C018-TS-126.test.ts` (new) | GF with the change folder `018-x`; path corpus: C018-TC-064 | win |
| C018-TC-027 | C018-TS-127 | integration | guard-core, server (three writers) | `chg018/C018-TS-127.test.ts` (new) | GF with `018-x/nested/.git/`, `018-x/lnk` and `{short .git}`; `{SP}`, `::$DATA`, `{ZWSP}`, `{SHY}`, `ı`, `ſ`; the paths of the "any system" rows do not exist | win, any, 8.3 |
| C018-TC-028 | C018-TS-128 | unit | guard-core | `chg018/C018-TS-128.test.ts` (new) | GF; the reason of today for a path outside the allowed folders | win |
| C018-TC-029 | C018-TS-129 | unit | unit (generator) | `tests/integration/cap02/permissions.test.ts` (grows; the `edit` list of `C002-TC-208`, C018-TC-072) | `editRules()`, `GLOB_GAPS`, `globMatch()` | win |
| C018-TC-030 | C018-TS-130 | integration | integration CLI | `chg018/C018-TS-130.test.ts` (new), through `runBundled()` | G2 with `.git/hooks/pre-commit` writing `{outside}/hook.txt`; per row a folder, a file or a junction `.git`, a file `HEAD`, a file symbolic link `HEAD` to `notes.md`, `a/b/c/d/e/HEAD`, a folder made unreadable by a deny entry of `icacls` that the row removes in a `finally`, also when the row fails, before the temporary folder is removed; a hash of every file under `.sdd/` and `git rev-list --count HEAD` before and after | win, build, symlink, git |
| C018-TC-031 | C018-TS-131 | integration | integration CLI | `chg018/C018-TS-131.test.ts` (new), through `runBundled()` | G2 with `evidence/.GIT`, `.Git`, `.g{ZWSP}it`, `.gıt` and `bare/head`, `Head`, `HE{SHY}AD` | win, build, git |
| C018-TC-032 | C018-TS-132 | integration | integration CLI | `chg018/C018-TS-132.test.ts` (new), through `runBundled()` | G2 with the pre-commit hook; `head/notes.md`, `HEAD/notes.md` (folders), `HEAD.md`, `.github/notes.md`, `.gitkeep` | win, build, git |
| C018-TC-033 | C018-TS-133 | integration | integration CLI | `chg018/C018-TS-133.test.ts` (new), through `runBundled()` | G2 with `bare/HEAD`; then `bare` moved to `{outside}` | win, build, git |
| C018-TC-034 | C018-TS-134 | integration | integration CLI | `chg018/C018-TS-134.test.ts` (new), through `runBundled()` | L019 with G3 approved, every task `done`, no defect; the `capability` of each row; a listing and a hash of every file of the fixture before and after | win, build |
| C018-TC-035 | C018-TS-135 | integration | integration CLI | `chg018/C018-TS-135.test.ts` (new), through `runBundled()` | L019 with G3 not approved, `D-001` open, `capability` `../x` | win, build |
| C018-TC-036 | C018-TS-136 | integration | integration CLI | `chg018/C018-TS-136.test.ts` (new), through `runBundled()` | L019 in the folder `019-export`; `packaging-safety`, `a.b-c_d`, `..` and no key | win, build |
| C018-TC-037 | C018-TS-137 | unit | guard-core, corpus/replay | `tests/guards/shell-forms.test.ts` (reads C018-TS-137 in place of `C013-TS-121`) | GF with `src/a.ts`; one corpus case per row (E-114); `CLAUDE_PLUGIN_DATA` through the field `env` of the case | win |
| C018-TC-038 | C018-TS-138 | unit | guard-core, corpus/replay | `tests/guards/shell-forms.test.ts` (reads C018-TS-138 in place of `C013-TS-122`) | GF; one corpus case per row, `win32` | win |
| C018-TC-039 | C018-TS-139 | unit | guard-core, corpus/replay | `tests/guards/shell-forms.test.ts` (reads C018-TS-139 in place of `C013-TS-123`) | GF; one corpus case per row | win |
| C018-TC-040 | C018-TS-140 | unit | corpus/replay | `tests/guards/bash-corpus.test.ts`, the test of `ALLOWED_AT_B72A877` with C018-TS-140 in its title (R1-01) | the 186 IDs and `ALLOWED_SHA256` over their texts, taken once from `git show b72a877:tests/guards/bash-corpus.json`; `inRepository()` with `src/a.ts` | win |
| C018-TC-041 | C018-TS-141 | integration | server | `tests/integration/mcp/shell.test.ts` (reads C018-TS-141 in place of `C013-TS-125`) | GF | win |
| C018-TC-042 | C018-TS-142 | integration | server | `tests/integration/mcp/shell.test.ts` (reads C018-TS-142 in place of `C013-TS-126`), with its spawn recorder | GF; `CLAUDE_PLUGIN_DATA` outside the repository | win |
| C018-TC-043 | C018-TS-143 | unit | corpus/replay | `tests/guards/corpus-format.test.ts` (reads C018-TS-143 in place of `C002-TS-610`) | both corpora; each row looked up by command and decision | win |
| C018-TC-044 | C018-TS-144 | unit | corpus/replay | `tests/guards/writing-commands.test.ts` (reads C018-TS-144 in place of `C002-TS-636`, with the override of the row `serena-launch`) | `WRITING_COMMANDS`; a `serena-launch` case with `--cwd {repo}/../` | win |
| C018-TC-045 | C018-TS-145 | integration | guard-core, server, corpus/replay | `chg018/C018-TS-145.test.ts` (new); the form-only run of `tests/guards/bash-corpus.test.ts` | GF; `BG-569`, `BG-577`, `BG-581` and `BG-664` read from the corpus by ID | win, linux |
| C018-TC-046 | C018-TS-146 | unit | guard-core | `chg018/C018-TS-146.test.ts` (new) | GF, session folder `{repo}/.sdd/001-x` | win, linux |
| C018-TC-047 | C018-TS-147 | unit | guard-core | `chg018/C018-TS-147.test.ts` (new) | GF | win, linux |
| C018-TC-048 | C018-TS-148 | unit | unit | `tests/unit/io/agent-folder.test.ts` (new), with the preload `tests/unit/io/platform-preload.mjs` (new) | the segments of the rows, `{ZWSP}`, `{SHY}` and `ſ` as escapes in the test | win, 3 proc |
| C018-TC-049 | C018-TS-149 | unit | unit | `tests/unit/io/agent-folder.test.ts` (new), with the same preload | the segments of the rows, `ı`, `ſ`, `{ZWSP}` and `{SHY}` as escapes | win, 3 proc |
| C018-TC-050 | C018-TS-150 | integration | guard-core, server | `chg018/C018-TS-150.test.ts` (new) | GF with `src`; `{\\?\repo}` | win, linux |
| C018-TC-051 | C018-TS-151 | integration | server | `chg018/C018-TS-151.test.ts` (new) | GF; `{repo//}` | win |
| C018-TC-052 | C018-TS-152 | integration | server | `chg018/C018-TS-152.test.ts` (new) | GF, which holds no `src/x@y:z` and no `a:b` | win |
| C018-TC-053 | C018-TS-153 | integration | guard-core, server | `chg018/C018-TS-153.test.ts` (new) | GF with the junctions `link-out` and `{outside}/to-repo` | win, linux |
| C018-TC-054 | C018-TS-154 | integration | guard-core, server | `chg018/C018-TS-154.test.ts` (new) | per row: the junction `link-gone` to `{top}/gone`, whose target is then removed; the junction `link-loop` to itself; no entry `missing`; each removed after its row | win |
| C018-TC-055 | C018-TS-155 | integration | guard-core, server | `chg018/C018-TS-155.test.ts` (new) | GF with `link-lib` and `link-id` | win |
| C018-TC-056 | C018-TS-156 | unit | guard-core | `chg018/C018-TS-156.test.ts` (new) | per row the junction `link-claude` to `.claude/plugins` or `link-001` to `.sdd/001-x`, with `in-id` to `app/[id]` inside the target; removed after the row | linux |
| C018-TC-057 | C018-TS-157 | unit | guard-core | `chg018/C018-TS-157.test.ts` (new) | GF with `link-out` and `link-lib` | linux, win |
| C018-TC-058 | C018-TS-158 | unit | guard-core | `chg018/C018-TS-158.test.ts` (new) | per row the junction `link-y` to `.sdd/copy/.sdd/002-y` or `link-001`; removed after the row | linux, win |
| C018-TC-059 | C018-TS-159 | unit | guard-core | `chg018/C018-TS-159.test.ts` (new) | per row the junction `link-claude` with `in-id`, or GF `link-lib`; removed after the row | linux |
| C018-TC-060 | C018-TS-160 | unit | guard-core | `chg018/C018-TS-160.test.ts` (new) | GF with `link-id` and `link-lib`; `{top}/fx-data` | linux |
| C018-TC-061 | C018-TS-148 | unit | unit | `tests/unit/io/agent-folder.test.ts` (new): the sweep of C018-ADR-001, item 3 (only the ASCII letters, U+0131 and U+017F fold to an ASCII letter; only `.` and `-` fold to `.` or `-`), and the walk of C018-COMP-001 equal to `physicalPath()` for each path of the path-corpus fixture and each link row of C018-TS-153 to C018-TS-155 ("Decisions of the plan") | every code point from U+0000 to U+10FFFF; the path-corpus fixture | win |
| C018-TC-062 | C018-TS-130 | unit | unit | `tests/unit/gate/commit-walk.test.ts` (new): the walk of C018-ADR-002 in process; a folder that holds `\u{E000}/HEAD` and `\u{10000}/.git` is refused naming `\u{E000}/HEAD`, which the default `sort()` puts second; a folder `HEAD` is entered and not refused; a junction `.git` is refused by its name and not entered; no process starts | a temporary change folder | win |
| C018-TC-063 | C018-TS-140 | integration | corpus/replay | C018-NFR-001 (C018-DOD-002). (a): the whole-corpus test of `tests/guards/bash-corpus.test.ts` for the Claude Code hook; `differing` = 0 in `replay-copilot-hooks.json` and the two `replay-sdd-mcp-server.json`. (b): C018-TC-040. (c): `chg018/nfr-001-count.test.ts` (new), which prints the corpus IDs per check and fails on a check without a refused case | the shell corpus; each new case names its requirement in `note`; `win32` for the cases of C018-REQ-104 and of a word that the guard cannot resolve | win, build, package |
| C018-TC-064 | C018-TS-126 | integration | corpus/replay | C018-DOD-004: `tests/guards/path-corpus.test.ts` (256 cases and at least 12 new, 0 false allows); the replays of the Copilot guard hook and the sdd MCP server | the path corpus with the cases of C018-DOD-004 | win, build, package |
| C018-TC-065 | C018-TS-149 | manual | review | C018-NFR-002 (C018-DOD-003): `docs/spikes/S-10-agent-folders.md` with `docs/spikes/s10/`; review record in `docs/chg018-evidence.md` | scratch folders outside the repository; the write script `docs/spikes/s10/write-word.mjs` | win, git; Git Bash, ast-grep and Serena as installed |
| C018-TC-066 | C018-TS-116 | integration | bundle, corpus/replay | C018-DOD-005: `npm run build` and `npm run generate -- --target copilot --target opencode` leave the bundle and `plugins/architect/targets/opencode.json` unchanged; `npm run replay` writes the four reports; `tests/integration/cap06/release-check.test.ts` and `scripts/release/replay.ts`; the R4 group "Replay suite" (`tests/replay/scenarios/suite.test.ts`, `tests/unit/replay/expect.test.ts`, `tests/unit/replay/adapters.test.ts`, `tests/integration/cap06/copilot-hook-names.test.ts`) | both corpora; `buildReplayFixture()` | win, build, package; OpenCode 1.18.31 (`SDD_OPENCODE_BIN`) |
| C018-TC-067 | C018-TS-112 | integration | bundle | decision time of a hook (constitution, NFR defaults; DOD-G-05): `node bench/guards.mjs` (unchanged), p95 ≤ 300 ms, result in `bench/results/guards-<time>.json` | the inputs of the bench | win, build; nothing else running |
| C018-TC-068 | C018-TS-121 | integration | bundle, guard-core | the pinned reasons and summary (R1-09 to R1-12, R1-13 line 135, R3-01): `tests/guards/serena.test.ts`, `tests/guards/install.test.ts`, `tests/integration/cli/guard-message.test.ts`, `tests/guards/writing-commands.test.ts`, `tests/integration/mcp/shell.test.ts`; `tests/guards/shell-reasons.test.ts` unchanged | row 12 of "Refusal texts"; "Summary after "Allowed:"" | win, build |
| C018-TC-069 | C018-TS-143 | unit | corpus/replay | the pinned `serena-launch` cases (R1-06, R1-07, R1-13, R3-04): `tests/guards/corpus-format.test.ts`, `tests/integration/cap02/permissions.test.ts`, `tests/guards/writing-commands.test.ts`; `tests/replay/expect.ts` rule 6 and `tests/unit/replay/expect.test.ts` unchanged | the shell corpus | win |
| C018-TC-070 | C018-TS-118 | unit | guard-core | the readers of replaced scenarios (R1-08, R2-01, R2-02, R2-05, R3-08): `tests/guards/shell-forms.test.ts` (rows and the count of places), `tests/integration/mcp/shell.test.ts`; `tests/integration/cap03/hook-adapter.test.ts` unchanged; `tests/guards/open-rows.ts` empty | `specFile("018", "10-spec/spec.md")` | win |
| C018-TC-071 | C018-TS-107 | unit | corpus/replay | the replay expectation of a case with a session folder (R3-05; `30-impact/hotspots.md` §5 item 1; the row of C018-IF-001, "Contract texts that change", bullet "C002-IF-009 §2.1 and §2.2"): `tests/replay/expect.ts` with `tests/unit/replay/expect.test.ts`, expected `allow` with source `corpus` on `sdd-mcp-server` and the corpus value on the other two mechanisms; the second decision in `tests/guards/bash-corpus.test.ts` | the corpus cases with a field `cwd` (C018-TC-007, C018-TC-009) | win |
| C018-TC-072 | C018-TS-129 | unit | unit (generator) | the generated OpenCode tables (R3-02, R3-03): `plugins/architect/targets/opencode.json` and the three tables of `tests/fixtures/targets/` regenerated; the `edit` list of `C002-TC-208`; the eight needles of `GLOB_GAPS` | `bashRules()`, `editRules()`, `GLOB_GAPS` | win |
| C018-TC-073 | C018-TS-101 | integration | bundle | `tests/integration/contracts/claude-behaviour.test.ts` (R3-07): the three anchors once each; the planted failures still name `BG-001`, `C002-TS-528` and `PG-096` | a copy of the repository | win; timeout 600000 ms |
| C018-TC-074 | C018-TS-103 | integration | unit (text) | the text pins of the sentence of C018-DOD-009 (R3-06): `tests/integration/cap01/wiring.test.ts`, `tests/integration/cap02/skills-portability.test.ts`, `tests/integration/cap11/TS-1126.test.ts` | `plugins/architect/skills/sdd-conventions/SKILL.md`; `plugins/architect/targets/*.json` | win |
| C018-TC-075 | C018-TS-137 | integration | guard-core, bundle | R4 groups "Bash guard, in process", "Bash guard, via bundle" and "Copilot guard hook" stay green, as `30-impact/regression-set.md` §6 lists them | as each test has it | win, build |
| C018-TC-076 | C018-TS-128 | integration | guard-core, bundle | R4 group "Path guard" stays green; `PG-052` and `PG-101` keep their reason | as each test has it | win, build |
| C018-TC-077 | C018-TS-132 | integration | integration CLI | R4 group "Gate commit" stays green | as each test has it | win, build, git |
| C018-TC-078 | C018-TS-136 | integration | integration CLI | R4 group "Archive" stays green | as each test has it | win, build |
| C018-TC-079 | C018-TS-125 | integration | unit (generator) | R4 group "OpenCode generation" stays green | as each test has it | win |
| C018-TC-080 | C018-TS-145 | manual | review | the review records of C018-DOD-006 (the diffs of the tests that pin corpus cases and texts), C018-DOD-007 and C018-DOD-008 (`SAFETY.md`), C018-DOD-009 (the sentence of `sdd-conventions/SKILL.md` against rows 1 to 3 of "Refusal texts"), C018-DOD-011 (the line of `CHANGELOG.md`), C018-DOD-013 (the names compared only through C018-COMP-001, `pathKey()` only where C018-CON-01 allows it, no platform read) and DOD-G-04 (C018-IF-001 to C018-IF-003 against the code); each with role, date and result in `docs/chg018-evidence.md` (C018-T-013, step 7) | the final implementation commit X; `../10-spec/evidence/spec-evidence.md` §4; `git diff 256cc5c..X` of the files that each item names | win |
| C018-TC-081 | C018-TS-136 | manual | review | the review record of C018-DOD-010: each row of `.sdd/_constitution/glossary.md` that the archive commit changes or adds, held against "Glossary delta" of the archived spec, before the commit (C018-T-014, step 6) | the glossary after `sdd archive 018` and the rows written by hand | win |
<!-- Guidance: one row per test case, defining every TC that a task lists under Verified by; Level is unit, integration, e2e, eval or manual. -->

| Manual test case | Executor |
|---|---|
| C018-TC-065 | facts: the implementer of C018-T-001; review: a reviewer named by the conductor, who wrote no part of the record |
| C018-TC-080 | a reviewer named by the conductor, who wrote no code, test or text of CHG-018 that the reviewed items name |
| C018-TC-081 | a reviewer named by the conductor, who neither ran the archive nor wrote the glossary rows |

### How the rows are tested
- **One test per Examples row.** A helper `tests/integration/chg018/rows.ts` (new) reads the Examples of a scenario from
  `specFile("018", "10-spec/spec.md")` (`tests/helpers/spec-file.ts`, which also finds the change once it is archived) with `examplesOf()`
  (`tests/integration/chg007/outline.ts`), fills the placeholders and names each test `C018-TS-<nnn> row <n>`. A row added to or changed in the
  spec changes the test with it.
- **Callers.** The Claude Code hook: `decideBash(parseHookInput(input), { caller: "claude-hook" })` with the session folder as `cwd` of the
  hook input, as `decide()` of `tests/guards/forms.ts` does; a Linux row adds `windows: false`. The Copilot guard hook: `decideArchitect()` of
  `src/hooks/copilot.ts` with the session folder as `cwd` of its input, as `tests/integration/cap03/hook-adapter.test.ts` calls it. The command
  tool of the sdd MCP server: the harness of `tests/integration/mcp/shell.test.ts`, the server started in the session folder of the row;
  "allowed" is a completed command or `ERR-MCP-006`, "no process is started" comes from its spawn recorder, as for `C013-TC-025`. The writers
  of the path guard: `decidePath()` as `tests/guards/path-corpus.test.ts` calls it, `decideArchitect()` with a write tool, and the write tool
  of the server through the harness of `tests/integration/mcp/files.test.ts`.
- **Reasons.** "The reason is row N" compares the text between "denied —" and "Allowed:" with row N of "Refusal texts", which the helper reads
  from the spec and fills as Interfaces says; "with the folder", "with the path word" and the like compare the filled placeholder.
- **Skipped rows.** A row whose host capability is missing (`HOST_CAPABILITIES` and the short-name helper of `tests/guards/fixture.ts`; the
  deny entry of `icacls`) is reported as skipped with scenario, row and cause. The run of C018-DOD-001 counts the skipped rows and fails on
  one (C018-T-013). A row marked Windows is skipped on another system with that cause; no such run counts for C018-DOD-001.
- **Links of a row.** C018-TS-154, C018-TS-156, C018-TS-158 and C018-TS-159 add their own junctions to `{repo}` or to a link target and
  remove them after the row, also when the row fails; the guard fixture stays as "Fixtures" describes it for the next row.
- **Three processes.** The runner bundles each test file with esbuild into `build/tests/` (`scripts/test.mjs`), so the compiled
  `tests/unit/io/agent-folder.test.ts` holds `src/io/agent-folder.ts`. C018-TC-048 and C018-TC-049 start `process.execPath` three times with
  `--import=` and the file URL of `tests/unit/io/platform-preload.mjs` (built with `pathToFileURL()`, as `scripts/test.mjs:213` builds its
  preload; a bare `tests/…` is read as a package name and the child does not start), then the compiled test file itself
  (`fileURLToPath(import.meta.url)`), with the environment variable `C018_PLATFORM_CHILD` set to `win32`, `linux` or `darwin`. The preload
  redefines `process.platform` from that variable before the bundle loads (C018-ADR-001, Consequences); in that mode the file registers no test,
  runs the rows and prints their results as JSON. The test fails where the three differ or one differs from the row.
- **Folders made unreadable.** The row of C018-TC-030 removes its deny entry of `icacls` in a `finally`, also when the row fails, before
  the temporary folder is removed.
- **File names.** No new test file goes to `tests/guards/`, and no new path holds `bash-corpus`, `path-corpus` or `serena`:
  `tests/integration/contracts/claude-behaviour.test.ts` picks files by these words ("Tests that bind the work").
- **Built task by task.** A task registers the rows of its scenarios that pass at its commit; the scenarios under its Verified by are those
  of the task ("Strategy", "A scenario is registered by the task that builds it").

### Test data
- **Corpus cases.** The rows of C018-TS-118 to C018-TS-120 and C018-TS-137 to C018-TS-139 each need a shell corpus case with the same tool,
  command and decision, as the readers of `shell-forms.test.ts` ask today (E-114). The other scenarios add cases by count (c) of
  C018-NFR-001 and by C018-REQ-110, not one per row. Each new case names its requirement in `note`; a case of C018-REQ-104 or of a word that
  the guard cannot resolve has `platforms: ["win32"]`. Linux rows, rows marked "any system" and rows that add links get no corpus case: a case
  limited to another platform breaks `C002-TS-631` and `C002-TS-681`, as in CHG-013.
- **Cases with a session folder** carry the field `cwd` (`tests/guards/fixture.ts:245`; E-169); each such command is one that the core
  allows from `{repo}`, which the second decision of `bash-corpus.test.ts` checks (C018-TC-071).
- **Characters that do not show** stand in the spec as `{ZWSP}`, `{SHY}`, `{SP}`, `{TAB}`, `{LF}`, `{NBSP}`, `{ESC}` and `{FEFF}`; the helper
  replaces these names only, so `{repo}` and `{a,b}` stay. In the corpus they are JSON escapes. No refused spelling is typed in a shell or put
  into a process argument: the hook gets it in JSON on standard input or in process, the server in a JSON-RPC message.
- **Spellings of the fixture.** `{short .sdd}` and `{short .git}` come from the short-name helper of `tests/guards/fixture.ts`; `{repo//}` and
  `{\\?\repo}` are built from `{repo}` as "Fixtures" says (Windows rows only); `{cased}` is made new for each row that names it.
- **Gate and archive fixtures.** C018-TC-030 to C018-TC-036 build their repositories in temporary folders outside the repository and run the
  built CLI there; "no file differs" compares a hash of every file and a listing of every entry before and after the run.

### Regression set
The pins of `30-impact/regression-set.md` that change, with their state at the final commit. The R4 groups that stay green are C018-TC-066 and
C018-TC-073 to C018-TC-079.

| Row | File (lines) | At the final commit | TC |
|---|---|---|---|
| R1-01 | `tests/guards/bash-corpus.test.ts` (103-129) | `ALLOWED_AT_B72A877` holds 186 IDs (`BG-360` and the ten `serena-launch` cases of E-111 leave), `ALLOWED_SHA256` is computed again over their 186 texts, title and comment say 186 | C018-TC-040 |
| R1-02 to R1-05 | `inRepository()`; `guardFixture()` of `tests/guards/forms.ts`; `tests/integration/cap11/TS-1125.test.ts` (13); `fixture.files` of `tests/guards/path-corpus.json` | each holds `src/` and `src/a.ts`; `guardFixture()` builds GF; the path-corpus SHA-256 changes in the four reports | C018-TC-016, C018-TC-066 |
| R1-06 | `tests/guards/corpus-format.test.ts` (50, 51) | both `serena-launch` rows expect `deny`; row 52 stays `deny`; the rows come from C018-TS-143 | C018-TC-043, C018-TC-069 |
| R1-07 | `tests/integration/cap02/permissions.test.ts` (144, 148) | the two `serena-launch` commands stand in the denied list | C018-TC-069 |
| R1-08 | `tests/guards/shell-forms.test.ts` (72-75, 83, 205-209, 225) | rows read from C018-TS-118 to C018-TS-120 and C018-TS-137 to C018-TS-139; `wanted.length` is 86 plus the rows of the new places of C018-TS-118 only (C018-DOD-006) | C018-TC-070 |
| R1-09 | `tests/guards/shell-reasons.test.ts` (175-196) | unchanged: it compares the list after "Allowed:" with the live list | C018-TC-068 |
| R1-10 | `tests/guards/serena.test.ts` (41, 44) | row 12 of "Refusal texts"; the new summary | C018-TC-068 |
| R1-11 | `tests/guards/install.test.ts` (59) | the new summary prefix | C018-TC-068 |
| R1-12 | `tests/integration/cli/guard-message.test.ts` (29, 30, 38) | the summary byte for byte, its new end and its ripwire and ast-grep part | C018-TC-068 |
| R1-13 | `tests/guards/writing-commands.test.ts` (39-61, 101-106, 135) | the override of the row `serena-launch`; a `serena-launch` case with `--cwd {repo}/../`; the new summary suffix | C018-TC-044, C018-TC-068, C018-TC-069 |
| R2-01, R2-02 | `tests/guards/shell-forms.test.ts`; `tests/integration/mcp/shell.test.ts` (285-310) | read the C018 scenarios of the table "Scenarios replaced" below | C018-TC-070 |
| R2-03, R2-04 | `tests/guards/corpus-format.test.ts`; `tests/guards/writing-commands.test.ts` | read C018-TS-143 and C018-TS-144 | C018-TC-043, C018-TC-044 |
| R2-05 | `tests/integration/cap03/hook-adapter.test.ts` (258-294) | unchanged; it reads scenarios of CHG-013 that stay | C018-TC-070 |
| R3-01 | `tests/integration/mcp/shell.test.ts` (343, 386) | `GUARD-BASH-001`; a reason that the test names is row 12 | C018-TC-068 |
| R3-02, R3-03 | `plugins/architect/targets/opencode.json`, three tables of `tests/fixtures/targets/`; `tests/integration/cap02/permissions.test.ts` (108, 389-396) | regenerated; the `edit` list of `C002-TC-208` with the deny rules; the eight needles stay and the new gap rows add | C018-TC-072 |
| R3-04 | `tests/replay/expect.ts` (109-121), `tests/unit/replay/expect.test.ts` (96-111) | rule 6 unchanged, its ten IDs expect `deny` | C018-TC-069 |
| R3-05 | `tests/replay/expect.ts`, `tests/replay/adapters/sdd-mcp-server.ts` | the rule for a case with a session folder ("Decisions of the plan") | C018-TC-071 |
| R3-06 | `plugins/architect/skills/sdd-conventions/SKILL.md` (13, 15-18); `tests/integration/cap01/wiring.test.ts` (202, 282, 304) | the sentence inside line 15; lines 13 and 16 to 18 unchanged | C018-TC-074 |
| R3-07 | `tests/integration/contracts/claude-behaviour.test.ts` (71-105) | each anchor once; the named failures unchanged | C018-TC-073 |
| R3-08 | `tests/guards/open-rows.ts` | empty, unless a defect enters a row of C018-TS-118 | C018-TC-070 |
| found here | `tests/integration/contracts/claude-behaviour.test.ts` (84-92) and `tests/guards/serena.test.ts` (62) | the plant of line 84 must fail the test whose title starts `C002-TS-528:`; that test stays in `serena.test.ts` with its title, and C018-TS-123 has a file of its own | C018-TC-023, C018-TC-073 |

### Scenarios replaced
The tests that read a replaced scenario (spec, Acceptance, "Scenarios replaced") and the TCs that replace them. The archived specs stay as they
are, so each reader is pointed at the C018 scenario in the task that changes its result.

| Replaced | Read today by | Replaced by | TC |
|---|---|---|---|
| `C002-TS-536` | no reader of its rows; a comment of `tests/guards/bash-corpus.test.ts` (58) names it for `link-out` | C018-TS-101, C018-TS-105, C018-TS-106 | C018-TC-001, C018-TC-005, C018-TC-006 |
| `C013-TS-112`, `C013-TS-113` | `tests/guards/shell-forms.test.ts` (72, 83, 205, 209) | C018-TS-118 to C018-TS-120 | C018-TC-018 to C018-TC-020 |
| `C002-TS-527`, `C002-TS-528` | `tests/guards/serena.test.ts` (55, 62), with rows of its own; both tests stay, as their commands keep their decisions | C018-TS-121 to C018-TS-123 | C018-TC-021 to C018-TC-023 |
| `C002-TS-537` (level eval) | not repeated; C018-TS-123 checks the same command line against the guard | C018-TS-123 | C018-TC-023 |
| `C013-TS-121` to `C013-TS-123` | `tests/guards/shell-forms.test.ts` (73-75, 208) | C018-TS-137 to C018-TS-139 | C018-TC-037 to C018-TC-039 |
| `C013-TS-124` | `tests/guards/bash-corpus.test.ts` (123) | C018-TS-140 | C018-TC-040 |
| `C013-TS-125`, `C013-TS-126` | `tests/integration/mcp/shell.test.ts` (287, 301) | C018-TS-141, C018-TS-142 | C018-TC-041, C018-TC-042 |
| `C002-TS-610` | `tests/guards/corpus-format.test.ts` (38-63) | C018-TS-143 | C018-TC-043 |
| `C002-TS-636` | `tests/guards/writing-commands.test.ts` (84) | C018-TS-144 | C018-TC-044 |
| last step of `C013-TS-117` | `tests/guards/shell-reasons.test.ts` (175-196), which keeps its comparison with the live list | last step of C018-TS-121 | C018-TC-021, C018-TC-068 |

### Measurements
- **C018-NFR-001** (C018-TC-063). Count (a): the corpus test lists each case with another decision or rule for the Claude Code hook; the field
  `differing` of the reports of the Copilot guard hook and the sdd MCP server is 0. Count (b): C018-TC-040 and the flips of
  `../10-spec/evidence/spec-evidence.md` §4, `BG-076` and `BG-441` not among them (C018-TC-016). Count (c): the count test prints the corpus IDs for
  each check that the metric names and fails on a check without a refused case.
- **C018-DOD-004** (C018-TC-064): at least 12 new path cases, 0 false allows for the Claude Code hook, the corpus decision in both replays.
- **Decision time** (C018-TC-067): p95 ≤ 300 ms with the new reads of the file system, the bench alone on REF-WIN.
- **Environment.** REF-WIN with Node.js 22, at least 2 GB free on C:, Developer Mode on or elevated, the temporary folder on a volume that
  makes 8.3 short names (`fsutil 8dot3name query`), Git for Windows. `npm run build` comes before every TC whose environment says `build`,
  `npm run package` before the server replays, and the pinned OpenCode 1.18.31 for the OpenCode replay (closing step 4).

## Risks
| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| C018-RISK-001 | The record of C018-T-001 contradicts the spec: NTFS opens a spelling as one of the six names that the comparison misses, or git or ast-grep starts a program where no requirement expects one. Concerns C018-T-001, C018-T-003, C018-COMP-001 | medium | medium | C018-T-001 opens a defect (letters C and D) and work goes on with the tasks it does not name; a change of "Names" reopens C018-T-003 after G2 and G3; every such defect is closed before C018-T-013. Trigger: a letter C or D. Owner: implementer, then conductor |
| C018-RISK-002 | Hotspots of the sdd CLI, `src/cli/commands.ts`, `src/gate/commit.ts` and `src/archive/plan.ts`: `C004-T-014`, `C004-T-015` and `C004-T-017` edit `src/cli/commands.ts` in the same tree, `C004-T-015` the function `gateApprove()`; CHG-010 rewrites `src/gate/commit.ts` later (`D-004`, `D-005`). Concerns C018-T-006, C018-COMP-005, C018-COMP-006 | medium | medium | C018-T-006 runs alone on these files after the CHG-004 task in progress has committed; its edit of `gateApprove()` is one argument; RB2 keeps the lines of CHG-004 on a revert. Trigger: uncommitted changes of CHG-004 in closing step 1. Owner: conductor |
| C018-RISK-003 | Hotspots `tests/guards/bash-corpus.json`, `tests/guards/path-corpus.json`, `tests/guards/bash-corpus.test.ts` and `tests/guards/writing-commands.test.ts`: two tasks edit them at once, or two cases get the same `BG-` number. Concerns C018-T-004, C018-T-005, C018-T-007, C018-T-008, C018-T-009, C018-T-010, C018-T-011, C018-COMP-009 | medium | medium | One task at a time (E-66); case IDs taken when a task starts, from `BG-794` on today; closing step 1. After a conflict build bundle and reports again, never merge their text. Owner: conductor |
| C018-RISK-004 | Hotspot `plugins/architect/scripts/sdd.mjs`: the build takes uncommitted source of another session into the bundle, or a conflict is merged by text. Concerns C018-T-003, C018-T-005, C018-T-006, C018-T-007, C018-T-008, C018-T-009, C018-T-010, C018-T-011, C018-COMP-009 | medium | high | Closing steps 1 and 7; C018-T-013 builds X in a clean checkout; RB1. Trigger: a foreign file in closing step 1. Owner: implementer |
| C018-RISK-005 | Hotspot `docs/releases/opencode/0.0.1/replay-opencode-permissions.json` and the three other reports: a replay without `--version 0.0.1` overwrites the released reports of 0.1.1, or a report omits a new case and the release check fails. Concerns C018-T-004, C018-T-005, C018-T-007, C018-T-008, C018-T-009, C018-T-010, C018-T-011 | medium | medium | Closing steps 4 and 5. Trigger: a path with `0.1.1` in closing step 5; restore it with git. Owner: implementer |
| C018-RISK-006 | Hotspots `src/hooks/guard-bash.ts` and `src/hooks/guard-path.ts`: a second `if (entry) {` or a moved anchor breaks `tests/integration/contracts/claude-behaviour.test.ts`; CHG-010 (`C010-T-031` to `C010-T-035`) and CHG-008 build on the code that this change rewrites. Concerns C018-T-005, C018-T-007, C018-T-008, C018-T-009, C018-T-010, C018-T-011, C018-COMP-002, C018-COMP-004 | medium | low | "Tests that bind the work"; each guard task runs that test before the long check; the four texts of CHG-010 that change are settled by its own revision (`D-002` to `D-005`). Owner: implementer |
| C018-RISK-007 | A stricter rule refuses a command that passes today and is not on the list of `evidence/spec-evidence.md` §4, `BG-076` or `BG-441` above all (count (b) of C018-NFR-001); hotspot `tests/guards/shell-forms.test.ts` loses a row. Concerns C018-T-004, C018-T-007, C018-T-008, C018-T-009, C018-T-010, C018-T-011, C018-COMP-002 | medium | high | C018-T-004 pins the 186 cases and the allowed spellings and gives every fixture `src` and `src/a.ts` first; each guard task runs the whole corpus test. Trigger: one of the 186 fails. Owner: implementer |
| C018-RISK-008 | Hotspot `tests/replay/expect.ts`: the rule for a case with a session folder lets the server replay pass a case that another rule should refuse there. Concerns C018-T-004, C018-T-007, C018-COMP-009 | low | medium | C018-T-004 decides each such case a second time with the session folder `{repo}` and `expands: false` and fails where the core refuses; C018-T-007 adds only commands that the core allows from `{repo}`. Trigger: that second decision refuses. Owner: implementer |
| C018-RISK-009 | Order with CHG-004 on shared texts and on its final commit: the sentence in hotspot `plugins/architect/skills/sdd-conventions/SKILL.md` lands after `C004-T-022` has started; `CHANGELOG.md` or `.sdd/_constitution/glossary.md` meet `C004-T-049` or `C004-T-052`; `SAFETY.md` meets `C010-T-035` later; a CHG-018 commit outside `.sdd/` and `docs/` after `C004-T-042` makes it and `C004-T-043` run again (`C004-RISK-024`); a host-package task of CHG-004 (`C004-T-019`, `C004-T-020`, `C004-T-023`, `C004-T-025`, `C004-T-026`, `C004-T-027`, `C004-T-029`) generates the packages while a CHG-018 task has uncommitted generator rules or skill text, or the reverse; uncommitted CHG-018 files go into the plugin copy of a paid session of CHG-004 (`C004-T-022`, `C004-T-030`, `C004-T-031` with its one run of `TS-715`, `C004-T-032` to `C004-T-039`, `C004-T-044` to `C004-T-047`) or block it, or a commit that changes the bundle or a host package (C018-T-005 to C018-T-011) lands inside a series of these sessions and changes the bundle that the series measures. Concerns C018-T-002, C018-T-005, C018-T-006, C018-T-007, C018-T-008, C018-T-009, C018-T-010, C018-T-011, C018-T-012, C018-T-013, C018-T-014 | medium | medium | C018-T-002 has no dependency and runs first, right after `C004-T-020` if that task is running; C018-T-012 and C018-T-013 land before `C004-T-042`; C018-T-014 never runs with `C004-T-052` or a paid session; no CHG-018 task beside a host-package task where the table says so; no CHG-018 task runs during a paid session, and commits that change the bundle or a host package fall between series; "Ordering with CHG-004 and CHG-010", "Paid sessions of CHG-004". Triggers: `C004-T-022` or `C004-T-042` set `in-progress` before these tasks are done; a host-package task of CHG-004 set `in-progress` while C018-T-002, C018-T-005, C018-T-007, C018-T-008 or C018-T-010 is in progress; a paid session of CHG-004 due while a CHG-018 task runs or its files are uncommitted; a commit that changes the bundle or a host package due between the first and the last session of one CHG-004 task. Owner: conductor |
| C018-RISK-010 | A push of any session publishes the description of the gaps before the fix is released (C018-DOD-012). Concerns C018-T-013, C018-T-014 | low | high | No push before 0.2.0, also not from another session; only P-01 pushes; C018-T-013 step 8 and "After the last task" of `handoff.md`. Trigger: `git log --remotes` prints a commit of CHG-018 before the release. Owner: conductor |
| C018-RISK-011 | The test machine lacks a host capability (Developer Mode or elevation for the file symbolic link `HEAD`, 8.3 short names on the temporary volume, a folder that the test can make unreadable), so rows are skipped and C018-DOD-001 fails. Concerns C018-T-005, C018-T-006, C018-T-013 | medium | medium | The tests report a skipped row with scenario, row and cause; C018-T-013 checks the machine before its run. Trigger: a skipped row in a task run. Owner: implementer |
| C018-RISK-012 | The new reads of the file system (the walk, `findWorkspace()` once per start, tests of existence) raise the decision time of a hook above p95 300 ms. Concerns C018-T-003, C018-T-007, C018-T-008, C018-T-013, C018-COMP-001, C018-COMP-002 | low | medium | C018-T-007 and C018-T-008 run the bench after their build and note p95; C018-T-013 records it. Trigger: p95 above 250 ms in an early run. Owner: implementer |
| C018-RISK-013 | Hotspots `scripts/generate/emit/opencode-permissions.ts`, `plugins/architect/targets/opencode.json` and `tests/integration/cap02/permissions.test.ts`: an `edit` pattern does not match as the pinned OpenCode 1.18.31 matches, or the four tables drift from `bashRules()` and `editRules()`; CHG-004 regenerates the packages (`C004-T-019`, `C004-T-020`, `C004-T-023`, `C004-T-025`, `C004-T-026`, `C004-T-027`, `C004-T-029`) and CHG-010 adds rules later (`C010-T-032`, `C010-T-033`). Concerns C018-T-005, C018-T-007, C018-T-008, C018-T-010, C018-COMP-008 | medium | medium | C018-T-005 fixes each pattern against `globMatch()` and the OpenCode replay; the four tables are regenerated in the same commit; no run beside those CHG-004 tasks. Trigger: ERR-GEN-004 or a differing decision that no row of `GLOB_GAPS` names. Owner: implementer |
