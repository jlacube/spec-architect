---
id: C010-T-022
title: "Commit builder on git plumbing"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-06
status: todo
depends_on: [C010-T-001]
implements: [C010-REQ-406, C010-NFR-202]
satisfies_ac: [C010-AC-406.1]
verified_by: [C010-TS-419, C010-TS-420, C010-TS-421, C010-TS-447]
components: [C010-COMP-009]
risk_refs: [C010-RISK-013, C010-RISK-018]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-022 — Commit builder on git plumbing

## Intent

Build the one builder for both commits as C010-ADR-003 sets it: objects from given bytes, an index of its own, the `pre-commit` hook as a veto, and a branch that moves together with the index. It is a module with tests; no command calls it yet.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/gate/git-commit.ts` | the seven steps, three attempts, and the state of git that a caller asks for beforehand |
| modify | `tests/fixtures/stub-exe/recording-stub.cs` | the two settings of C010-ADR-003 item 6, and a third that answers `hook run` as an unknown command (C010-TS-440, C010-TS-444) |
| add | `tests/integration/gate/git-commit.test.ts` | the builder called directly in temporary repositories |

## Preconditions

- C010-T-001 done; every fact holds, or a new ADR names another builder.

## Step outline (no production code)

1. Write the tests: staged and unstaged work of a second session, a hook that stages, a hook that refuses, a commit in between, a first commit, a removed file, a signature, an index that is locked, a git without `hook run` with a hook (refused) and without one (committed).
2. Build the steps, with the trace event `commit.build` (`78-observability.md` §2). Every command but the hook and its lookup (C010-ADR-003 item 4) gets an empty `core.hooksPath`; git starts through the lookup of `src/io/paths.ts`.
3. Build the switch of step 7 with its two ways to fail: before the branch moves everything stays; after it the caller gets the warning.
4. Compare index, branch and working tree byte for byte after every failing case.
5. Build and commit.

## Verification

- `node scripts/test.mjs integration/gate/git`
- `npm run check`

## Done when

- [ ] Each case leaves the staged work of others as it was
- [ ] A refusal at any step leaves no `index.lock` and no temporary folder
- [ ] The time of one commit with 5 and with 100 files stands in `docs/chg010-evidence.md`
