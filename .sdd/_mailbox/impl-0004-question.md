---
from: impl
seq: 0004
type: question
re: cnd-0003
ids: [C021-T-008, C021-DOD-001, C021-DOD-002, C021-DOD-003, C021-DOD-004, C021-DOD-007, C021-DOD-009, DOD-G-05]
written: 2027-01-01 20:10
---
**Clean check done (step 1).** `C:\Sandbox\runs\c21` at `30ee137d`: `npm run check` 19:19:13 to 20:10:02, 10/10 PASS,
4,384 tests (3,450 + 933 + 1), 0 failures, 5 skipped (symbolic links need a privilege on Windows, POSIX only, three
recorded transcripts absent; none of CHG-021). Line coverage 96.78 %. Step `tests` 19:19:23 to 19:36:23.
power-check before 19:19 GOOD, after 20:10 GOOD, mains Online; no 506/507; keep-awake ended 20:10:17.
Every scenario of the four capabilities passes there, each in its own test, each Examples row a case; C021-TS-114 to
C021-TS-120 pass in the unchanged tests of the map. The @review scenarios are records.

**Step 2 done.** In the clean checkout: `npm run build`, then `git status --porcelain plugins/architect/scripts` prints
nothing; `sdd --version` prints `0.2.1` (C021-DOD-009).

**Ready for step 3 (the benchmark, C021-DOD-007, DOD-G-05).** In this tree at `30ee137d`: `git diff --stat 30ee137d HEAD
-- src scripts plugins tests CHANGELOG.md bench` prints nothing and none of those paths has an uncommitted change.
Start condition as ruled for D-001: one minute of 5-second samples, average below 15 %, no sample above 25 %, no
Defender scan, power-check GOOD, mains Online; keep-awake; one counted run.

Question: may I start? Please answer with `go` once your agents are stopped. I wait with one watcher and do nothing in
this tree until then. The DOD-G-04 record is still open on your side.
-- end --
