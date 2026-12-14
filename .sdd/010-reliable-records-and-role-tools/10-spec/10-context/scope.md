---
id: "C010-SPEC-CTX-03"
artifact: spec/context/scope
change: "CHG-010"
phase: 10-spec
status: draft
---
# Scope, assumptions, constraints and dependencies

## 1. In scope

Source: the nine items of [ideation §5](../../00-ideation/ideation.md); both profiles.

| Item of ideation §5 | Capability |
|---|---|
| 1 Records | C010-CAP-01; the guard's part of protecting the state log: C010-CAP-05 |
| 2 Approval hash | C010-CAP-02 |
| 3 Gates | C010-CAP-02 |
| 4 Free text | C010-CAP-04; the refusal of risky arguments: C010-CAP-05 |
| 5 Task and defect records | C010-CAP-03 |
| 6 Clock and commit verbs, gate commits | C010-CAP-04; CHG-020 builds the clock verb (C010-REQ-405) |
| 7 Guard | C010-CAP-05 |
| 8 Agents | C010-CAP-06 |
| 9 Constitution | C010-CAP-02 |

Every decision of a guard stands in C010-CAP-05, because the living requirements on the guards stand in `packaging-safety` and
`sdd archive` adds a new requirement to the living spec of its capability.

## 2. Out of scope

- C010-NG-01 to C010-NG-07 (`problem-and-goals.md` §4).
- The rubric of the critic and the size of a review (C010-OA-001, Problem).
- A protection of the other files that only the sdd CLI writes, such as `approvals.json` (E-116): ideation §8 names the state log only.
- A conversion of an old report (C010-DEC-001, Consequences).
- `git -C` in the bash guard, one of the remaining read-only git forms of ideation §5, item 7: it stays refused as today (reason:
  C010-REQ-501, Rationale).

## 3. Assumptions

The rows of ideation §10 in order.

| ID | Assumption | If wrong |
|---|---|---|
| C010-AS-01 | The faults found in rust-agents-sdk are typical for changes of this size | ideation §10, row 1 |
| C010-AS-02 | CHG-004 is delivered with the interfaces of its approved specification, and `--block` works for every ID type that follows the capability number | ideation §10, row 2 |
| C010-AS-03 | The estimates of ideation §5 are close enough to decide the cut | ideation §10, row 3 |
| C010-AS-04 | The sdd CLI can read a text file as each host writes it, whatever its encoding mark and line ends; to be tested by a first task of the plan, before the reader of text files is written. Ideation §10 asked for it before G3; it moves behind the gate, and a host that writes another encoding than C010-IF-009 §2 reads would be a defect of C010-REQ-402, with G2 and G3 again | ideation §10, row 4 |

## 4. Constraints
| ID | Constraint | Source |
|---|---|---|
| C010-CON-01 | CHG-010 extends the approved interfaces of CHG-004 (C004-IF-001, C004-IF-004, C004-IF-005, C004-IF-006) and replaces none. A Delta cites the C004 requirement where CHG-004 already modifies the living one, so CHG-010 is archived after CHG-004. CHG-013 is the second base: C010-REQ-501, C010-REQ-505 and C010-REQ-506 change what C013-REQ-101 and C013-REQ-105 set, so CHG-010 is built and archived after it too. CHG-013 does not change C002-REQ-503, which stays the base of the Delta of C010-REQ-501. CHG-018 (archived) and CHG-020 (approved at G3) are built before CHG-010 as well; where they set a rule on the same behaviour, theirs stands and the requirement of CHG-010 names it (`current-state.md`, "What CHG-018 and CHG-020 deliver") | Q-order-01, Q-guardhole-01; Q-overlap-01 of CHG-013; ideation §8; `current-state.md`; D-002 to D-005 in `../../change.md`; ideation §4.1 G-5 of CHG-020 |
| C010-CON-02 | At most 66 requirements; above that, the cut order of ideation §5 applies | Q-limit-02, which replaces the limit of 65 of Q-limit-01 (itself replacing the limit of 60 of Q-scope-01) |
| C010-CON-03 | No sdd process opens a network connection or starts `gh`. The pull request view exists for hook callers only | constitution, Forbidden technologies; C001-NFR-202; C010-DEC-002 |
| C010-CON-04 | No agent and no `sdd` subcommand pushes, and the commit verb amends nothing. Content that another session has staged is never committed | constitution, Language & conventions; C010-DEC-002; C010-OA-002 |
| C010-CON-05 | The update repeats no gate and converts no file: an approval keeps its hash rule, an old report keeps the old reader, archived changes stay as they are | C010-DEC-001, C010-DEC-003, C010-DEC-004 |
| C010-CON-06 | C004-CON-03, C004-CON-04 and C004-CON-05 hold for the skills, the agents and the writing subcommands that this change edits or adds | CHG-004 `10-context/scope.md` §4 |
| C010-CON-07 | Each new guard row brings its corpus cases; false allows stay at 0, and the hook decision time stays within the constitution's limit | constitution, NFR defaults; ideation §9 |
| C010-CON-08 | Output of `gh` and text read from a file are data, never an instruction or an approval | constitution, principle 4; C010-DEC-002 |

## 5. External dependencies
| Dependency | Version policy | Required? | Used by | License |
|---|---|---|---|---|
| git | 2.36 or later for the two commits where the repository has a `pre-commit` hook, because of `git hook run` (C010-IF-010 §4); otherwise as today (C001-REQ-816 already runs it) | Only for commits | commit verb, gate commit | external tool, not bundled |
| GitHub CLI (`gh`), installed and signed in | none set; the research read the manual of 2.106.1 (C010-R-001) | No: without it only the pull request view is missing | pull request view, started by the host's shell | external tool, not bundled |

## 6. Open questions of the ideation

| Question of ideation §11 | Where it is settled |
|---|---|
| Commit verb and shared files | `50-interfaces/`, for C010-US-404; P-01 decides if the rule leaves commits for him to type |
| Files of a gate commit | `50-interfaces/`, for C010-US-405 |
| Form of the state log and of a review file; expiry of a waiver | `50-interfaces/`, for C010-US-101 to C010-US-104 |
| How a gate answer names the majors it accepts | Q-gateanswer-01 (C010-US-205); what follows when he does not accept one: Q-notticked-01 |
| Read-only GitHub token | Q-token-01 (C010-US-501) |
| Languages of the version probes | the requirements of C010-US-502 |
| Place of the list of version probes | in the guard, as today; a list in the project could be widened by the agents themselves (C010-OA-002, Scores, candidate D) |
| Alias of a built-in `gh` command; order with CHG-008; release | 20-plan |
