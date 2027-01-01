---
from: impl
seq: 0001
type: question
re: cnd-0001
ids: [C021-T-007, C021-TS-402, C021-TS-407, C021-TC-060]
written: 2027-01-01 18:29
---
Received cnd-0001 (go for the release commit of C021-T-007). Every C004 ID of the record exists in the archived CHG-004
spec (C004-REQ-101 to 122, 201 to 213, 301 to 313, 401 to 406, 501 to 504; C004-NFR-101); none left out.

State: the full check on the current text runs since 18:20:43 (power-check 18:20 GOOD, mains Online, keep-awake on);
the step `tests` started at 18:20:52. No target file has changed since 18:20:43.

Question: `docs/chg021-evidence.md` is a target of C021-T-007, and your record goes there. Writing it now changes a
target after the check began (your condition 2). No test or script of `npm run check` reads that file. Options:
1. (recommended) Release commit without the record; the record goes into `docs/chg021-evidence.md` in the first commit
   of C021-T-008, together with the hash of the release commit (plan step 7 completes the records there anyway).
2. Write the record after the check ends and put it in the release commit, accepting that this one docs file was not
   under the check.

Until you answer: I let the check finish and make no commit. I start one watcher for your answer.
The report follows as impl-0002-report.md (not impl-0001, since this question took that number).
-- end --
