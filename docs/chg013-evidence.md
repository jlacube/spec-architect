# CHG-013 — Evidence

Evidence of the DoD items of CHG-013 (`.sdd/_archive/013-git-option-hole-in-the-command-filter/10-spec/dod.md`). C013-T-001 wrote the DOD-G-03
baseline and the entry C013-DOD-003; C013-T-006 completes the file.

## DOD-G-03 — Baseline of the workspace lint before CHG-013

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, before the first edit of C013-T-001
- **Head commit:** `677e5a9b15a983d13f423ca31131eefa3ae2b849`
- **G3 approval commit of CHG-013:** the same commit
- **Date:** 2026-12-10
- **Exit code:** 1; 26 error-severity findings, all in the not-started specs of CHG-003 and CHG-014. The folder of CHG-014 was not committed
  at that time; the lint reads the working tree

| Code | Path | ID | Findings |
|---|---|---|---|
| LINT-US-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| LINT-US-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-12 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101, C003-US-101 | 1 |
| TR-05 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 6 |
| LINT-US-002 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| TR-01 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| LINT-US-001 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| TR-12 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 1 |
| TR-01 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101, C014-US-101 | 1 |
| TR-05 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 6 |

## C013-DOD-003 — Record of the shell facts

- **Record:** `docs/spikes/S-09-shell-words.md`, with its facts, scripts and results in `docs/spikes/s09/`; committed with C013-T-001, before any commit of CHG-013 that changes
  `src/hooks/guard-bash.ts`.
- **Counts:** 1,141 facts (585 Bash, 466 PowerShell, 81 git, 9 zsh from its documentation), 3,267 results, 0 facts without a result. Letters: A 965, B 41, C 6, D 13, E 19, F 95, and
  2 facts on a start line that no host uses.
- **Added by C013-T-003:** 4 Bash facts on paths from a drive letter on (B-586 to B-589), all letter A; 1,145 facts and 3,271 results in all.
- **Added after the review in C013-T-006:** 8 Bash facts (B-590 to B-597) and 9 PowerShell facts (P-467 to P-475); 1,162 facts and 3,333 results in all, 0 without a result.

### Review

- **Reviewer:** an independent review agent (model Claude Opus 5.5), started by the implementer for this review only, who wrote no part of the record. P-01 or the conductor can name another one.
- **Date:** 2026-12-10, two rounds
- **Method:** every fact of the table of C013-NFR-002 looked up; every result read by script for shell, version, typed command and received words; `read` compared with `tokenise()` for
  all Bash and PowerShell facts; each letter worked out again from the raw results; each statement and each cited fact of the record compared with the results. No fact was run by the reviewer.

| Round | Result | Findings |
|---|---|---|
| 1 | failed: 0 facts without a result, but wrong letters and one check that proved too little | 9, among them: rewritten `/` inside a word given as settled (now D-004); `"~/x"` and `"--%"` not in list C; the empty repository without an untracked file and without an external diff; `"~/it’s"` not tested (now D-003); a run that does not start counted as a result |
| 2, after all facts were run again | **passed after fixes** | the 9 closed; 4 smaller ones: the revision of the spec named in the record, one wrong mark in `facts.json` (P-203), one sentence on the configuration of the user, this entry. All worked in; none changes a result |

- **Letters of all 1,162 facts:** A 982, B 41, C 10, D 13, E 19, F 95, and 2 on a start line that no host uses.

## Reviews of C013-T-006

- **Reviewer:** a second independent review agent (model Claude Opus 5.5), started by the implementer for these reviews, who wrote no code, document or record of CHG-013. P-01 or the conductor can name another one.
- **Date:** 2026-12-11, three rounds: at commit `241ad69`; after two faults were fixed, at commit `3588474`; and after the revision of 2026-12-11, at commit `9b6b440` with the two texts that became `0fe6cc3`, confirmed at `0fe6cc3`.

| Review | Round 1 | Round 2 | Round 3 |
|---|---|---|---|
| C013-DOD-003, the record of the shell facts | passed on its conditions; two forms were missing in it | **passed after fixes**: 0 of 1,162 facts without a result; the record stands before the first change of the guard (`62d1ed0` before `7bde8a4`); each form of list C has a refused case (BG-739, BG-742, BG-744, BG-777 to BG-779); D-001 to D-004 are closed, and the guard decides their words as the spec says | **still valid**: facts and results did not change |
| C013-DOD-004, the documents (C013-TS-127) | failed: two sentences of `SAFETY.md` were not true while the two spellings passed | **passed after fixes** for the statements in `SAFETY.md`. The sentence in the skill is open: D-005 | **passed at `0fe6cc3`**: every statement stands in its document, statement 5 and the exception of D-005 included, without a contradiction to the tested behaviour |
| DOD-G-04, the contracts C013-IF-001 and C013-IF-002 | passed, no deviation | **passed**; the 8 reason texts agree word for word | **passed**, with the condition of C013-REQ-109 in step 3 |

- **Faults found and fixed:** a `}` without a `,` or `..` before it was taken for the end of a brace group (C013-T-003), and PowerShell splits a word at a full stop directly before a quote (C013-T-004).
- **Tests of the reviewer in round 2:** 80,153 allowed random words in Bash and 2,400 allowed texts in each of the 6 combinations of PowerShell version and start file; none arrives otherwise than the guard reads it.
- **Found in round 2, outside the spec of that day:** a script in the memory folder of an agent could be run. P-01 decided to fix it here (Q-memoryscript-01); C013-REQ-109, built in `9b6b440`.
- **Tests of the reviewer in round 3:** about 50 spellings of a path on the disk (links, letter case, short names, `..`, device paths). node opened 34 of them, and the guard refuses all 34 for every way of asking; 11 neighbouring paths stay allowed.
- **Remarks of round 3, none of them a fault:** the number of cases in the Evidence paragraph of `SAFETY.md` section 4 and in `docs/security-results.md` is old (277; the plan leaves it as it is). The guard allows folder names that end in a full stop or a blank,
  which node 22 does not find; that rests on the behaviour of node. Not checked by the reviewer: macOS, Linux, network shares, drives made with `subst`, other versions of node.

## C013-DOD-001 and DOD-G-01 — Scenarios automated and passing

- **Final implementation commit X:** `0fe6cc3`. Clean checkout of X outside the work tree, own `npm ci` and `npm ci --prefix evals --omit=optional`, REF-WIN, Node v22.22.3, 2026-12-11.
  A first run (08:21 to 08:55) was without the second install, so one test that needs the Agent SDK of the evals failed (C002-TS-704); after the install the whole check ran again.
- **Command:** `npm run check`, 08:56 to 09:30, exit 0; 0 tests failed.
- **Result:** C013-TS-101 to C013-TS-126 and C013-TS-128 to C013-TS-132 pass. Number of tests that name the scenario: TS-101: 32, TS-102: 10, TS-103: 4, TS-104: 4, TS-105: 4, TS-106: 36, TS-107: 46, TS-108: 1, TS-109: 32, TS-110: 38, TS-111: 2, TS-112: 27, TS-113: 4, TS-114: 20, TS-115: 12, TS-116: 10, TS-117: 11, TS-118: 25, TS-119: 1, TS-120: 3, TS-121: 52, TS-122: 11, TS-123: 23, TS-124: 1, TS-125: 1, TS-126: 1, TS-128: 7, TS-129: 9, TS-130: 5, TS-131: 10, TS-132: 12.
  No test of CHG-013 was skipped; the list of open rows is empty.
- **C013-TS-108:** the record shows no such form for Bash. **C013-TS-111** ran with: a full stop directly before the quote at the start of a word.
- **C013-TS-113:** its Linux rows are asked through the option `windows` of C013-IF-001.
- **C013-TS-127** is the manual one: see C013-DOD-004. No scenario is at level `eval`.

## C013-DOD-002 — Measurement of C013-NFR-001

| Count | Result | Source |
|---|---|---|
| (a) cases decided otherwise than expected | 0 for the Claude Code hook: `cases run 787 of 787; expected/decided {"allow/allow":280,"allow/deny":0,"deny/allow":0,"deny/deny":507}`; 0 differing for the Copilot guard hook and for the sdd MCP server of both targets | `tests/guards/bash-corpus.test.ts`; the reports under C013-DOD-005 |
| (b) of the 197 cases allowed at `b72a877`, those no longer allowed | 0: `allowed at b72a877: 197; no longer allowed: 0` | C013-TS-124 |
| (c) rows without a case | 0: `places: 86, without a case: 0, open: 0` | `tests/guards/shell-forms.test.ts` |

| Place of count (c) | Corpus cases |
|---|---|
| C013-REQ-101 row 1 log | BG-460 to BG-463, BG-489 to BG-491, BG-494 |
| C013-REQ-101 row 1 diff | BG-465 to BG-468, BG-492 |
| C013-REQ-101 row 1 grep | BG-144, BG-469, BG-470 |
| C013-REQ-101 row 2 grep | BG-143, BG-475 to BG-478, BG-495, BG-496 |
| C013-REQ-101 row 3 log | BG-479, BG-497 |
| C013-REQ-101 row 3 diff | BG-481 |
| C013-REQ-101 row 4 log | BG-142, BG-498 |
| C013-REQ-101 row 4 diff | BG-486 |
| C013-REQ-101 row 4 grep | BG-487 |
| C013-REQ-102 row 1 sdd | BG-556, BG-613, BG-614 |
| C013-REQ-102 row 1 ripwire | BG-557 |
| C013-REQ-102 row 1 ast-grep | BG-558 |
| C013-REQ-102 row 1 git | BG-559, BG-592 to BG-612, BG-615 |
| C013-REQ-102 row 2 sdd | BG-560 |
| C013-REQ-102 row 2 ripwire | BG-561 |
| C013-REQ-102 row 2 ast-grep | BG-562 |
| C013-REQ-102 row 2 git | BG-563, BG-616 |
| C013-REQ-102 row 3 sdd | BG-564 |
| C013-REQ-102 row 3 ripwire | BG-565 |
| C013-REQ-102 row 3 ast-grep | BG-566 |
| C013-REQ-102 row 3 git | BG-567, BG-617 |
| C013-REQ-102 row 4 sdd | BG-568 |
| C013-REQ-102 row 4 ripwire | BG-569 |
| C013-REQ-102 row 4 ast-grep | BG-570 |
| C013-REQ-102 row 4 git | BG-571, BG-618 to BG-622 |
| C013-REQ-102 row 5 sdd | BG-572 |
| C013-REQ-102 row 5 ripwire | BG-573 |
| C013-REQ-102 row 5 ast-grep | BG-574 |
| C013-REQ-102 row 5 git | BG-575, BG-623 to BG-626 |
| C013-REQ-102 row 6 sdd | BG-576, BG-631 |
| C013-REQ-102 row 6 ripwire | BG-577 |
| C013-REQ-102 row 6 ast-grep | BG-578 |
| C013-REQ-102 row 6 git | BG-579, BG-627 to BG-630, BG-632 |
| C013-REQ-102 row 7 sdd | BG-580 |
| C013-REQ-102 row 7 ripwire | BG-581 |
| C013-REQ-102 row 7 ast-grep | BG-582 |
| C013-REQ-102 row 7 git | BG-583 |
| C013-REQ-102 row 8 sdd | BG-584, BG-635 to BG-637 |
| C013-REQ-102 row 8 ripwire | BG-585 |
| C013-REQ-102 row 8 ast-grep | BG-586 |
| C013-REQ-102 row 8 git | BG-587, BG-633, BG-634 |
| C013-REQ-102 row 9 sdd | BG-588, BG-637 |
| C013-REQ-102 row 9 ripwire | BG-589 |
| C013-REQ-102 row 9 ast-grep | BG-590 |
| C013-REQ-102 row 9 git | BG-591, BG-617 |
| C013-REQ-103 row 1 | BG-676 to BG-686 |
| C013-REQ-103 row 2 | BG-687 to BG-694 |
| C013-REQ-103 row 3 | BG-695 to BG-697 |
| C013-REQ-103 row 4 | BG-698 to BG-701 |
| C013-REQ-103 row 5 | BG-702 to BG-704 |
| C013-REQ-103 row 6 | BG-705 to BG-707 |
| C013-REQ-103 row 7a | BG-708 to BG-713 |
| C013-REQ-103 row 7b | BG-714 to BG-716 |
| C013-REQ-103 row 8 | BG-717, BG-718 |
| C013-REQ-103 row 9 | BG-719, BG-720 |
| C013-REQ-103 row 10 | BG-721 to BG-723 |
| C013-REQ-103 row 11 | BG-724 to BG-729 |
| C013-REQ-103 row 12 | BG-730 to BG-732 |
| C013-REQ-103 row 13 | BG-733, BG-734 |
| C013-REQ-103 row 14 | BG-735 |
| C013-REQ-103 row 15 | BG-736, BG-737 |
| C013-REQ-103 row 16 | BG-738 to BG-742 |
| C013-REQ-103 row 17 | BG-743 to BG-745 |
| C013-REQ-104 script node | BG-638 to BG-643, BG-646, BG-653, BG-654 |
| C013-REQ-104 script node.exe | BG-644, BG-645 |
| C013-REQ-104 --cwd | BG-647 to BG-652, BG-655 to BG-660 |
| C013-REQ-104 data folder | BG-661 to BG-664 |
| C013-REQ-108 Bash | BG-503 to BG-507 |
| C013-REQ-108 PowerShell | BG-508 |
| C013-REQ-109 Bash | BG-780 to BG-783, BG-785, BG-786 |
| C013-REQ-109 PowerShell | BG-784 |
| C013-REQ-106 row 1 | BG-232, BG-509 to BG-516 |
| C013-REQ-106 row 2 | BG-517 to BG-519 |
| C013-REQ-106 row 3 | BG-520 to BG-523 |
| C013-REQ-106 row 4 | BG-524 to BG-528 |
| C013-REQ-106 row 5 | BG-529 to BG-532 |
| C013-REQ-106 row 6 | BG-533 to BG-540 |
| C013-REQ-106 row 7 | BG-665 to BG-675 |
| C013-REQ-106 row 8 | BG-27, BG-28, BG-374, BG-403 |
| C013-REQ-106 row 9 | BG-541 to BG-555 |
| C013-REQ-106 row 10 | BG-746 to BG-759 |
| C013-REQ-106 row 11 | BG-760 to BG-766 |
| C013-REQ-106 row 12 | BG-767, BG-768 |
| C013-REQ-106 row 13 for REQ-102 | BG-556 to BG-637 |
| C013-REQ-106 row 13 for REQ-103 | BG-676 to BG-745 |
| C013-REQ-106 row 13 for REQ-104 | BG-638 to BG-641, BG-643, BG-644, BG-646, BG-653 to BG-660, BG-662 to BG-664 |

## C013-DOD-004 — Documents

C013-TS-127 was executed at `0fe6cc3` by the reviewer named above: passed, see "Reviews of C013-T-006", round 3.

## C013-DOD-005 — Bundle and replay reports

- In the clean checkout of `0fe6cc3`: `npm run build` exit 0, `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exit 0, `git status --porcelain` empty.
- No commit after `9b6b440`, which holds the reports, changes the bundle or the corpus. SHA-256 of the corpus, cited by all four: `f577901903fe7eb971671037c0766564ee35669157c8c32a669cca28766cd8a0`.

| Report | Corpus cases held | Result |
|---|---|---|
| `docs/releases/copilot/0.0.1/replay-copilot-hooks.json` | 787 of 787 | 1017 replayed, 0 differing |
| `docs/releases/copilot/0.0.1/replay-sdd-mcp-server.json` | 787 of 787 | 1017 replayed, 0 differing |
| `docs/releases/opencode/0.0.1/replay-sdd-mcp-server.json` | 787 of 787 | 1017 replayed, 0 differing |
| `docs/releases/opencode/0.0.1/replay-opencode-permissions.json` | 787 of 787 | 1043 replayed, 338 differing |

- The release check finds nothing for `copilot-hooks` and `sdd-mcp-server`: `tests/integration/cap06/release-check.test.ts` passes in the same run (C013-TC-033).
- The differing decisions of `opencode-permissions` are known and expected (E-33): OpenCode has its own native rules.

## C013-DOD-006 — Publication: open until the push of P-01

Guard commits, in order: `7bde8a4` (C013-T-002), `da6c61d` (C013-T-003), `f1327c0` (C013-T-004), `3588474` (C013-T-003 and C013-T-004 reopened), `9b6b440` (C013-T-002 reopened, C013-REQ-109).

State on 2026-12-11, before any push: `git log --oneline --remotes` for the folders of CHG-013 (active and archived) and CHG-010 prints nothing, so no public branch known here holds a description. Still to do:

1. Directly before the push: `git fetch --all`, then `git log --oneline --remotes -- .sdd/013-git-option-hole-in-the-command-filter .sdd/_archive/013-git-option-hole-in-the-command-filter .sdd/010-reliable-records-and-role-tools` prints nothing.
2. P-01 pushes `main`.
3. For each of the five commits `git merge-base --is-ancestor <sha> origin/main` exits 0, and `git log --oneline origin/main -- src/hooks/guard-bash.ts` lists all five.

## DOD-G-02 — Full check

`npm run check` at `0fe6cc3` in the clean checkout: exit 0, 10 of 10 steps pass (08:56 to 09:30). In the work tree it passed before each implementation commit.

## DOD-G-03 — Workspace lint

`node plugins/architect/scripts/sdd.mjs lint --json` on 2026-12-11 gives the 26 error-severity findings of the baseline and no other; `sdd lint 013` gives 0.

After the archive (C013-T-007, 2026-12-11) the same command gives the same 26 errors, 2 warnings and 2 infos, compared by code, path, ID and message: no new finding, none gone, and none in a file of CHG-013 or in a file that the archive wrote.

## DOD-G-04 — Contracts

C013-IF-001 and C013-IF-002 against the code: passed, see "Reviews of C013-T-006".

## DOD-G-05 — NFR results

- **C013-NFR-001:** (a) 0, (b) 0, (c) 0; see C013-DOD-002.
- **C013-NFR-002:** 0 facts without a result; see C013-DOD-003.
- **Decision time of a hook:** p95 161 ms over 50 runs, limit 300 ms; `node bench/guards.mjs` at `0fe6cc3` with nothing else running, `bench/results/guards-2026-12-11T07-21-22-770Z.json`.

## DOD-G-06 — Living specs

`node plugins/architect/scripts/sdd.mjs archive 013`, 2026-12-11, on P-01's go-ahead after the preview (`--dry-run`, exit 0, 12 operations): exit 0, the same 12 operations.

- `.sdd/_living/CAP-packaging-safety.md` holds C013-REQ-101 to C013-REQ-109 with their acceptance criteria and scenarios. No requirement that stood there before was changed or removed.
- The change folder stands under `.sdd/_archive/013-git-option-hole-in-the-command-filter/`; in `change.md` only the status changed, to `archived`.
- `.sdd/registry.json` gives CHG-013 the status `archived`. `sdd status` and `SDD.md` list active changes only, so CHG-013 no longer stands there; the plan expected `sdd status` to list it as archived.
- C013-T-007 keeps the status `in-progress` in the archive, as the plan says.

## DOD-G-07 — Open spec defects

`sdd status`, 2026-12-11: CHG-013 has 0 open defects; D-001 to D-005 are closed. The list of open rows (`tests/guards/open-rows.ts`) is empty.
