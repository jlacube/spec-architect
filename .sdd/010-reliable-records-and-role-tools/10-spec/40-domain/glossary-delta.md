---
id: "C010-SPEC-GLOSSARY"
artifact: spec/glossary-delta
change: "CHG-010"
phase: 10-spec
status: draft
---
# C010 — Glossary delta

Terms that CHG-010 adds to `_constitution/glossary.md` or redefines there (marked "redefined"). File names, places and forms,
and the names of the new subcommands, are set in `50-interfaces/`; the terms below name them by their role. Terms of CHG-004
(Critique, Fix round, Re-review, Round budget, Correction, Input pack, Review baseline, Changed IDs, Check command) are used
as its glossary delta defines them. Terms of CHG-018 (Agent folder, Session folder) are those of `_constitution/glossary.md`; its row
"Gate commit" is redefined below (D-005). Terms of CHG-020 (Scheduling host, Injected prompt, Way out, Scheduled prompt, Prefix, Known host marker) are used as the Domain notes of
`.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md` define them; the row "Clock verb" below is the one of that change.

## 1. Domain terms
| Term | Definition |
|---|---|
| Review file | A file in the folder for review files whose name has the fixed form (C010-IF-004 §1) and that holds one review of the critic, the first critique, a re-review or a fix check, in the strict form. The critic writes it, and again as a whole when its registration is refused; once it is registered, nobody edits it (C010-DEC-001). Any other file in that folder is no review file |
| Strict form | The one form of a review file that the sdd CLI registers |
| Registration | The sdd CLI's check of a review file against the strict form, followed by the state log entries for the findings in it |
| Registration verb | The `sdd` subcommand that registers a review file |
| Critic report | In a requirement in force before CHG-010: the review file of the review in question, or in an old-report change the old report |
| Old report | The `critic-report.md` or `90-critic-report.md` of a phase reviewed before its change had review files |
| Old reader | The part of the sdd CLI that reads an old report by the rules in force before CHG-010 and names each entry that it cannot read |
| Old-report change | A change that holds an old report, in any phase, and whose state log holds no registered review file. It keeps the old form and the old reader to its end (C010-CON-05); its waivers and decisions still go into a state log |
| State log | The file of a change to which the sdd CLI adds one entry per state change of a finding, per waiver and per decision. No entry is changed or removed afterwards; the current state is computed from it (C010-DEC-001) |
| Entry | One line of the state log: what changed, its author, its date and its source; an entry for P-01 also keeps P-01's words |
| Head (of the state log) | The file beside the state log that names its last entries, so that a missing one is noticed; it counts as part of the state log (C010-IF-003 §1) |
| Log check | The check of a state log that every reader runs first: each line is a valid entry, each entry stands below the ones that it follows, and the last entries are there (C010-IF-003 §3) |
| Item | What P-01 can waive: a finding, a lint finding or a marker, each within one phase (C010-IF-006 §2) |
| Author (of an entry) | The role that the caller of the sdd CLI names as the one who decided: the critic, the conductor or P-01. A recorded claim, not a proof (C010-DEC-001) |
| Source (of an entry) | What the entry rests on. For P-01: the ID of a question whose answer is logged, or the gate. For another author: what the state table of C010-OA-001 asks for, such as the re-review that checked the finding |
| P-01's words | The text of P-01's answer as he gave it, unchanged |
| Conductor's reason | Text in a record that the conductor wrote, as opposed to P-01's words |
| Finding state | One of `open`, `fixed`, `resolved`, `rejected` and `waived`. Who may set each one: the state table of C010-OA-001 (section "Rules that hold for every candidate except A"), as changed by C010-DEC-004 |
| Not re-checked | Said of a finding in the state `fixed`: the conductor marked it as fixed, and neither a re-review nor a fix check has checked the fix |
| Fix check | One run of the critic on P-01's word: it checks only the fixed findings that he did not accept in the acceptance list, and reports nothing else. At most one per finding and gate, a gate lasting until its phase is approved or revised. It is no re-review: it counts in no round budget and may come after the second re-review (Q-notticked-01; C010-REQ-217). It is no critique in the sense of C004-REQ-502 either: no review baseline is recorded for it |
| Reopened | Said of a finding that returns to the state `open` from any other state |
| Waiver | Redefined: P-01's recorded acceptance of a known gap (a finding, a lint finding or a marker), given at a gate or between gates and kept as an entry of the state log |
| Acceptance | A waiver that P-01 gives for a major finding so that the phase can be approved, with the reason "open" or "fixed, not re-checked" (C010-DEC-004) |
| Standing waiver | A waiver in the state log, one given with the running call included, whose item was not reopened since. It covers its own item only: a finding by its ID, a lint finding by its rule code and ID, or by its rule code, its path and what the lint reported there when the waiver was given, a marker by its reference. A rule code given alone stands for the findings of that rule that the lint reports at that moment. In an old-report change the waiver of a finding stands until the next approval of its phase |
| Acceptance list | The one list that P-01 ticks before the gate question: it holds the points to confirm of the gate and offers beside them to go on, to revise or to stop. Only such a choice counts as his answer: on a scheduling host only one given through the question tool, and where the wiring of the host keeps the text form also one typed as the next message, numbers alone meaning to go on (Q-gateanswer-01; C010-REQ-211; C010-IF-006 §6; C020-REQ-108; C020-IF-006 §2) |
| Recorded decision | A decision that gets a decision entry: one that a DEC or ADR file holds, or one that P-01 takes outside a question round. An answer in a question round without such a file stays in the questions log only |
| Decision entry | An entry that records a decision: the ID of its DEC or ADR file, or, where no such file exists, the decision in one sentence |
| Overview page | The page that the sdd CLI generates from the state log of a change: its findings, waivers and decisions with state, author, date and source |
| Approval hash | Redefined: SHA-256 of the content that an approval covers, computed by a numbered hash rule and stored at approval (C001-IF-13 §2 as changed by `50-interfaces/`) |
| Numbered hash rule | A rule for computing the approval hash, named by a number that is stored with the hash. A stored hash without a number follows the rule in force before CHG-010 (C010-DEC-003) |
| Link (of an artifact) | An ID in a frontmatter key, as the trace model reads it, the key `report` excepted (C010-DEC-003) |
| Process log | One of the files that the approval hash leaves out by exact name: `questions-log.md`, `critic-report.md` and `90-critic-report.md` (C010-DEC-003) |
| Open phase | A phase with the status `draft`, `in-review` or `in-revision` |
| Open gate | The gate of a phase that is `in-review`, or that is `in-revision` while a correction of that phase is open (C004-IF-005 §1). In no other state can P-01 be asked at a gate (C010-REQ-110; C010-IF-003 §5) |
| Change questions log | The questions log at the root of a change, outside every phase folder and so outside every approval. It takes P-01's answers while no phase of the change is open (C010-REQ-108) |
| Approved as it stands | Said of a phase with the status `approved` whose present content has the approved hash, by the rule of that hash (C010-IF-005 §5) |
| Later-phase rule | A lint rule of one phase that reports at a file of an earlier phase (survey E-12 to E-14) |
| Rule of a phase | A lint rule whose findings are settled at the gate of that phase: a later-phase rule belongs to its own, later phase, whatever file its finding names; every other rule belongs to the phase of the file that its finding names, a review file to the phase in its name, the state log and the change questions log to every phase |
| Approval checks | The checks that make `sdd gate approve` refuse |
| Cause of refusal | A result of the approval checks for which `sdd gate approve` would refuse if it ran now |
| Cause that stops only the gate commit | One of three causes of refusal of `sdd gate approve --commit`, found after the check of C018-REQ-107 has passed, with which P-01 may approve without the commit and the gate question is asked all the same: a state of git in which it can make no commit, staged content of a file that the gate commit takes, or a file that git ignores in the folder of a phase that it takes (C010-REQ-207, C010-REQ-411). The entry that the check of C018-REQ-107 finds in the change folder, a folder of it that this check cannot read, and an earlier phase changed since its approval are none |
| Open item | A finding in the state `open` or `fixed`, or a `[NEEDS CLARIFICATION]` or `[ASSUMPTION]` marker, of the phase at the gate |
| Age (of an open item) | The time since the item was first recorded as open |
| Proposed waiver | A cause of refusal, other than an open or fixed major, that the conductor proposes to P-01 for a waiver at the gate, with its reason |
| Points to confirm | The causes of refusal that need P-01's word: each open major, the group of majors that are not re-checked, and each proposed waiver |
| Ready for its gate | Said of a phase whose remaining causes of refusal are all points to confirm, or do not hold the gate question back (C010-REQ-207) |
| Cause state | `suspected` or `confirmed`: whether the cause that a defect record names is an inference or is shown by evidence (C010-DEC-005) |
| Defect evidence | A reference, kept in a defect record, to a run, a reading or a test |
| Reporter (of a defect) | The role that found the defect |
| Failing run | The test run that failed before a fix, named in the report of the task that made the fix |
| Report fields | Redefined: the field of the failing run joins the four fields that the constitution glossary lists (C010-REQ-303) |
| Free text | Text that an option or a positional of an `sdd` subcommand takes and that is no ID, number, date, path or word of a fixed list (survey E-25) |
| File form, argument form | The two ways to give free text to the sdd CLI: as the path of a file under `.sdd/` that holds it, or as an argument of the command |
| Clock verb | The subcommand `sdd now` of the sdd CLI (C010-REQ-405; C020-REQ-104) |
| Commit verb | The `sdd` subcommand that commits named files under `.sdd/` |
| Record commit | A commit that the commit verb makes, outside a gate approval |
| Gate commit | Redefined: the git commit that `sdd gate approve --commit` makes once the approval is recorded, of the files that C010-IF-010 §5 lists under "Files", and no longer of the whole change folder: the folders of phases that are not approved stay out (C010-REQ-410, which replaces C001-REQ-816; D-005) |
| Shared file | A file under `.sdd/` that the conductor's session and the implementer's session both write: `change.md`, `registry.json`, `SDD.md` or a task file (ideation §8) |
| Open edit | A difference between a file in the working tree and the last commit; a new file and a removed one are open edits too |
| Text file | The file that the file form names |
| Approved text (of the constitution) | The text whose hash stands in the last approval of gate G0 that the sdd CLI recorded (C010-IF-006 §7) |
| Awaits no gate | Said of a change when all its phases are approved or the change is stopped |
| Unfinished draft | A file in a change folder that its author has not finished and that no approval covers, such as a section that a critic wrote for later use |
| Unguarded session | A session whose tool calls the guards let pass because no Architect agent makes them, such as the implementer's. The ideation says "plain session", a name that CHG-004 defines differently |
| Hook caller | A host that runs the bash guard as a hook and then starts the allowed command in its own shell, as opposed to the sdd MCP server, which starts it itself |
| Pull request view | The `gh` commands with fixed flags that the bash guard admits for the conductor on a hook caller, by which it reads pull requests and CI results |
| Version probe | A command that only prints the version of a tool |

## 2. System names (allowed after `THE` in EARS statements)
| Name | Component |
|---|---|
| constitution template | `plugins/architect/templates/constitution/constitution.md` (a name that CHG-004 adds too) |
