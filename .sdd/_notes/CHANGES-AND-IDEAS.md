# Changes and ideas

Overview for P-01, kept by the conductor at P-01's request of 2026-12-30. It is no artifact of any change: no artifact cites it.

- **Updated:** 2027-01-01
- **When it is updated:** after every status change of a change (created, gate decision, revision, task progress reported, stopped, archived),
  and when an idea is noted, becomes a change or is dropped.
- **On a contradiction,** `sdd status` and the `change.md` of the change are right. Tasks done are those of the last update.

## 1. Open changes

| Change | Title | Status | Next step | Order and links |
|---|---|---|---|---|
| CHG-021 | 0.2.1: fixes from the 0.2.0 interface review | Plan approved 2026-12-30; 10 of 13 tasks (T-013, T-001 to T-009); D-001 and D-002 closed 2027-01-01; release commit `30ee137d`, packages built | C021-T-010, paid release checks: all passed, record reviewed 2027-01-02, being closed; then C021-T-011, publishing with P-01 | first |
| CHG-022 | Cheaper Copilot release checks and steadier tests | Plan approved 2027-01-01; 0 of 12 tasks; daily check at most 20 minutes, 18 to 21 expected, P-01 judges the real times at the end; measured 2027-01-01 (`C:\Sandbox\runs\c022-counting\report.md`); lite, brownfield | implementation, after the archive of CHG-021 (P-01) | faster project check (I-12), steadier tests and coverage step (I-05); the Copilot part (I-06) is dropped; supplies the lite measurements of I-08 |
| CHG-023 | Fewer processes and temp folders on Windows | Ideation approved 2026-12-31; full, brownfield | specification; baseline A measured 2027-01-01 (14,983 process starts), the goal of 70% fewer is at risk and is checked per source first; implementation only on P-01's separate go | implemented after CHG-021 and CHG-022, which change `scripts/test.mjs` too; from I-13 |
| CHG-024 | Command and lint fixes | Plan approved 2027-01-01 (11 requirements, 8 tasks); lite, brownfield | implementation at the conductor's go; built after CHG-022 and before CHG-023, released with the next release, together with CHG-010 (P-01, 2027-01-01) | from I-03, I-14 and the command part of I-01; short phase names dropped, I-02 left to CHG-010 (P-01, 2026-12-31); implemented after CHG-021 and before CHG-010; third ideation ahead of the implementation, the agreed limit |
| CHG-008 | Rust switch assessment | Plan approved 2026-11-28; 0 of 37 tasks | implementation | order against CHG-010 is P-01's choice |
| CHG-010 | Reliable records and role tools | Plan approved 2026-12-14; 0 of 65 tasks | revision, for what 0.2.0 and 0.2.1 changed | inputs in section 3 |
| CHG-019 | Lessons learned at archive | Ideation approved 2026-12-13 | specification | Claude Code transcripts only, see I-04 |
| CHG-003 | OpenCode release | Not started; lite, provisional | ideation | can give the lite measurements, see I-08 |
| CHG-009 | Harness on other model providers | Not started | ideation | |
| CHG-011 | Implementation phase and coordination | Not started | ideation | also P-01's notifications and live dashboard |
| CHG-012 | Change size limits and class-wide checks | Not started | ideation | also rules on writing scenarios |
| CHG-014 | Project setup: commits and G0 approval | Not started; lite | ideation | after CHG-010; can give the lite measurements, see I-08 |
| CHG-015 | Compaction and session state | Not started | ideation | |
| CHG-016 | Code review and smallest blast radius | Not started | ideation | after the ideation of CHG-011 |
| CHG-017 | User-driven ideation and spec | Not started | ideation | after CHG-010 |

What each change that is not started takes with it: its `change.md`, section "Inherited scope".

## 2. Ideas without a change

| ID | Idea | Source | Noted |
|---|---|---|---|
| I-01 | Gaps in commands and permissions: `sdd status` for one change, short phase names in `sdd change revise`, help and `--change` in `sdd defect`, findings not shown as failed calls (`--report`), the conductor's access to the user's memory folder, optional read-only tools as a project setting with a drift check | `2026-12-12-conductor-tool-gaps.md`, G-3 to G-6, G-8, G-9 | 2026-12-12 |
| I-02 | Lint: a spec correction cannot be approved while the plan is a draft | `C004-RISK-034`; ideation §11 of CHG-021; **already in the approved plan of CHG-010** (`C010-REQ-205`, `C010-T-011`) | 2026-12-30 |
| I-03 | The other writing commands (tasks, defects) refuse a stopped change too | ideation §11 of CHG-021 | 2026-12-30 |
| I-04 | Lessons learned for OpenCode and Copilot transcripts | Q-scope-01 of CHG-019; `2026-12-12-conductor-tool-gaps.md` | 2026-12-13 |
| I-05 | Test reliability: two flaky tests (EBUSY, `TS-705`) and the coverage step that leaves a modified `sdd.mjs` | `C021-DEC-003`; **now CHG-022** | 2026-12-30 |
| I-06 | Cheaper Copilot checks for a small fix release: a changed retake rule in `C002-IF-009` §4 | `C021-ADR-002`, Consequences; **dropped by P-01 on 2026-12-31** in CHG-022 (Q-core-01): small, uncertain saving; analysis kept in `C022-OA-001` | 2026-12-30 |
| I-07 | The Rust migration itself, if CHG-008 recommends it | ideation of CHG-008 | 2026-11-27 |
| I-08 | The lite values of `C004-NFR-101`, `C004-NFR-102`, `C004-NFR-103` and `C004-NFR-301`: taken from the next lite change to start | `C021-ADR-003` | 2026-12-30 |
| I-09 | A hook that tells the conductor that a prompt was injected, not typed | spec of CHG-020, "Markers the model does not see" | during CHG-020 |
| I-10 | `sdd gate approve --commit` took more than 10 minutes at G2 of CHG-021; at G3 its commit came 24 seconds after the start. Cause open; watch the next gates | `20-plan/30-impact/hotspots.md` of CHG-021 | 2026-12-30 |
| I-11 | Run ideations in parallel on P-01's second machine (Geekom A7, 32 GB, Linux). Open: Architect on Linux is prepared but untested; two machines need a rule for who writes `.sdd/` and how it is synchronised. P-01 on 2026-12-31: the A7 will soon run Windows workloads in a VM, and gets 64 GB later in 2027. So Windows-only tests could move there too; REF-WIN, the reference machine of the timing limits, is the laptop | P-01, conversation | 2026-12-30 |
| I-12 | General speed without skipping checks: (a) `npm run check` (39 min on P-01's laptop) runs the whole test suite twice, in the step `tests` and in the step `coverage`: one full run for daily work, both before a release; (b) time per step and per test file, then the slowest first; (c) checks on the second machine (I-11), Windows-only tests stay on the laptop; (d) virus scanner exclusions: done by P-01 for most, if not all, folders | P-01, conversation: "not skipping steps but improving general speed"; **(a) and the time per step now in CHG-022** (Q-speed-01) | 2026-12-31 |
| I-13 | Fewer processes and temp folders on Windows: tests in-process, shared git fixtures, one temp helper, clean-up, eval profiles without credentials; target 70% fewer process starts in `npm run check` | P-01's request; inventory and draft plan in `2026-12-31-process-and-temp-inventory.md`; **now CHG-023** | 2026-12-31 |
| I-14 | Lint judges the unfilled `spec.md` template of a lite change whose specification has not started. So `npm run check` fails (`frontend.test.ts:207`) between G1 and the start of the specification of every lite change. Found with CHG-022; worked around by opening its specification as a draft. Real fix: lint skips phases that are `not-started`, or the template files come only when the phase starts. **Now CHG-024** | implementer's report | 2026-12-31 |
| I-15 | Long runs show progress: `npm run check` prints a regular line that names the running test files, and a test file without output for too long is stopped and reported. Found when a check hung for hours after the laptop went into standby. **Now CHG-022** (Q-progress-01) | P-01, conversation: "we always try to have progress output" | 2027-01-01 |
| I-16 | File mailbox between conductor and implementer, `.sdd/_mailbox/PROTOCOL.md`: the implementer waits with a shell watcher, the conductor looks on "check" and every 20 minutes. Stop-gap in use; **input for CHG-011**: note what it saves, what it costs and what goes wrong (2027-01-02: the implementer put its own message number into its cursor, so its watcher skipped `cnd-0012`; the conductor took the cursor as proof of reading; both sides should count on an `ack`). P-01 thought of a separate coding harness beside Architect; CHG-011 should say what of it is still needed | P-01, conversation: "a more tactical approach looks warranted" | 2027-01-01 |
| I-17 | Before a long or paid run, check that Windows has no restart pending. On 2027-01-01 Windows Update restarted the laptop twice (21:29 and 21:37, KB5143579 and KB5137299), while the implementer was waiting; nothing was lost. Stop-gap proposed to P-01: pause updates and set active hours. **Input for CHG-023**: its baseline A was measured before this update, so durations may not compare | event log, pasted by P-01 | 2027-01-01 |

### Order of the ideations, agreed by P-01 on 2026-12-30 ("Order is fine. Let's get going")

1. CHG-022: faster check and steadier tests (I-05, I-12)
   - Inserted by P-01 on 2026-12-31, before number 2: CHG-023, fewer processes and temp folders (I-13)
2. CHG-024: command and lint fixes (I-03, I-14, the command part of I-01)
3. CHG-011, with I-11
4. CHG-012
5. CHG-015
6. CHG-016
7. CHG-014, after the revision of CHG-010
8. CHG-017, after the revision of CHG-010
9. CHG-009
10. CHG-003

Beside this order: the revision of CHG-010 once 0.2.1 is released; the specification of CHG-019 after CHG-011. I-04 waits for CHG-019, I-07 for
CHG-008. I-08 is met by the first lite change to start. I-09, I-10 and the rest of I-01 stay notes. No more than two or three ideations ahead of
the implementation.

## 3. Notes for the revision of CHG-010

- The nine items of `10-spec/50-interfaces/README.md` §3 of CHG-021.
- `2026-12-12-conductor-tool-gaps.md`, "Found during the CHG-010 revision", and gaps G-3 to G-9 there where they fit (I-01).
- `T-031` of CHG-010, line 41, still says "from `BG-794`".
- Nothing in the CLI refuses the approval of an untouched plan template of a lite change; the gate summary looks complete (found with CHG-024,
  2026-12-31).
- Its new test files: the test command runs in batches since C021-T-013 changed `scripts/test.mjs`.
- `src/cli/commands.ts`: C021-T-005 put `overlapWarning()` between `archiveCmd()` and its comment; move the comment back when the file is next
  edited. Comment only, no effect on behaviour.
- CX-1, a minor fault in 0.2.1 that P-01 accepted on 2027-01-01 ("Yes, fix it later (Recommended)"): for a stopped change, `sdd estimate` and
  `sdd gate show` can still print a `Measured` line when the Stop has neither a usage entry nor a time in the transcripts
  (`src/usage/index.ts:394`, `:235-239`; contract `gate-delta.md` §2 of CHG-021). Fix: no window when `change.md` says `stopped`, or when the last
  Gate log row is a Stop. The same gap exists for the active window (`:278-279`).

## 4. Done and archived

| Change | Title | Archived | Released in |
|---|---|---|---|
| CHG-001 | Architect agent suite | 2026-11-16 | 0.1.0 |
| CHG-002 | Multi-platform targets | 2026-11-16 | 0.1.0 |
| CHG-005 | 0.1.1 fixes | 2026-11-22 | 0.1.1 |
| CHG-006 | 0.1.1 interface follow-ups | 2026-11-23 | 0.2.0 |
| CHG-007 | Earliest-testable planning | 2026-11-25 | 0.2.0 |
| CHG-013 | Git option hole in the command filter | 2026-12-11 | 0.2.0 |
| CHG-018 | Folders that ripwire and the CLI may work in | 2026-12-13 | 0.2.0 |
| CHG-004 | Cost and token efficiency | 2026-12-29 | 0.2.0 |
| CHG-020 | Scheduling tools in the conductor's tool list | 2026-12-29 | 0.2.0 |

## 5. Housekeeping, no change needed

- Delete when P-01 agrees: `bash.exe.stackdump`, `out11.log` (repository root), `C:\Sandbox\runs\c4t050` and the profile `c4t050-twin`.
