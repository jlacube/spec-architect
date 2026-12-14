---
id: "C010-IF-006"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: conventions
---
# C010-IF-006 — Items, approval checks, gate summary, Gate log and gate G0

Delta to C001-IF-13 §1, C004-IF-005 and the Gate log of C001-IF-03. Provider: C010-COMP-006, for §1 C010-COMP-011. Consumers: the
conductor and the gate protocol (C010-COMP-015), P-01. Commands: C010-IF-001.

## §1 Lint findings of a phase

With `--phase <P>` the lint engine keeps a finding when its rule belongs to P: a rule that declares a phase (`LintRule.phase`, today
always `20-plan`) belongs to that phase, whatever file its finding names; every other rule belongs to the phase of that file. Of the
files outside the phase folders, LINT-SEC-001 alone reads three kinds (C010-IF-003 §1): a review file belongs to the phase in its name,
`state-log.jsonl` and the change questions log to every phase, so that a secret in them refuses the gate whose commit would take it. So
`sdd lint <NNN> --phase 10-spec`, the approval checks and the Lint line of `gate show` give the same findings. `sdd lint <NNN>`
and `sdd check` go on reporting every finding of the change. `check` ends an error line with ` — settled at G<n>` when its rule
belongs to a later phase than the current phase of the change, so that nobody edits a plan to get a specification approved.

## §2 Items and waivers

An **item** is what P-01 can waive: named by the options `--waive`, `--item` and `--propose`, compared character for character.

| Kind | Form | Exists in phase P when |
|---|---|---|
| finding | `CR-<n>` | it is registered in P; in an old-report change, the old reader reads it in the report of P |
| lint finding | `<rule code>:<ID>`, for example `TR-03:C010-AC-206.1`; for a finding that names no ID, `<rule code>:<path>`, the path below the change folder | the lint of §1 reports for P a finding of that rule that names that ID, or that path |
| lint rule | `<rule code>` alone | the lint reports at least one finding of the rule for P |
| marker | the reference of a `[NEEDS CLARIFICATION]` or `[ASSUMPTION]` marker | P holds such a marker; a marker without a reference cannot be named |

A lint rule alone is replaced at once by one item per finding that the lint reports then, under the first ID of each, or its path;
the entries hold these items. An item of no kind refuses the whole call with ERR-CLI-030.

**By path.** The entry of an item `<rule code>:<path>` keeps in `covers` one hash per finding of that rule that the lint reports at the
path at that moment: SHA-256 of the text of the reported line without spaces and tabs at either end, or of the message of a finding
that names no line. A line that the lint reports there later, or the same line changed, is not covered.

**Covered.** A standing waiver (`../40-domain/state-machines.md` §2) covers a finding by phase and ID, a lint finding by phase, rule
code and one of its IDs, or by phase, rule code, path and a hash in `covers`, and a marker by phase and reference. An item that is
given for a waiver at an approval and is covered already gets no second entry; one by path that has new lines is given again. The
`waivers` lists of `change.md` and `registry.json` are read by nothing new and cover nothing.

## §3 Approval checks

`gate approve` runs the checks in this order and ends with the first that fails; `gate show` runs them all and lists every cause.

| # | Cause of refusal | Code |
|---|---|---|
| 1 | the change is stopped or archived | ERR-CLI-014 |
| 2 | the earlier phase is not approved | ERR-CLI-015 |
| 3 | with `--commit`: what stops a gate commit (C010-IF-010 §5), the walk of C018-IF-003 first; in `gate show`, when the constitution's row on gate commits says yes | ERR-CLI-018 |
| 4 | the log check fails | ERR-CLI-028 |
| 5 | except in an old-report change: a review file of the phase is not registered, missing or changed | ERR-CLI-025 |
| 6 | an error-severity lint finding of the phase (§1) that no standing waiver covers | ERR-CLI-010 |
| 7 | a `[NEEDS CLARIFICATION]` marker that no standing waiver covers | ERR-CLI-011 |
| 8 | a blocker or major of the phase or a blocker of an earlier phase in the state `open` or `fixed`, or in an old-report change a blocker of the phase that the old reader reads as open, that no standing waiver covers | ERR-CLI-012 |

Checks 6 to 8 count the waivers of the running call as standing, so the items of the call are looked up before check 6: one that
does not exist ends the call with ERR-CLI-030. *Revised 2026-12-14 (CHG-020).* P-01's words that are missing (ERR-CLI-003,
ERR-CLI-027) refuse the call too, and so does a text of the call that starts with the mark of a prompt that P-01 did not type (ERR-CLI-037; C020-IF-005, "Text check";
C010-IF-009 §4). ERR-CLI-037 ends the call before check 1, after the text files are read and the usage errors judged. None of these is
a cause that `gate show` can know: each depends on a text or an item that only the later call gives.

**Check 3, two parts.** *Revised 2026-12-14 (D-004).* The walk of C018-IF-003 over the change folder comes first (C018-REQ-107). In
`gate approve` an entry that it finds, or a folder that it cannot read, ends the call alone with its one reason, before the first git call;
the causes of C010-IF-010 §5 are looked for only when the walk finds nothing, and then all of them, in one ERR-CLI-018. `gate show` runs
both parts and lists the entry of the walk as one more line of cause 3.

**What each cause does to the gate question** (C010-REQ-207, C010-REQ-211):

| Cause | Gate question |
|---|---|
| 2, for an earlier phase that the same gate approves; 3, for a state of git, staged content or an ignored file | asked all the same. For 3 the line ends with ` — stops only the gate commit`, and the question says that Approve records the approval without its commit; the conductor then leaves `--commit` out and commits with `sdd commit` as soon as the cause is gone and no later gate commit will take the files (C010-REQ-409) |
| 8, for a major of the phase; 6, 7 and 8, for an item that the conductor proposes for a waiver | a point to confirm: the acceptance list (§6) comes first |
| 8, for a fixed blocker at the gate of a correction | a point to confirm as well: no critic runs there (C004-REQ-306), so the conductor proposes the blocker for a waiver, with the reason that nobody re-checked its fix. When P-01 does not accept it, the table of C010-REQ-217 gives the step |
| 3, for an entry that the walk of C018-IF-003 finds in the change folder, or a folder of it that the walk cannot read (*revised 2026-12-14, D-004*) | not asked, wherever the entry stands in the change folder. No agent may move or write such a name (C018-REQ-106). In the folder of a phase that the gate approves, an approval before would cover the files of the entry, which moving them out would then change; elsewhere no approval covers it, but the walk stops every gate commit of the change until it is gone, so P-01 moves it once before he is asked (C010-REQ-411). The conductor tells P-01 the entry and that he moves it out of the change folder, or makes the folder readable, and runs `gate show` again; it offers no approval without `--commit` for it |
| 8, for an open blocker of an earlier approved phase that the conductor does not propose for a waiver, or whose waiver P-01 did not accept | not asked. The conductor changes nothing in the approved phase on its own: it tells P-01 the finding and asks him whether the phase is revised, or the finding waived or rejected. The fix then starts with `sdd change revise` on that phase, with his answer as his words and this question as source |
| every other one, a changed earlier phase (3) among them | not asked; the conductor removes the cause |

A blocker of an earlier phase is waived or rejected with `sdd item set` on that phase, also from the list; `--waive` at the gate names
items of the phase at the gate only.

## §4 Gate summary

Lines of `sdd gate show`, in this order. "As before" means C001-IF-13 §1 with C004-IF-005 §1.

| Line | Content |
|---|---|
| `Gate …` | as before |
| `Files: <n>` | number of files that the approval covers |
| `Changed files since last approval: …` | `added <path>, … · modified <path>, … · removed <path>, …`; `none`; `unknown (the approval of <date> holds no file hashes)`; `no earlier approval, all files: <path>, …`. The names of unchanged files are gone |
| `IDs: …` | as before |
| `Coverage: …` | as before, with the two figures of TR-05 as `TR-05 REQ <c>/<t>` and `TR-05 NFR <c>/<t>` |
| `Lint: …` | as before, for the findings of §1 |
| `Critic: …` | per severity the number per state, states without a finding left out, `none` for a severity without one; open and fixed blockers and majors with their IDs; then, for a phase with an old report in an old-report change, the lines of C010-IF-004 §7: the entries not read as written, and one line when the report has tables that repeat findings counted as open |
| `Reviews: …` | per phase up to the one at the gate `<phase> <n> (last <date>)` with the registered reviews and the date of the last entry of that kind, joined with ` · `; `<phase> none` for a phase without one; `<phase> old report` in an old-report change whose phase has one. Then, for each file in `reviews/` that does not count (C010-IF-004 §1), ` · no review file: <name>` |
| `Earlier phases: …` | `none`, or per earlier phase `<phase> — blocker: <n> <state> (<IDs>) · major: <n> <state> (<IDs>)` with the findings in the state `open` or `fixed` that no standing waiver covers, in an old-report change those that the old reader reads as open. The blockers also stand under the causes, except in an old-report change. Outside such a change each review file of the phase that is not as registered follows, as ` · review file <file> (<state>)` with the states of ERR-CLI-025. Check 5 does not look at it, so it refuses nothing here; as it may hold a blocker, the conductor has an unregistered one registered before it asks the gate question (C010-IF-012 §2) |
| `Open markers: …` | as before |
| `Open items (<n>):` | one line per open item: `<finding ID or reference> — <severity or marker type> — <state> — since <date>`; the state of a marker is `open`; a fixed finding or a marker with a standing waiver adds ` — waiver stands`; `none` when there is no item. The date of a finding is that of its first entry, `unknown` in an old-report change; that of a marker: C010-IF-005 §6 |
| `Stale: …` | as before |
| `Proposed waivers: …` | `none`, or one line per `--propose`: `<item> — conductor's reason: "<text>"`. A proposal records nothing and settles no cause |
| `Impact since last approval: …`, `Downstream: …` | as C004-IF-005 §1, now under the condition that the phase has a record in `approvals.json`, whatever its status |
| `Correction check: …` and the lines after it | as C004-IF-005 §1 |
| `Causes of refusal: …` | `none, nothing stands against the approval`, or `(<n>):` and one line per cause of §3: `<code> <what>`, one line per finding, marker, file or phase, a lint finding in its form of §2, a finding of an earlier phase with its phase first |

```text
Gate G2 — CHG-010 "Reliable records and role tools" — phase 10-spec (status: in-review)
Files: 47
Changed files since last approval: modified 10-context/scope.md, 50-interfaces/gate-delta.md
IDs: AC 67 · COMP 19 · CON 14 · IF 12 · NFR 3 · REQ 65 · TS 250 · US 32
Coverage: TR-01 32/32 · TR-02 65/65 · TR-03 67/67 · TR-04 3/3 · TR-05 REQ 65/65 · TR-05 NFR 3/3
Lint: 0 error · 2 warn · 1 info
Critic: blocker: 2 resolved · major: 1 open (CR-9), 1 fixed (CR-5), 6 resolved · minor: 1 open, 2 rejected
Reviews: 00-ideation 1 (last 2026-12-01) · 10-spec 3 (last 2026-12-11)
Earlier phases: 00-ideation — major: 1 open (CR-4)
Open markers: 1 [NEEDS CLARIFICATION] (Q-retention-01 at 30-nfr/nfr.md:44)
Open items (4):
  CR-5 — major — fixed — since 2026-12-09
  CR-9 — major — open — since 2026-12-11
  CR-12 — minor — open — since 2026-12-11
  Q-retention-01 — NEEDS CLARIFICATION — open — since 2026-12-10
Stale: no · Previous approval: 2026-12-12 (sha256:9f86d081…)
Proposed waivers:
  Q-retention-01 — conductor's reason: "the answer depends on the pilot of January"
Impact since last approval: modified C010-REQ-104
Downstream: C010-AC-104.1, C010-US-101
Causes of refusal (3):
  ERR-CLI-011 Q-retention-01 at 30-nfr/nfr.md:44
  ERR-CLI-012 CR-5 (major, fixed, not re-checked)
  ERR-CLI-012 CR-9 (major, open)
```

## §5 Gate log row

The six columns and the rows written before stay. Decision, Waivers and Usage cells follow C004-IF-005 §2, with two changes: the
Waivers cell names the items of the running call and then every other item whose standing waiver keeps a cause of §3 away, each
once; the Decision cell reads `**Approved with waivers**` only when P-01 chose so, that is when the call has a `--waive`. After an
acceptance list P-01 normally chooses Approve, since the list has settled the causes; he chooses Approve with waivers to accept one
more item in the same answer, such as an open minor or an assumption (C010-REQ-214).

The cell "Words of approver" holds these parts that the call gives, in this order, joined with ` · `:

| Part | When |
|---|---|
| `P-01's words: "<words>"` | P-01's words are given |
| `Conductor's reason: "<reason>"` | a reason is given |
| `Defects: D-001, D-002` | a Revise that names defects (C010-REQ-308) |
| `No defect causes it` | a Revise with `--no-defect` |

Each text stands on one line: a line break becomes one space, `|` becomes `\|`, nothing else changes. The texts as given stand in
the decision entry of the state log, which every gate event writes (C010-IF-002, `gate`).

## §6 Acceptance list

The one list that the conductor shows before the gate question when the remaining causes are points to confirm (C010-REQ-211). It is
part of the gate, which is open by then (C010-IF-003 §5). It has an ID (`Q-confirm-<nn>`) and is logged with its answer in the questions
log of the phase, or of the first phase that the gate approves, before anything is recorded.

**Status of the phases.** Before a gate the conductor sets the phase `in-review`. At the gate of a correction it changes no status: the
revised phase stays `in-revision`, the later approved ones stay `stale`, and a phase whose gate was open when P-01 ordered the correction
stays `in-review`. So the correction is open up to the approval, every `gate show` prints its check (C004-IF-005 §1), and the approval
finds the phases of C004-REQ-309. Revise and Stop are recorded there on the phase that the correction revised. The kind of such a Revise
follows C004-REQ-301 and C004-REQ-302; with `revision` it is the switch, which ends the correction.

| Element | Form |
|---|---|
| Entry per open major | `<phase> CR-<n> — <one line on the finding>` |
| Entry for all fixed majors | `<phase> Fixed, nobody re-checked them: CR-<n>, CR-<n>` |
| Entry per proposed waiver | `<phase> <item> — waive? Conductor's reason: "<reason>"`, for each item that the conductor gave to `gate show` with `--propose`, and for a blocker of an earlier phase that it proposes to waive |
| Which majors | those that `gate show` names under ERR-CLI-012; a major whose waiver stands is not among them |
| How to go on | beside the list, one choice: `Go on` (what is ticked is accepted, the rest is worked on), `Revise`, `Stop`; none is recommended, as at the gate question |
| Question tool | one round of up to four questions: at most three lists of four entries with several answers allowed, then the choice. More entries follow in further rounds, each with the choice; where the tool needs two entries, `None of these` is the second |
| Plain text | only where the wiring section of the host keeps the text form, OpenCode today (C020-IF-006 §2): the entries numbered through, then the three choices; P-01 gives the numbers of the entries that he accepts, one of the choices, or both. Numbers alone mean `Go on`. On a scheduling host the list stands in the reply only where the question tool is absent, refused or failing, with the statement and the way out of C020-IF-006 §1, and no typed answer counts (*revised 2026-12-14, CHG-020*) |
| What counts as an answer | one given choice, given where the wiring section of the host lets an answer count (C020-IF-006 §2): exactly one of the three, through the question tool or, where the host keeps the text form, also typed as the next message, alone or with numbers; or numbers alone in plain text there, which mean `Go on` (*revised 2026-12-14, CHG-020*). Everything else but a rejection (next row), such as a question, a remark, a choice that he takes back or no answer, is no decision, also with ticks beside it: it is not logged as the answer, nothing is recorded, no step of C010-REQ-217 follows, and no fix check is used up. The conductor answers it and asks the same list again |
| Rejection in his own words | words that reject a finding of the list, such as "CR-9 is wrong, that is how I want it", alone or beside a choice, and given where an answer counts (previous row; on a scheduling host through the question tool, its free text included; *revised 2026-12-14, CHG-020*), are his decision on that finding. The conductor logs them, beside a choice as part of the answer, alone under a question ID of their own (C010-IF-003 §5), and records them with that question as source by `sdd item set … --state rejected --by P-01` before any step follows (for a blocker see also C010-REQ-219, in an old-report change C010-IF-004 §7). No step of C010-REQ-217 follows for the finding, and without a choice the list is asked again with the points that are left. When it is unclear whether his words reject a finding, for example because he ticked it too, the conductor asks him and records nothing before his answer |

**Recorded** with one call per phase, whatever he chose beside the list:
`sdd item set <NNN> <phase> --item <item> … --state waived --by P-01 --source Q-confirm-<nn>`, with one `--item` per accepted finding or
item and one `--note` each, the text of the entry that he ticked. Revise and Stop are then recorded as at the gate question, with
`gate record` and his answer as `--note`. With `Go on` and every point accepted or rejected the gate question follows; for any other
point the conductor takes the step of C010-REQ-217. For a fix round it sets the phase back to `draft`. In a correction the status stays, and
a fix that goes beyond a correction needs the switch first (C004-REQ-302). A fix check changes no file of the phase.

## §7 Gate G0

`sdd gate constitution` (C010-IF-001) writes `_constitution/constitution.md` only:

| Decision | `status` | Row added to the table of `## Approval` |
|---|---|---|
| `approve`, `approve-with-waivers` | `approved` | Decision cell `**Approved** (text sha256:<hex>)` or `**Approved with waivers** (text sha256:<hex>)` |
| `revise`, `stop` | unchanged | Decision cell `**Revise**` or `**Stop**` |

The row holds the date, `G0 (constitution, v<version>)` from the frontmatter, the decision, and P-01's words, the reason and the
approver as `P-01's words: "<words>" · Conductor's reason: "<reason>" (<approver>)`. A missing section is added at the end with the
head `| Date | Gate | Decision | Words of approver |`; where the table has more columns, the cells beyond these four hold `—`.

**Hash of the constitution text:** the text without frontmatter and without the section `## Approval` (from its heading to the next
heading of level 1 or 2), lines normalised as in C010-IF-005 §2 step 2, trailing empty lines dropped; SHA-256 in lowercase hex.

**Approved text.** The present text is the one that P-01 last approved when the last row of the table whose Decision cell starts with
`**Approved` holds a hash and it equals the hash of the present text. A row without a hash, such as one typed by hand or
written before CHG-010, approves no text that the CLI can tell.
