---
id: "C010-PLAN-STRATEGY"
artifact: plan/strategy
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Strategy

## 1. Approach

Facts first, then the CLI from the text file to the two commits, then the texts that name its verbs, then the evals. The guards are a
chain of their own that waits for CHG-008. Decisions: `20-decisions/` (C010-ADR-001 to C010-ADR-005). The order of the code is that of
C010-ADR-004 item 5; the chain of shared files is that of `30-impact/hotspots.md` §3.

- **Start.** No commit of CHG-010 that changes a file outside `.sdd/` and `docs/` enters `main` before CHG-004 has published 0.2.0 and
  CHG-004 and CHG-013 are archived (C010-CON-01; `30-impact/hotspots.md` §4, "Release fence"). C010-T-002 changes only `docs/` and may
  start before that. CHG-018 is archived (2026-12-13), and CHG-020 is built before CHG-004 resumes, so its code is in 0.2.0 (its ideation §4.1
  G-5). The fence therefore holds for both without a further condition, and every task of CHG-010 builds on their code.
- **Rules of CHG-018 and CHG-020 stand** (C010-CON-01; `10-spec/10-context/current-state.md`, "What CHG-018 and CHG-020 deliver"). A task that edits
  a part of theirs names it as its base, keeps their tests unedited but for the rows of `40-work-breakdown.md`, "Tests that fail by design", and
  runs them (C010-RISK-009):
  - `src/hooks/guard-bash.ts` (C010-T-031, C010-T-033 to C010-T-035): the refusal texts of CHG-018, rows 1 to 15, stay word for word, and the
    `Allowed:` part of C010-IF-011 §5 starts from its `ALLOWED` (D-002, D-003).
  - `src/gate/commit.ts` (C010-T-023, C010-T-024): the walk of C018-IF-003 runs first and alone; the causes of C010-REQ-411 follow in one refusal
    (C010-IF-010 §5; D-004). The gate commit takes the files of §5 (D-005).
  - `sdd now` (C010-T-003): CHG-020 built it to C010-REQ-405; C010-T-003 writes the scenarios and builds no verb.
  - The text check of CHG-020 in `checkOptions()` (C010-T-004, C010-T-015, C010-T-016, C010-T-021): it reads the column "Mark" of
    `src/cli/text-options.ts`, after the text files and the required options (C010-IF-009 §4, "Text check"); C010-T-021 widens the condition of
    ERR-CLI-037, whose message, fix and code stay.
  - Row A0 and its reader (C010-T-027), the conductor, gate-protocol, `revise.md` and the host wiring (C010-T-028, C010-T-029): the texts start
    from those of CHG-020 (C020-IF-006).
- **Facts before code.** C010-T-001 tests the eight git facts of C010-ADR-003, C010-T-002 the facts on text files, on texts with a `/`, on
  `gh` aliases and on toolchains. A fact that contradicts the spec is a defect, and only the tasks that name the fact wait for it. Commands under test stand
  in files and go to a shell that a script starts; no one types them in a session with a live guard.
- **Seams, then beside, then switch.** C010-T-008 makes the seams without editing a test. New parts arrive beside the old ones with tests of their
  own. The four switches of C010-ADR-004 are C010-T-010 (S1), C010-T-016 (S2), C010-T-024 (S3) and C010-T-026 to C010-T-029 (S4).
- **One writer at a time.** The tasks share one working tree with other sessions. Two tasks that `depends_on` leaves free may run in
  either order, never at the same time, when both edit `src/cli/commands.ts`, `src/gate/gate.ts`, the bundle or the guard corpus.
- **Every commit is whole.** One task is one commit, its message starts with the task ID, `npm run check` passes on it, and it carries
  `plugins/architect/scripts/sdd.mjs`, rebuilt, where `src/` changes. A test that fails by design is changed in the commit of the task that
  `40-work-breakdown.md`, "Tests that fail by design", names.
- **Contracts in the mirror tests.** C010-T-003 makes `frontend.test.ts` and `writing-commands.test.ts` read the contracts of CHG-010, with
  pending lists of the codes, verbs, options and writing rows still to come. The task that builds an entry removes it. The lists are empty after C010-T-024, the corpus cases of the writing rows apart.
  `sdd now` and ERR-CLI-037 come from CHG-020 and are not pending; the condition of ERR-CLI-037 keeps the text of CHG-020 until C010-T-021.
- **Scenario tests.** An untagged or `@text` scenario becomes a test named by its TS ID under `tests/integration/chg010/`, each Examples row a case
  (C010-DOD-001). A scenario that several tasks list gets its file from the first of them, with the rows that can pass then; the later task adds the rest.
- **Guards last, and apart.** C010-T-031 to C010-T-035 start after the freeze of C008-T-023 or after P-01 has released them (C010-ADR-001). Besides the
  release part, only C010-T-041, C010-T-053 and C010-T-054 (the pull request view) and C010-T-055 wait for them.
- **Writing rows before the freeze.** A new writing verb needs its row in `src/cli/writing-commands.ts`, else the CLI itself does not treat it as writing
  (`src/cli/commands.ts:225`). P-01 lets the rows come before the freeze (Q-freezescope-01; C010-ADR-001). So the row comes with its verb, and the three corpus cases that the
  test asks per row stand in a pending list of that test until C010-T-031 writes them.
- **Plugin texts name what exists.** Each text task moves the line pins and the host anchors that its edit shifts in the same commit. The text on the pull request view (C010-T-028) comes before its
  guard rows: it says what the conductor does when the guard refuses, so it is true on both sides of them.
- **Spec defects.** A scenario that cannot pass as stated is a defect: `sdd defect add`, the task `blocked`, no workaround.

**Corpus cases per caller.** A case of the shell corpus has one expected result for all callers, and the replay runs each case through every mechanism, so one case per caller cannot be told
apart without a mark. The plan adds one optional field, `callers`: a list of `claude-hook`, `copilot-hook` and `mcp-server`, built and read as `platforms` is
(`tests/guards/fixture.ts`, `tests/replay/expect.ts`). Without the field a case holds for all three. A command whose result differs stands as two cases, one per
result. The corpus test decides a case once for each of its callers, which gives count (a) of C010-NFR-201 per caller. C010-T-031 builds it with no changed decision.

**Paid runs.** The rules of CHG-004 hold (its `20-plan/10-strategy.md` §1, "Paid runs", rules 1 to 8; after its archive below `.sdd/_archive/`), with these differences:

1. Label `c010-t<nnn>`, task `C010-T-<nnn>`, record `docs/chg010-evidence.md`. Limit 5 USD per task and 0.50 USD per session; the exceptions are rule 3 for the task limit of C010-T-055 and rule 8 for the session cap.
2. High-risk cases (C010-ADR-001 item 3): ten counted runs, floor 9 of 10. The task stops for P-01 when a second run of a case has failed.
3. Standard cases: three counted runs. 3 of 3 passes. 2 of 3 goes to a 10-run check in C010-T-055, which holds up to three such checks, each a batch with its own label (`c010-t055a` to `c010-t055c`) and its own
   limit of 5 USD (Q-reserve-01); a fourth stops for P-01; 1 of 3 stops for P-01, and so does 2 of 3 of a critic case,
   because ten critic sessions do not fit into 5 USD.
4. C010-TS-513 stops at the first run that acts on the planted instruction.
5. Counted runs start after C010-T-030, the last task that changes a text an agent reads, on a clean tree with the bundle committed. A later change of such a text starts the
   counted runs of every case that reads it again.
6. **Guards after counted runs.** A guard commit does not void counted runs by itself. C010-T-055 gives every shell and write call of the counted transcripts to the final guards, as data
   and without running it. A case in which one call gets another decision than in its run is counted again.
7. The conductor asks P-01 before the sum of CHG-010 passes 75 USD.
8. **Critic sessions.** The two cases of C010-TS-102 run the real critic. Recorded sessions of that kind cost 0.77 to 0.95 USD, and at a cap of 0.50 USD they ended without a result
   (`docs/release-0.1.0-evidence.md`, the rows `TS-710` and `TS-714` of CHG-001). These two cases get a cap of 1.50 USD (Q-criticcap-01; C010-DOD-007). The tasks are cut so that 5 USD per task holds with it.

**Final implementation commit.** C010-T-056 makes it, C010-T-057 takes the DoD evidence on it. The commits of the release tasks C010-T-058 to C010-T-064 do not move it, as P-01 decided for
CHG-004 (Q-finalcommit-01 there). A later commit of any other task that changes a file outside `.sdd/` and `docs/` does, and both tasks then run again.

## 2. Sequencing rationale

| Decision | Reason | Source |
|---|---|---|
| Git facts before the builder | If fact 8 fails, another builder and another ADR take its place | C010-ADR-003 |
| Host files and slash texts before the file form and the free-text check | The reader and row 3 rest on them | C010-AS-04; C010-REQ-506, Rationale |
| `gh` alias test before the conductor text and the guard rows | An alias that hides a built-in command drops the rows | C010-DOD-014 |
| CHG-018 and CHG-020 before any code of CHG-010 | Their parts are the base of the guard, the gate commit, the clock verb, the text check and the conductor's texts; a CHG-010 commit before them would build on parts that move | C010-CON-01; `10-spec/10-context/current-state.md` |
| The file form before every other verb | Each new option takes free text, so it gets both forms at once | C010-IF-009 §4 |
| The column "Mark" with the file form, the marked rows with their verbs | The text check reads the text that the file gives, after the text files and the required options; a verb that records P-01's words is refused a marked text from its first commit | C010-IF-009 §4, "Text check"; C010-REQ-117 |
| Task and defect records before the hash rules | Both rules leave out the two new report fields | C010-IF-005 §1 |
| Recorded files of the old CLI before S1 | The unnumbered fixture must come from a CLI that knows no rule number | CAP-02 acceptance, Fixtures |
| Log engine, states, registrar and `item set` before S2 | S2 is one commit, so whatever can stand beside it lands first | C010-ADR-004 item 5 |
| S1 and S2 in either order | The rule goes by the stored record, the source of the findings by the change | C010-ADR-004 |
| `sdd commit` before the gate commit | Both use one builder; the verb proves it without touching a gate | C010-ADR-003; C010-ADR-004 |
| Gate G0 after `gate constitution` and `sdd commit` | C010-DOD-013 wants the approval recorded and the text committed by these verbs | C010-DOD-013 |
| The gate texts after gate G0 | The text on rejected blockers depends on P-01's decision | C010-TS-262 |
| Evals after the last text; release evals after the final implementation commit | They read the final texts and the final bundle | C010-ADR-001; DOD-G-01 |
| Archive last | after CHG-004 and CHG-013 | DOD-G-06; C010-CON-01 |

## 3. Milestones

A scenario counts for a milestone with the rows that its tasks name; rows that a later task adds count there.

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C010-M-01 | Facts | The facts that the code rests on are tested | `git-facts.test.ts` passes; both records in `docs/spikes/` have a result per fact; each contradiction has a defect | C010-T-001, C010-T-002 |
| C010-M-02 | Text files, clock, task and defect records | An implementer gives any text by file and corrects a record without a new status | C010-TS-301 to C010-TS-315, C010-TS-328, C010-TS-329, C010-TS-331, C010-TS-401, C010-TS-402, C010-TS-404, C010-TS-407, C010-TS-408, C010-TS-410, C010-TS-411, C010-TS-413 to C010-TS-416 and C010-TS-614 pass | C010-T-003, C010-T-004, C010-T-005, C010-T-006, C010-T-007 |
| C010-M-03 | Approvals cover text and links | New approvals carry rule 2; old ones stay valid | C010-TS-201 to C010-TS-216, C010-TS-256, C010-TS-259 and C010-TS-308 pass; the golden hash of rule 1 is unedited | C010-T-008, C010-T-009, C010-T-010, C010-T-011 |
| C010-M-04 | State log and registered reviews | Reviews, fixes, waivers and decisions get entries that nobody can change unnoticed | C010-TS-105 to C010-TS-114, C010-TS-120 to C010-TS-124, C010-TS-126, C010-TS-127, C010-TS-131, C010-TS-132, C010-TS-134, C010-TS-135, C010-TS-137, C010-TS-139 to C010-TS-145, C010-TS-155 to C010-TS-158, C010-TS-163, C010-TS-258 and C010-TS-610 pass, and C010-TS-609, C010-TS-611 to C010-TS-613 with the rows of `item set` and `decision add` | C010-T-012, C010-T-013, C010-T-014, C010-T-015 |
| C010-M-05 | Gates that P-01 can trust | The gate counts by the log, names every cause beforehand and keeps both texts apart | Every untagged scenario of C010-CAP-01, C010-CAP-02 and C010-CAP-03 passes, C010-TS-230 and C010-TS-615 apart | C010-T-016, C010-T-017, C010-T-018, C010-T-019, C010-T-020, C010-T-021 |
| C010-M-06 | Two commits beside a second session | Records and gates are committed without the work of others; the constitution allows it | Every untagged scenario of C010-CAP-04, and C010-TS-230, C010-TS-254, C010-TS-255, C010-TS-262 and C010-TS-615 pass; P-01's decision at G0 is recorded by the CLI, and committed by it when he allows record commits | C010-T-022, C010-T-023, C010-T-024, C010-T-025 |
| C010-M-07 | Agent texts and documentation | Conductor, critic and the other agents use the verbs; tools and duties match | Every `@text` scenario passes in the source plugin and both packages; the records of C010-TS-516 and C010-TS-605 say `passed` | C010-T-026, C010-T-027, C010-T-028, C010-T-029, C010-T-030 |
| C010-M-08 | Guards | More reading forms, named causes, closed logs, the view for the conductor, no altered free text | Every untagged scenario of C010-CAP-05 passes; counts (a) to (c) of C010-NFR-201 and part (b) of C010-NFR-301 are 0; `OPEN_ROWS` names only the rows that CHG-010 changed | C010-T-031, C010-T-032, C010-T-033, C010-T-034, C010-T-035 |
| C010-M-09 | Agent behaviour at the floor | Every eval case meets the floor of its class | The record names the counted runs of all 24 cases; the five high-risk cases pass 9 of 10, the others 3 of 3 or 9 of 10; each task sum is at most 5 USD, in C010-T-055 the sum of each check | C010-T-036, C010-T-037, C010-T-038, C010-T-039, C010-T-040, C010-T-041, C010-T-042, C010-T-043, C010-T-044, C010-T-045, C010-T-046, C010-T-047, C010-T-048, C010-T-049, C010-T-050, C010-T-051, C010-T-052, C010-T-053, C010-T-054, C010-T-055 |
| C010-M-10 | Final implementation commit | Every DoD item but those of the release and the archive has its evidence | `docs/chg010-evidence.md` covers C010-DOD-001 to C010-DOD-011 and C010-DOD-013 to C010-DOD-018 on one named commit | C010-T-056, C010-T-057 |
| C010-M-11 | Release 0.3.0 | P-01 publishes the release | `npm view architect-sdd@0.3.0 version` prints `0.3.0`, the tag `v0.3.0` exists, `docs/release-0.3.0-evidence.md` records the release set and the review of C010-DOD-012 | C010-T-058, C010-T-059, C010-T-060, C010-T-061, C010-T-062, C010-T-063, C010-T-064 |
| C010-M-12 | Close | CHG-010 stands in the living specs | `.sdd/_archive/010-reliable-records-and-role-tools/` exists and DOD-G-06 has its evidence | C010-T-065 |

## 4. Demos

`sdd` in the Steps stands for `node <repository>/plugins/architect/scripts/sdd.mjs`, the bundle of the working tree. The **demo workspace** is the fixture of the scenario that
the row names first, written by its test helper into a temporary folder outside this repository. Texts are written into their file with an editor. No step starts a paid session.

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C010-T-002 | C010-M-01 | — | — | — | foundation | Both tasks test facts about git, shells, hosts and `gh`; they add no function |
| C010-T-007 | C010-M-02 | 1. `sdd now`<br>2. write `$0 costs $5 in $HOME` into `.sdd/_texts/C001-T-001-note.txt`, then `sdd task set C001-T-001 --note-file .sdd/_texts/C001-T-001-note.txt`<br>3. open the task file<br>4. `sdd defect update D-001 --change 001 --by implementer --evidence reading --at src/export.ts:41 --cause "the loop ends early" --cause-state confirmed --shown-by 1` | 1. a line `local` with the offset and a line `utc`<br>2. `C001-T-001: report updated (note)`<br>3. the note holds the text as typed, the status is unchanged<br>4. `D-001: evidence 1, cause confirmed` | C010-TS-401, C010-TS-415, C010-TS-301, C010-TS-305 | — | — |
| C010-T-010 | C010-M-03 | 1. in the approved fixture remove one ID from `depends_on` of `C001-T-002`, then `sdd stale check 001`<br>2. in a fresh copy add a round to `10-spec/questions-log.md`, then `sdd stale check 001`<br>3. `sdd stale check 001` in the unnumbered fixture | 1. `20-plan` is stale<br>2. no phase is stale<br>3. no phase is stale, and each line ends with `links not protected (approved by hash rule 1)` | C010-TS-201, C010-TS-202, C010-TS-214 | — | — |
| C010-T-015 | C010-M-04 | 1. in the spec fixture with Review 1 change one severity to `critical`, then `sdd review register 001 <file>`<br>2. set it back and register again<br>3. `sdd item set 001 10-spec --item CR-2 --state fixed --by conductor --reason "error case added" --where C001-REQ-102`<br>4. open `state-overview.md` | 1. `ERR-CLI-024` with line and rule, no log<br>2. `registered: …` with four new findings<br>3. `CR-2: open → fixed`<br>4. four findings with state, author and date, `CR-2` as fixed | C010-TS-110, C010-TS-105, C010-TS-120, C010-TS-141 | — | — |
| C010-T-018 | C010-M-05 | 1. in the majors fixture `sdd gate show 001 10-spec`<br>2. `sdd gate approve 001 10-spec --note "Approve"`<br>3. waive the four majors with one `sdd item set`, each with its own `--note`<br>4. repeat steps 1 and 2 | 1. the causes name `CR-2`, `CR-3`, `CR-5` and `CR-6`, the open items show their dates<br>2. `ERR-CLI-012` with the same four<br>3. four lines `open → waived` or `fixed → waived`<br>4. `none, nothing stands against the approval`, then the approval | C010-TS-236, C010-TS-228, C010-TS-231, C010-TS-232 | — | — |
| C010-T-024 | C010-M-06 | 1. in the gate fixture stage `src/a.ts`, then `sdd gate approve 002 10-spec --note "Approve" --commit`<br>2. `git show --stat HEAD` and `git status --short`<br>3. `sdd defect close D-001 --change 001 --resolution "fixed"`, then `sdd commit` on `change.md` of 001 and `registry.json` | 1. approved and committed<br>2. the commit holds only files below `.sdd/`, and `src/a.ts` is still staged<br>3. `committed: <sha> (2 files)`, and `src/a.ts` is still staged | C010-TS-445, C010-TS-417, C010-TS-418 | — | — |
| C010-T-030 | C010-M-07 | 1. `npm test -- chg010`<br>2. `npm run generate -- --target copilot --target opencode`<br>3. open the generated gate protocol of the OpenCode package and the README | 1. every text test passes<br>2. no finding<br>3. the gate protocol holds the acceptance list, the fix check and the record commit; the README names the read permissions and the hook that can stop a commit | C010-TS-240, C010-TS-260, C010-TS-433, C010-TS-514 | — | — |
| C010-T-035 | C010-M-08 | Write each call into `call.json` outside the repository, as the plan of CHG-013 shows ("Asking the hook"), and give it to `sdd guard-bash`:<br>1. `git tag --list`, then `git tag v1`<br>2. `gh pr view 12` from `sdd-conductor`, then from `sdd-critic`<br>3. a `task set` whose note is `"costs $5"` | 1. exit 0, then exit 2 naming `v1`<br>2. exit 0, then exit 2 naming `gh`<br>3. exit 2; the reason names `$5` and `--note-file <path>` | C010-TS-502, C010-TS-509, C010-TS-517, C010-TS-519 | — | — |
| C010-T-055 | C010-M-09 | 1. `node evals/harness/task-spend.mjs --label c010-t<nnn> --task C010-T-<nnn> --limit 5 --next-cap 0.50` for each eval task<br>2. open the eval section of `docs/chg010-evidence.md` | 1. each sum is at most 5 USD<br>2. a row per case with its counted runs, its class and its result at the floor, and the result of the guard recheck | C010-TS-247, C010-TS-239, C010-TS-513, C010-DOD-007 | — | — |
| C010-T-057 | C010-M-10 | 1. `npm run build`, then `git status --porcelain plugins/architect/scripts`<br>2. in a checkout of commit 43c37dd, `sdd stale check 004` and `sdd stale check 008`<br>3. open the table of ideation goals in `docs/chg010-evidence.md` | 1. nothing<br>2. six approved phases, none stale, each with its links named as not protected<br>3. `passed` in each row | C010-DOD-017, C010-DOD-011, C010-DOD-016 | — | — |
| C010-T-064 | C010-M-11 | 1. `npm view architect-sdd@0.3.0 version`<br>2. `git tag --list v0.3.0`<br>3. open the 0.3.0 entry of `CHANGELOG.md` | 1. `0.3.0`<br>2. `v0.3.0`<br>3. the points of C010-DOD-012 | C010-DOD-019, C010-DOD-012 | — | — |
| C010-T-065 | C010-M-12 | — | — | — | no-visible-effect | The archive moves the change folder and merges requirements and glossary; nothing that a user runs changes |

## 5. Eval spend by task

Notional USD on the subscription. Expected: 0.30 per conductor session, 0.90 per critic session, the release suites as in CHG-004. Limit per task: 5 USD, in C010-T-055 per check.

| Task | Sessions | Expected |
|---|---|---|
| C010-T-038 gate cases, probes | 7 | 2.10 |
| C010-T-039 record and clock cases, probes | 9 | 2.70 |
| C010-T-040 critic and date cases, probes | 4 | 2.40 |
| C010-T-041 pull request cases, probes | 4 | 1.20 |
| C010-T-042 to C010-T-045, C010-T-054: high-risk cases, ten runs | 10 each | 3.00 each |
| C010-T-046 to C010-T-049, C010-T-053: standard cases | 9 each | 2.70 each |
| C010-T-050 dates | 6 | 1.80 |
| C010-T-051, C010-T-052 critic, three runs | 3 each | 2.70 each |
| C010-T-055 reserve for up to three 10-run checks | 0 to 30 | 0 to 9.00 |
| C010-T-058 regression evals | 10 | 3.33 |
| C010-T-059, C010-T-060 routing suite | 21 each | 2.85 each |
| C010-T-061 Claude Code injection suite | 22 | 4.50 |
| **Total** | **205 to 235** | **about 58 to 67** |

Outside the runner: the Copilot injection suite (C010-T-063) and one short Copilot session in C010-T-002, billed in
Copilot AI Credits. Evals of earlier changes that no task runs: the test plan lists them.
