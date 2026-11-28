---
id: "C008-T-036"
title: "Go/no-go record and final DoD evidence"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-10"
status: todo
depends_on: [C008-T-034, C008-T-035]
implements: [C008-REQ-415, C008-REQ-416, C008-REQ-417, C008-NFR-401]
satisfies_ac: [C008-AC-415.1, C008-AC-416.1, C008-AC-417.1]
verified_by: [C008-TC-423, C008-TC-424, C008-TC-425, C008-TC-426, C008-TC-427, C008-TC-428, C008-TC-907, C008-TC-910, C008-TC-915]
components: [C008-COMP-012]
risk_refs: [C008-RISK-016, C008-RISK-023, C008-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-036 — Go/no-go record and final DoD evidence

## Intent

P-01 decides on the reviewed assessment report; the conductor writes the go/no-go record at
`.sdd/008-rust-switch-assessment/go-no-go.md` in the form of C008-IF-009 §4: P-01's words verbatim, the date, the
report's conclusion adopted or set aside, P-01's reason when set aside, and on a go or partial the table of what the
migration change inherits (C008-REQ-415 to C008-REQ-417). Then the review record of C008-DOD-012 and the command outputs
of C008-DOD-014 and C008-DOD-017 complete the DoD evidence; this task's last commit is the final implementation commit,
since the commits of C008-T-037 and the CLI state commits start with "CHG-008:", not with a task ID (`10-spec/70-dod.md`;
`10-strategy.md` §1 rule 6). When `spikes/c008/records/stretch-step.md` states "reached, not completed", the conductor
brings the stretch items, C008-DOD-009, C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417, to
P-01 together, as a waiver of the three or a spec revision, before the archive (Q-stretch-01; `10-strategy.md` §1
rule 1, Stretch limit).

**Authoring:** the conductor writes the go/no-go record from P-01's answer (C008-COMP-012); the review record and the
evidence by an agent session under P-01's review · **Hours bucket:** none (after the effort record)

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `.sdd/008-rust-switch-assessment/go-no-go.md` | frontmatter (`id: "C008-GO-NO-GO"`, `artifact: go-no-go`, `change`, `status`), the decision table of C008-IF-009 §4 and, on a go or partial, the inheritance table; outside the phase folders, so that no approved phase changes (C008-ADR-001) |
| add | `spikes/c008/reviews/` | review record of C008-TS-423 to C008-TS-428, citing P-01's message and its date |
| modify | `spikes/c008/dod-evidence.md` | rows of C008-DOD-012, C008-DOD-014, C008-DOD-017 and DOD-G-01 to DOD-G-05, DOD-G-07; the row of DOD-G-04 names the interface review record of C008-T-034 and, for C008-IF-009 §4, this task's review record of C008-TS-423 to C008-TS-428 (C008-TC-915); with "reached, not completed", the rows of C008-DOD-009 and C008-DOD-011, and the row of DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417, name P-01's waiver or the spec revision |

## Preconditions

- C008-T-034 and C008-T-035 done; every review record `passed`, except the last Then step of C008-TS-417 when
  `stretch-step.md` states "reached, not completed" (C008-T-035 step 4), which step 5 brings to P-01 with the stretch
  items.
- **P-01's decision on the report** (`10-strategy.md` §5). Words of another agent are no decision (C008-TS-424).

## Step outline (no production code)

1. The conductor presents the report's conclusion and the summary's SHA-256 to P-01 and asks for the decision.
2. The conductor writes `go-no-go.md` with P-01's words unedited; the reason only when the decision sets the conclusion
   aside; the inheritance table only on Rust go, single-executable go or partial.
3. Run `sdd lint 008` and `sdd status`. The lint walks every Markdown file of the change folder, needs no frontmatter
   and checks that the IDs in it resolve; the file must add no error finding and leave every approved phase approved. If
   the lint reports an error that only the file's place causes, report it to the conductor as a defect of the workspace
   rules rather than moving the file into a phase folder (C008-ADR-001, Risk).
4. Write the review record of C008-TS-423 to C008-TS-428; it also checks the go/no-go record against the form of
   C008-IF-009 §4, for the row of DOD-G-04.
5. Only when `stretch-step.md` states "reached, not completed": the conductor presents the three stretch items to P-01
   together: C008-DOD-009, C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417, with the record,
   the stretch tests' and the server build's outcome, and the review record of C008-TS-417 whose last Then step is "not
   passed" (C008-T-035 step 4). P-01 takes one decision on the three: a waiver of C008-DOD-009, C008-DOD-011 and
   DOD-G-01 (for those scenarios) at the close, or a spec revision (`10-strategy.md` §1 rule 1, Stretch limit; §5).
   The conductor records the waivers with the `sdd` command that writes waivers, or starts the revision; this task
   neither edits the spec nor records a waiver itself.
6. Commit the record and the review with this task's ID. Then take the evidence of C008-DOD-014 and C008-DOD-017 over the
   commits whose message starts with a C008 task ID, from the G3 approval commit to that commit; write the outputs into
   `dod-evidence.md` and commit it, which is the final implementation commit and changes no path that the two commands
   filter.

## Verification

- `node "C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/scripts/sdd.mjs" lint 008` reports no error in `go-no-go.md`
- `git log --name-only --format=%s --grep="^C008-T-" <G3 approval commit>..HEAD -- src plugins scripts package.json` prints nothing (C008-DOD-014)
- `git log --name-only --format=%s --grep="^C008-T-" <G3 approval commit>..HEAD -- tests/guards bench` prints nothing (C008-DOD-017)

## Done when

- [ ] `go-no-go.md` holds P-01's words verbatim, the date, the report's conclusion, the decided conclusion and, as the decision requires, the reason and the inheritance table
- [ ] The review record of C008-TS-423 to C008-TS-428 is `passed`; `sdd lint 008` reports no error in `go-no-go.md`
- [ ] The evidence of C008-DOD-014 and C008-DOD-017 shows 0 files, and every row of `dod-evidence.md` names its evidence, DOD-G-04 with both review records
- [ ] With "reached, not completed", P-01's decision on the stretch items (C008-DOD-009, C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417) is recorded before the archive go-ahead
- [ ] Progress reported
