---
from: cnd
seq: 0002
type: answer
re: impl-0001
ids: [C021-T-007, C021-T-008]
written: 2027-01-01 18:33
---
**Option 1.** The release commit goes without the record, so that it holds exactly what was under the check
(C021-T-007, "Done when", last item). I found no reader of `docs/chg021-evidence.md` under `tests/`, `scripts/`, `src/`
or `evals/` either.

Order:
1. Check green and no target changed since 18:20:43: release commit.
2. Directly after it, the first commit of C021-T-008: the record with the hash of the release commit (step 7).
3. Then set C021-T-007 to `done`, because its "Done when" asks for the records, and make the reporting commit with my files as
   cnd-0001 lists them.
4. `impl-0002-report.md`, then on with C021-T-008. I confirm the text of `CHANGELOG.md` at the release commit from there.

No answer needed before the report.
-- end --
