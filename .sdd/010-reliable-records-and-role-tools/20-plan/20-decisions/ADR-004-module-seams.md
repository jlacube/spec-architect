---
id: C010-ADR-004
artifact: plan/adr
change: CHG-010
phase: 20-plan
status: accepted
---
# C010-ADR-004 — Old and new rules in modules of their own, chosen in two places; each reader switches in one commit

## Context and problem

Two old rules stay beside two new ones: the old report beside the review files (C010-REQ-114) and hash rule 1 beside rule 2 (C010-CON-13). The approval checks, the waivers and the gate commit are replaced.
Tasks run one after another on a tree that other sessions use, and each commit needs a green `npm run check`. Without a decision the choice between old and new spreads over `gate.ts`, `hash.ts`, `revise.ts`, `pack.ts` and
`commit.ts`, and the two choices get mixed up although they are independent: the rule goes by the stored record, the source of the findings by the change.

## Considered options

`OA-008-module-seams.md` (C010-OA-008) scores five candidates and presents two:

- **A — Seams, then new parts beside, then one switch per reader** (recommended, 4.65).
- **B — Growth in place** (2.90).

## Decision outcome

**A.**

1. **Modules.** The components are those of the architecture; new files are marked.

   | Module | Component | Holds |
   |---|---|---|
   | `src/gate/hash.ts` | C010-COMP-007 | rule 1. `phaseHash()` and `idHashes()` keep name, signature and result; their core takes a list of path and bytes |
   | `src/gate/hash-rule2.ts` (new) | C010-COMP-007 | rule 2 for a phase and for an ID, over the same list |
   | `src/gate/hash-rules.ts` (new) | C010-COMP-007 | the choice by stored record (C010-IF-005 §5) and the refusal of an unknown number; the only module that imports both rules |
   | `src/gate/critic-parse.ts` | C010-COMP-005 | `criticFindings()` unedited; new functions for the entries not read and for "is this an old-report change" |
   | `src/records/` `entry.ts`, `log.ts`, `store.ts`, `states.ts`, `sources.ts`, `overview.ts` (new) | C010-COMP-003 | form, chain and check, C010-ADR-002, state machine, logged answers, page |
   | `src/records/findings.ts` (new) | C010-COMP-003 | `findingsOf(changeDir, phase)`: the choice between old report and state log. One result for both: state, severity, first date, waiver |
   | `src/records/review.ts` (new) | C010-COMP-004 | strict form, registration, comparison with the files |
   | `src/gate/checks.ts` (new) | C010-COMP-006 | the checks of C010-IF-006 §3 as one ordered list; `gate approve` takes the first cause, `gate show` all |
   | `src/gate/commit.ts`, `commit-classes.ts` (new), `git-commit.ts` (new) | C010-COMP-009 | the two entry points; the classes of C010-IF-010 §3 as functions over two texts; the builder of C010-ADR-003 |

2. **Two choices, two places.** No other module asks whether a report is old or which rule holds. The gate, the pack and the committer call `findingsOf()` and `hash-rules.ts`.
3. **No cycle.** Whether a change is an old-report change depends on the log, and the log engine depends on the old reader. So the function in `critic-parse.ts` takes "the log holds a review entry" as an
   argument, and `findings.ts` passes it.
4. **Bytes, not folders.** The rules take path and bytes because the gate commit hashes the content of a tree that stands in no folder (C010-IF-010 §5), and `--since <commit>` likewise.
5. **Order of the work.** The planner forms the tasks; these rules bind them:
   1. **Seams.** The list of checks, `findingsOf()` in front of `criticFindings()`, the core of rule 1. No test is edited.
   2. **Beside.** Rule 2, the log engine, the registrar, the text input and the builder arrive with tests of their own. A new command comes with its row and leaves `PENDING_COMMANDS` in the same commit.
   3. **Switches,** each in one commit with the tests that it changes, the old call removed:

      | Switch | Needs | Tests that state the old result |
      |---|---|---|
      | S1 `recordApproval()` and the review baseline store rule 2; every comparison goes through `hash-rules.ts` | rule 2 | `cap08/TS-805.test.ts:24`, `cap08/TS-816.test.ts:18`, `chg006/plan-approval.ts:30` |
      | S2 `findingsOf()` reads the state log, checks 4, 5 and 8 join the list, waivers and decisions go into the log, the row of the Gate log gets two texts | log engine, registrar | `cap08/TS-801`, `TS-805`, `TS-808` to `TS-810`, `TS-813`, `gate/record.test.ts` |
      | S3 the gate commit uses the builder | builder, S1 | `cap08/TS-818`, `TS-819` |
      | S4 the plugin texts name the new commands | S2, S3 | `cap01/wiring.test.ts` and the anchors in `targets/` |

   4. S1 and S2 do not wait for each other. S2 is one commit because a waiver that is written to the log and not yet read there would let an approval fail.

## Consequences

- Good: the golden values of rule 1 and the tests of the old reader are never edited, so they prove C010-CON-05 at each commit.
- Good: fixtures that write `approved_hash` with `phaseHash()` need no edit at S1. Their record then holds another hash, and C010-IF-005 §5 takes rule 1 in that case.
- Bad: S2 is the largest commit of the change. Everything that can stand beside it has to land before.
- Bad: until S2 a registered review counts at no gate of the tree under work. This repository's gates run the installed release, so nothing depends on it.
- **Base.** Taken from the spec and plan of CHG-004 and not from code, because their tasks are open: `changedIds()`, `linkedIds()`, `baselineAt()`, `parseText()`, `endLine`, `review-baseline.ts` (C004-T-012),
  `pack.ts` (C004-T-013), `--kind` of `record()` (C004-T-014), the usage calls at gate events (C004-T-015), the added summary lines (C004-T-016, C004-T-018). Read as code: `src/usage/`, `src/cli/check.ts`. The first task
  checks these names against the finished CHG-004.
- Trap: C004-T-012 parses the files of a commit with `parseText()` and takes the content hash of rule 1 from the graph. `--since <commit>` needs rule 2 on both sides (C010-IF-005 §5), so S1 includes that call.
- Constraints: C010-CON-01, C010-CON-05, C010-CON-09, C010-CON-13. Components: C010-COMP-003 to C010-COMP-009.
