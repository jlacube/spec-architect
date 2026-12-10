---
id: "C010-SPEC-STATES"
artifact: spec/state-machines
change: "CHG-010"
phase: 10-spec
status: draft
---
# C010 — State machines

Commands: C010-IF-001. Refusal codes: `../50-interfaces/errors.md`. A change of state that a table does not list is refused with
ERR-CLI-026. The state machines of phases, changes and defects of CHG-001 stay in force; section 4 adds to that of the task.

## 1. Finding

Holds for a finding of a review file. In an old-report change the state of a finding stands in the old report and is changed
there by hand, as before CHG-010, while its phase is open (C010-IF-004 §7); only P-01's waiver of it and the withdrawal of that
waiver are entries of the state log (§2).

```mermaid
stateDiagram-v2
  [*] --> open : new finding registered
  open --> fixed : conductor
  open --> resolved : critic's result resolved
  open --> waived : P-01
  open --> rejected : P-01, or conductor for a minor
  fixed --> resolved : critic's result resolved
  fixed --> open : critic's result open, or conductor
  fixed --> waived : P-01
  fixed --> rejected : P-01, or conductor for a minor
  waived --> fixed : conductor, the waiver stands
  waived --> open : P-01, or critic's result open
  waived --> resolved : critic's result resolved
  rejected --> open : P-01, conductor for his own, or critic's result open
  rejected --> resolved : critic's result resolved
  resolved --> open : critic's result open
```

| From | Event | Author | Needs | To | Effect on a waiver |
|---|---|---|---|---|---|
| (none) | `sdd review register`: a new finding | critic | the strict form | open | — |
| open, waived | `sdd item set --state fixed` | conductor | what was changed (`--reason`) and where (`--where`) | fixed | a waiver stands on |
| any state | `sdd review register`: the result `resolved` | critic | the finding exists in the phase | resolved | a waiver has no more to cover |
| any state | `sdd review register`: the result `open` | critic | the finding exists in the phase | open | a waiver ends |
| open, fixed | `sdd item set --state waived`, from the acceptance list or between gates, or `--waive` at a gate | P-01 | his words and their source | waived | begins; the entry names the state that he accepted |
| open, fixed | `sdd item set --state rejected` | conductor for a minor; P-01 for every severity | for the conductor a reason; for P-01 his words and their source | rejected | — |
| fixed | `sdd item set --state open` (set by mistake) | conductor | a reason | open | a waiver ends |
| waived | `sdd item set --state open` (taken back) | P-01 | his words and their source | open | ends |
| rejected | `sdd item set --state open` (taken back) | P-01; the conductor for a rejection of his own | as for the rejection | open | — |

1. **Results.** The critic gives a result only for a finding that its input pack names, that is an open or a fixed one
   (C010-IF-004 §8). The registration accepts a result for every state all the same, so the critic can reopen a finding that a
   later change broke again. A result that confirms the present state adds an entry and changes nothing.
2. **Ticked, then Revise.** P-01 accepts a major in the list before the gate and then chooses Revise: the waiver stands, because
   it holds for the finding (C010-DEC-004). When the fix round then fixes that finding, the conductor records `fixed`. The
   finding goes into the next input pack as a fixed one. With the result `resolved` it is settled; with no result the waiver
   still covers it, and the gate does not ask again; with the result `open` the waiver ends, and P-01 is asked again.
3. **Not ticked.** A fixed major that P-01 does not accept keeps the state `fixed` until its fix check (C010-REQ-217). Its review
   file gives the result `resolved`, which settles the finding, or `open`, which makes it an open major of the next list. The states
   do not depend on the phase being approved: a finding of an approved phase takes the same ways (C010-REQ-210).
4. **Who may reopen.** Besides the critic: the conductor, for a `fixed` that he set by mistake or a minor that he rejected;
   P-01, for his waiver or rejection.

## 2. Waiver

A waiver of a finding is the state `waived` above. For a lint finding, a marker and a finding of an old report the waiver is the only
state that the log knows.

| From | Event | Author | Needs | To |
|---|---|---|---|---|
| (none), ended | `sdd item set --state waived`, or `--waive` at a gate | P-01 | the lint reports the finding, the phase holds the marker, or the old reader reads the finding in the old report, at that moment; his words and their source | standing |
| standing | `sdd item set --state open`; for a finding also a registered result `open` | P-01; for a finding the critic too | his words and their source, or the review file | ended |
| standing, for a finding of an old-report change | `sdd gate approve` of its phase | P-01 | the decision entry of that approval, which stands after the waiver in the log | ended |

Apart from the last row a waiver does not expire. An item that is gone and comes back, such as a marker that was removed and is
written again under the same reference, is still covered: the waiver names the item, not the line. A lint finding that is named by its
path is the exception: its waiver covers the lines that the lint reported when it was given, and no line that comes later
(C010-IF-006 §2).

**Last row.** An old report has no registered result that could end a waiver, so there it holds for the approval that it was given for, as
before CHG-010. At the next approval a blocker that the report still gives as open refuses again. The row needs no entry of its own.

## 3. Review file

Holds for a file whose name has the form of C010-IF-004 §1, in a change that is no old-report change. Any other file in the folder
has no states.

| From | Event | Guard | To | Effect |
|---|---|---|---|---|
| (none) | the critic writes the file | — | written | the gate of its phase refuses (C010-REQ-106) |
| written | `sdd review register` finds a departure from the form or a secret | — | written | nothing recorded; the critic writes the file again |
| written | `sdd review register` | the file has the strict form; the change is no old-report change | registered | entries of C010-REQ-103 |
| registered | the file is changed, renamed or removed outside the sdd CLI | — | differs | the gate of its phase refuses |
| written | the critic writes the next review of the phase over it | the findings of it that still hold are taken over (C010-IF-004 §1) | written | — |
| differs | the registered text is back under the registered name | — | registered | — |
| registered, differs | P-01 or the implementer restores both files of the state log from a commit that holds them without the registration, or removes them (C010-IF-003 §6) | for the removal: no such commit exists | written | the file is registered again as it stands |

## 4. Task

The transitions of C001 (`.sdd/_archive/001-architect-agent-suite/10-spec/40-domain/state-machines.md` §3) stay. Two effects
change, and one event without a transition is added:

| From | Event | Guard | To | Effect |
|---|---|---|---|---|
| in-progress | `sdd task set --status blocked` | a reason is given | blocked | the reason goes into a field of its own, no longer into the note |
| blocked | `sdd task set` to another status | — | in-progress or dropped | that field is cleared; the note stays |
| any | `sdd task set` without a status | a note, a commit, a failing run or, for a blocked task, a reason is given | unchanged | only the given values are replaced (C010-REQ-301) |

## 5. Cause of a defect

The status of the defect (`open`, `closed`) does not depend on its cause.

| From | Event (`sdd defect update`) | Guard | To |
|---|---|---|---|
| no cause | a cause as `suspected` | the defect is open | suspected |
| no cause, suspected | a cause as `confirmed` | the defect is open; evidence of its record is named | confirmed |
| confirmed | a later cause as `suspected` or `confirmed` | as above | the state given; the earlier cause is replaced |

A defect without a cause counts as suspected where a revision asks (C010-REQ-306).
