---
id: C021-T-008
title: "Evidence of the Definition of Done on the release commit"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-05
status: done
depends_on: [C021-T-007]
implements: [C021-NFR-001]
satisfies_ac: [C021-AC-103.1]
verified_by: [C021-TS-115, C021-TS-116, C021-TS-117, C021-TS-118, C021-TS-119, C021-TS-120, C021-TC-058, C021-TC-061, C021-TC-062, C021-TC-063]
components: [C021-COMP-001, C021-COMP-002, C021-COMP-003, C021-COMP-004, C021-COMP-005]
risk_refs: [C021-RISK-001, C021-RISK-005, C021-RISK-008, C021-RISK-012]
estimate: L
report: { commit: d3b5b076, completed_at: 2027-01-01, notes: "12 DoD items met on 30ee137d: clean check green, scenario map, bundle 0.2.1, benchmark pass, records; DOD-G-04 met with CX-1 (D-002) accepted by P-01, fix in CHG-010" }
---

# C021-T-008 — Evidence of the Definition of Done on the release commit

## Intent

Show on the release commit that every item of `10-spec/70-dod.md` that needs no publication is met, before anything is packaged. The review of
the interface files repeats, for 0.2.1, the check that found D1 to D4 in 0.2.0.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `docs/chg021-evidence.md` | one entry per item: C021-DOD-001 to C021-DOD-007, C021-DOD-009, DOD-G-01, DOD-G-02, DOD-G-04, DOD-G-05 |
| add | `bench/results/` | the result file of C021-NFR-001 |

## Preconditions

- C021-T-007 done; `src/`, `scripts/`, `plugins/` and `tests/` equal the release commit.
- DOD-G-04 is done by a reviewer, never by the author of the code. The conductor appoints the reviewer, who wrote no part of the change, when
  the implementer asks for it at step 5.

## Step outline (no production code)

1. Make a clean checkout of the release commit outside this working tree, at a short path, and prepare it as `handoff.md`, Rules, "Set-up"
   says: Node.js 22.22.3, `npm ci`, `npm ci --prefix evals --omit=optional`. Run `npm run check` there on REF-WIN. Record the
   result, with the test totals added up over all batches and the timing files, and map each scenario of the four capabilities to its test (C021-DOD-001 to C021-DOD-004). C021-TS-114 to C021-TS-120 get the map
   that C021-T-002 began. There is no C021-DOD-008.
2. In the same checkout, `npm run build`, then `git status --porcelain plugins/architect/scripts` and `sdd --version` (C021-DOD-009).
3. Not in the clean checkout but in the working tree of this repository, at the release commit, run `node bench/suspended-window.mjs` with
   nothing else running. Its result file then lies in this repository (C021-DOD-007, DOD-G-05).
4. Check that the first test outputs of D1 to D4 are there and show the failures that the survey read (C021-DOD-006), and that the two review
   records name the release commit (C021-DOD-005).
5. Ask the conductor for the reviewer, who compares the code with `sdd-cli-delta.md`, `gate-delta.md` and `errors.md`, W1 to W3 included, and gives a result per contract
   (DOD-G-04). A deviation is recorded as a defect; the conductor decides on it before C021-T-009 starts.
6. For DOD-G-01, state the scenario results by capability, with the note that no scenario of this change is at level `eval`.
7. Commit the evidence and the result file. `.gitignore` names `bench/results/`, so add that file with `git add -f`.

## Verification

- `git diff --stat <release commit> HEAD -- src scripts plugins tests CHANGELOG.md` prints nothing
- Every item listed in Targets has an entry with a command or a record, a date and a result
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-008/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] Each of the twelve items is met on the release commit, or its deviation is an open defect and this task is `blocked`
- [ ] The benchmark passes for `estimate` and for `gate show`, and its result file is in the commit
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-008/`
