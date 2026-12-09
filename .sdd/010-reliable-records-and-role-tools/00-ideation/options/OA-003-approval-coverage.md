---
id: C010-OA-003
artifact: ideation/option-analysis
change: CHG-010
phase: 00-ideation
status: draft
title: "What an approval covers"
---

# C010-OA-003 — What an approval covers

## Problem

Decide which edits after a gate make the approved phase `stale`. The approval stores a hash of the phase folder, and a
different hash later means the phase must be approved again (C001-REQ-810). The present hash covers the wrong things:

- **Links are not covered.** The hash drops all frontmatter (`src/model/frontmatter.ts:48-53`), and the hash of a task
  ID covers its body only (`src/model/graph.ts:167-171`). In a full change, `depends_on`, `implements` and
  `verified_by` can change after G3 with no trace: the plan stays `approved`, and the list of changed IDs does not name
  the task (`C-06`). Five defects of the reviewed project concern data held there. In a lite change these fields are
  body lines and are covered already (C005-IF-005).
- **Process logs are covered.** Every file of the folder except two generated ones is hashed
  (`src/gate/hash.ts:12`, `:19-31`), so logging an answer or a review makes an approved phase stale.

Binding constraints: the result is computed by the CLI (principle 2); `sdd task set` must keep working on an approved
plan, so `status` and `report` stay outside; CHG-004's lists of changed IDs, review baselines and packs use the same
per-ID hashes (C004-IF-004 §1, §2), so the hash of an ID and the hash of its phase must follow one rule.

Out of scope here: whether a stale phase always makes the later ones stale, and the plan's trace rules that refuse the
spec gate (`C-07`). Either can be settled with any candidate.

Approvals recorded with today's rule exist. In this repository CHG-004 and CHG-008 have all three phases approved;
archived changes are never checked (`src/cli/commands.ts:325`). Approvals do not record which rule made the hash
(C005-REQ-122). Every candidate that changes the rule needs one of these treatments:

1. **Numbered rule:** `approvals.json` and `review-baseline.json` record the rule's number; no number means today's
   rule. An old approval is checked with the old rule until its phase is next approved. No gate is repeated.
2. **One re-approval:** every approved phase goes stale once. P-01 chose this in C005-REQ-122, where no approved change
   of this repository was affected. Here it would hit every approved phase of every user, with no content change,
   which is the cost that `C-05` reports.
3. **Automatic conversion:** the CLI replaces old hashes by new ones. Links that changed unseen since the approval
   would then count as approved.

The scores assume treatment 1.

## Criteria

| Criterion | Weight |
|---|---|
| Catches every change that matters | 30% |
| No stale phase without a real change | 25% |
| Keeps existing approvals valid | 15% |
| Fits CHG-004's lists of changed IDs | 15% |
| Low build effort, simple rule | 15% |

## Candidates

- **A — Links in, process logs out:** the hash covers the text of every file, as today, plus every frontmatter key that
  holds IDs, as the trace model reads them (`src/model/graph.ts:221-231`), without `report`, plus the archive-task
  marker. Questions logs and critic reports are left out by fixed file name. The hash of an ID defined by frontmatter
  includes its links.
- **B — Stale only when an ID changed:** no phase hash; the stored per-ID hashes, with links, are compared, and a phase
  goes stale when an ID was added, changed or removed.
- **C — All frontmatter except `status` and `report`:** as A, but every other key counts too, such as `title` and
  `estimate`. Process logs are left out as in A.
- **D — Today's hash and a second hash for links:** the present hash stays as it is, and a hash of the links is stored
  beside it; either one can make the phase stale.
- **E — Keep today's hash.**

## Scores

| Candidate | Catches every change that matters | No stale phase without a real change | Keeps existing approvals valid | Fits CHG-004's lists of changed IDs | Low build effort, simple rule | Weighted |
|---|---|---|---|---|---|---|
| A — Links in, process logs out | 4 | 4 | 4 | 5 | 3 | 4.00 |
| B — Stale only when an ID changed | 2 | 5 | 3 | 5 | 3 | 3.50 |
| C — All frontmatter except `status` and `report` | 5 | 3 | 4 | 4 | 3 | 3.90 |
| D — Today's hash and a second hash for links | 4 | 2 | 5 | 2 | 4 | 3.35 |
| E — Keep today's hash | 2 | 2 | 5 | 2 | 5 | 2.90 |

- **Catches.** A takes its keys from the trace model, so a new key that holds IDs is covered without a code change; it
  misses `title` and `estimate`. C misses only the fields it names. D covers the links as A does. B misses all text
  that belongs to no ID. The largest case is the interface files: an IF ID is defined by its row in
  `50-interfaces/README.md` (`src/model/graph.ts:80`), so a contract file could change after G2 unseen. E misses the
  links.
- **No false stale.** A and B leave the logs out; B also ignores edits outside any ID. In C a corrected estimate or
  title makes the plan stale, and each field that implementers may write later needs a new exception. D and E keep the
  logs in. No candidate solves `C-05`: a research note added after G1 is new content with its own ID, so it belongs in
  a revision or in the next phase.
- **Existing approvals.** D and E leave the old hash valid. A and C keep the old rule for old approvals. B must also
  keep the phase hash for them, because their per-ID hashes lack the links.
- **Fit.** With A, B and C a task whose links changed is listed as modified by `sdd changes` and `gate show`. C also
  lists tasks with a new estimate. With D the phase is stale while the list says that no ID changed.
- **Effort.** A, B and C change the phase check and the per-ID hash, and keep the old rule beside the new one. D adds
  one hash and one field.

## Sensitivity

- A leads C by 0.10. Five points of weight moved from "No stale phase" to "Catches every change" (20 % and 35 %) give
  a tie at 4.00; more puts C first. This is plausible for a reader who wants the strictest approval.
- C at 4 on false stale phases would lead with 4.15. That holds only if implementers never write a frontmatter field
  other than `status` and `report`. It is true of `sdd task set` today (`src/tracking/task.ts:135-136`), but this
  change also weighs structured evidence fields for tasks (`../../change.md`, Inherited scope, direction 11).
- B would overtake A with 4 on the first criterion (4.10). That needs the interface files and the architecture text to
  be covered by IDs of their own, which is a change of the ID scheme.

## Presented

1. A — Links in, process logs out (Recommended)
2. C — All frontmatter except `status` and `report`
3. D — Today's hash and a second hash for links

## Recommendation

**A, with the numbered rule for old approvals**, because an approval then covers what implementers rely on and a log
entry no longer reopens a gate. C's total (3.90) is within 0.10 of A's (4.00). Tie-breaker: A uses the links that the
trace model already reads, so the approval, the trace and CHG-004's change lists agree on what a change is, while C
needs an exception for every new field that implementers write.

Consequences to specify if A is chosen:

- An old approval stays valid but does not protect its links until the phase is next approved; `sdd stale check` says
  so for each such phase.
- A comparison uses the rule of the stored record, on both sides. Otherwise every task would appear as modified once.
- An sdd CLI older than this change does not know the new rule and marks phases approved with it as stale. The release
  notes must say so.
- The logs leave the hash by exact file name (`questions-log.md`, `critic-report.md`, `90-critic-report.md`), not by a
  frontmatter key, so that no other file can opt out. `handoff.md` stays inside: implementers start from it.
- An answer changed in a log after the gate no longer shows as stale. It counts only once it reaches a requirement or
  a decision, which are covered.

## Rejected

- B — Stale only when an ID changed: edits to interface files, architecture text and the hand-off would pass unseen
  after approval.
- E — Keep today's hash: the plan's links stay unprotected and log entries keep reopening gates (`C-06`).
