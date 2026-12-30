---
id: "C021-PLAN-ROLLOUT"
artifact: plan/rollout
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Rollout and rollback

0.2.1 replaces 0.2.0 in the packages of C021-REQ-406. Checks, order and limits: C021-ADR-002. Until P-01 publishes, the work is committed in
this repository only. No task pushes, tags or publishes; each publication waits for P-01's own go-ahead (C021-CON-06, C021-T-011).

## Migration steps

An existing 0.2.0 workspace needs no migration: no file format, no stored hash and no usage record changes (C021-CON-02).

| Step | What | Task |
|---|---|---|
| 1 | Host versions read; release commit with version 0.2.1 and the release texts, then the evidence on it | C021-T-007, C021-T-008 |
| 2 | Packages built once, free checks, host versions read again, then paid checks | C021-T-009, C021-T-010 |
| 3 | npm, then the push of `main`, the tag `v0.2.1` and the GitHub release, by P-01 | C021-T-011 |
| 4 | Adopters install `architect-sdd@0.2.1` and the host package of the same version; the doctor of a host package asks for the exact CLI version | C021-T-011 |
| 5 | Archive into the living specs | C021-T-012 |

**Host versions for steps 1 and 2.** The release check takes only a checklist record with the versions in
`plugins/architect/targets/copilot.json` (ERR-REL-006), so P-01 cannot accept others. If an installed version differs, there are two ways:

1. The tested version is installed again, and updates stay off until C021-T-010 is done.
2. `targets/copilot.json` gets the new versions. That goes back to P-01 before the release commit, because it is a sixth changed file against the
   condition of C021-ADR-002. After the release commit it also needs a new one (C021-RB-003).

## Feature flags

None. The fixes and the overlap notices apply at once. The figures of a suspended window appear only where usage reading is on; that setting and
its default `no` stay as they are.

## Rollback

A revert is a new commit (`git revert`). Nothing is discarded in the shared tree (`handoff.md`, "Shared tree").

| ID | Trigger | Steps | Linked to |
|---|---|---|---|
| C021-RB-001 | The bundle is out of step with `src/`, or a revert conflicts in it | Take either side, run `npm run build` on the resulting source and commit the bundle with it; never merge its text | C021-T-001, C021-T-002, C021-T-003, C021-T-005, C021-T-006, C021-T-007 |
| C021-RB-002 | A source task proves faulty before the release commit | Fix it in a new commit of the reopened task. Where that is not possible, revert it and the later source tasks, the last first, each with the bundle (C021-RB-001), and reopen them. D3 and D4 are reverted together only (C021-CON-03). C021-T-013 is not reverted while the new test files stand: without batches the full check cannot run, so a fault in it is fixed forward | C021-T-013, C021-T-001, C021-T-002, C021-T-003, C021-T-004, C021-T-005, C021-T-006 |
| C021-RB-003 | A fault is found after the release commit and before the npm publication, or P-01 decides to change `targets/copilot.json` in that time | Record the defect and reopen the task that owns the file; then a new release commit (C021-T-007), and the evidence, the packages and the checks that the fix touches again (`10-strategy.md` §1). Before a paid run is repeated, the conductor asks P-01 | C021-T-007, C021-T-008, C021-T-009, C021-T-010 |
| C021-RB-004 | A published package proves defective | Decision and steps are P-01's. npm: no unpublish and no second 0.2.1; `npm deprecate architect-sdd@0.2.1 "<reason>"` and, if wanted, `latest` back to 0.2.0, which has D1 to D4 again. GitHub release: a wrong asset list is corrected; a defective package is no longer shared, and the tag stays. The fix ships as 0.2.2 in a new change. `docs/release-procedure-0.2.1.md` holds the table | C021-T-009, C021-T-011 |
| C021-RB-005 | The lint after the archive has a new error finding | Commit nothing and discard nothing; report as C021-T-012 step 8 says. The state before the archive is in the commit of its step 6; the conductor decides with P-01 how it is brought back. Once the archive is committed, a fix is a new change | C021-T-012 |

## Communication

- **0.2.1 entry of `CHANGELOG.md`** (C021-T-007) and the text of the GitHub release (C021-T-009): the effect of each fix for a user, both overlap
  notices and the corrected texts of 0.2.0.
- **0.2.0 entry of `CHANGELOG.md`** (C021-T-007): besides the corrections that the spec asks for, a short item on CHG-013, on P-01's
  instruction of 2026-12-30 (`questions-log.md`, last section), without details of the hole.
- **Published GitHub release notes of 0.2.0:** no task changes them. They do not name CHG-013 either. Editing them is P-01's own choice, and
  the same limit on details would apply.
- **CHG-010:** its revision takes over the list of `../10-spec/50-interfaces/README.md` §3 (C021-T-012).
- **P-01's own steps**, with their times announced by the conductor: `10-strategy.md` §1.
