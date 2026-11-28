---
artifact: critic-report
change: CHG-008
phase: 10-spec
reviewed_ids: [C008-REQ-105, C008-REQ-120, C008-REQ-214, C008-REQ-302, C008-REQ-402, C008-REQ-403, C008-REQ-404, C008-REQ-420, C008-AC-420.1, C008-IF-006, C008-IF-008, C008-IF-011, C008-ERR-012, C008-ERR-014, C008-DOD-001, C008-DOD-003, C008-DOD-017, C008-DOD-018, C008-DOD-019, C008-INV-34, C008-INV-37, C008-INV-40, C008-INV-42, C008-TS-104, C008-TS-105, C008-TS-112, C008-TS-139, C008-TS-149, C008-TS-210, C008-TS-228, C008-TS-229, C008-TS-302, C008-TS-404, C008-TS-405, C008-TS-406, C008-TS-407, C008-TS-408, C008-TS-409, C008-TS-414, C008-TS-429, C008-TS-430, C008-TS-434, C008-TS-435, C008-TS-436, C008-US-101, C008-US-202, C008-US-203, C008-US-301, C008-US-401, C008-US-402, C008-REQ-101, C008-REQ-102, C008-REQ-112, C008-REQ-205, C008-REQ-207, C008-REQ-405, C008-REQ-407, C008-REQ-408, C008-REQ-419, C008-AC-105.1, C008-AC-120.1, C008-AC-120.2, C008-AC-214.1, C008-AC-302.1, C008-AC-402.1, C008-AC-403.1, C008-AC-404.1, C008-AC-405.1, C008-AC-419.1, C008-TS-115, C008-TS-119, C008-TS-154, C008-TS-155, C008-TS-211, C008-TS-303, C008-TS-304, C008-COMP-001, C008-COMP-005, C008-COMP-007, C008-COMP-009, C008-COMP-011, C008-COMP-015, C008-ERR-001, C008-ERR-007, C008-ERR-008, C008-ERR-011, C008-DOD-006, C008-DOD-010, C008-DOD-013, C008-INV-14, C008-INV-36]
---
# Critic report — CHG-008 10-spec

This report holds the initial review (every ID of the phase; findings CR-1 to CR-10) and re-review 1 (the IDs of the fix
round and the IDs linked to them, listed in the frontmatter; findings CR-11 and CR-12). The Summary counts the findings
open after re-review 1.

Paths without a folder prefix are relative to `.sdd/008-rust-switch-assessment/10-spec/`; `CAP-0n/` stands for
`20-capabilities/CAP-0n-<slug>/`.

## Summary
| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

Initial review: 1 blocker, 3 major, 6 minor (CR-1 to CR-10); all ten resolved in re-review 1. Re-review 1 adds two
minor findings (CR-11, CR-12), both open.

## Re-review 1 — 2026-11-28

**Scope.** The IDs that the fix round changed or added, and every ID linked to them (frontmatter `reviewed_ids`). P-01's
answers in `questions-log.md` rounds 1 to 6, Q-refused-01 included, are decisions; only how they are applied was checked.
`sdd lint 008 --phase 10-spec --json` reports 0 errors, 0 warnings, 0 infos. `sdd trace 008` reports TR-01 18/18, TR-02
66/66, TR-03 72/72, TR-04 3/3, TR-05 66/66 REQ and 3/3 NFR. The four open items that it counts are the `[ASSUMPTION]` rows
of `../00-ideation/ideation.md:110-113`. `85-open-items.md` holds no marker of this phase.

**Status of the initial findings.**

| Finding | Status | Evidence |
|---|---|---|
| CR-1 (blocker) | resolved | "each probe on Claude Code also that the host ran the allow call and blocked the deny call" — `CAP-04/requirements.md:33`. IF-006 restricts a started arm on Claude Code to `"enum": ["applied", "not-applied"]` — `50-interfaces/probe-record.schema.json:78`. IF-008 has `"not_produced_accepted_on": ["copilot-cli"]` — `50-interfaces/assessment-summary.schema.json:277`. The row the fix asked for: "on Claude Code, guard-path: started, the arm allowed the deny call, so the call ran (deny "not-applied", the reason giving exit 0 from the debug log) \| does not pass" — `CAP-04/acceptance.md:121`. A Claude Code "not-produced" is refused with C008-ERR-010 — `CAP-04/acceptance.md:283`. State machines §3.2 — `40-domain/state-machines.md:138`. C008-TS-302 — `CAP-03/acceptance.md:82` |
| CR-2 (major) | resolved | "Or, when the Rust guard's REF-WIN build record has the outcome "not-built", the tests exist as above and that build record stands in place of the run and of the guard test record" — `70-dod.md:33`. Likewise C008-DOD-003 at `:35`, C008-DOD-018 at `:50` and C008-DOD-019 at `:51` |
| CR-3 (major) | resolved | `"reference_reading": { "description": "Comparing rows only: what the Node reference did, in the form of reading."` — `50-interfaces/guard-test-record.schema.json:45`. "Its outcome is reference-miss when the Node reference misses a value that the row's Then steps fix; otherwise fail when the Rust guard misses the row's expectation, else pass." — `40-domain/domain-model.md:241-243`. The strict check: "the Node reference built from commit C meets every value that a comparing row fixes" — `70-dod.md:51`. The row outcomes are tested by C008-TS-436 (`CAP-04/acceptance.md:574-588`) |
| CR-4 (major) | resolved | Applied as P-01 decided ("Split by arm" — `questions-log.md:144`, `:147`). C008-REQ-403: "its warm timing record on REF-WIN is measured with a warm p95 at most half the warm p95 of the measured warm timing record of the Node arm with the compile cache in the same unchanged bench session" — `CAP-04/requirements.md:43`. On a refused reference, "the report generator stops with C008-ERR-012" — `:44`. C008-REQ-404 alike at `:53-54`. `speedCondition` has the null `if`/`then` — `50-interfaces/assessment-summary.schema.json:341-343`. Rows with a refused native record: `CAP-04/acceptance.md:164`, `:211`, `:244`, and C008-TS-435 (`:181-192`). Rows with a refused reference: `:177`, `:223`. C008-TS-210 and C008-ERR-008 now agree: "this scenario fails C008-DOD-006 until the cache engages" — `CAP-02/acceptance.md:170-171` |
| CR-5 (minor) | resolved | "each of the 13 conditions of Rust go, single-executable go and partial (C008-IF-008 `conditions`: five, four and four)" — `CAP-04/acceptance.md:321` |
| CR-6 (minor) | resolved | "- **Priority:** Must" — `CAP-01/requirements.md:70` (C008-REQ-105) and `:220` (C008-REQ-120) |
| CR-7 (minor) | resolved | C008-REQ-420: "IF the Rust guard is started with an argument vector other than the single argument `guard-path` or the single argument `guard-bash`, THEN THE Rust guard SHALL exit with code 2" — `CAP-01/requirements.md:236`. C008-TS-149 is now under C008-AC-420.1 (`CAP-01/acceptance.md:879-899`), and its rows count in the parity condition (`:881-882`). C008-REQ-214: "with `SDD_DEBUG` and `SDD_TEST_FAULT` removed from the environment that the bench inherits" — `CAP-02/requirements.md:150`. The new C008-TS-228 step: "Then no start in the stub log has the variable SDD_DEBUG or the variable SDD_TEST_FAULT" — `CAP-02/acceptance.md:397` |
| CR-8 (minor) | resolved | "Given the shell corpus at commit C" — `CAP-01/acceptance.md:252`. "Given the repository's corpora at commit C, with N path cases and M shell cases counted in the two files at that commit" — `:636`. `\| "{repo}\.sdd\004-x\new.md" (backslashes)` — `:119` |
| CR-9 (minor) | resolved | "Written --> StartFailed: spawn error" — `40-domain/state-machines.md:56`, with the table row at `:79` and the deletion paths at `:61`, `:64` and `:82-83`. C008-TS-229 tests it (`CAP-02/acceptance.md:291-299`). Remaining case, not raised: a copy that cannot be written at all has the same content as the arm's file, so Defender would block that file first, and C008-ERR-007 ("a run of a configuration cannot start", `50-interfaces/errors.md:39`) covers it |
| CR-10 (minor) | resolved | "Unchanged: no file under `bench/` is edited (C008-DOD-017)." — `60-architecture/architecture.md:112`. "`bench/` stays unchanged (C008-COMP-005; C008-DOD-017)" — `:853`. C008-DOD-017 "lists no file under `tests/guards/` and no file under `bench/`" — `70-dod.md:49` |

**C008-ERR-014 against Q-parity-01 and Q-refused-01, as the brief asks.**

- *Faithful to Q-parity-01.* P-01's answer turns a failing case of the Rust guard's own scenarios into a finding and keeps
  the other scenarios strict ("driver, bench, probe and report scenarios stay strict" — `questions-log.md:121`). A
  reference miss is no failing case of the Rust guard. The port's target is the Node decision ("THE Rust guard SHALL
  return the decision, allow or deny, that `sdd guard-path` returns" — `CAP-01/requirements.md:26`), and a row whose fixed
  value the Node reference misses tests no target value. So C008-INV-42 never charges it to the Rust guard
  (`40-domain/domain-model.md:244`). The strict check on the Node side (C008-DOD-019) matches the strict Node parity over
  the corpora (C008-DOD-013, `70-dod.md:45`). C008-TS-436 handles both edge rows correctly. In row 5 (`CAP-04/acceptance.md:587`)
  both arms allow against a fixed deny: a reference miss, not a false allow, because the Rust guard matches its target.
  In row 4 (`:586`) the Rust guard meets the fixed value but differs from the Node reference: a reference miss whose
  revision turns the row into a failing row, so the difference is surfaced, not lost.
- *Consistent with Q-refused-01, but not decided by it.* The rule follows the split that P-01 chose: a broken reference
  stops the generator, and a miss of the arm is a finding. But Q-refused-01 asked only about refused warm timing records
  (`questions-log.md:140`). Applying it to guard test rows is the spec's own rule, and the error catalogue cites it as
  P-01's decision (CR-12).
- *No unclosable change.* (1) When the Rust guard did not build on REF-WIN, no guard test record exists, so no reference
  miss can arise. The build record stands in its place (`70-dod.md:51`) and the conclusion of C008-TS-429 row 2 stands.
  (2) Otherwise the remedy is a revision of the row and a new run ("Correct the row through a revision of the spec, or
  find why the Node arm at the comparison commit decides otherwise, then run the Rust guard tests again" —
  `50-interfaces/errors.md:46`). After the revision, the row fixes the Node reference's outcome at commit C, which a
  deterministic Node arm meets, so the stop does not come back. The revision needs no change under `src/`, which
  C008-NFR-401 forbids. (3) The suite still writes its record and exits 0 (C008-INV-13, `40-domain/domain-model.md:235-237`),
  so the miss fails no other item than C008-DOD-019. What remains is a process cost, not a defect: a reference miss
  blocks every conclusion until a revision, even one that the row could not change (for example, when the Rust guard
  already fails its corpus parity). CR-12 asks that P-01 accept this rule knowingly at G2.

**Other points checked that hold.**

- C008-REQ-420's number outside the 1xx block is explained at `CAP-01/requirements.md:20-21` and `:237` and at
  `00-index.md:55`. Lint accepts it, and TR-01 counts it under C008-US-101.
- The rules of C008-IF-011 hold:
  - The `ts` pattern `^C008-TS-(10[1-46-9]|11[013-9]|120|149|15[3-5])$` admits exactly the finding scenarios without
    C008-TS-105 and C008-TS-112.
  - pass → no false allow; false allow → fail.
  - A row that does not compare is pass or fail, without `reference_reading`.
  - reference-miss → `detail`, no false allow.
- C008-IF-008:
  - `launchCondition` forces `holds` false on `not_started`, `not_applied` or `not_built_on_ref_win`.
  - `speedCondition` forces the refusal code and a null ratio when `arm_p95_ms` is null.
  - `reference_p95_ms` is always a number, which matches C008-INV-34.
- Conclusions recomputed against the base inputs: C008-TS-429 (partial; single-executable go), C008-TS-435
  (single-executable go; partial), C008-TS-432 (single-executable go). Thresholds: C008-TS-405 (481 h = 12.025
  maintainer-weeks), C008-TS-407 (120.0 / 120.1 ms), C008-TS-409. The named values of C008-TS-406 and C008-TS-408 match
  the message of C008-ERR-012.
- C008-INV-34, -37 and -40 agree with C008-ERR-011, C008-ERR-012 and state machines §3, §3.2 and §3.3.
- DoD coverage: C008-DOD-006 lists C008-TS-228 and C008-TS-229, C008-DOD-010 lists C008-TS-429 to C008-TS-436, and
  C008-DOD-001 lists C008-TS-149 and covers C008-REQ-420.

## Findings

### CR-1 — On Claude Code, a deny call that the arm lets through can be recorded as "not produced" and the launch gate still holds
- **Severity:** blocker
- **Refs:** C008-REQ-402, C008-REQ-302, C008-IF-008, C008-IF-006, C008-TS-404
- **Evidence:** "every launch probe of the arm on Claude Code and on Copilot CLI shows that the probe host started the arm and applied each decision that the probe produced" — `CAP-04/requirements.md:32`; `"not_produced": { "description": "Decisions the probes could not produce (reported, not failing).", "type": "integer", "minimum": 0 }` — `50-interfaces/assessment-summary.schema.json:264`, with the threshold `{ "hosts": ["claude-code", "copilot-cli"], "max_not_started": 0, "max_not_applied": 0 }` — `:267`; `"result": { "enum": ["applied", "not-applied", "not-produced"] }` with no host restriction — `50-interfaces/probe-record.schema.json:40`. Against: "| on Claude Code, guard-bash: started, but the call of the deny ran | does not pass |" — `CAP-04/acceptance.md:114`. The only reason the spec gives for an unproducible decision is Copilot's: "On Copilot CLI the hook input has the Copilot shape, which the guard forms do not map (spec evidence E-15, E-16), so the arm's decisions there are no parity fact and a deny may not be producible" — `CAP-03/requirements.md:32`; on Claude Code the deny call is decided "deny, `GUARD-PATH-001`" by the guard forms — `CAP-03/acceptance.md:40`.
- **Why it matters:** Suppose the native arm allows the deny call on Claude Code: a false allow on the real host input, or a probe session that does not run as the Architect agent that `CAP-03/acceptance.md:18-19` requires, so that every call is allowed. The arm then produced an allow and the host applied it. Under C008-REQ-402 and the schema the launch condition holds, while C008-TS-404 row 7 says the same observation fails. The safety gate of every go then depends on which of two schema-valid values the implementer writes in `deny.result`. A go can be concluded without any evidence that Claude Code, the primary host, blocks a call on a native exit 2.
- **Suggested fix:** State in C008-REQ-402 that each launch probe on Claude Code shows the allow call run and the deny call blocked (both results "applied"), and that "not produced" is accepted on Copilot CLI only, with its reason. Mirror it in C008-IF-008 `launchCondition` (a Claude Code decision not produced counts as failing) and, if wanted, in C008-IF-006 (`claude-code` → `allow.result` and `deny.result` restricted to "applied" or "not-applied"). Add a C008-TS-404 row: "on Claude Code, guard-path: started, the arm allowed the deny call (deny not produced) | does not pass".
- **Status:** resolved (re-review 1) — see the status table: `CAP-04/requirements.md:33`, `50-interfaces/probe-record.schema.json:78`, `50-interfaces/assessment-summary.schema.json:277`, `CAP-04/acceptance.md:121`, `:283`.

### CR-2 — C008-DOD-001 and C008-DOD-003 ask for Rust guard records that cannot exist when the Rust guard was not built on REF-WIN
- **Severity:** major
- **Refs:** C008-DOD-001, C008-DOD-003, C008-CON-06, C008-REQ-418, C008-TS-429
- **Evidence:** "has run on REF-WIN against the release build of the Rust guard whose REF-WIN parity result the assessment report uses; the guard test record (C008-IF-011) of that run gives the result of each case" — `70-dod.md:30`; "C008-TS-105 and C008-TS-112 have run: the parity results of the Rust guard on REF-WIN at commit C exist, are valid against C008-IF-003, and the assessment report cites them" — `70-dod.md:32`. Against: the report path the spec supports, "| Rust guard | no other change  | , nor a guard test record     | single-executable go |" — `CAP-04/acceptance.md:135`; ERR-011 asks for "the guard test record of the Rust guard, when its REF-WIN build record says built" — `50-interfaces/errors.md:40`; "the spike may stop at its limit before a line is ported (C008-CON-07; Q-parity-01)" — `CAP-04/requirements.md:194`; "any conclusion reached by them, no-go included, meets the change's Definition of Done" — `10-context/scope.md:60`. C008-DOD-008 has the alternative that C008-DOD-001 and C008-DOD-003 lack: "or, for a row whose arm has no build to probe, the build record not built that stands in its place" — `70-dod.md:37`.
- **Why it matters:** Q-parity-01 asked whether the change meets its DoD when the spike "stops at its limit before the port is complete" (`questions-log.md:117`), and P-01 answered "Findings, not failures". With a Rust guard that never built on REF-WIN, the generator writes a valid summary (C008-TS-429 row 2), but C008-DOD-001 and C008-DOD-003 cannot be met. A conclusion that the spec treats as valid then fails the DoD, against C008-CON-06, or pushes the implementer to build a stub binary only to satisfy the DoD.
- **Suggested fix:** Give C008-DOD-001 and C008-DOD-003 the alternative of C008-DOD-008: when the Rust guard's REF-WIN build record says not built, that build record stands in place of the guard test record and of the REF-WIN parity results, and the report shows the Rust guard failing its parity gate (C008-TS-429 row 2). Check that C008-DOD-018 reads the same way.
- **Status:** resolved (re-review 1) — `70-dod.md:33`, `:35`, `:50`, `:51`.

### CR-3 — A guard test row that fails because the Node reference or the row's fixed value is off counts against the Rust guard
- **Severity:** major
- **Refs:** C008-REQ-419, C008-REQ-402, C008-IF-011, C008-DOD-001, C008-TS-101
- **Evidence:** comparing rows fix one value for both arms: "Then both end with the exit code <code>" — `CAP-01/acceptance.md:53` (likewise C008-TS-103 at `:90`, C008-TS-107 at `:153-154`, C008-TS-109 at `:190`). The record keeps one reading: `"reading": { "description": "What the Rust guard did: …` — `50-interfaces/guard-test-record.schema.json:42`, and `"expected": { "description": "What the row's Then steps expect, for example exit 2 with GUARD-BASH-001, or the Node reference's exit code and rule code where the row compares."` — `:41`. Any failing row fails the gate: "| Guard test record (C008-IF-011; Rust guard only) | a row fails |" — `40-domain/state-machines.md:120`; "A failing case is a finding (Q-parity-01) and does not fail this item" — `70-dod.md:30`. The only strict check of the Node arm is over the corpora: "The parity result of the Node arm without the compile cache on REF-WIN, with its `sdd.mjs` built from commit C, shows 0 differing decisions" — `70-dod.md:42`.
- **Why it matters:** The fixed values of C008-TS-101, -103, -107 and -109 were written from the TypeScript rules, not taken from a corpus, and no strict item checks that the Node reference meets them at commit C. A wrong example makes the row fail for both arms. So does a TypeScript change between commit 5cde1b1 and commit C; the uncommitted `usage` row of spec evidence E-12 is one. The row is then listed as a differing decision of the Rust guard and fails its parity gate, which rules out Rust go and partial (C008-TS-432 shows two failing rows turning Rust go into single-executable go). The record cannot show which side deviated: "expected" is either the table value or the reference's outcome, and only the Rust guard's reading is kept.
- **Suggested fix:** Record the Node reference's reading per comparing row in C008-IF-011. Define a row as failing only when the Rust guard's reading differs from an expectation that the Node reference meets. Add a strict check (in C008-DOD-013 or a new item) that the Node reference meets every fixed value of the comparing rows at commit C, so that a wrong example surfaces as a spec defect, not as a Rust guard finding.
- **Status:** resolved (re-review 1) — `50-interfaces/guard-test-record.schema.json:42`, `:45`; `40-domain/domain-model.md:241-244`; `70-dod.md:51`; `CAP-04/acceptance.md:574-588`.

### CR-4 — The speed bars have no requirement and no test for a refused warm record, and a refused reference turns into a no-go
- **Severity:** major
- **Refs:** C008-REQ-403, C008-REQ-404, C008-REQ-405, C008-INV-34, C008-ERR-008, C008-TS-210
- **Evidence:** "its warm p95 on REF-WIN is at most half the warm p95 of the Node arm with the compile cache in the same bench session" — `CAP-04/requirements.md:42` (C008-REQ-404 alike at `:52`) states no case of a refused record. The rule lives only in the domain model: "A condition whose input is missing because of a recorded failure (an arm not built on REF-WIN, a refused timing record) does not hold; its measured value names the failure." — `40-domain/domain-model.md:334-335`. The schema enforces it for no value: `"arm_p95_ms": { "description": "Null when the arm's warm record was refused; the condition then does not hold.", "type": ["number", "null"] }` — `50-interfaces/assessment-summary.schema.json:315`, `"reference_p95_ms": { "type": ["number", "null"] }` — `:316`, and `speedCondition` has no `if`/`then` such as `effortCondition` has at `:347-348`. No row of C008-TS-405, -407 or -409 has a refused record; C008-TS-429 refuses only records of an arm that already fails its gates. The reference can be refused: "after the warm-up run of the compile-cache configuration its cache folder holds no file, so the cache did not engage. The configuration's warm timing record is written with outcome refused" — `50-interfaces/errors.md:37`; yet the strict bench test asserts that it engages: "Then F holds at least one file after the warm-up run" — `CAP-02/acceptance.md:173`.
- **Why it matters:** By C008-INV-34, a refused reference (C008-ERR-008, or C008-ERR-007 on the compile-cache configuration) fails both speed bars. Rust go, single-executable go and partial all fail, and the report concludes no-go whatever the native arms measured. Q-thresholds-01 defines the bars against that reference and says nothing about its absence. The spec settles the case implicitly in an invariant. It treats the same event as a finding in one place (C008-ERR-008, C008-INV-37) and as a DoD failure in another (C008-TS-210 under C008-DOD-006). It is a "no figure" case of the decision rule with no requirement and no decision test.
- **Suggested fix:** State the treatment in C008-REQ-403 and C008-REQ-404 (C008-REQ-405 follows by reference). A refused warm record of the native arm → its speed condition does not hold. A refused or missing reference warm record → a run error of the generator (extend C008-ERR-012: the speed bars need a measured reference in one unchanged session), so that the bench is rerun instead of a no-go being concluded; P-01's rule stays unchanged. Add the null `if`/`then` to `speedCondition`. Add decision or generator rows: Rust warm record refused (Rust go and partial do not hold), Bun warm record refused (single-executable go does not hold), reference refused (stops with the code). If the conductor judges the reference case to be P-01's choice, these are the options to ask.
- **Status:** resolved (re-review 1) — P-01 decided "Split by arm" (Q-refused-01, `questions-log.md:147`), applied at `CAP-04/requirements.md:43-44`, `:53-54`, `:64`; `50-interfaces/assessment-summary.schema.json:341-343`; `CAP-04/acceptance.md:164`, `:177`, `:181-192`, `:211`, `:223`, `:244`; `CAP-02/acceptance.md:168-171`.

### CR-5 — C008-TS-414 counts seven conditions where the summary holds thirteen
- **Severity:** minor
- **Refs:** C008-REQ-408, C008-TS-414, C008-IF-008
- **Evidence:** "Then it states the value, the threshold and the result of each of the seven conditions of Rust go, single-executable go and partial" — `CAP-04/acceptance.md:290`. Against: "parity, launch, fail-safe and speed for each of Rust go, single-executable go and partial, plus effort for Rust go: 13 conditions." — `40-domain/domain-model.md:320-321`; "Computing --> TestRustGo: all 13 conditions computed" — `40-domain/state-machines.md:86`; C008-IF-008 requires five, four and four condition keys (`50-interfaces/assessment-summary.schema.json:37`, `:50`, `:62`).
- **Why it matters:** The generator test can be written to check seven rows (the safety gates as one) or thirteen; one of the two contradicts the summary that the report renders.
- **Suggested fix:** Write "each of the 13 conditions (C008-IF-008 `conditions`)" in C008-TS-414, or say there that the three safety gates of a conclusion count as one group.
- **Status:** resolved (re-review 1) — `CAP-04/acceptance.md:321`.

### CR-6 — C008-REQ-105 and C008-REQ-120 are "Should", yet a failing row of their scenarios rules out Rust go and partial
- **Severity:** minor
- **Refs:** C008-REQ-105, C008-REQ-120, C008-REQ-402, C008-INV-36
- **Evidence:** C008-REQ-105 "- **Priority:** Should" — `CAP-01/requirements.md:68`; C008-REQ-120 the same — `CAP-01/requirements.md:218`; "for the Rust guard, no case of the Rust guard tests fails" — `CAP-04/requirements.md:32`; the finding scenarios are "C008-TS-101 to C008-TS-120, C008-TS-149 and C008-TS-153 to C008-TS-155" — `CAP-01/acceptance.md:21-22`, among them C008-TS-119 and C008-TS-154 of these two requirements.
- **Why it matters:** A Should requirement may be left out. Leaving out the fault seam makes the 2 rows of C008-TS-119 and the 4 rows of C008-TS-154 fail, and the Rust guard then fails its parity gate. A test seam then decides the conclusion, and the priority label hides this from the planner.
- **Suggested fix:** Raise C008-REQ-105 and C008-REQ-120 to Must (Q-parity-01 named C008-TS-119 among the scenarios that rule out a go), or, with P-01's agreement, keep them Should and leave their rows out of the parity condition.
- **Status:** resolved (re-review 1) — `CAP-01/requirements.md:70`, `:220`.

### CR-7 — Behaviours relied on without an owning requirement: the usage deny C008-ERR-001 and the bench's removal of `SDD_DEBUG` and `SDD_TEST_FAULT`
- **Severity:** minor
- **Refs:** C008-REQ-104, C008-REQ-101, C008-TS-149, C008-REQ-204, C008-COMP-007
- **Evidence:** C008-ERR-001 "The Rust guard is started without exactly one argument, `guard-path` or `guard-bash`. It denies: exit 2" cites "C008-IF-001 Commands; C008-REQ-101, C008-REQ-102" — `50-interfaces/errors.md:30`, but C008-REQ-101 reads "WHEN the Rust guard is started with the argument `guard-path` and a hook input on standard input" — `CAP-01/requirements.md:24`. C008-TS-149 tests it under C008-AC-104.1 (`CAP-01/acceptance.md:339`), whose requirement is "WHEN the Rust guard denies a tool call" — `CAP-01/requirements.md:54`. Bench: "It removes `SDD_DEBUG` and `SDD_TEST_FAULT` from every run's environment" — `60-architecture/architecture.md:152-153`; no requirement of C008-CAP-02 states it, and C008-TS-228 checks only `NODE_COMPILE_CACHE`.
- **Why it matters:** C008-TS-149 is a finding scenario, so a failing row counts in the Rust guard's parity condition although no requirement asks for the behaviour and no host passes other arguments (C008-IF-001 Commands). A bench that kept `SDD_DEBUG` would add trace lines and time to the Node arm's runs, and no scenario would notice.
- **Suggested fix:** Add an unwanted-behaviour requirement for the argument check (C008-ERR-001) in C008-CAP-01, move C008-TS-149 under it and say whether its rows count in the parity condition. Add the removal of `SDD_DEBUG` and `SDD_TEST_FAULT` to C008-REQ-204 or C008-REQ-214, with a C008-TS-228 row.
- **Status:** resolved (re-review 1) — C008-REQ-420 (`CAP-01/requirements.md:233-241`) with C008-AC-420.1 and C008-TS-149 (`CAP-01/acceptance.md:877-899`); C008-REQ-214 (`CAP-02/requirements.md:150`) with C008-TS-228 (`CAP-02/acceptance.md:392-407`).

### CR-8 — Scenario values that do not resolve at commit C
- **Severity:** minor
- **Refs:** C008-TS-112, C008-TS-139, C008-TS-104, C008-REQ-121
- **Evidence:** "Given the shell corpus at commit C (453 cases at commit 5cde1b1)" — `CAP-01/acceptance.md:241`; "Given the repository's corpora at commit 5cde1b1 (256 path cases and 453 shell cases)" — `CAP-01/acceptance.md:641`, "… is 709" — `:643`; "the working tree holds three uncommitted shell cases (spec evidence E-19; C008-AS-01), which C008-ERR-004 refuses, so the corpora and `sdd.mjs` are committed before the runs" — `60-architecture/architecture.md:848-849`; `| "{repo\}\.sdd\004-x\new.md" (backslashes)                  |` — `CAP-01/acceptance.md:110`.
- **Why it matters:** Commit C will likely hold 456 shell cases once the CHG-004 cases are committed, so the count of C008-TS-112 misleads. The strict C008-TS-139 needs a separate run on a checkout of 5cde1b1, because C008-REQ-121 refuses a working tree that differs from the named commit; that run is off the comparison commit of every other record. `{repo\}` is no placeholder of the fixture.
- **Suggested fix:** Run C008-TS-139 at commit C with "the case counts of both corpora at commit C" (C008-INV-10); drop the "453" parenthesis of C008-TS-112; write the C008-TS-104 row as `"{repo}\.sdd\004-x\new.md"`.
- **Status:** resolved (re-review 1) — `CAP-01/acceptance.md:119`, `:252`, `:635-638`.

### CR-9 — The fresh-copy lifecycle has no transition for a copy that cannot start
- **Severity:** minor
- **Refs:** C008-REQ-207, C008-ERR-007, C008-COMP-007
- **Evidence:** "Written --> Running: cold run started" — `40-domain/state-machines.md:55`, and the table row "| Written | start | — | Running |" — `:71`; the bench refuses a configuration when "a run of a configuration cannot start" — `50-interfaces/errors.md:36`; "machine-learning detections reported on Rust binaries (C008-R-001 §D)" — `10-context/stakeholders-and-personas.md:56`.
- **Why it matters:** Defender may quarantine a fresh copy of the unsigned Rust guard when it is written or started, a plausible cold-run event. The lifecycle does not say what happens to that copy (deletion, `fresh_copies.left`) or whether the remaining copies still run.
- **Suggested fix:** Add Written → StartFailed (spawn error; configuration refused with C008-ERR-007) → Deleted or DeleteFailed to the diagram and the table, and state that the bench goes on with the next copy, as C008-TS-219 implies for exit codes.
- **Status:** resolved (re-review 1) — `40-domain/state-machines.md:56`, `:61`, `:64`, `:71-73`, `:79`, `:82-83`; C008-TS-229 at `CAP-02/acceptance.md:291-299`.

### CR-10 — The guard bench is "Unchanged" in its component and in the to-be view, while the open points offer to edit it
- **Severity:** minor
- **Refs:** C008-COMP-005, C008-REQ-204
- **Evidence:** "which the spike bench reuses (C008-REQ-204). Unchanged." — `60-architecture/architecture.md:111`; `subgraph reused["Test and bench assets, unchanged"]` — `:792`; "a copy pinned to the comparison commit, or an export added to `bench/guards.mjs` (outside the paths of C008-NFR-401)" — `:839-840`.
- **Why it matters:** If 20-plan picks the export, it contradicts the approved description of C008-COMP-005; no DoD item covers `bench/`.
- **Suggested fix:** Drop the export option, or describe C008-COMP-005 and the to-be view as "unchanged except an export of the eight inputs".
- **Status:** resolved (re-review 1) — `60-architecture/architecture.md:112-114`, `:852-854`; `70-dod.md:49`.

### CR-11 — The Rust guard test suite removes `SDD_DEBUG` from every run, so C008-TS-115 never gives the variable to the Rust guard
- **Severity:** minor
- **Refs:** C008-TS-115, C008-IF-011, C008-COMP-015, C008-REQ-103
- **Evidence:** "Given the path fixture and the guard's environment with SDD_DEBUG set to "1"" — `CAP-01/acceptance.md:294`. Against: `"removed_env": { "description": "Variables removed from the parent's environment of every run; SDD_TEST_FAULT is set again, for the Rust guard only, in the rows that name it: C008-TS-119, C008-TS-154 and C008-TS-155 (C008-IF-001 Fault injection).", "const": ["SDD_DEBUG", "SDD_TEST_FAULT"] }` — `50-interfaces/guard-test-record.schema.json:23`. "removes `SDD_DEBUG` and `SDD_TEST_FAULT` from every run's environment and sets `SDD_TEST_FAULT` for the Rust guard, to the row's value, in the rows that name it only, C008-TS-119, C008-TS-154 and C008-TS-155" — `60-architecture/architecture.md:299-301` (C008-COMP-015). "The Rust guard ignores the variable; the parity driver removes it from every case's environment (C008-REQ-108), the spike bench from every run's environment (C008-REQ-214), and the Rust guard test suite from every run's environment (C008-COMP-015)." — `50-interfaces/guard-cli.md:98-100`. Inside the loop over each row: "the row's starts, input on standard input, without SDD_DEBUG" — `60-architecture/architecture.md:769` (flow F13).
- **Why it matters:** C008-TS-115 is a finding scenario that checks the IF-001 rule "The Rust guard ignores the variable". The component, the record schema, IF-001 and flow F13 all say that the suite strips `SDD_DEBUG` in every run and list only `SDD_TEST_FAULT` as set again. An implementer who follows them runs C008-TS-115 without the variable. The row then passes without testing anything, and the record's `removed_env` misstates that run. A Rust guard that wrote trace lines on `SDD_DEBUG`, as the Node and Bun arms do (`50-interfaces/guard-cli.md:98`), would pass unnoticed.
- **Suggested fix:** In C008-COMP-015, the `removed_env` description of C008-IF-011, the `SDD_DEBUG` bullet of C008-IF-001 and flow F13, state that the suite sets `SDD_DEBUG` to "1" again, for the Rust guard only, in the run of C008-TS-115, as it does for `SDD_TEST_FAULT` in C008-TS-119, C008-TS-154 and C008-TS-155.
- **Status:** open

### CR-12 — The error catalogue cites Q-refused-01 for the stop on a reference miss, which P-01 did not decide
- **Severity:** minor
- **Refs:** C008-ERR-014, C008-REQ-419, C008-DOD-019, C008-ERR-012
- **Evidence:** "the assessment report weighs the findings in its conditions, with three exceptions that leave no valid reference and stop the report generator instead (Q-refused-01): a session marked changed and a refused warm record of the Node arm with the compile cache (C008-ERR-012), and a reference miss of the guard test record, which the Rust guard test suite also writes into its record and ends with exit 0 (C008-ERR-014)." — `50-interfaces/errors.md:21-24`. Q-refused-01 asked "How does the decision rule treat a warm-timing record the bench refuses?" — `questions-log.md:140`. Its options speak of timing records only (`:144-145`), and the answer is "Split by arm (Recommended)" — `:147`. C008-REQ-419 states the link as an analogy: "Same split as Q-refused-01: a broken reference stops the generator, a miss of the arm is a finding." — `CAP-04/requirements.md:205`. The glossary cites Q-refused-01 for the C008-ERR-012 cases only (`40-domain/glossary-delta.md:53`).
- **Why it matters:** The stop on a reference miss is the spec's own rule. It follows from Q-parity-01 (a reference miss is no failing case of the Rust guard) and copies the split of Q-refused-01. The stop on a changed session predates round 6. Read as written, the catalogue presents all three stops as P-01's decision. The reference-miss stop has a consequence that P-01 has not weighed: any reference miss blocks every conclusion until a revision of the approved spec and a new run (C008-DOD-019, `70-dod.md:51`), even when the row could not change the conclusion. The rule is sound (see Re-review 1), but P-01 should accept it at G2 as a new rule, not as one already decided.
- **Suggested fix:** In `50-interfaces/errors.md:21-24`, cite each exception by its own source: the changed session C008-REQ-203 and C008-ERR-009; the refused reference Q-refused-01; the reference miss C008-REQ-419, derived from Q-parity-01 by analogy with Q-refused-01. The conductor names the reference-miss stop in the G2 summary so that P-01 accepts it knowingly.
- **Status:** open

## Rubric

### Re-review 1 (the IDs of the frontmatter)
| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass: C008-US-101, -202, -203, -301, -401, -402 are P-01's |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass: C008-US-101 now lists C008-REQ-420 (`CAP-01/stories.md:24`); TR-01 18/18 |
| stories | S5 Out of scope stated where a neighbour exists | pass: unchanged for the linked stories |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass: C008-REQ-420 is one deny outcome verified together, as C008-REQ-104; C008-REQ-402's gates are verified together by C008-TS-404; C008-REQ-214 sets one environment |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass: "measured" in C008-REQ-403 and -404 is set against the glossary's Refused timing record; the Claude Code and Copilot CLI cases of C008-REQ-402 are separated |
| requirements | R4 Correct EARS pattern | pass: C008-REQ-420 unwanted-behaviour; C008-REQ-214 ubiquitous |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete | pass: refused native record (C008-REQ-403, -404), refused reference (C008-ERR-012), unknown argument vector (C008-REQ-420), reference miss (C008-ERR-014) |
| requirements | R7 Consistent | pass: C008-REQ-402, C008-IF-006, C008-IF-008, C008-INV-40 and state machines §3.2 agree; C008-REQ-403, -404, C008-INV-34, §3.3 and C008-ERR-012 agree |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass: C008-REQ-420 traces to C008-US-101 and C008-IF-001 Commands |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | pass: C008-REQ-420 ADDED; every reviewed requirement ADDED |
| requirements | R12 Priority set and consistent with the story | pass: C008-REQ-105, -120, -420 Must, as their finding scenarios weigh in the parity gate |
| NFRs | N1 to N5 | n/a: no NFR among the changed IDs; C008-NFR-301 is linked only through the method line of C008-TS-139, whose run (C008-DOD-013) is unchanged |
| acceptance | A1 Every REQ has ≥ 1 AC, every AC ≥ 1 scenario | pass: C008-AC-420.1 → C008-TS-149; TR-02 66/66, TR-03 72/72 |
| acceptance | A2 Scenarios observable and concrete | pass: C008-TS-139 counts at commit C; C008-TS-436 gives exit codes and lines per row |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass: Claude Code deny not applied, refused records, reference miss, unknown argument vectors |
| acceptance | A5 `n/a` cells justified credibly | pass: the C008-REQ-104 error cell now points to C008-REQ-420 |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | pass: C008-INV-14, -34, -36, -37, -40, -42 |
| domain, interfaces, architecture | D2 Lifecycles > 2 states with diagram and complete table | pass: fresh copy with StartFailed; §3 Validating with refused reference and reference miss |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | CR-11 |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements served | CR-11 |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | CR-12 |
| DoD and index | O1 Every REQ and NFR covered | pass: TR-05 66/66 REQ, 3/3 NFR; C008-DOD-001 covers C008-REQ-420 |
| DoD and index | O2 Evidence types fit the statements | pass: C008-DOD-019 metric-snapshot of `reference_misses`; the "not-built" alternatives of C008-DOD-001, -003, -018, -019 |
| DoD and index | O3 Global items referenced | pass: DOD-G-01 names C008-DOD-019; DOD-G-04 names C008-ERR-001 to C008-ERR-014 |
| DoD and index | X1 Index is navigation only | pass: `00-index.md:55` only places C008-REQ-420 |
| ideation | I1 to I10 | n/a: specification review |
| plan | P1 to P7 | n/a: specification review |

### Initial review (all IDs)
| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass: every story is P-01; P-02 and P-03 are explained as having no stories |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass: TR-01 18/18 |
| stories | S5 Out of scope stated where a neighbour exists | pass: C008-US-101, -201, -304, -404 |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass: grouped outputs (C008-REQ-104, -112, -206, -402) are verified together |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-1 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete | CR-4, CR-7 |
| requirements | R7 Consistent | CR-1 |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | pass: all 65 requirements ADDED; `10-context/current-state.md` states that no living requirement is modified, with evidence |
| requirements | R12 Priority set and consistent with the story | CR-6 |
| NFRs | N1 ISO 25010 category | pass: Reliability, Compatibility; Compliance as in CHG-001 and CHG-002 |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass |
| NFRs | N4 Feasible method and environment | pass |
| NFRs | N5 Covered by a DoD item | pass: C008-DOD-013, -014, -015 |
| acceptance | A1 Every REQ has ≥ 1 AC, every AC ≥ 1 scenario | pass: TR-02 65/65, TR-03 71/71 |
| acceptance | A2 Scenarios observable and concrete | CR-5, CR-8 |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | CR-1, CR-4 |
| acceptance | A5 `n/a` cells justified credibly | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | pass |
| domain, interfaces, architecture | D2 Lifecycles > 2 states with diagram and complete table | CR-9 |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass: C008-IF-001 matches spec evidence E-1 to E-6; C008-ERR-001 to C008-ERR-013 named with messages |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements served | CR-10 |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass: C008-DEC-001, C008-DEC-002; ADRs follow in 20-plan |
| DoD and index | O1 Every REQ and NFR covered | pass: TR-05 65/65 REQ, 3/3 NFR |
| DoD and index | O2 Evidence types fit the statements | CR-2, CR-3 |
| DoD and index | O3 Global items referenced | pass: DOD-G-01 to DOD-G-07; DOD-G-01's "passes" is relaxed for the finding scenarios by P-01's answer to Q-parity-01, as `70-dod.md` records |
| DoD and index | X1 Index is navigation only | pass |
| ideation | I1 to I10 | n/a: specification review |
| plan | P1 to P7 | n/a: specification review |

## Why no further findings (re-review 1)

**Stories.** C008-US-101 lists the new C008-REQ-420 beside C008-REQ-101 to -105, -119 and -120. The other linked stories
(C008-US-202, -203, -301, -401, -402) did not change their persona, outcome or scope. Each still has its requirements
(TR-01 18/18).

**Requirements.** C008-REQ-402 now separates the hosts: both decisions applied on Claude Code; "not produced" only on
Copilot CLI, with its reason. This matches the reason that C008-REQ-302 gives for an unproducible decision (the
Copilot hook shape). C008-REQ-403 and -404 put "measured" into their statements, and their rationales apply
Q-refused-01 option by option. Partial follows by C008-REQ-405's reference to the speed bar of Rust go. C008-REQ-420 has
the right unwanted-behaviour shape, one grouped outcome and a rationale that explains why it is a deny and why it
counts in the parity gate. C008-REQ-214 owns the removals that the component and state machine §2 already described.
C008-REQ-105 and -120 are Must, consistent with their weight. I found no contradiction between these statements and
C008-IF-006, C008-IF-008, C008-IF-011, the invariants or the state machines.

**NFRs.** Not applied: no NFR changed or is linked to a changed ID other than through C008-TS-139's method line.

**Acceptance.**
- I recomputed every changed decision row against the base inputs (C008-TS-404 to -409, -429, -435) and found them
  correct.
- The generator rows (C008-TS-406, -408, -430, -434) name what the catalogue's messages give.
- C008-TS-436 covers the five reachable combinations of a comparing row with a fixed value: pass, fail with false
  allow, fail on the rule code, and a reference miss with the Rust guard right or wrong.
- C008-TS-149 moved under C008-AC-420.1 with an explicit note that no Node reference runs.
- C008-TS-139, -112 and -104 resolve at commit C.
- C008-TS-210, -228 and -229 match C008-REQ-205, -214 and state machine §2.

**Domain, interfaces, architecture.**
- C008-INV-34, -37, -40 and -42 agree with the error catalogue and with §3, §3.2 and §3.3.
- The new StartFailed state has its diagram edges and table rows.
- The C008-IF-011 conditional rules and the `ts` pattern hold.
- C008-IF-008 enforces the launch and speed outcomes that the invariants state.
- C008-COMP-005 and §10 no longer offer to edit `bench/`.
- The two defects found are CR-11 (the `SDD_DEBUG` rule of the suite against C008-TS-115) and CR-12 (the attribution of
  the reference-miss stop).

**DoD and index.** C008-DOD-001, -003, -018 and -019 carry the "not-built" alternative, so a spike that stops before a
Rust guard builds still closes the change. C008-DOD-019 is the strict Node-side check that CR-3 asked for, with a
fitting evidence type. C008-DOD-006 and -010 list the new scenarios. C008-DOD-017 covers `bench/`. The index only
places C008-REQ-420.
