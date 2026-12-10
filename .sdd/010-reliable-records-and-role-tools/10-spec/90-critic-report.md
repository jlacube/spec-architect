---
artifact: critic-report
change: CHG-010
phase: 10-spec
reviewed_ids: all
---
# Critic report — CHG-010 10-spec

First critique, re-review 1 and re-review 2, all 2026-12-10. The first critique covered the whole specification; the sets of the re-reviews stand in
the sections "Re-review 1" and "Re-review 2". `sdd lint 010 --phase 10-spec` reports 0 errors, 0 warnings, 0 info after both fix rounds.

**Paths.** A path without a root is below `.sdd/010-reliable-records-and-role-tools/10-spec/`. `CAP-01/` to `CAP-06/` stand for the folders of
`20-capabilities/`, `IF/` for `50-interfaces/`. `C4/` is `.sdd/004-cost-and-token-efficiency/10-spec/`.

## Limitations
- Nothing was run but the lint, the status and the gate summary. Statements on today's code were read in `src/` (working tree).
- The evidence of CR-1 to CR-21 quotes the text of the first critique, that of CR-22 to CR-25 the text of re-review 1; their lines have moved since.
- The specification is not in git yet, so no diff was possible: what changed was taken from the briefs and from the quotes of the findings.
- Statements on git itself rest on general knowledge and were neither run nor looked up here: that `git checkout <commit> -- <file>` also writes
  the index (CR-8) and that `git add -- <folder>` also records removed files (CR-23). The plan should test both.
- The uncommitted files of the CHG-004 session were ignored.

## Summary
Open findings after re-review 2. CR-1 to CR-25 are resolved; CR-26 and CR-27 are new.

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 1 |

## Re-review 2

**Set.** CR-22 to CR-25 with their Refs; C010-REQ-101, C010-REQ-106, C010-REQ-110, C010-REQ-208, C010-REQ-210, C010-REQ-211, C010-REQ-214, C010-REQ-217,
C010-REQ-218, C010-REQ-306, C010-REQ-407, C010-REQ-409 and C010-REQ-410 with their criteria and stories; C010-TS-101, C010-TS-133, C010-TS-165, C010-TS-166,
C010-TS-221, C010-TS-240, C010-TS-248, C010-TS-256, C010-TS-260, C010-TS-261, C010-TS-266, C010-TS-269, C010-TS-332, C010-TS-409, C010-TS-429, C010-TS-438,
C010-TS-448, C010-TS-450 and C010-TS-451; C010-IF-001 to C010-IF-006, C010-IF-008, C010-IF-010 and C010-IF-012; the error catalogue, `40-domain/`,
`60-architecture/architecture.md` §8 and §9, `10-context/current-state.md`, C010-NFR-202. They were read against C004-REQ-301 to C004-REQ-311, C004-REQ-501,
C004-REQ-502 and C004-IF-005, and against `src/gate/gate.ts` and `tests/integration/gate/record.test.ts`.

**Result.** The four fixes hold. They brought no blocker. The fix of CR-24 brought one major (CR-26): a rejection in P-01's own words now falls under "no
decision". Three smaller gaps stand in one minor (CR-27). Neither needs a new requirement, so the count stays at 65.

**What stays open for G2.** This was the last re-review (C004-REQ-202).
1. CR-26 needs one table row and one scenario row. Fixed before the gate, it is "fixed, not re-checked"; left open, P-01 accepts it at G2 by name.
2. CR-27 can be fixed with it or go into the plan.
3. P-01 should still hear three points that are no findings: the narrower readings 1 and 2 of the table in "Re-review 1", and that `git -C`, a part of
   ideation §5, is not built.

## Re-review 1

**Set.** CR-1 to CR-21 with their Refs; the new C010-REQ-116, C010-REQ-217, C010-REQ-218, C010-REQ-219, C010-REQ-309, C010-REQ-310 and C010-REQ-411;
the changed C010-REQ-101, C010-REQ-103, C010-REQ-104, C010-REQ-106 to C010-REQ-111, C010-REQ-114, C010-REQ-203, C010-REQ-205, C010-REQ-207, C010-REQ-208,
C010-REQ-210, C010-REQ-211, C010-REQ-214, C010-REQ-216, C010-REQ-301, C010-REQ-302, C010-REQ-306, C010-REQ-406 to C010-REQ-410, C010-REQ-501 and
C010-REQ-507; their criteria, scenarios and stories; C010-IF-001 to C010-IF-006 and C010-IF-008 to C010-IF-012; `40-domain/`, `60-architecture/`,
`70-dod.md`, `10-context/`. They were read against C004-REQ-201 to C004-REQ-206, C004-REQ-301 to C004-REQ-312, C004-REQ-501, C004-REQ-502, C004-IF-001,
C004-IF-004 and C004-IF-005.

**Result.** The fixes hold. The fix round brought no blocker, three majors (CR-22, CR-23, CR-24) and a group of minors (CR-25). Each can be fixed in a contract
or in the wording of a requirement; none needs a new requirement. That matters, because the count of 65 was checked and stands exactly at the limit.

**Readings of the author**

| Reading | Judgement |
|---|---|
| 1. In an old-report change, blockers of earlier approved phases are named and do not refuse | Holds. There the critic is sent to an approved phase only after `change revise`, so a late blocker meets a phase that is no longer approved, and check 2 refuses. A refusal would also ask again for waivers that ended with the approval they were given for, against C010-CON-05. It narrows the general words of Q-laterblocker-01, so P-01 should hear it at G2 |
| 2. No fix check at the gate of a correction | Holds. P-01's exception was to the limit of C004-REQ-202, not to C004-REQ-306. Revise is the way out: as a switch it brings the critic back. That way out was closed (CR-22) and is open since the second fix round. It narrows Q-notticked-01, so P-01 should hear it at G2 |
| 3. `gate approve` takes every status, only Revise and Stop need `in-review` | Holds for the approval: C004-REQ-309 approves phases that are in revision or stale. For Revise and Stop the rule was too narrow (CR-22) and now counts an open correction too. What remains is that a repeated approval of an approved phase can carry a waiver without a logged question; it leaves a Gate log row, and the author is a claim anyway (C010-NG-07) |

**Also to be said at G2.** `git -C`, a part of ideation §5 (item 7), is not built (`10-context/scope.md:35`).

## Findings

### CR-1 — `git -C` can enter a foreign repository that holds no `.git`, and the contract lets it pass
- **Severity:** blocker
- **Refs:** C010-REQ-501, C010-IF-011, C010-NFR-201, C010-TS-501
- **Evidence:** The requirement: "belongs to the same git repository. git reads the configuration of the repository it enters, and that can start a program" — `CAP-05/requirements.md:27`. The contract's test for it: "have the repository root as its nearest folder upward, itself included, that holds `.git`." — `IF/hooks-contract-delta.md:24`. A bare repository (a folder with `HEAD`, `objects`, `refs` and `config`) holds no `.git`, so its nearest folder with `.git` is the root of the product repository, and the contract allows `git -C <that folder> status`. The specification knows this kind of folder, but closes it by its place only: "have no path segment `.sdd` below that root" — `IF/hooks-contract-delta.md:23`, tested with `git -C .sdd/tools status` — `CAP-05/acceptance.md:45`. No case has such a folder elsewhere in the repository.
- **Why it matters:** A cloned repository can carry such a folder as ordinary files. Its `config` can name a program that git starts (for example for the file system monitor). One read-only command of any Architect agent with a shell would then run code that the repository's author chose. Today the form is refused, so CHG-010 opens the hole, and the corpus would pass with it. The limit is 0 wrong allows.
- **Suggested fix:** Let the guard look at every folder from the target up to the root and refuse when one of them is a git directory by its content, or admit `-C` only for the repository root. Add refused cases outside `.sdd/`: the folder itself and a folder below it.
- **Status:** resolved — `git -C` stays refused in every form (C010-REQ-501 Rationale, C010-IF-011 §1 shape 1); C010-TS-501 has the bare repository and a folder below it

### CR-2 — The new duty to log P-01's answers cancels approvals given before the update
- **Severity:** blocker
- **Refs:** C010-REQ-108, C010-REQ-110, C010-IF-003, C010-GOAL-03, C010-CON-05, C010-TS-208
- **Evidence:** The conductor must record each waiver and decision that P-01 gives between gates, and "P-01's answer goes into the questions log first, also when he gave it outside a question round" — `CAP-01/requirements.md:83`. The CLI accepts a source only from there: "The question has a heading `### <Q-id>` in a `questions-log.md` of a phase folder of the same change" — `IF/state-log.md:90`. Under the rule of an old approval that edit ends the approval: "a question with its answer added to "10-spec/questions-log.md"" gives "stale" — `CAP-02/acceptance.md:153`. The goal: "the 6 approved phases of CHG-004 and CHG-008 stay approved after the update" — `../00-ideation/ideation.md:57`. Today's text avoids the trap for the time before the next phase starts ("never to the approved phase's log (its approval hash covers it)") and says for the time after: "No rule applies after G3 or" a Stop — `plugins/architect/skills/interview-protocol/SKILL.md:92`, `:98`.
- **Why it matters:** A change in implementation has all its phases approved, so every log that the CLI accepts lies in an approved phase. The first waiver or decision that P-01 gives in CHG-004, in CHG-008 or in any user's open change makes a phase stale and brings the gate back to him. C010-TS-209 and C010-DOD-011 do not show it, because they run the stale check right after the update. The text of an old report has the same effect: "In an old-report change the state of a finding stays in the old report" — `CAP-01/requirements.md:83`.
- **Suggested fix:** Give answers that fall in no open phase a log outside the phase folders, for example one at the change root (it fits C010-CON-14), accept it as a source, and say which log the conductor uses in which state. Add a scenario: all three phases approved without a rule number, a waiver and a decision recorded, then no stale phase.
- **Status:** resolved — change questions log at the change root (C010-REQ-108 with its table, C010-IF-003 §1 and §5); nothing is written into the old report of an approved phase (C010-IF-004 §7); C010-TS-162 shows both cases

### CR-3 — When P-01 does not tick a major, nothing is defined, and one branch has no exit
- **Severity:** blocker
- **Refs:** C010-REQ-211, C010-REQ-207, C010-REQ-210, C004-REQ-202, C010-DEC-004
- **Evidence:** "A major that he does not tick keeps its state and holds the gate back (C010-REQ-207)." — `CAP-02/requirements.md:113`; the flow ends there: "no gate question, the cause stays" — `60-architecture/architecture.md:476`. After two re-reviews "THE conductor SHALL NOT dispatch a further re-review of that phase" — `C4/20-capabilities/CAP-02-quality/requirements.md:25`, and CHG-010 keeps that rule: "the number of re-reviews (C004-REQ-202 stays as it is)" — `CAP-02/stories.md:66`.
- **Why it matters:** Not ticking is an ordinary answer at each gate with majors. Three consequences are open:
  1. **Fixed majors.** P-01 refuses to accept a fix that nobody re-checked. Only the critic can set `resolved`, and the critic may not be sent again. The same list comes back until he accepts or rejects. Here Q-majors-01 and Q-fixedmajors-01 work against Q-cap-01 of CHG-004.
  2. **Open majors.** A new fix only turns "open" into "fixed, not re-checked", so past the second re-review a fix never settles a major.
  3. **Revise and Stop.** Both stand in the gate question, which is not asked. To reach Revise, P-01 must first accept the majors that he wants fixed, and an accepted major leaves the input pack of the fix round (`CAP-01/acceptance.md:767`).
- **Suggested fix:** Say what the conductor does after an incomplete tick, for open and for fixed majors apart, and how P-01 reaches Revise and Stop from the list. For the fixed ones P-01 has to decide (Q-notticked-01 of the hand-back).
- **Status:** resolved — C010-REQ-217 gives a step for every point that is not accepted and ends after one fix check per finding and gate; Revise and Stop stand beside the list (C010-REQ-211); C010-TS-260, C010-TS-261

### CR-4 — A proposed waiver can never be accepted, and "Approve with waivers" has no use left
- **Severity:** major
- **Refs:** C010-REQ-207, C010-REQ-208, C010-REQ-211, C010-REQ-214, C010-US-205, C002-REQ-212
- **Evidence:** "IF the gate summary of a phase names a cause of refusal other than an earlier phase that the same gate approves, THEN THE conductor SHALL NOT ask the gate question for that phase." — `CAP-02/requirements.md:74`. "A proposal records nothing and settles no cause" — `IF/gate-delta.md:76`. The example shows `Q-retention-01` as a proposed waiver and as a cause of refusal in one summary — `IF/gate-delta.md:97`, `:101`. The glossary counts "each proposed waiver" among the points that need P-01's word — `40-domain/glossary-delta.md:56`; the acceptance list holds majors only.
- **Why it matters:** The summary of the example is never shown as a gate, because a cause stands. No requirement says when and how the conductor then asks P-01 about a proposed waiver of a marker, a lint error or a blocker. What is left for "Approve with waivers" are minors and assumptions, which need no waiver. The scenarios C010-TS-125 and C010-TS-236 test a call that the conductor may not reach.
- **Suggested fix:** Put every point that needs P-01's word into the list before the gate question, proposed waivers with the conductor's reason included; or allow the gate question when each remaining cause has a proposed waiver. Then say what "Approve with waivers" still means.
- **Status:** resolved — proposed waivers are entries of the list (C010-REQ-211, C010-IF-006 §3 and §6); C010-REQ-214 says what Approve with waivers is left for

### CR-5 — A gate commit that fails after the approval cannot be repeated
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-407, C010-REQ-409, C010-REQ-208, C010-IF-010, C010-GOAL-05
- **Evidence:** "As today, the approval then stands, and the conductor tells P-01." — `IF/record-commit.md:95`. CHG-010 adds reasons to fail: "a commit that another session made in between refuses this one" — `IF/record-commit.md:69`, and the content check over "each approved phase" — `IF/record-commit.md:93`. The commit verb cannot help: "Every other file is "no record"." — `IF/record-commit.md:56`.
- **Why it matters:**
  1. The implementer commits once per task in the same tree, and the `pre-commit` hook runs between the check and the move of the branch. A moved branch is a normal case, and the approval is then recorded without its commit.
  2. No command commits the texts of the phase later. After G3 no further gate commit follows, so P-01 types it. C010-REQ-409 then even commits `change.md` and `approvals.json` with the verb, so the history holds an approval without the text that it covers.
  3. An edit in an earlier approved phase that no stale check has seen yet is found only here, after the approval. The check before it looks at the status only: "the earlier phase is not approved" — `IF/gate-delta.md:48`.
- **Suggested fix:** Compare the content of every approved phase before anything is recorded and list a difference as a cause of refusal. Build the commit again when only HEAD has moved. Give a way to make the missing commit later, for example by letting the commit verb take the files of a phase whose hash equals its approved hash.
- **Status:** resolved — earlier phases are compared before the approval (C010-REQ-411), the commit is built again up to three times (C010-IF-010 §4 step 4), and `sdd commit` makes a missing one later (C010-IF-010 §3, C010-REQ-409); C010-TS-440, C010-TS-447, C010-TS-448

### CR-6 — A review file that cannot be registered blocks the gate, and no agent can remove it
- **Severity:** major
- **Refs:** C010-REQ-104, C010-REQ-106, C010-REQ-102, C010-IF-004
- **Evidence:** "Every file below `reviews/` counts as a review file. It belongs to the phase that its name starts with, else to the phase of its frontmatter, else to every phase." — `IF/review-file.md:21-22`. "An agent has no command to delete a file" — `CAP-04/requirements.md:36`. The refusal's fix reads "Register the new file with `sdd review register`" — `IF/errors.md:19`.
- **Why it matters:** Three cases end in a gate that only P-01 can free by deleting a file:
  1. The critic picks a wrong number or phase in the name. The registration refuses it (rule F1), the critic writes the right file, and the wrong one stays unregistered.
  2. A review file is written in an old-report change. It can never be registered there, and check 5 has no exception for such a change.
  3. A stray file such as `Thumbs.db` or an editor backup counts for every phase.
- **Suggested fix:** Count only files whose name has the form of §1 and name the others in the summary without a refusal; leave old-report changes out of check 5 and name the file; accept any number above the last registered one, or give a command that takes an unregistered file out of the count.
- **Status:** resolved — only a name of the fixed form counts, numbers may be left out, an old-report change is excepted (C010-IF-004 §1, C010-REQ-103, C010-REQ-106, C010-IF-006 §3 check 5); C010-TS-159, C010-TS-161. The one case left to P-01, a number below a registered one, is stated with its reason

### CR-7 — The path guard closes every file that begins with `state-log.`, this specification's own included
- **Severity:** major
- **Refs:** C010-REQ-507, C010-IF-011, C010-IF-003, C010-TS-523
- **Evidence:** Requirement: "requests a write to the state log of a change" — `CAP-05/requirements.md:107`. Contract: "a target below `.sdd/` is denied when the last segment of its lexical, real or physical reading begins with `state-log.`" — `IF/hooks-contract-delta.md:71-72`. OpenCode: "a third rule `.sdd/*state-log.*` with `deny`" — `IF/hooks-contract-delta.md:135`. The files of the log have three exact names directly in the change folder — `IF/state-log.md:21-23`.
- **Why it matters:** The contract refuses more than the requirement asks. From the release on no agent can revise `50-interfaces/state-log.md`, and a user whose product has a state log cannot specify it under that name. The message ("only the sdd CLI writes this file") is then wrong and shows no way out. The OpenCode rule goes further and also refuses a text file such as `.sdd/_texts/010-state-log.txt`. The neighbours that C010-TS-523 tests do not include such a name, so the tests would pass.
- **Suggested fix:** Deny the three exact names, letter case apart, directly in a change folder (active or archived), and the same three in the OpenCode rules. Add `50-interfaces/state-log.md` and a text file as allowed neighbours.
- **Status:** resolved — three exact names directly in a change folder (C010-IF-011 §3 and §7); C010-TS-523 has the allowed neighbours

### CR-8 — After a changed state log there is no way back when no commit holds the log
- **Severity:** major
- **Refs:** C010-REQ-111, C010-IF-003, C010-REQ-409
- **Evidence:** "P-01 or the implementer restores both files from the last commit that holds them" — `IF/state-log.md:107-108`; the same in the fix of ERR-CLI-028 — `IF/errors.md:22`. Git is needed "Only for commits" — `10-context/scope.md:62`. Records of a change that awaits a gate are left to "its next gate commit" — `CAP-04/requirements.md:104`.
- **Why it matters:** Before G1 of a new change, in a project without git and in one whose constitution has gate commits off, no commit holds the log. Every approval and every entry is refused, "Nobody repairs the log by hand", and no further step is given. A second trap: a restore from an older commit than HEAD also stages both files, and then the commit verb ("staged content") and the gate commit (ERR-CLI-018) refuse.
- **Suggested fix:** Describe the case without a commit: both files removed, the reviews registered again in their order, then fixes, waivers and decisions from their sources (the log check passes on an absent log, step L1). Put it into the message too, and say how to restore without staging.
- **Status:** resolved — two ways back, the second without a commit, and a restore that does not stage (C010-IF-003 §6, ERR-CLI-028); C010-TS-164

### CR-9 — The gate does not say that an approved phase has an open blocker, nor that a phase was never reviewed
- **Severity:** major
- **Refs:** C010-REQ-208, C010-REQ-209, C010-REQ-210, C010-REQ-201, C010-GOAL-01
- **Evidence:** "a review file of "10-spec" written and registered" leaves the approval of `10-spec` — `CAP-02/acceptance.md:66`. The refusal counts only findings "of that phase" — `CAP-02/requirements.md:102`, and the open items are those "of that phase" — `CAP-02/requirements.md:93`. For a phase without a review the line reads "`none` for a severity without one" — `IF/gate-delta.md:72`, and the approval of a phase "to whose state log no entry was ever added" succeeds — `CAP-01/acceptance.md:605`.
- **Why it matters:**
  1. P-01 can ask for another look at an approved specification, and the critic can register a blocker there. Until now the new report ended the approval. Now nothing happens: `10-spec` stays approved, and the summary of G3 does not name the blocker. Each of the two decisions is sound (a review cancels no approval; the state leaves the report); together they let an open blocker pass unseen.
  2. "No finding" and "no review" look the same, so a forgotten critique shows as a clean phase.
- **Suggested fix:** Name open and fixed blockers and majors of earlier approved phases in the summary; whether they also refuse is P-01's decision (Q-laterblocker-01 of the hand-back). Add a line with the number of reviews, the date of the last one and the number of IDs changed since.
- **Status:** resolved — the next gate refuses on a blocker of an earlier phase and names its majors (C010-REQ-210, C010-REQ-208, C010-IF-006 §3 check 8); the line Reviews tells "none" from "no finding"; C010-TS-263, C010-TS-266

### CR-10 — In an old-report change a waiver of a blocker never ends, so the update loosens the gate
- **Severity:** major
- **Refs:** C010-REQ-210, C010-REQ-109, C010-CON-05, C010-DEC-004, C001-REQ-808
- **Evidence:** "A waiver holds until the finding is reopened" — `CAP-02/requirements.md:103`. It ends by "`sdd item set --state open`; for a finding also a registered result `open`" — `40-domain/state-machines.md:67`. In an old-report change neither exists: nothing is registered there (C010-REQ-104), and "the sdd CLI sets none but the waiver" — `CAP-01/requirements.md:92`. The decision: "A change with an old report keeps today's rule (only blockers refuse)" — `../00-ideation/decisions/DEC-004-open-majors-need-an-acceptance.md:27`.
- **Why it matters:** Today a waiver counts for the running call only, so a blocker that is still open refuses the next approval of the phase. After the update P-01 waives a blocker once, the phase is revised, the critic finds the blocker unsolved and writes `open` into the old report, and the gate passes without a word. P-01 cannot take the waiver back either. CHG-004, CHG-008 and this change are such changes.
- **Suggested fix:** Let a waiver of a finding in an old-report change hold for the approval that it was given for, as today; or let P-01 end it, and end it when the status in the report changes after it. Add both cases to C010-TS-238.
- **Status:** resolved — the waiver ends with the next approval of its phase, and P-01 can take it back (`40-domain/state-machines.md` §2, C010-INV-04); C010-TS-238

### CR-11 — A waiver by path hides every later finding of that rule in the file, a secret included
- **Severity:** major
- **Refs:** C010-REQ-205, C010-REQ-212, C010-IF-006, C001-NFR-203
- **Evidence:** "for a finding that names no ID, `<rule code>:<path>`" — `IF/gate-delta.md:29`; covered by "phase, rule code and one of its IDs or its path" — `IF/gate-delta.md:37`; "A waiver does not expire." — `40-domain/state-machines.md:69`. `LINT-SEC-001` names no ID: `out.push({ path: t.path, line: i + 1, message:` — `src/lint/rules/sec-001.ts:49`. The requirement wants the opposite: "so that the waiver of one finding of an ID covers no other finding of it" — `CAP-02/requirements.md:122`.
- **Why it matters:** P-01 waives a false alarm in one file. A real key that enters the same file later no longer refuses the gate, and the gate commit takes it. Second gap: review files and the state log lie outside the phase folders, and the specification does not say to which phase a secret in them belongs (`IF/state-log.md:21`, `:25`; `IF/gate-delta.md:17`). If to none, no gate stops it. Once registered, a review file with a secret cannot be corrected, since every edit refuses the gate.
- **Suggested fix:** Let a waiver by path cover only what the lint reported when it was given, for example by a hash of the line. Say which phase a finding in `reviews/` and in the state log belongs to. Let the registration refuse a file with a secret, while it can still be corrected.
- **Status:** resolved — a waiver by path keeps a hash per reported line (C010-IF-006 §2, field `covers` of C010-IF-002); phases of the files outside the phase folders: C010-IF-006 §1; a secret refuses the registration (C010-REQ-104, rule F13); C010-TS-110, C010-TS-264, C010-TS-265

### CR-12 — `gate record` counts as P-01's word although no gate is open
- **Severity:** major
- **Refs:** C010-REQ-306, C010-REQ-110, C010-IF-008, C010-GOAL-07
- **Evidence:** "`--note` alone in `gate record`, where the gate is the source" — `IF/tracking-delta.md:72`; "With `--note` the author is P-01 and the source the gate of the phase." — `IF/sdd-cli-delta.md:50`. The command checks no state today: "with no check of the phase or change status" — `evidence/spec-evidence.md:197`, and the specification adds none. The goal's check: "a revision that names a defect with a suspected cause is refused without P-01's logged answer" — `../00-ideation/ideation.md:65`.
- **Why it matters:** Defects appear mostly during the implementation, when no gate is open. `sdd gate record 004 20-plan --decision revise --defect D-001 --note "go"` then passes with source G3, while `change revise` would ask for a logged answer. The rule of C010-DEC-005 depends on which of two equal commands the conductor picks.
- **Suggested fix:** Accept the gate as a source only while the phase is `in-review`, for `gate record` and for `change stop`; otherwise ask for the question. Add a refused case to C010-TS-319 on an approved phase.
- **Status:** resolved — the gate is a source only while it is open, that is while its phase is `in-review` or in an open correction (C010-REQ-110, C010-REQ-306, C010-IF-003 §5, C010-IF-008 §4); C010-TS-133, C010-TS-332

### CR-13 — What P-01 types with `/architect:revise` is recorded as the conductor's reason
- **Severity:** major
- **Refs:** C010-REQ-213, C010-REQ-214, C010-REQ-306, C004-REQ-310, C010-US-206
- **Evidence:** The command that P-01 types takes his text: "`--reason` (required: ask P-01 for it in one interview round when it is missing)", passed on "verbatim" — `plugins/architect/commands/revise.md:8`, `:11`. The contract gives that option to the other voice: "`--note` takes P-01's words and `--reason` the conductor's reason" — `IF/free-text.md:82`. C010-REQ-214 covers only the four choices "at a gate, G0 included" — `CAP-02/requirements.md:139`.
- **Why it matters:** Most revisions after an approval start with this command, so their rows would read "Conductor's reason" over P-01's own sentence. That is the fault of `C-11` in the other direction, in the record that shall say who decided what. With a suspected cause it goes further: P-01's order is his word, yet the CLI refuses it until the conductor has logged it as a question.
- **Suggested fix:** Extend C010-REQ-214 to every revision and stop that P-01 orders outside a gate: his text as `--note`, with the source that CR-2 has to define for such answers, and `--reason` for text of the conductor. Name `revise.md` in the text scenario.
- **Status:** resolved — C010-REQ-214 covers orders outside a gate, logged first by C010-REQ-108; C010-IF-008 §4; C010-TS-268

### CR-14 — At the first approval a draft inside the phase folder is approved and committed unseen
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-208, C010-US-405
- **Evidence:** The reason for taking every file of the phase: "P-01 sees it in the gate summary before he approves (C010-REQ-208)" — `CAP-04/requirements.md:113`. The summary: "number of files that the approval covers; the list of all names is gone" and, for a phase never approved, "`no earlier approval`" — `IF/gate-delta.md:67-68`.
- **Why it matters:** At G1, G2 and G3 of every new change P-01 sees a number and no name, so the reason does not hold where it matters most. The draft then is in the commit and in the approval, and removing it makes the phase stale. `A-06` reports two such commits.
- **Suggested fix:** At a first approval name the files that deserve a look, for example those that no index names or that define no ID, or the names themselves. Correct the reason of C010-REQ-410.
- **Status:** resolved — a phase never approved shows the names of all its files (C010-REQ-208, C010-IF-006 §4); C010-TS-224

### CR-15 — Nothing keeps the conductor from writing and registering a review itself
- **Severity:** major
- **Refs:** C010-REQ-109, C010-REQ-103, C010-REQ-507, C010-US-102, C010-US-601
- **Evidence:** "IF a finding is to be set to `resolved` other than by the registration of a review file […] THEN THE sdd CLI SHALL refuse" — `CAP-01/requirements.md:91`. The registration names no author and records "critic" whoever calls it — `IF/state-log.md:84`, `IF/sdd-cli-delta.md:23`. The seen fault: "the conductor condensed 16 review sections and set the statuses" — `../00-ideation/options/OA-001-record-storage.md:28-29`.
- **Why it matters:** "Only the critic resolves" is the rule on which P-01 trusts a gate without open blockers. The conductor can write `reviews/10-spec-r2.md` with `CR-1 | resolved`, register it, and the blocker is gone in the critic's name. That the CLI cannot prove its caller is accepted (C010-NG-07). But no text forbids it, no scenario covers it, and on Claude Code the path guard knows the agent and could refuse it, as it does for the state log.
- **Suggested fix:** Extend C010-REQ-507: a write below `reviews/` is refused to every Architect agent but the critic, where the host names the agent. Add to the conductor text that it never writes a review and registers one only for the critic that wrote it, with a text scenario.
- **Status:** resolved — C010-REQ-507 and C010-IF-011 §3 rule 2 in the guard, C010-IF-012 §2 in the text; C010-TS-160, C010-TS-525. The gap on the sdd MCP server and in the OpenCode rules is stated

### CR-16 — Staged work of the other session now keeps P-01 from being asked at all
- **Severity:** major
- **Refs:** C010-REQ-207, C010-REQ-208, C010-REQ-410, C010-IF-010, C001-REQ-817, C010-GOAL-05
- **Evidence:** The causes of refusal include "the preconditions of a gate commit" — `CAP-02/requirements.md:84`; a staged `README.md` is one — `CAP-02/acceptance.md:433`; with a cause the gate question is not asked (C010-REQ-207). The precondition stays "no staged content of any file" — `IF/record-commit.md:81-82`, although the new commit is built in "an index file of its own: the tree of HEAD with only these paths replaced" — `IF/record-commit.md:64`.
- **Why it matters:** While the implementer has one file staged, the conductor cannot present a gate in this repository. Today P-01 can decide "whether to unstage their changes or approve without committing" — `plugins/architect/skills/gate-protocol/SKILL.md:74-75`; with C010-REQ-207 that choice is gone. The reason for the old precondition is gone too, because the new commit cannot take staged work of others. The commit verb already works beside it.
- **Suggested fix:** Narrow the precondition to staged content of the files that the gate commit takes, as a MODIFIED delta of C001-REQ-817. If it stays as it is, take it out of the causes that hold the question back, and keep the choice to approve without a commit.
- **Status:** resolved — both: the precondition is narrowed (C010-REQ-411), and a cause that stops only the commit keeps no question back (C010-REQ-207, C010-IF-006 §3); C010-TS-230, C010-TS-445

### CR-17 — The count of 58 holds because several requirements carry a second outcome
- **Severity:** major
- **Refs:** C010-REQ-301, C010-REQ-302, C010-REQ-203, C010-REQ-114, C010-REQ-216, C010-REQ-403, C010-CON-02
- **Evidence:** "replace in the report of the task each value that the call gives […] and refuse without changing a file a call that gives no value" — `CAP-03/requirements.md:19`; the same form in C010-REQ-302 — `CAP-03/requirements.md:28`; "and, where it does not know the number, refuse the command" — `CAP-02/requirements.md:36`; two messages in one statement, "name, with file and line […] and say in one line" — `CAP-01/requirements.md:136`. Two rules of the constitution in C010-REQ-216, of which P-01 may refuse one: "also whether the Quality bar changes" — `CAP-02/requirements.md:159`. The limit: "At most 60 requirements; above that, the cut order of ideation §5 applies" — `10-context/scope.md:51`.
- **Why it matters:** Elsewhere the specification splits the same pairs (C010-REQ-103 and C010-REQ-104, C010-REQ-302 and C010-REQ-305, C010-REQ-401 and C010-REQ-402, C010-REQ-406 and C010-REQ-407). The four refusals and messages alone make 62, above P-01's limit, and he would be told 58. C010-REQ-216 fails as a whole if P-01 keeps the Quality bar as it is.
- **Suggested fix:** Split these statements and apply the cut order, which names the failing run and the reporter role first; or tell P-01 both figures at G2 and let him keep the count. Make the Quality bar a requirement of its own that holds only if P-01 approves the wording.
- **Status:** resolved — split into C010-REQ-309, C010-REQ-310, C010-REQ-218, C010-REQ-116 and C010-REQ-219; 65 requirements, counted, within the new limit of C010-CON-02 (Q-limit-01)

### CR-18 — The new commit does not cover a fresh repository, a detached HEAD and ignored files
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-406, C010-REQ-407, C010-IF-010, C010-IF-005
- **Evidence:** "the tree of HEAD with only these paths replaced" — `IF/record-commit.md:64`; "The branch moves only when HEAD is still the commit of the checks" — `IF/record-commit.md:69`. The states that refuse: "no git work tree, no committer identity, a merge, rebase or cherry-pick in progress" — `IF/record-commit.md:72`. Files of a gate commit: "every file below the folders of the phases […] untracked ones and names that start with `_` included" — `IF/record-commit.md:86-87`; files of the hash: "Every file of the phase folder and its subfolders" — `IF/approval-record.md:29`.
- **Why it matters:**
  1. In a new project the gate commit of G1 can be the first commit at all. There is no HEAD, no tree to start from and no branch to move. Today's `git add` and `git commit` work there.
  2. With a detached HEAD no branch is named.
  3. A file that git ignores inside an approved phase is in the hash. If the commit leaves it out, the comparison with the approved hash fails every time; if it takes it, it commits what the project excludes. The text allows both readings.
- **Suggested fix:** State the result for each of the three cases and add a scenario for each, the first commit of a repository first.
- **Status:** resolved — C010-IF-010 §4 (first commit, detached HEAD) and §5 (ignored file); C010-TS-440, C010-TS-444, C010-TS-446

### CR-19 — CHG-013 changes the same requirement first and is not named
- **Severity:** minor
- **Refs:** C010-REQ-501, C002-REQ-503, C013-REQ-101, C010-CON-01
- **Evidence:** "**Delta:** MODIFIED C002-REQ-503" — `CAP-05/requirements.md:16`, with the row on joined and abbreviated git options — `CAP-05/requirements.md:30`. P-01 moved that part into "a separate lite change with the fix and its test cases", built for 0.2.0 — `questions-log.md:54`. Its seed: "The other rows of C010-REQ-501 stay in CHG-010, which then finds this part done." — `.sdd/013-git-option-hole-in-the-command-filter/change.md:33`. No file of the specification names CHG-013; the base table lists requirements of CHG-004 only — `10-context/current-state.md:25-31`.
- **Why it matters:** If CHG-013 modifies C002-REQ-503 and is archived first, this delta cites a replaced requirement, and an implementer builds the same refusal twice.
- **Suggested fix:** Name CHG-013 beside CHG-004 as a base, with the requirement to cite once it exists, and mark the part of the row that it delivers.
- **Status:** resolved — CHG-013 is the second base, with the requirement to cite and the part that it delivers (`10-context/current-state.md`, C010-CON-01, C010-REQ-501, C010-IF-011 §1)

### CR-20 — Requirement and contract differ on which commit hooks can refuse
- **Severity:** minor
- **Refs:** C010-REQ-407, C010-REQ-406, C010-IF-010
- **Evidence:** Git can make no commit "when a commit hook refuses" — `CAP-04/requirements.md:72`. The contract runs the `pre-commit` hook and "No other hook runs." — `IF/record-commit.md:68`.
- **Why it matters:** Today's gate commit also runs the hooks on the message. A project that enforces a form of message with one gets commits of both kinds that skip the rule without a word. An implementer cannot tell which of the two texts holds.
- **Suggested fix:** Name the one hook in the requirement and say in the README that hooks on the message do not run, or run `commit-msg` as a veto too.
- **Status:** resolved — `pre-commit` is named as the only hook in both texts, the README says so (C010-REQ-407, C010-IF-010 §4 step 3, C010-TS-449)

### CR-21 — Between the list and the gate question P-01 waits for one call per ticked entry
- **Severity:** minor
- **Refs:** C010-REQ-211, C010-REQ-108, C010-IF-006, C010-IF-001
- **Evidence:** "Per ticked entry one call" — `IF/gate-delta.md:137`; a call gives all its items the same texts: "each with the texts of the call" — `IF/sdd-cli-delta.md:45`. `gate approve` already takes a text per item: "the k-th note holds P-01's words for the k-th `--waive`" — `IF/sdd-cli-delta.md:49`.
- **Why it matters:** For the three ticks of C010-TS-239 the conductor edits the log, writes up to three text files, makes three calls and reads the summary again, about eight steps between two questions to P-01. After a fix round the same holds per fixed finding: 20 findings with their own reason and place are 20 calls. Two ways to record the same waiver also exist, and the contract uses the slower one.
- **Suggested fix:** Let one `item set` call take a text per item, as `gate approve` does, or record the ticks with the approval when no other cause stands.
- **Status:** resolved — one `item set` call per phase with a reason, a place or words per item (C010-IF-001, C010-IF-006 §6); C010-TS-163

### CR-22 — At the gate of a correction P-01's Revise or Stop is refused, or the correction loses its check
- **Severity:** major
- **Refs:** C010-REQ-110, C010-REQ-214, C010-REQ-217, C010-IF-006, C010-IF-008, C010-TS-332, C010-TS-409, C004-REQ-302, C004-REQ-309
- **Evidence:** CHG-004 keeps the corrected phase in revision up to its approval: "**Open correction:** a phase of the change is `in-revision`" — `C4/50-interfaces/gate-delta.md:43`; the gate then approves "every phase of the change that is in revision or stale" — `C4/20-capabilities/CAP-03-gates/requirements.md:89`. CHG-010 says of every gate with a list "the phase is `in-review` by then" — `IF/gate-delta.md:150`, has Revise and Stop recorded with "`gate record` and his answer as `--note`" — `IF/gate-delta.md:166`, and refuses that call otherwise: "on every other status `gate record --note` is ERR-CLI-027" — `IF/tracking-delta.md:73`; the row for "in-revision" fails — `CAP-03/acceptance.md:294`. One scenario takes the other side: a correction "that put "10-spec" and "20-plan" in review" — `CAP-04/acceptance.md:131`.
- **Why it matters:** The two changes leave no status that fits:
  1. **Phase stays `in-revision`.** P-01 answers Revise or Stop, and the CLI refuses to record it. Revise is the switch to the full revision path, and the way out that C010-REQ-217 offers for a fixed major that he does not accept ("or to choose Revise or Stop" — `CAP-02/requirements.md:177`).
  2. **Phase is set to `in-review`.** By the definition of CHG-004 no correction is open any more. `gate show`, which the conductor runs again after the list, then prints no correction check, and the approval loop of C004-REQ-309 finds no phase in revision.
  3. A fix round after the list "sets the phase back to `draft`" — `IF/gate-delta.md:167`, with the same effect as 2.

  The message of ERR-CLI-027 shows a detour (log the answer, then `change revise`), but the contract of the gate says something else.
- **Suggested fix:** State the status of each phase at the gate of a correction, and make the two contracts agree. For example: the gate counts as a source also while a correction of that phase is open, or Revise and Stop are logged there and recorded with `change revise` and `change stop`. Correct C010-TS-409 and add a scenario: an open correction, P-01 answers Revise at its gate, the row and the entry hold his words.
- **Status:** resolved — a gate is open in two states, `in-review` and an open correction (C010-IF-003 §5, C010-REQ-110, C010-IF-008 §4, the term "Open gate"), and no phase changes its status at the gate of a correction (C010-IF-006 §6). It agrees with C004-IF-005 §1, C004-REQ-302 and C004-REQ-309, and `change revise` makes the revised phase the current one, so `change stop` finds its gate. C010-TS-248, C010-TS-269, C010-TS-332, C010-TS-409

### CR-23 — A file that a revision removed has no place in either kind of commit
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-407, C010-REQ-409, C010-IF-010, C010-TS-438, C010-TS-448
- **Evidence:** The files of a gate commit are "every file below the folders of the phases that `change.md` gives as `approved`" — `IF/record-commit.md:98`, put into "the tree of HEAD with only these paths replaced" — `IF/record-commit.md:72`. The commit made later refuses a removed file: "it exists ("does not exist")" — `IF/record-commit.md:40`, also in the requirement: "IF a file named to the commit verb does not exist" — `CAP-04/requirements.md:71`. A removed file is an ordinary edit of a revision: ""10-context/old.md" removed" — `CAP-02/acceptance.md:354`. Today's commit adds the whole folder: `git(root, ["add", "--", ...paths])` — `src/gate/commit.ts:36`. The three scenarios with a fresh checkout (C010-TS-438, C010-TS-446, C010-TS-448) know new files only.
- **Why it matters:** A renamed or removed file of an approved phase stays in the history, because nothing says that the commit takes it out.
  1. **Gate commit.** If the content check reads the files in the working tree, the commit passes, and in a fresh checkout the old file is back and the phase reads as stale. If it reads the new tree, the commit fails after every such approval.
  2. **Commit made later.** The removal cannot be named, so the commit is made without it and no message says so. P-01 types the rest, which C010-REQ-407 promises to spare him.
- **Suggested fix:** Say that a tracked file of an approved phase that is gone from the working tree is removed by the gate commit and printed with it. Let the commit verb take the same removal while the phase is approved as it stands, and name a file of that phase that HEAD still lacks or still holds. Add a case with a removed file to C010-TS-438 and C010-TS-448.
- **Status:** resolved — both commits take a removed file out and print it, the content check reads the new tree, and the verb names what a call leaves out (C010-IF-010 §3 and §5, C010-REQ-407, C010-REQ-410); C010-TS-429, C010-TS-438, C010-TS-448, C010-TS-450, C010-TS-451. One difference between two contracts is left: CR-27

### CR-24 — A question or a remark of P-01 counts as a refusal of every point on the list
- **Severity:** major
- **Refs:** C010-REQ-217, C010-REQ-211, C010-IF-006, C010-TS-260
- **Evidence:** In plain text "P-01 names the numbers, or Revise or Stop. An answer that names neither accepts nothing" — `IF/gate-delta.md:161`. The step follows whenever he "leaves a point of the acceptance list unaccepted and chooses neither Revise nor Stop" — `CAP-02/requirements.md:167`. Today's rule for the gate question is the opposite: a message that "names none records nothing: present" the choices again — `plugins/architect/skills/gate-protocol/SKILL.md:60`. P-01's answer allows the check "only when he refuses them" — `questions-log.md:92`.
- **Why it matters:** P-01 writes "What does CR-9 mean?" or "wait, I have to look at it". By the text he has then accepted nothing and chosen neither Revise nor Stop, so the conductor starts a fix round for each open major and the one fix check for the fixed ones. The check is spent without his word and does not come again at this gate. Plain text is the only form where a host has no question tool, and in a dialog he can type a free answer too.
- **Suggested fix:** Tie C010-REQ-217 to a given choice: `Go on`, or numbers in plain text, which mean go on. Any other answer is no decision: nothing is recorded, no step follows, the conductor answers and shows the list again. Add that row to C010-TS-240 or C010-TS-260.
- **Status:** resolved — a step follows only on his choice to go on (C010-REQ-217, C010-IF-006 §6, row "What counts as an answer"); C010-TS-240, C010-TS-260. The row now also catches a rejection: CR-26

### CR-25 — Seven places where the new parts leave the next step open
- **Severity:** minor
- **Refs:** C010-REQ-217, C010-REQ-210, C010-REQ-106, C010-REQ-409, C010-REQ-218, C010-REQ-110, C010-IF-004, C010-IF-006, C010-IF-010
- **Evidence:** Seven points, each with its quote:
  1. **Late blocker of an approved phase.** "a lint error or a blocker goes into a fix round" — `CAP-02/requirements.md:178`; "not asked; the conductor removes the cause" — `IF/gate-delta.md:72`. No text says that this fix starts with a revision of the approved phase, nor that P-01 hears of it before.
  2. **Unregistered review of an earlier phase.** Check 5 reads "a review file of the phase is not registered" — `IF/gate-delta.md:57`. If the critic stops before the registration of a review of the approved `10-spec`, G3 neither refuses nor names the file, though it may hold a blocker.
  3. **Name used again.** A file left behind "is written over by the next review of that phase" — `IF/review-file.md:27-28`. If it was a complete review, its findings are gone without a message.
  4. **Registered review changed before any commit holds it.** "restore a changed or missing one from git" — `IF/errors.md:19`. Before the gate commit of the phase git has no copy. The second way of C010-IF-003 §6 (both log files removed, reviews registered again) would work, but stands only under ERR-CLI-028.
  5. **Dispatch of a fix check.** Its file gets "the name that its pack gives" — `IF/agents-delta.md:35`, but no text gives a fix check a pack; C004-REQ-501 names fix round, alignment and re-review only. "A fix check (C010-REQ-217) is a review too" — `CAP-01/requirements.md:18`, so C004-REQ-502 would set a new review baseline, and a later re-review would miss what the last fix round changed. Its form also leaves out the section `## Verdict` that rule F2 wants in `00-ideation` — `IF/review-file.md:92-94`.
  6. **Commit left out on purpose.** It is made later "with the files that `gate approve` named" — `IF/record-commit.md:45`, but without `--commit` the command names none — `IF/sdd-cli-delta.md:84`.
  7. **Two effects not listed.** `sdd check` writes the trace before its stale check (`C4/50-interfaces/sdd-cli-delta.md:45`), while C010-REQ-218 wants a refusal "without changing a file" — `CAP-02/requirements.md:183`. And the test `tests/integration/gate/record.test.ts:14` gives `--note` to `gate record` on an approved phase, which C010-REQ-110 now refuses; `60-architecture/architecture.md` §9.3 does not list it.
- **Why it matters:** An implementer has to guess each of these, and a wrong guess in points 1 to 3 edits an approved phase or loses a finding.
- **Suggested fix:** One sentence or table cell at each place. For point 2 name the file in the line `Earlier phases`. For point 3 let the pack say that the file exists and that its findings have to be taken over. For point 5 say: a pack against the existing review baseline, and no new baseline.
- **Status:** resolved — all seven: (1) C010-IF-006 §3, the table of C010-REQ-217, C010-TS-221; (2) C010-REQ-208, C010-IF-006 §4, C010-TS-266; (3) C010-IF-004 §1 and §8, C010-TS-101, C010-TS-166; (4) C010-IF-003 §6, ERR-CLI-025, C010-TS-165; (5) C010-IF-012 §2, C010-IF-004 §3, C010-TS-260; (6) C010-IF-010 §5, C010-IF-001, C010-TS-450; (7) C010-IF-005 §1, C010-TS-256, `60-architecture/architecture.md` §9.3. What is left of points 1 and 4: CR-27

### CR-26 — A rejection in P-01's own words counts as no decision at the list
- **Severity:** major
- **Refs:** C010-REQ-217, C010-REQ-211, C010-REQ-109, C010-IF-006, C010-TS-240
- **Evidence:** The contract takes a given choice only: "Everything else, such as a question, a remark, a choice that he takes back or no answer, is no decision, also with ticks beside it: it is not logged as the answer, nothing is recorded" — `IF/gate-delta.md:169`; what it records from the list is "`--state waived`" only — `IF/gate-delta.md:172`. The requirement says the opposite: "P-01 can also reject a point in his own words; that is recorded as his rejection (C010-REQ-109)." — `CAP-02/requirements.md:168`, and "asks P-01 to accept or reject it, or to choose Revise or Stop" — `CAP-02/requirements.md:177`. The contract itself says of a blocker of an earlier phase that it "is waived or rejected with `sdd item set` on that phase, also from the list" — `IF/gate-delta.md:75`. The text scenario carries the strict form: "an answer that gives no choice, such as "What does CR-9 mean?" or "wait, I have to look at it", records nothing" — `CAP-02/acceptance.md:621`. No scenario has a rejection at the list.
- **Why it matters:** A finding of the critic can be wrong, and "CR-9 is wrong, that is how I want it" is an ordinary answer. The list gives no other form for it: a tick accepts the point, and the choices are go on, revise and stop.
  1. **His words alone.** By the contract his decision is dropped and the same list comes again.
  2. **His words beside `Go on`.** No text says what happens to them. The point counts as not accepted, so an open major goes into a fix round that changes the specification against his word.

  The case came with the fix of CR-24, whose suggestion did not name it.
- **Suggested fix:** One more row in C010-IF-006 §6: words of P-01 that accept or reject a named point are a decision on that point, alone or beside a choice. They are logged and recorded with `sdd item set --state rejected` (or `waived`) before any step follows; without a choice the list is then asked again without that point. Add the row to C010-TS-240 and correct the loop in `60-architecture/architecture.md` §8.5 ("anything else is answered and records nothing").
- **Status:** open

### CR-27 — Three places where the repaired texts leave a case out or differ
- **Severity:** minor
- **Refs:** C010-REQ-217, C010-REQ-210, C010-REQ-106, C010-REQ-407, C010-IF-001, C010-IF-003, C010-IF-006, C010-IF-010, C010-TS-165, C010-TS-451
- **Evidence:** Three points, each with its quote:
  1. **Fixed blocker at the gate of a correction.** The table names "any fixed major at the gate of a correction" — `CAP-02/requirements.md:177`, but no fixed blocker. For it the contract says "not asked; the conductor removes the cause" — `IF/gate-delta.md:73`, which only the critic can do, and "In a correction no critic runs (C004-REQ-306)" — `CAP-02/requirements.md:168`. A blocker about two different values meets the correction criteria, so P-01's order to fix a late blocker can end here.
  2. **Way back for a review file after G1.** "When no commit holds it, as before the first gate commit of its phase, P-01 reads the changed file and takes the second way above" — `IF/state-log.md:138-139`. That way is headed "No commit holds them" — `IF/state-log.md:130`, and the state machine has the same guard, "no commit holds them" — `40-domain/state-machines.md:95`. After G1 a commit does hold the log, though not yet the review of `10-spec`. The scenario has only the case in which "no commit holds Review 1 or the state log" — `CAP-01/acceptance.md:352`.
  3. **When the commit verb prints `not committed`.** One contract: "A call that takes a file this way and is not given every file with an open edit" — `IF/record-commit.md:50`, so a call with a file of the phase folder. The other: "per further file of an approved phase that the call was not given although it has an open edit" — `IF/sdd-cli-delta.md:83-84`, so every call. C010-TS-451 covers the first only.
- **Why it matters:** In point 1 the conductor has no step, although two exist. In point 2 P-01 deletes a log whose entries up to G1 a commit still holds, and everything in it has to be recorded again with a new date. In point 3 a call with `change.md` and `approvals.json` alone, days after a missing gate commit, commits the approval without its text; by the first contract nothing says so.
- **Suggested fix:** Point 1: add the fixed blocker of a correction to the table, as a proposed waiver with the reason that no critic runs, or with the switch. Point 2: where a commit holds the log from before the registration, take the first way and register the file as it stands; the second way only without such a commit. Point 3: keep the wider form and add a case with `change.md` alone.
- **Status:** open

## Points of the brief (first critique)
| Point | Result |
|---|---|
| Files whose name begins with `state-log.` | CR-7: the contract is wider than the requirement; to be narrowed |
| Size, 58 of 60 | the count is right, its basis is CR-17 |
| Design larger than needed | Mostly proportionate: the chain, the head and the lock follow from C010-REQ-111 and C010-REQ-112, the own commit builder from C010-NFR-202. Doubled: two ways to record a waiver (CR-21) and a staging rule that the new builder makes needless (CR-16). Merging the logs of two branches is the one part that only C010-OA-001 asks for |
| Two sessions in one tree | the commit verb holds (C010-TS-418, C010-TS-425, C010-TS-441); the gate commit does not yet (CR-5, CR-16) |
| Day of the update | The choice of the hash rule leaves the six approvals valid. The new duties then end them (CR-2); old reports: CR-6, CR-10 |
| Duties of the conductor, speed of the gate | CR-3, CR-4, CR-13, CR-21 |
| Answers of P-01 that work against each other | Q-majors-01 and Q-fixedmajors-01 with Q-cap-01 of CHG-004 (CR-3); Q-approval-01 with Q-records-01 (CR-2, CR-9) |

## Rubric
Results after re-review 2. "Was" names resolved findings; rows outside the sets of the re-reviews keep their earlier result.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass: P-01, P-02, P-05 |
| stories | S2 Value or outcome stated | pass: each names its goal |
| stories | S3 INVEST | pass |
| stories | S4 At least one requirement | pass: lint TR-01 |
| stories | S5 Out of scope stated | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass; was CR-17 |
| requirements | R2 Testable | pass: duties of agents have an eval or a text scenario |
| requirements | R3 Unambiguous | pass; was CR-18, CR-20, CR-24 |
| requirements | R4 EARS pattern | pass |
| requirements | R5 Implementation-free | pass: names and forms stand in the interfaces |
| requirements | R6 Complete | CR-27; was CR-3, CR-5, CR-6, CR-8, CR-13, CR-18, CR-23, CR-25 |
| requirements | R7 Consistent | CR-26; was CR-1, CR-2, CR-4, CR-7, CR-9 to CR-12, CR-14 to CR-16, CR-22 |
| requirements | R8 Feasible | pass: text encodings, shell rows and the `gh` alias have a test before they are relied on |
| requirements | R9 Necessary | pass; was CR-21 |
| requirements | R10 Measurable values carry units | pass |
| requirements | R11 Delta and evidence | pass; was CR-19. The new MODIFIED delta of C001-REQ-817 quotes the living text correctly |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 Category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold | pass |
| NFRs | N4 Feasible method and environment | pass: the corpus now has the case of CR-1 |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Criterion and scenario for every requirement | pass: lint TR-02, TR-03 |
| acceptance | A2 Observable and concrete | pass |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases | CR-26; was CR-1, CR-7, CR-10, CR-12, CR-15, CR-18, CR-22, CR-23, CR-24 |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities with owner and invariants | pass: the change questions log has an owner, its invariants are stated as none |
| domain, interfaces, architecture | D2 Lifecycles complete | CR-27 (guard of one transition); was CR-10. The schema was read again against the tables and agrees |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | CR-27; was CR-1, CR-7, CR-22, CR-25 |
| domain, interfaces, architecture | D4 Components with ID and requirements | pass: every new requirement has a component |
| domain, interfaces, architecture | D5 Decisions recorded | pass: the choices of the architect (chain with head, own index) are left for ADRs of the plan |
| DoD and index | O1 Every requirement and NFR covered | pass: lint TR-05 |
| DoD and index | O2 Evidence types fit | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | pass |

## Why no further findings
For re-review 2, which has two new findings.

- **Requirements.** The thirteen requirements of the set were read against R1 to R12. The new conditions in C010-REQ-110, C010-REQ-217, C010-REQ-407 and
  C010-REQ-410 add no second outcome and contradict no requirement of CHG-004. The two limits on C004-REQ-202 and C004-REQ-502 stand in
  `10-context/current-state.md`.
- **Acceptance.** Every changed rule has a case: the four states of a gate (C010-TS-332), all three decisions at the gate of a correction (C010-TS-269,
  C010-TS-409), a removed and a renamed file in both commits. The one case without a scenario is that of CR-26.
- **Domain, interfaces, architecture.** The term "Open gate" reads the same in the glossary, in C010-IF-001, C010-IF-003, C010-IF-006 and C010-IF-008, in the
  catalogue and in the component of the gate engine. The schema needs no change, since it names the gate as source and not its state.
- **Stories, NFRs, DoD and index.** Only C010-US-205 and C010-US-405 and the count (a) of C010-NFR-202 touch the set; their words still hold. The DoD names
  scenarios by capability, so it covers the new ones.
