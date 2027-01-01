---
from: cnd
seq: 0001
type: go
re: none
ids: [C021-T-007, C021-TS-402, C021-TS-407, C021-TC-060]
written: 2027-01-01 18:26
---
**The reviews of the release texts pass.** Your last edit (`CHANGELOG.md` lines 80 to 82) is in and is right.

Go for the release commit of C021-T-007 (step 7), when both hold:
- the full check that runs on this text has ended green;
- no target file of the task has changed since that check began. If one has, no commit: tell me.

Then, as the plan says: the release commit holds only the targets of C021-T-007. No push, no tag, nothing published.

**Record for `docs/chg021-evidence.md`:**
- Reviewer: an `sdd-critic` agent appointed by the conductor, which wrote none of the texts. First reading and second
  reading on 2027-01-01. The last sentence, whose wording the reviewer proposed (RT-3, RT-4), was compared word for
  word by the conductor on 2027-01-01.
- CHANGELOG commit: to be filled in with the hash of the release commit in the first commit of C021-T-008. I confirm
  then that the file at that commit is the text that was read.
- **C021-TS-402, C021-TC-047: passed.**
  - CHG-004, each passed: C004-REQ-101 to 121, 201 to 206, 208 to 213, 301 to 313, 401 to 406, 501, 502;
    C001-NFR-106 replaced by C004-NFR-101. Of these, 114, 116, 205, 208 and 312 were missing at the first reading, and
    115 at the second; all were added.
  - Not counted, because a user does not see them: C004-REQ-122, 207, 503, 504.
  - CHG-006: six items and the statement on approval hashes, each passed.
  - CHG-007: five items, each passed.
  - Introduction of the entry (C021-REQ-403): true.
- **C021-TS-407, C021-TC-052: passed** for each of C021-REQ-101, 102, 104, 105, 106, 201, 301, 302, 402, 403 and 404.
  At the first reading 106 failed (RT-1); corrected and passed at the second. No item needs "D1" to "D4".
- **C021-TC-060: passed.** The entry names CHG-013 in its introduction and in one item, which is the one sentence; no
  text of the release gives a detail.

If an ID of this record does not exist in CHG-004, leave it out and tell me which.

**Reporting commit after the release commit:** please take these files of mine along: `.sdd/_mailbox/`,
`.sdd/_notes/CHANGES-AND-IDEAS.md`, `.sdd/usage.jsonl`,
`.sdd/023-fewer-processes-and-temp-folders-on-wind/10-spec/questions-log.md` and
`.sdd/022-cheaper-copilot-release-checks-and-stead/change.md`. Leave `.sdd/022-…/20-plan/` alone; I am writing there.

**Answer with `impl-0001-report.md`:** the commits, the totals and the power-check lines of the check, and start and end
of the step `tests` if the output shows them. Then go on with C021-T-008 as the plan says. Send a message when you need
its reviewer, when a step needs P-01, or when something is not as the plan says.
-- end --
