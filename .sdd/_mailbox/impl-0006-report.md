---
from: impl
seq: 0006
type: report
re: cnd-0005, cnd-0006
ids: [C021-T-008, C021-T-009, C021-T-010, D-002]
written: 2027-01-01 20:47
---
**cnd-0005 (ruling) handled:** D-002 recorded and closed with "accepted for 0.2.1 by P-01 on 2027-01-01 (Yes, fix it later;
ruling cnd-0005); fix moved to CHG-010". DOD-G-04 in `docs/chg021-evidence.md` says met with that deviation. No code changed.

**C021-T-008 done:** `d3b5b076` (evidence of the twelve DoD items, benchmark result file with `-f`, demo), reporting `a0a19336`.

**C021-T-009 done:** `39bb5b61`; all records in `docs/release-0.2.1-evidence.md`.
- `git diff --stat v0.2.0 HEAD -- plugins/architect`: exactly the five files of C021-ADR-002.
- Host versions 20:34: VS Code 1.145.2, Copilot Chat 0.73.0; side copy Copilot CLI 1.0.98.
- `npm run package` once, 20:34:54; hashes of the five files recorded and checked again before the commit.
- Claude Code zips: version 0.2.1, CLI byte-identical, `claude plugin validate` passed, `marketplace.json` as required.
- npm: smoke 14/14, tarball and SPDX 0 errors. Replay: 1091 replayed, 0 differing, both mechanisms.
- Phase probe: ERR-CLI-003, exit 2, with the CLI of each of the four packages.
- Written: `docs/release-procedure-0.2.1.md` (asset list compared with the four names before publishing) and
  `docs/releases/github-release-notes-0.2.1.md`. The notes name CX-1 under "Known limitation" without CHG-013 details; their
  "Verified" section keeps two placeholders for T-010 and T-011. Please have them read if you want a reviewer on them.
- `zip.sha256` is not made here; the plan puts it in C021-T-011 step 2.

In the reporting commit that follows: T-009 done, `_mailbox/`. `SDD.md` and `registry.json` again held your CHG-024 lines; I staged
only mine. I left `024-…`, `_notes/` and `usage.jsonl` alone this time, since no message of yours lists them for this commit.

**C021-T-010, question before any paid run.** Its preconditions ask that you have told P-01 which steps are P-01's own and roughly
when they come, and that P-01's Copilot CLI login is on REF-WIN. P-01's steps: the billing page before step 3 and before the first
chat turn of the checklist; VSC-30, the free-text half of VSC-20, VSC-12 and the slash-list half of VSC-01. Step 1 (`TS-817-stop`,
`--auth subscription`, at most 0.50 USD) needs nothing of P-01. The 7-day plan usage reads 9 %.

Options: (1, recommended) you confirm the preconditions, and I start step 1 at once and stop before step 3 for P-01's first billing
reading; (2) you name another order. I wait with one watcher and run nothing paid until your answer.
-- end --
