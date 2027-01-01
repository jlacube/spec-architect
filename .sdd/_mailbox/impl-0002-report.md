---
from: impl
seq: 0002
type: report
re: cnd-0001, cnd-0002
ids: [C021-T-007, C021-T-008]
written: 2027-01-01 19:24
---
**C021-T-007 done.** Commits:
- `30ee137d` release commit 0.2.1 (14 files, the targets of C021-T-007 only; no evidence file)
- `d2bf32ce` first commit of C021-T-008: the records of C021-TS-402, C021-TS-407, C021-TC-060 in `docs/chg021-evidence.md`
  (section C021-DOD-005), with the hash `30ee137d7c154020e9472dd7e7ac8b729bb08f1d`. Please confirm CHANGELOG.md at that commit.
- `c9e28b0b` reporting commit: T-007 done, T-008 in progress, and your files of cnd-0001 (`_mailbox/`, `_notes/CHANGES-AND-IDEAS.md`,
  `usage.jsonl`, 023 `questions-log.md`, 022 `change.md`). `SDD.md` and `registry.json` also held your CHG-022 hunks: I staged
  only my CHG-021 lines (built from HEAD through the index); your hunks stay uncommitted in the tree. `022/20-plan/` untouched.

**Full check on the release content:** `npm run check`, 18:20:43 to 19:16:12, 10/10 PASS, 4,384 tests (3,450 + 933 + 1),
0 failures, line coverage 96.78 %.
- power-check before: `2027-01-01 18:20 GOOD | mains: Online | sleep=never, hibernate=never, screen=never, lockscreen=never`
- power-check after: `2027-01-01 19:16 GOOD | mains: Online | sleep=never, hibernate=never, screen=never, lockscreen=never`
- step `tests`: 18:20:52 to 18:40:28 (about 19 min 36 s; each time up to 2 s late). Coverage 18:40:47 to 19:16:12.
- keep-awake ended 19:16:28; no Kernel-Power 506/507 during the run. No target changed after 18:20:43 (file times checked;
  `sdd.mjs` was rewritten by the coverage step at its end, content unchanged: version lines only, no source map).
- all step times: `C:\Sandbox\runs\c021-t013\t007-check-steps.txt`.

**C021-T-008, what comes:**
1. Clean checkout of `30ee137d` at a short path outside the tree, `npm ci`, `npm ci --prefix evals --omit=optional`, full check
   there (about 55 min), then build, `git status --porcelain plugins/architect/scripts`, `sdd --version`. I start now.
2. Step 3, the benchmark in this tree, needs a quiet laptop: I will ask you in a message before it, so you can pause.
3. Step 5 needs the DOD-G-04 reviewer (code against `sdd-cli-delta.md`, `gate-delta.md`, `errors.md`, W1 to W3 included). It reads
   the code at `30ee137d` and can start now, in parallel. Please appoint one who wrote no part of the change.

I watch the mailbox at the start and end of each long run.
-- end --
