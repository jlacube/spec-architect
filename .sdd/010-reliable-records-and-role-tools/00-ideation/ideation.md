---
id: "CHG-010"
artifact: ideation
change: "CHG-010"
phase: 00-ideation
status: draft
version: 0.2.1
created: "2026-12-09"
---
# Reliable records and role tools — ideation

Finding IDs in backticks (`C-02`, `A-05`, …) are those of the external feedback named in section 12, not IDs of this workspace. "Direction n" is a direction of that feedback.

## 1. Document control
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-09 | sdd-conductor (with sdd-researcher, sdd-cartographer, sdd-options-analyst) | First draft |
| 0.2.0 | 2026-12-09 | sdd-conductor | Round 5 answers and the findings of the readiness review (CR-1 to CR-19) |
| 0.2.1 | 2026-12-09 | sdd-conductor | Findings of re-review 1 (CR-20 to CR-24), not reviewed again |

- **Change:** CHG-010 · profile full · kind brownfield
- **Status:** draft, for gate G1
- **Approver:** Jerome LACUBE (P-01)

## 2. Problem statement
The `sdd` CLI and the conductor's tools were built for writing documents and do not hold up when a change runs for days. A real project (rust-agents-sdk, plugin 0.1.1, 12 days) showed two effects on the spec owner. First, records mislead: a fixed finding counts as open, a blocker with its references on the same line counts nowhere and blocks nothing, an approval does not notice changed links between tasks and tests, and waivers and decisions live in prose, some credited to P-01 who did not make them. Second, agents lack basic means: with no clock the conductor invented times, with no commit outside gate approvals it had P-01 type them, and it could not say whether a pull request was ready. The code survey confirms these faults in the current source (`evidence/baseline-survey.md`, Verdicts). Affected: the spec owner, who decides on wrong figures and acts as the agents' hands; every agent that reads or writes the records; and CHG-011 and CHG-012, which build on them.

## 3. Q&A decision record
All answers verbatim in [questions-log.md](questions-log.md).

| Question | Asked | Answer |
|---|---|---|
| Q-order-01 | When should CHG-010 be built? | After CHG-004 (Recommended) |
| Q-outcome-01 | Which outcomes matter most? | Gates I can trust (Recommended), Fewer manual steps for me, Who decided what |
| Q-scope-01 | How wide should CHG-010 be? | All, max 60 requirements (Recommended) |
| Q-records-01 | How are findings, waivers and decisions kept? | Review files + state log (Recommended) |
| Q-tools-01 | How does the conductor get a clock, commits and a view of pull requests? | Clock, commits, pull requests (Recommended) |
| Q-approval-01 | Which later edits cancel an approval? | Text and links, not logs (Recommended) |
| Q-cut-01 | What is left out to stay within the limit? | Errata and budgets (Recommended) |
| Q-majors-01 | What does the tool require when majors are open at a gate? | Your word on each one (Recommended) |
| Q-constitution-01 | May the constitution allow record commits outside gate approvals? | Yes, one added rule (Recommended) |
| Q-defects-01 | Does a defect record a suspected or confirmed cause? | Add the cause state (Recommended) |
| Q-size-01 | What leaves after the recount? | Status, archive, plugin texts (Recommended) |
| Q-fixedmajors-01 | How does a gate treat fixed majors that were not re-checked? | One answer for all fixed (Recommended) |

The change creation round (Q-split-01, Q-profile-01, Q-kind-01) is logged at the top of the questions log.

## 4. Goals and non-goals
### 4.1 Goals
Each goal names the check that shows it is met.

1. **GOAL-1 — Gates P-01 can trust.** In a change that uses the new review files, every finding is counted once, with its real severity and state; a malformed or unregistered review refuses the gate instead of disappearing from the count. For a change that still has an old report, the gate names each entry it could not read.
   *Check:* the report forms of `C-02` and `C-03` (8 resolved majors shown as open, 14 findings invisible) are replayed as test cases; none is miscounted without a message.
2. **GOAL-2 — Knowing approvals.** The gate shows what changed, what is open and since when, and what P-01 is asked to confirm. No approval is recorded while a blocker is open or a major lacks P-01's acceptance (C010-DEC-004).
   *Check:* an approval with an unaccepted major is refused; the recorded waiver carries P-01's words.
3. **GOAL-3 — Approvals that cover what matters.** A changed link between tasks, requirements and tests cancels the approval; a logged answer or review does not. Approvals already given stay valid (C010-DEC-003).
   *Check:* editing each kind of link makes the phase stale; adding a log entry does not; the 6 approved phases of CHG-004 and CHG-008 stay approved after the update.
4. **GOAL-4 — Who decided what.** Every state change of a finding, every waiver and every decision has an author, a date and a source; an entry for P-01 also keeps his words, and is refused without a logged answer or a gate (C010-DEC-001).
   *Check:* each entry of a full test change names all of them; an entry without a source is refused.
5. **GOAL-5 — P-01 types no routine command for the conductor.** The conductor reads the time, commits the records the CLI writes, and reads the state of pull requests. Two limits: pushes stay with P-01, and the pull request view exists only where the host runs the hook guard (C010-DEC-002).
   *Check:* in a scripted change with a closed defect and a second session at work, P-01 types 0 commands other than a push (24 typed commands in one session of the feedback, `A-06`). Every date and time in the state log, the Gate log, the manifest and the task reports is written by the CLI; for hand-written files an eval checks the agents' rule.
6. **GOAL-6 — Free text arrives unchanged.** Text given to the CLI in a file reaches the record character for character, line breaks included. For Architect agents, text given as an argument is refused when the shell could alter it. The guard does not bind a plain session such as the implementer's; there the hand-off texts prescribe the file form.
   *Check:* a text with `$`, backticks, quotes, line breaks and non-ASCII letters survives on Git Bash and both PowerShell versions (`B-09`).
7. **GOAL-7 — No revision on a guess.** A defect says whether its cause is suspected or confirmed, and a spec or plan revision on a suspected cause needs P-01's word (C010-DEC-005).
   *Check:* a revision that names a defect with a suspected cause is refused without P-01's logged answer, and "confirmed" without a reference to evidence is refused.

### 4.2 Non-goals
| Left out | Where it goes |
|---|---|
| Implementation phase, conductor-implementer channel, delegated decisions, stateless sessions, report template for status messages | CHG-011 |
| Size limits, generated tables, class-wide checks, investigation tasks, light path beyond CHG-004's corrections, batch re-approval of unchanged phases, task sizing and time estimates, trace warning for missing red-first evidence | CHG-012 |
| Usage at gates, correction path with one gate, review budget, check command, ID blocks of `sdd id next` (Q-idblock-01) | CHG-004, built first |
| Milestones and implementation state in `sdd status`; the archive task that stays in-progress; the archive warning about files that code reads, and a stable place for interfaces (`D-17`); corrections to archived changes (`D-18`); the plugin's own IDs and error codes in shipped texts (`C-29`) | a small change of its own, not created yet (Q-size-01, Q-cut-01) |
| Budget ledger for paid runs (direction 14) | later, no owner yet (Q-cut-01) |
| Chained commands in the guard (`D-07`) | refused for good: `sdd check` of CHG-004 removes most of the need (C010-OA-002) |
| Proof of who calls the CLI | not possible: the author is a recorded claim (C010-DEC-001) |

## 5. Scope boundary
Estimated requirements per item, for the limit of Q-scope-01:

| # | In scope | Goals | Estimate |
|---|---|---|---|
| 1 | **Records:** review files, the state log and its protection, the overview page, commands to set a finding's state, to waive and to record a decision (C010-DEC-001) | 1, 4 | 16 |
| 2 | **Approval hash** with a numbered rule (C010-DEC-003) | 3 | 5 |
| 3 | **Gates:** rules of a later phase no longer refuse an earlier gate; the approval checks run before the gate is presented; a summary with changes, open items and their age, points to confirm, a correct coverage line and real proposed waivers; majors need an acceptance (C010-DEC-004); P-01's words and the conductor's reason in separate places; CLI support for the constitution gate | 1, 2 | 10 |
| 4 | **Free text** from a file for every option that takes it, and a refusal of arguments that the shell could alter | 6 | 3 |
| 5 | **Task and defect records:** notes without a status change, evidence on an open defect, the cause state (C010-DEC-005), a reporter role that does not fall back to the git user, a field for the failing run that comes before a fix | 4, 7 | 8 |
| 6 | **Clock and commit verbs** (C010-DEC-002), and gate commits that do not take unfinished drafts | 5 | 6 |
| 7 | **Guard:** the read-only `gh` rows; the remaining read-only `git` forms and version probes for the project's languages; refusals that name their cause | 5 | 6 |
| 8 | **Agents:** tool lists that match duties (critic, auditor, researcher, options analyst), and the rule never to state a time that was not read | 4, 5 | 3 |
| 9 | **Constitution:** the added rule for record commits, and the wording for rejected blockers, approved by P-01 at G0 (Q-constitution-01) | 4, 5 | 1 |
| | **Sum** (confidence low; range about 50 to 68) | | **58** |

- **Out of scope:** everything listed under 4.2.
- **Cut order if the count passes 60 in the specification:** the failing-run field and the reporter role (item 5), then the extra version probes (item 7). The `gh` rows go last, because P-01 kept them twice (Q-tools-01, Q-cut-01).

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| C010-R-001 | How do established tools record findings, waivers and decisions; which `gh` commands only read; how does free text reach a CLI safely? | medium to high; low for Snyk, CSAF and non-ASCII arguments in Git Bash |
| `evidence/baseline-survey.md` | Which claims of the feedback hold in this repository, and what does CHG-004 change? | 15 of 17 claims hold, 1 holds narrower (claim 3), 1 in part (claim 9); commit 43c37dd |

## 7. Options and decisions index
| OA / DEC | Decision | Outcome |
|---|---|---|
| C010-OA-001, C010-DEC-001 | Storage of findings, waivers and decisions | Review files plus a state log; only the critic resolves, only P-01 waives |
| C010-OA-002, C010-DEC-002 | Conductor tools | Clock and commit verbs, guarded read-only `gh` commands (near tie disclosed) |
| C010-OA-003, C010-DEC-003 | What an approval covers | Text and links, without the process logs; numbered hash rule (near tie disclosed) |
| C010-DEC-004 | Majors at a gate | Open ones accepted one by one, fixed ones as a group |
| C010-DEC-005 | Cause of a defect | Suspected or confirmed; a revision on a suspected cause needs P-01's word |

The other answers of section 3 set order, size and rules; they are applied in sections 4, 5 and 10 without a DEC record.

## 8. Design direction
- The change builds on CHG-004's finished code: its gate summary, change lists, review baselines, input packs and check command are extended, not replaced (`evidence/baseline-survey.md`, Verdicts, last column).
- Review files and the state log live outside the phase folders, so closing a finding never touches an approved phase (C010-OA-001, Recommendation).
- Two readers exist for a time: the new one, and today's parser for changes that already have a report. The old reader names what it cannot read.
- **Protection of the state log.** The path guard refuses the file by name to every Architect agent, the conductor included. A plain session, such as the implementer's, is not bound by that guard. The CLI therefore also notices when an earlier line has changed, and the gate refuses.
- **Proof of P-01's decisions.** The questions log leaves the approval hash, so a log entry could be edited unseen after a gate. An entry for P-01 therefore keeps the words of the answer, not only a link.
- **Commits of shared files.** `change.md`, `registry.json`, `SDD.md` and the task files are written by the CLI for both sessions. Direction for the specification: the commit verb may take such a file when the open edits in it are records written by the CLI, for either session, or the phase status that the conductor sets; it refuses other edits and names them.
- Gate commits do not take unfinished drafts (`A-06`); the specification chooses how.
- Free text uses a file under `.sdd/`, because the guard and the MCP shell leave no way to pass standard input (`evidence/baseline-survey.md`, E-27 and E-28). The Gate log keeps its one-line form; the full words stay in the state log.
- The `gh` rows live in the hook guard only; the MCP shell refuses them, so no sdd process reaches the network.
- The log's entry form leaves room for a delegated decision, which CHG-011 defines.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| CHG-004 changes during its implementation, and CHG-010 is specified against code that does not exist yet | high | medium | specify against CHG-004's approved interfaces; repeat the survey of the shared files before G3 |
| CHG-008 concludes with a rewrite in Rust (C008-DEC-001), and the code CHG-010 extends is replaced soon after | medium | medium | P-01 decides the order of CHG-010's implementation and CHG-008's conclusion before G3 |
| The critic does not keep to the strict review form, so gates stop on form errors | medium | medium | lint on write returns the error to the critic in the same run; an eval covers it (C010-OA-001, Sensitivity) |
| A wrong entry in the guard lets a writing command through | low | high | exact rows with fixed flags; new guard cases; 0 false allows stays the limit; a read-only GitHub token as second barrier (next row) |
| The user's normal GitHub sign-in can write, so the guard is the only barrier (C010-R-001) | high | medium | the specification decides whether a read-only token is recommended and checked by `/architect:doctor`; it cannot be enforced, because the CLI makes no network call |
| A `gh` alias replaces an admitted command | low | high | tested before the rows are admitted; otherwise the rows are dropped |
| The commit verb commits work of the implementer session | medium | high | only named files; a file with staged content is refused; the rule for shared files in section 8 |
| P-01 accepts fixes that nobody re-checked (C010-DEC-004) | medium | medium | the gate says so in plain words; blockers always get their re-review (C004-REQ-202) |
| Accepting open majors becomes a reflex, as "Approve" did | medium | medium | open majors are named one by one and kept apart from the fixed group; the record shows what was accepted |
| An older CLI marks phases approved under the new hash rule as stale | medium | low | release notes; the unnumbered rule stays readable |
| The requirement count passes 60 | medium | medium | the cut order of section 5 |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: the faults found in rust-agents-sdk are typical for changes of this size] | some items solve a problem that few users have; the survey confirms the faults, not how often they occur |
| [ASSUMPTION: CHG-004 is delivered with the interfaces of its approved specification, and C004-T-010 makes `--block` work for every ID type that follows the capability number, scenarios included] | the specification of CHG-010 needs a revision before it is built, and `C-27` returns to this change |
| [ASSUMPTION: the estimates of section 5 are close enough to decide the cut] | the cut order applies at G2 |
| [ASSUMPTION: the CLI can read a text file as each host writes it, whatever its encoding mark and line ends; not tested yet, to be tested before G3] | the CLI has to normalise the file, and GOAL-6 has to say how |

## 11. Open questions
None blocks G1; each is deferred to the phase named.

| Question | Owner | Needed by |
|---|---|---|
| Exact rule of the commit verb for shared files, within the direction of section 8; P-01 decides if the answer leaves commits for him to type | sdd-architect, P-01 | 10-spec (deferred) |
| Which files a gate commit takes, so that drafts stay out | sdd-architect | 10-spec (deferred) |
| Form of the state log and of a review file; whether a waiver can expire (C010-R-001, Q1) | sdd-architect | 10-spec (deferred) |
| How a gate answer names the majors it accepts, in the question tool and in plain text | sdd-spec-writer with P-01 | 10-spec (deferred) |
| Whether a read-only GitHub token is recommended and checked by `/architect:doctor` | P-01 | 10-spec (deferred) |
| Which languages get version probes, and where the list lives | sdd-spec-writer | 10-spec (deferred) |
| Whether an alias can shadow a built-in `gh` command | sdd-architect (test) | 20-plan (deferred) |
| Order of CHG-010's implementation and CHG-008's conclusion | P-01 | 20-plan (deferred) |
| Release that carries the change (after 0.2.0) | P-01 | 20-plan (deferred) |

## 12. Sources
- **Feedback report, internal to P-01:** `C:\Sandbox\ClaudeCode\rust-agents-sdk\.sdd\_feedback\conductor-pre-ideation.md` and `conductor-review\raw-A-sessions.md` to `raw-D-conductor-self.md` (read 2026-12-09). It is model-written; its claims about the CLI were tested in the baseline survey.
- **External sources:** cited in C010-R-001 (all retrieved 2026-12-09). C010-OA-002 cites in addition:
  - git-commit manual, https://git-scm.com/docs/git-commit (retrieved 2026-12-09)
  - GitHub CLI manual, https://cli.github.com/manual/ (retrieved 2026-12-09)
- **Internal:** `evidence/baseline-survey.md`; CHG-004 `10-spec/` and `20-plan/`; CHG-008 `00-ideation/ideation.md`; the constitution, version 2.
