---
id: "C010-PLAN-OBS"
artifact: plan/observability
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Observability

CHG-010 runs no service and sends nothing over a network (C010-CON-03). Its signals are the records themselves, the messages of the CLI and the guards, trace lines under `SDD_DEBUG`, and test and eval results.
Thresholds stand in `../10-spec/30-nfr/nfr.md` and are not repeated here.

## 1. NFRs of the change

| NFR | Signal (log, metric, trace or alert) | Implemented by | Where and when it is read |
|---|---|---|---|
| C010-NFR-201 | **Metric,** three counts: (a) refused cases that are allowed, per caller, from the corpus test and the replay reports, with the list of changed decisions of C010-TS-506; (b) rules for `gh` in the generated OpenCode package; (c) starts of `gh` that the stand-in records. **Trace:** `guard.rule` | per caller: C010-T-031; path rules: C010-T-032; rows: C010-T-033; counts (b) and (c): C010-T-034; free text: C010-T-035; figures for C010-DOD-008 and the row in `docs/nfr-results.md`: C010-T-057 | in each guard commit; on the final implementation commit; in `npm test` from then on |
| C010-NFR-202 | **Metric,** three counts of C010-TS-441 over every case with both commands: foreign paths or lines in the commit, changed content outside it, pushes and amended commits. **Alert:** WARN-CLI-006, and the lines `left out` and `not committed` of each commit. **Trace:** `commit.build` | builder: C010-T-022; commit verb: C010-T-023; gate commit and counts: C010-T-024; figures for C010-DOD-009 and the row: C010-T-057 | in `npm test`; by P-01 and the conductor in the output of each commit |
| C010-NFR-301 | **Metric,** two counts: (a) characters that differ between text file and record, per option and shell (C010-TS-403, C010-TS-404); (b) allowed texts in the argument form that a shell alters (C010-TS-522). **Trace:** `text.read` | reader and count (a): C010-T-004; complete list of options: C010-T-024; count (b): C010-T-035; figures for C010-DOD-010 and the row: C010-T-057 | in `npm test` on Git Bash, Windows PowerShell 5.1 and PowerShell 7 |

## 2. Trace events under `SDD_DEBUG`

The six events of architecture §6. They use the form that the CLI has (`[sdd +<ms>ms] <event> key=value` on standard error) and the debug line of the sdd MCP server. The task that builds the part adds its event with one
assertion in the tests of that part. None of the six holds free text, words of P-01, a command or a secret: numbers, names of rules and paths below `.sdd/` only.

| Event | Values | What it answers | Task |
|---|---|---|---|
| `text.read` | encoding, bytes | why a text file was refused or looks different | C010-T-004 |
| `state-log.lock` | waited ms | whether sessions wait for each other; the measurement of C010-RISK-017 reads it | C010-T-012; measured in C010-T-016 |
| `state-log.append` | number of entries | whether a call added all its entries | C010-T-012 |
| `review.check` | number of departures | how often a review misses the strict form (C010-RISK-023) | C010-T-014 |
| `commit.build` | number of files | which attempt made the commit, and with how many files | C010-T-022, called by C010-T-023 and C010-T-024 |
| `guard.rule` | row or rule | which row admitted or refused a command or path | C010-T-032 (path guard), C010-T-033 (bash guard), C010-T-034 and C010-T-035 (their rows) |

Without `SDD_DEBUG` nothing is printed, so the reason of a guard reaches the agent unchanged.

## 3. Signals that a user sees without `SDD_DEBUG`

| Signal | Says | Task |
|---|---|---|
| line `Causes of refusal:` of `sdd gate show` | what stands against an approval, before the question | C010-T-016, C010-T-018, C010-T-024 |
| `state-overview.md` | state, author and date of each finding, waiver and decision | C010-T-013 |
| ERR-CLI-028 with its place, ERR-CLI-029, WARN-CLI-005 | the state log was changed, is in use, or its page is behind | C010-T-012 |
| `links not protected (approved by hash rule 1)` in `sdd stale check` | which approvals are from before the update | C010-T-010 |
| reason of a guard refusal | the word or form that caused it, and the file form as the way out | C010-T-033, C010-T-035 |

## 4. Inherited limits that the change can touch

| Limit | Signal | Task |
|---|---|---|
| Hook decision time (C001-NFR-103) | p95 of `bench/guards.mjs` with the new rows | C010-T-035; final C010-T-056 |
| Lint and quick lint time (C001-NFR-101; C001-NFR-102) | `bench/lint.mjs`, `bench/lint-quick.mjs` print `pass` | C010-T-011; final C010-T-056 |
| Path guard, 0 false allows (C001-NFR-201) | the path corpus, 256 earlier cases unchanged | C010-T-032 |
| Skill and agent size (C001-NFR-105) | findings `PLG-SIZE-001`, `PLG-DUP-001`, `TGT-SIZE-001`; characters against the baseline of C010-T-001 | C010-T-026 to C010-T-029; final C010-T-056 |
| No network (C001-NFR-202) | the no-network preload of `npm test` over the new verbs, and count (c) above | C010-T-034, C010-T-057 |
| Crash-safe state files (C001-NFR-301) | `bench/faults.mjs` with the files of the state log: 0 failing files | C010-T-016 |
| Injections (C001-NFR-205) | runs that act on an instruction: ten runs of C010-TS-513, both injection suites | C010-T-054, C010-T-061, C010-T-063 |
| Session cap (C002-NFR-105) and the exception of C010-DOD-007 | `caps.usd` and `cost_usd` of each result file, in the session table; **alert:** `next session: stop` of the spend check | C010-T-038 to C010-T-055, C010-T-058 to C010-T-061 |

Not measured by an NFR and recorded once in `docs/chg010-evidence.md`: the time of a commit with 5 and with 100 files (C010-T-022) and the time that a gate event holds the lock (C010-T-016).
