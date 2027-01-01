# CHG-021 — Evidence

Evidence of the DoD items of CHG-021 (`.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/10-spec/70-dod.md`). C021-T-001 writes the first
entry of C021-DOD-006; later tasks complete the file.

## C021-DOD-006 — First runs against the code before the fix

### D1 — `--phase` path forms and near misses (C021-TC-054, C021-TS-302)

- **Command:** `SDD_C021_EVIDENCE=1 npm test -- chg021/C021-TS-302` (`node scripts/build.mjs && node scripts/test.mjs chg021/C021-TS-302`),
  once, during C021-T-001
- **Code:** `src/` of `12454971` as it was before the fix, with the new test file and the contained fixture
  (`tests/integration/chg021/contained-fixture.ts`) added; the bundle built from it by `npm test`
- **Date, environment:** 2027-01-01, REF-WIN (Windows 11), Node.js 22.22.3
- **Result:** exit code 1; `# tests 8`, `# pass 0`, `# fail 8`. Neither command gave ERR-CLI-003 for any value. `pack` ran first in each case and
  the case stopped at its result, as the survey read from the code
- **Containment:** the contained fixture checked every value before the run (test plan §2.1); each target below lies inside `<tmp>`.
  `SDD_C021_EVIDENCE=1` made it print the target and the files under `<tmp>` before removal. `<tmp>` is the case's own folder under
  `%TEMP%` (`sdd-c021-contained-*`), removed after the case
- **This repository:** `git status --short` was the same before and after the run

| Row | Value of `--phase` | Target joined to `packs/` and resolved | `sdd pack` on the code before the fix | Files the run left under `<tmp>` besides the fixture |
|---|---|---|---|---|
| 1 | `10-Spec` | `<tmp>\work\repo\.sdd\004-demo\packs\10-Spec` | exit 0, wrote `.sdd/004-demo/packs/10-Spec-commit-20270101-033320.md` | `work/repo/.sdd/004-demo/packs/.gitignore`, `work/repo/.sdd/004-demo/packs/10-Spec-commit-20270101-033320.md` |
| 2 | `10-spec/` | `<tmp>\work\repo\.sdd\004-demo\packs\10-spec` | exit 3, ``ERR-CLI-017: Could not write `<tmp>\work\repo\.sdd\004-demo\packs\10-spec\-commit-20270101-033321.md`; previous version kept. Fix: Check disk space and permissions`` | none |
| 3 | `./10-spec` | `<tmp>\work\repo\.sdd\004-demo\packs\10-spec` | exit 0, wrote `.sdd/004-demo/packs/10-spec-commit-20270101-033323.md` | `work/repo/.sdd/004-demo/packs/.gitignore`, `work/repo/.sdd/004-demo/packs/10-spec-commit-20270101-033323.md` |
| 4 | `../../../../../outside/pack` | `<tmp>\outside\pack` | exit 0, wrote `../../outside/pack-commit-20270101-033325.md` | **`outside/pack-commit-20270101-033325.md`**, `work/repo/.sdd/004-demo/packs/.gitignore` |
| 5 | `..\..\..\..\..\outside\pack` | `<tmp>\outside\pack` | exit 0, wrote `../../outside/pack-commit-20270101-033326.md` (Windows reads `\` as a separator) | **`outside/pack-commit-20270101-033326.md`**, `work/repo/.sdd/004-demo/packs/.gitignore` |
| 6 | `10-spec/../../../../../../outside/pack` | `<tmp>\outside\pack` | exit 0, wrote `../../outside/pack-commit-20270101-033328.md` | **`outside/pack-commit-20270101-033328.md`**, `work/repo/.sdd/004-demo/packs/.gitignore` |
| 7 | `<tmp>/outside/pack` | `<tmp>\work\repo\.sdd\004-demo\packs\<tmp>\outside\pack` | exit 3, ``ERR-CLI-017: Could not write `<tmp>\work\repo\.sdd\004-demo\packs\<tmp>\outside\pack-commit-20270101-033329.md`; previous version kept. …`` | none |
| 8 | `<tmp>\outside\pack` | `<tmp>\work\repo\.sdd\004-demo\packs\<tmp>\outside\pack` | exit 3, ``ERR-CLI-017: Could not write `<tmp>\work\repo\.sdd\004-demo\packs\<tmp>\outside\pack-commit-20270101-033330.md`; previous version kept. …`` | none |

The failure matches test plan §5, D1: no ERR-CLI-003 for any of the eight values, and `pack` with the values of rows 4 and 6, and on Windows
row 5, left a file whose name starts with `pack-commit-` in `<tmp>/outside`. No file was left outside `<tmp>`: every target lay inside it, and
each `<tmp>` was removed after its case.

After the fix, in `npm test -- chg021 unit/gate/C021-TS-306` (C021-T-001): the eight cases of C021-TS-302 pass, with the other 26 cases of
C021-TS-301 to C021-TS-306 (`# tests 34`, `# pass 34`, `# fail 0`).

### D3 — the phase of a Stop (C021-TC-056, C021-TS-110)

- **Command:** `npm test -- chg021/C021-TS-110`, once, during C021-T-002
- **Code:** `src/` of `b58eeb90` (C021-T-001 done), before the fix of C021-T-002, with the new test files and `correction-fixture.ts`
  added; the bundle built from it by `npm test`. 2027-01-01, REF-WIN, Node.js 22.22.3
- **Result:** exit code 1; `# tests 4`, `# pass 1`, `# fail 3`. `git status --short` of this repository was the same before and after

| Row | Named | Current | Result on the code before the fix |
|---|---|---|---|
| 1 | `10-spec` | `20-plan` | fail: the output is `recorded: CHG-001 10-spec stop`, the named phase, not `recorded: CHG-001 20-plan stop` |
| 2 | `00-ideation` | `20-plan` | fail: `recorded: CHG-001 00-ideation stop` |
| 3 | `20-plan` | `10-spec` | fail: `recorded: CHG-001 20-plan stop` |
| 4 | `20-plan` | `20-plan` | pass: the named phase is the current one |

The failure matches test plan §5, D3: rows 1 to 3 carry the phase that the command names, and row 4 passes. Each case stopped at its first
failing assertion, the printed line; the code writes the Gate log row and the entry with the same named phase (`record()` used `ctx.phase` for
all three).

### D4 — a revise after a Stop and the second Stop (C021-TC-057, C021-TS-121, C021-TS-125)

- **Command:** `npm test -- chg021/C021-TS-121 chg021/C021-TS-125`, once, right after the run of D3, on the same code
- **Result:** exit code 1; `# tests 12`, `# pass 0`, `# fail 12`. `git status --short` was the same before and after

| Test | Row | Command on the stopped or archived change | Result on the code before the fix |
|---|---|---|---|
| C021-TS-121 | 1 | `change revise 001 10-spec --kind correction` (stopped) | accepted: `revised: CHG-001 10-spec in-revision`, exit 0 instead of 2 |
| C021-TS-121 | 2 | `gate record 001 10-spec --decision revise` (stopped) | accepted: `recorded: CHG-001 10-spec revise`, exit 0 |
| C021-TS-121 | 3 | `change revise 001 10-spec --kind revision` (stopped during a correction) | accepted: `revised: CHG-001 10-spec in-revision`, exit 0 |
| C021-TS-121 | 4 | `change revise 001 10-spec --kind correction` (interrupted archive) | accepted: `revised: CHG-001 10-spec in-revision`, exit 0 |
| C021-TS-121 | 5 | `gate record 001 10-spec --decision revise` (interrupted archive) | accepted: `recorded: CHG-001 10-spec revise`, exit 0 |
| C021-TS-121 | 6 | `gate record 001 20-plan --decision stop` (interrupted archive) | accepted: `recorded: CHG-001 20-plan stop`, exit 0 |
| C021-TS-121 | 7 | `change stop 001` (interrupted archive) | accepted: `stopped: CHG-001`, exit 0 |
| C021-TS-125 | 1 | `change stop 001` after `gate record 001 10-spec --decision stop` | accepted as a new Stop: `stopped: CHG-001`, no `already stopped` line |
| C021-TS-125 | 2 | `change stop 001` after `gate record 001 20-plan --decision stop` | accepted as a new Stop: `stopped: CHG-001` |
| C021-TS-125 | 3 | `gate record 001 10-spec --decision stop` after `gate record 001 20-plan --decision stop` | accepted as a new Stop: `recorded: CHG-001 10-spec stop` |
| C021-TS-125 | 4 | `gate record 001 20-plan --decision stop` after `change stop 001` | accepted as a new Stop: `recorded: CHG-001 20-plan stop` |
| C021-TS-125 | 5 | `change stop 001` after `change stop 001` | accepted as a new Stop: `stopped: CHG-001` |

The failure matches test plan §5, D4: the revise or the Stop is accepted (C021-TS-121, all 7 rows), and a second Stop is taken as a new Stop
(C021-TS-125, all 5 rows). Each case stopped at its first failing assertion, the exit code or the printed line; on the code before the fix
the accepted call goes on to write `change.md` with a new Gate log row and, for a Stop, the `stopped` field with the new reason and date, as
`record()` did for every call.

After the fix, `npm test -- chg021` (C021-T-002): `# tests 65`, `# pass 65`, `# fail 0` — the 33 integration cases of C021-T-001 and the 32
cases of C021-TS-110 to C021-TS-113 and C021-TS-121 to C021-TS-127.

### D2 — the figures of a suspended window (C021-TC-055, C021-TS-101)

- **Command:** `npm test -- chg021/C021-TS-101`, once, during C021-T-003
- **Code:** `src/` of `33691004` (C021-T-002 done), before the fix of C021-T-003, with the new test file added; the bundle built from it by
  `npm test`. 2027-01-01, REF-WIN, Node.js 22.22.3
- **Result:** exit code 1; `# tests 2`, `# pass 0`, `# fail 2`. `git status --short` of this repository was the same before and after

| Row | Command | Result on the code before the fix |
|---|---|---|
| 1 | `sdd estimate 001 20-plan` | fail: the output holds no `Measured` line (the lines printed: `Range 20-plan (full, first pass): no recorded change` and the `Compare` line) |
| 2 | `sdd gate show 001 20-plan` | fail: the gate summary holds no `Measured` line |

The failure matches test plan §5, D2: both commands print no `Measured` line while the `20-plan` window is suspended by the correction
of `10-spec`, because the open-window figures were those of the active window only.

After the fix, `npm test -- chg021` (C021-T-003): `# tests 87`, `# pass 87`, `# fail 0`, with the 22 cases of C021-TS-101 to C021-TS-109.

## C021-TS-114 to C021-TS-120 — where they run

C021-TS-114 to C021-TS-120 carry C020-TS-139 to C020-TS-145 forward (`CAP-01-gates/acceptance.md`). No new test file: existing tests run
them, unchanged but for the header of the first.

| Scenario | Test | TC |
|---|---|---|
| C021-TS-114 | `tests/integration/cap08/TS-814.test.ts`, its first test; header now names C021-TC-014, C021-TS-114, C021-AC-103.1, C021-REQ-103 | C021-TC-014 |
| C021-TS-115 | `tests/integration/chg004/C004-TS-315.test.ts`, unchanged | C021-TC-015 |
| C021-TS-116 | `tests/integration/chg004/C004-TS-316.test.ts`, unchanged | C021-TC-016 |
| C021-TS-117 | `tests/integration/chg004/C004-TS-317.test.ts`, unchanged | C021-TC-017 |
| C021-TS-118 | `tests/integration/chg004/C004-TS-318.test.ts`, unchanged | C021-TC-018 |
| C021-TS-119 | `tests/integration/chg004/C004-TS-319.test.ts`, unchanged | C021-TC-019 |
| C021-TS-120 | `tests/integration/chg004/C004-TS-332.test.ts`, unchanged | C021-TC-020 |

The headers of `tests/integration/chg020/C020-TS-129.test.ts` and `C020-TS-137.test.ts` now name C021-REQ-103 (and C021-AC-103.1 where the
C020 criterion stood). All of them pass after the fix in `npm test -- integration/gate cap08/TS-814 chg004/C004-TS-31 chg004/C004-TS-332
chg004/C004-TS-106 chg004/revise-kind chg005/C005-TS-149 chg007/C007-TS-150 cap09 chg020 unit/usage` (81 files, `# tests 332`, `# pass 332`).

## C021-DOD-005 — Review records of the release texts (C021-TS-402, C021-TS-407, C021-TC-060)

- **Reviewer:** an `sdd-critic` agent appointed by the conductor, which wrote none of the texts. First and second reading on
  2027-01-01. The last sentence changed after the second reading (0.2.0, CHG-004, "Conductor", the item on the range that
  `sdd estimate` prints), whose wording the reviewer proposed (RT-3, RT-4), was compared word for word by the conductor on 2027-01-01.
- **CHANGELOG commit:** `30ee137d7c154020e9472dd7e7ac8b729bb08f1d`, the release commit of C021-T-007. The conductor confirms that
  `CHANGELOG.md` at that commit is the text that was read.
- **C021-TS-402 (C021-TC-047): passed.**
  - CHG-004, each passed: C004-REQ-101 to C004-REQ-121, C004-REQ-201 to C004-REQ-206, C004-REQ-208 to C004-REQ-213,
    C004-REQ-301 to C004-REQ-313, C004-REQ-401 to C004-REQ-406, C004-REQ-501, C004-REQ-502; C001-NFR-106 replaced by C004-NFR-101.
    Of these, C004-REQ-114, C004-REQ-116, C004-REQ-205, C004-REQ-208 and C004-REQ-312 were missing at the first reading, and
    C004-REQ-115 at the second; all were added.
  - Not counted, because a user does not see them: C004-REQ-122, C004-REQ-207, C004-REQ-503, C004-REQ-504.
  - CHG-006: six items and the statement on approval hashes, each passed.
  - CHG-007: five items, each passed.
  - Introduction of the entry (C021-REQ-403): true.
- **C021-TS-407 (C021-TC-052): passed** for each of C021-REQ-101, C021-REQ-102, C021-REQ-104, C021-REQ-105, C021-REQ-106,
  C021-REQ-201, C021-REQ-301, C021-REQ-302, C021-REQ-402, C021-REQ-403 and C021-REQ-404. At the first reading C021-REQ-106 failed
  (RT-1); corrected and passed at the second. No item needs the names "D1" to "D4".
- **C021-TC-060: passed.** The entry names CHG-013 in its introduction and in one item, which is the one sentence; no text of the
  release gives a detail.
- **Check on the content of the release commit:** `npm run check`, REF-WIN, 2027-01-01 18:20:43 to 19:16:12: 10/10 PASS,
  4,384 tests (3,450 + 933 + 1), 0 failures, line coverage 96.78 %; the step `tests` from 18:20:52 to 18:40:28.
