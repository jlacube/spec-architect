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
