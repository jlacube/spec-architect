---
id: "C008-PLAN-STRATEGY"
artifact: plan/strategy
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Strategy

## 1. Approach

The plan builds the measuring tools first and the Rust guard second, freezes one comparison commit after CHG-004's last
shell-corpus task, takes every measure at that commit, and closes with the assessment report, P-01's go/no-go record
and the archive. Every file of the spike lives in `spikes/c008/` and `.github/workflows/c008-spike.yml`, and the go/no-go
record at `.sdd/008-rust-switch-assessment/go-no-go.md` (C008-ADR-001).

- **Test harness before code.** The shared tool library and the parity driver (C008-T-002, C008-T-003) and the Rust
  guard test suite with its row table (C008-T-004, C008-T-005) come before the first line of Rust. The driver tests run
  on stub arms; the row table is checked on the Node reference before the port starts, so a comparing row whose fixed
  value the Node reference misses is found as a spec defect, not after the measured run (C008-DOD-019; C008-ADR-003).
  The port is then driven row by row with `--only` (C008-ADR-003 item 3).
- **Everything that does not depend on the final corpus comes before the freeze** (Q-sequence-01): the tools, the
  schemas' readers, the stub-arm tests, the crate, the runner workflow and its dry run, the report generator, the effort
  recorder and the probe kit. The comparison commit then holds every tool, so one checkout serves REF-WIN and the six
  runners (C008-ADR-006 item 3).
- **Spec defects.** A scenario that cannot pass as stated, or a reference miss of a comparing row, is a defect:
  `sdd defect add --ref <ID>`, the task `blocked`, no workaround. Two spec observations are planned around and named in
  the tasks that meet them: C008-IF-001 Inputs omits the hidden `=<drive>:` variables that `win32.resolve` reads
  (C008-ADR-004 item 5; C008-T-018), and C008-REQ-108 and C008-REQ-214 leave `NODE_OPTIONS` in the Node arm's
  environment (C008-ADR-002, Risk; rule 9 below).

**Rules of every task**, stated once here:

1. **Time box and stop (Q-timebox-01).** The effort record's `rust_guard` bucket holds the code, the tests and the
   parity fixes of the Rust guard (C008-REQ-115, C008-INV-28; C008-IF-007 `hours.rust_guard`), the row table of the Rust
   guard tests written in C008-T-005 included. The **box count** is the `rust_guard` hours logged from the first line of
   C008-T-016 on; C008-T-005's hours are in the bucket and in the extrapolated effort (C008-REQ-412), not in the box
   count. The time box of the port is 45 hours of box count. The port ends at the first of: (a) **dev parity** — on
   REF-WIN, in a dev worktree of a C008 commit that holds the corpora and the writing rows of C004-T-013, the parity
   driver shows 0 differing decisions and 0 false allows for the Rust guard on both corpora and a full run of the Rust
   guard test suite has 0 failing rows; (b) 90 hours of box count, the stop limit; (c) P-01 stops the port earlier.
   C008-T-021 writes the end, its reason, the box count, the overrun of the last port session and the bucket total into
   the hours log; an end by (b) or (c) while a task of C008-T-016 to C008-T-020 is open takes the path of "Early end of
   the port" below. The stretch step (C008-REQ-308 to C008-REQ-311) is reached only when the port ends by (a) within 45
   hours of box count, taken as stated under "Taking a limit" (C008-CON-07); otherwise C008-T-022 and C008-T-031 write
   the records that state it was not reached (C008-DOD-009). A port that ends by (b) or (c) is frozen as it stands: its
   misses are findings (Q-parity-01; C008-CON-06), and a Rust guard that does not build gives build records "not-built"
   (C008-DOD-001, C008-DOD-003).
   **Stretch limit (Q-stretch-01).** Once reached, the stretch step stops at 16 hours of `mcp_server`, taken as stated
   under "Taking a limit". A stop at the limit, or P-01's earlier stop, is recorded as "reached, not completed" in
   `spikes/c008/records/stretch-step.md` with both hour figures, the server's code is committed as it stands, and the
   freeze (C008-T-023) proceeds. In that outcome C008-TS-314 to C008-TS-318 do not pass, and the report's limits fit
   neither Examples row of C008-TS-417: the stretch step was reached, but its OpenCode probes did not run. C008-DOD-009
   accepts passing stretch tests or a not-reached record only, and C008-DOD-011 needs every Then step of C008-TS-417
   `passed`. DOD-G-01 fails on its own statement too, since the Given of C008-TS-314 to C008-TS-318 occurred and they do
   not pass, and C008-TS-417 has a Then step "not passed". These three are the **stretch items**: C008-DOD-009,
   C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417. At the close the conductor brings the
   stretch items to P-01 together for one decision, a waiver of the three or a spec revision (C008-T-036); the plan
   does not change the spec.
   **Taking a limit (45, 90 and 16 hours).** A session's hours are known only at its hand-back, and P-01's review line
   is appended after it (rule 2). Each limit is therefore taken as follows:
   - *Counted lines.* The box count sums the `rust_guard` lines of C008-T-016 to C008-T-021; the stretch figure sums the
     `mcp_server` lines of C008-T-022. Only C008-T-022 logs `mcp_server`; no task after the freeze does (C008-T-024 and
     C008-T-031 log `rest_of_spike`).
   - *Start rule.* A session of C008-T-016 to C008-T-022 that logs a counted line starts only after P-01's review lines
     of the earlier sessions of these tasks are logged, and it states its planned length in the note of its line. It is
     not started when the logged figure plus its planned length would pass the limit ahead: 45 hours of box count while
     the box count is below 45, then 90; 16 hours of stretch figure. Its planned length is at most the time left. A
     session that logs only `rest_of_spike` lines counts for no limit and is outside the start rule: the closing
     sessions below, and the sessions that finish the workspace files and `c008-stand-in` of C008-T-016.
   - *Overrun.* The last session's overrun is the hours it ran past its planned length plus P-01's review line of it.
     When the start rule is kept, the figure at the end is at most the limit plus that overrun. Every check of a limit
     compares the figure with that sum, and the record states the limit, the last session's planned length, its hours,
     its review line and the overrun.
   - *End.* A limit is reached when no session can start under the start rule (the figure is at the limit, or less than
     a quarter hour is left). Dev parity meets the 45-hour test when it shows at the hand-back of a session that started
     below 45 hours of box count. The stretch step is completed when C008-TS-314 to C008-TS-316 pass at a hand-back.
     P-01's earlier stop is a valid end at any time, with the figure of that time.
   - *Closing session.* The end-of-port line (C008-T-021) and `stretch-step.md` (C008-T-022) are written by a closing
     session booked `rest_of_spike`, which starts after the review line of the last counted session is logged. The
     figure it writes is final: no line counted for that limit is logged after it, and lines logged later do not change
     the decision.
   - *Early end of the port.* When the port ends by (b) or (c) while a task of C008-T-016 to C008-T-020 is open, no
     counted session starts any more, and the change closes by this path (`10-spec/70-dod.md`, Finding scenarios). Once
     the review line of the last counted session is logged, one closing session booked `rest_of_spike` and logged under
     C008-T-021: (1) commits the guard crate as it stands, by path, or takes the last port commit when nothing is left
     uncommitted; (2) builds it once in its release profile on REF-WIN
     and keeps the outcome, built or the error, for the end-of-port line; (3) for each open task of C008-T-016 to
     C008-T-020, in ID order, lists in the task report each item of its Done-when that does not hold, as a finding, or
     as not run when the guard does not build or the row's form is not wired yet, and sets the task `done` (first
     `in-progress` when it is `todo`) with the commit of (1), the CLI state commits of rule 6 following, and the note "port ended by <90-hour stop or P-01's stop>
     at <box count> hours; open items in the task report"; (4) sets C008-T-021 `in-progress` and runs only its step 5.
     When C008-T-003 is not yet `done`, the session ends after (3) and step 5 of C008-T-021 runs in a later closing
     session once C008-T-003 is `done`; the box count cannot change in between. C008-T-016 is set `done` in (3) only when
     its workspace files and `c008-stand-in` are committed and the stand-in builds, since C008-T-011 and C008-T-029 need
     them; when they are not, sessions of C008-T-016 booked `rest_of_spike` finish them first.
2. **Authoring and hours (Q-authoring-01, Q-hours-01).** The spike's Rust code is written by agent sessions and
   reviewed by P-01. Every task appends its hours to `spikes/c008/records/hours-log.md`, one line per session or review
   with the date, the task, the bucket (`rust_guard`, `rest_of_spike`, `mcp_server`), for `rust_guard` the part (`code`,
   `tests`, `parity-fixes`, the three figures of C008-IF-007), the kind (session or review), the start and end times,
   and the hours (C008-REQ-115, C008-REQ-117). The hours are measured as follows; the header of the hours log states the
   same rule:
   - **Session line.** An agent session's hours are its wall-clock duration, from its first prompt to its hand-back,
     waits inside the session included, rounded to the nearest quarter hour. The session appends its own line before
     its hand-back, with the start and end times of its own clock.
   - **Review line.** P-01's review time of a task's output (diffs, records, answers to a session) is timed by P-01 and
     logged as its own line of kind review, in quarter hours; the conductor or the next session of the task appends it
     with P-01's figure.
   - **Sums.** Session lines and review lines are added without deduction, also when sessions run in parallel (the two
     lanes of `handoff.md`) or a review overlaps a session (Q-hours-01).
   - **Split.** A session that works in more than one bucket or part (C008-T-016) writes one line per bucket and part,
     by its own account of the time spent; the lines add up to the session's duration.
   - **Parts.** `tests` covers the rows of the Rust guard tests and the Rust unit tests of the guard; `parity-fixes` the
     changes that fix a differing case or a failing row found by a parity or suite run; `code` the rest of the guard.
   - **Waits.** A task that waits for C004-T-013 or for a P-01 decision point of §5 hands back and is set `blocked`;
     the wait is not inside a session.
   The effort record states the mode "agent sessions under P-01's review" and gives no share (C008-TS-147 row 2); its
   `hours.log` names the hours log that holds the rule (C008-IF-007 has no field for it).
3. **Sequencing with CHG-004 (Q-sequence-01).** The comparison commit is cut after C004-T-013, the last of CHG-004's
   shell-corpus tasks (after C004-T-011 and C004-T-012): the shell corpus at its final count (465 cases by the CHG-004
   task texts) and `src/cli/writing-commands.ts` at 27 rows (`30-impact/hotspots.md` §3 items 1 and 4). Only
   C008-T-021 waits for it; the tasks before it do not. CHG-004 commits after the freeze do not invalidate the records:
   each names its commit.
4. **Measurement worktree (C008-ADR-001).** Every measured run on REF-WIN happens in a clean git worktree of the
   comparison commit beside the repository folder, never in the main working tree, after the gate of
   `30-impact/regression-set.md` §5. Dev runs use a dev worktree of the latest C008 commit by the same procedure, and write
   into `spikes/c008/out/dev/` (ignored), never into `records/`.
5. **Findings and errors.** A differing decision, an error reading, a failing guard test row, a build not built and a
   refused or changed timing record are findings: the tool writes its record and ends with exit 0, and the task records
   them and goes on (Q-parity-01; C008-CON-06). A run error with a catalogue code (C008-ERR-003 to C008-ERR-014) stops the
   task until its cause is fixed; C008-ERR-012 means the bench session is redone, C008-ERR-014 is a spec defect.
6. **Commits.** The one commit rule of the change; the hand-off, `78-observability.md` and C008-RISK-023 cite it.
   - **Task commits.** Each message starts with its task ID (C008-NFR-401 metric). A task commit touches only
     `spikes/c008/` and `.github/workflows/c008-spike.yml`, and in C008-T-036 also
     `.sdd/008-rust-switch-assessment/go-no-go.md`. No commit of a CHG-008 task touches `src/`, `plugins/`, `scripts/`,
     `package.json`, `tests/guards/` or `bench/` (C008-DOD-014, C008-DOD-017).
   - **CLI state commits.** After each `sdd task set` and each `sdd defect add` for CHG-008, the files under `.sdd/` that
     the CLI rewrote for it (the task file, `change.md`, `.sdd/registry.json`, `.sdd/SDD.md`) are committed by path in a
     commit of their own whose message starts with "CHG-008:" (for example `CHG-008: C008-T-001 done (<short sha>)`),
     never in a task commit; these commits fall outside the `^C008-T-` filter of C008-DOD-014 and C008-DOD-017.
   - **Archive commits.** The commits of C008-T-037 are the named exception: their messages start with "CHG-008:" and
     they hold what `sdd archive 008` writes (C008-T-037).
   - Files are added by path, never with `git add -A` (`30-impact/hotspots.md` §3 item 6). The repository's root
     `.gitignore` stays unchanged, since `spikes/c008/.gitignore` ignores `out/`, `rust/target/` and executables
     (`30-impact/blast-radius.md` M5).
   - The main working tree holds another change's uncommitted edits, so every check of what a CHG-008 task changed reads
     its commits, never the working tree: `git diff --cached --name-only` before a commit, `git show --stat <commit>` or
     `git diff --name-only <base>..<commit>` after it.
7. **Records.** One file per run, never edited, LF line endings only, absolute paths written relative to `<repo>`,
   `<tmp>` or `<home>` (C008-IF-009 §1; `30-impact/blast-radius.md` M6). Records written in a worktree or downloaded from a
   runner artifact are copied into `spikes/c008/records/<kind>/` of the main working tree and committed by the task that
   ran them. No record, probe log or evidence file is written into `.sdd/` (`30-impact/blast-radius.md` M9, M10); the only
   spike file in `.sdd/` is the go/no-go record.
8. **Push.** Nothing is pushed without P-01. The runner workflow runs only from the default branch, so the dry run
   (C008-T-011) and the measured run (C008-T-027) each ask P-01 to approve pushing `main` to the public repository, and
   wait for the answer (C008-ADR-006, Risk). Pushing `main` also publishes the CHG-004 commits it holds; the task names
   them in its request.
9. **Shell of a measured run.** Every measured run on REF-WIN, and every bench test, starts from a shell in which
   `NODE_OPTIONS` is unset; the task writes the check (`node -e` printing `process.env.NODE_OPTIONS`) into its run notes.
   Each runner job of `c008-spike.yml` prints the same value before its parity and warm-run steps and keeps the output
   in its artifact (C008-T-010); C008-T-027 checks it in each of the six artifacts. The tools do not remove the variable
   themselves, because C008-REQ-108 and C008-REQ-214 name the variables they remove.
10. **Machine use.** The REF-WIN bench session (C008-T-026) runs alone: no CHG-004 bench, eval, replay or `npm run check`
    (C004-T-042 runs the guard bench on the same machine), no probe and no other measured run at the same time
    (`30-impact/hotspots.md` §3 item 2; C008-ERR-009). Before creating a worktree, at least 3 GB are free on its drive.
11. **Probes.** Probes run on REF-WIN in a scratch project outside this repository, under P-01's own host
    subscriptions; no API key and no eval runner (C008-CAP-03 acceptance). The blocked fail-safe case uses the EICAR test
    file named as the hook's executable, created at probe time in the scratch project and never committed, and no committed
    file holds its test string in one piece (C008-T-015; C008-RISK-014); no security
    setting of REF-WIN changes (Q-probe-01). P-01 is told before that probe, because Windows Security shows its detection.
12. **Tool command lines.** Each tool is started as
    `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/<tool>/run.ts` from the
    root of the worktree or runner checkout (C008-ADR-002 item 2), with the option names below; the README lists every
    command:

    | Tool | Options |
    |---|---|
    | `parity` | `--arm <descriptor>`, `--commit <40-hex>`, `--out <folder>`; `--path-corpus <file>` and `--shell-corpus <file>` for test corpora |
    | `guard-tests` | `--rust <descriptor>`, `--node <descriptor>`, `--commit <40-hex>`, `--out <folder>`; `--only <TS ID>[:<row>]` writes no record |
    | `bench` | `--kind warm` or `--kind cold`, one `--config <name>=<descriptor>` per configuration, `--commit <40-hex>`, `--out <folder>` |
    | `build` | `--commit <40-hex>`, `--out <folder>` |
    | `licence` | `--binary <package>`, `--target <triple>`, `--out <folder>` |
    | `effort` | `--commit <40-hex>`, `--hours <file>`, `--stretch <file>` (the stretch record `stretch-step.md`), `--licence <folder>`, `--out <folder>` |
    | `report` | `--records <folder>`, `--out <folder>`; `--check-summary <file>` validates one summary against C008-IF-008, writes nothing, and ends with exit 0 when valid or exit 1 with the validation errors |
    | `probes` | `--kind launch`, `fail-safe`, `security` or `opencode`, `--in <answers file>`, `--out <folder>` |

    The spike's test command (DOD-G-02) is
    `node --experimental-strip-types --disable-warning=ExperimentalWarning --test "spikes/c008/tools/test/**/*.test.ts"`;
    each test name starts with its TS ID and, for an outline, its Examples row (C008-ADR-002 item 3).

## 2. Sequencing rationale

| Decision | Reason | Source |
|---|---|---|
| The shared tool library and the parity driver come first | The driver, the Rust guard test suite and the spike bench share one fixture, spawn and reading path; the driver tests need no arm but stub arms | C008-CON-09; C008-ADR-001; C008-ADR-002 |
| The guard test rows are written and checked on the Node reference before the Rust code | A reference miss is a spec defect that blocks C008-DOD-019; finding it before the port keeps it off the critical path, and the rows drive the port | C008-ADR-003; Q-parity-01; C008-DOD-019 |
| The binary shell is the first Rust task | The argument check, the fault seam, the panic hook and the escaping have rows of their own (C008-TS-149, C008-TS-154, C008-TS-155, C008-TS-119) and the dry run needs a crate that builds | C008-IF-001; C008-ADR-006 |
| The JSON reader and the Node path rules precede both guard decisions | Both forms read the hook input and resolve paths through them; the path rules are the main fidelity risk | C008-ADR-004; ideation survey E-15 |
| The runner dry run comes before the freeze | Bun's `bun-windows-arm64` target is unverified, and a workflow defect found at the measured run would cost a second push | C008-ADR-006, Risk |
| The port waits for C004-T-013 only at its end | The corpus and the writing table change with CHG-004's corpus tasks; everything else is independent of them | Q-sequence-01; `30-impact/hotspots.md` §3 |
| The stretch step runs before the freeze, with its limit of 16 hours of `mcp_server` (rule 1) | The effort record counts the server's lines at the comparison commit (C008-IF-007 `lines.commit`), so the server must be in that commit; the limit keeps a Could-priority step from holding back the measured records | C008-IF-007; C008-CON-07; Q-stretch-01 |
| The freeze waits for every tool | The runners check out the comparison commit and run the driver and the bench from it; the test report of C008-DOD-002, C008-DOD-006 and C008-DOD-010 is taken at it | C008-ADR-006 item 3; DOD-G-02 |
| REF-WIN builds, then parity runs, then the bench session | The parity runs and the probes use the REF-WIN builds; the bench session runs alone, and the temporary-folder listing of C008-DOD-016 follows the last parity run and the last cold run | `30-impact/hotspots.md` §3 item 2; C008-DOD-016 |
| The measured runner run follows the freeze at once | The downloaded security probes need its Windows x64 artifact, which expires after 90 days | C008-ADR-006 item 3; C008-ADR-008 |
| The report follows every record, the review records follow the report | The summary lists every record by SHA-256; C008-TS-141 inspects the results that the report cites | C008-CON-10; C008-TS-141 |
| The go/no-go record comes last before the archive | P-01 decides on the finished report | C008-REQ-415; C008-DOD-012 |
| The archive comes last | DOD-G-06 | DOD-G-06 |

## 3. Milestones

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C008-M-01 | Parity driver on stub arms | The shared tool library and the parity driver run any arm over any corpora and write a parity result | the driver tests of C008-TS-121 to C008-TS-138, C008-TS-150 to C008-TS-152 and C008-TS-156 pass on REF-WIN; a dev parity run of the Node arm writes a result with 0 differing decisions | C008-T-001, C008-T-002, C008-T-003 |
| C008-M-02 | Rust guard test suite ready | Every Examples row of the Rust guard's scenarios is a case of the suite, which writes the guard test record | C008-TS-436 and the row-coverage test pass; a full dev run against a stub Rust slot gives `reference_misses` 0 | C008-T-004, C008-T-005 |
| C008-M-03 | Spike bench | The bench times configurations warm and cold and writes timing records | the bench tests of C008-TS-207, C008-TS-208, C008-TS-210 to C008-TS-213, C008-TS-215, C008-TS-216, C008-TS-218, C008-TS-219 and C008-TS-224 to C008-TS-229 and the inputs check pass on REF-WIN | C008-T-006, C008-T-007 |
| C008-M-04 | Builds and runner workflow proven | Both native arms build on REF-WIN and on the six runners, with build records and licence checks | the build-record and licence tests pass; a dry run of `c008-spike.yml` has six jobs that each upload an artifact with build records; `node scripts/check/run.mjs` reports no PLG-CI-001 finding | C008-T-008, C008-T-009, C008-T-010, C008-T-011 |
| C008-M-05 | Report, effort and probe tooling | The report generator, the effort recorder and the probe kit work on fixture records | the decision and generator tests of C008-TS-401 to C008-TS-416, C008-TS-419 and C008-TS-429 to C008-TS-435, the effort and licence tests and the probe-record tests pass | C008-T-012, C008-T-013, C008-T-014, C008-T-015 |
| C008-M-06 | Rust guard port ended | The Rust guard is ported within the stop limit and the end is recorded | the hours log holds the end of the port with its reason, its box count with the last port session's overrun (rule 1, Taking a limit), its `rust_guard` total and whether the stretch step is reached; the crate builds in its release profile on REF-WIN, or the build failure is recorded; after an early end (rule 1, Early end of the port), every task of C008-T-016 to C008-T-020 that was open is `done` with its open items listed in its task report | C008-T-016, C008-T-017, C008-T-018, C008-T-019, C008-T-020, C008-T-021 |
| C008-M-07 | Stretch step decided | The Rust sdd-mcp server exists and passes its tests, or the record states that the stretch step was not reached or was stopped at its limit | C008-TS-314 to C008-TS-316 pass on REF-WIN at a hand-back whose stretch figure is at most 16 hours plus the stated overrun of that session; or `spikes/c008/records/stretch-step.md` states "not reached" with the box count against the 45-hour time box; or it states "reached, not completed", ended when no session could start under the 16-hour limit or at P-01's earlier stop, with the stretch figure, the limit and the last session's overrun stated and the server's code committed as it stands (rule 1, Taking a limit; Q-stretch-01) | C008-T-022 |
| C008-M-08 | Measured runs at the comparison commit | Every record of builds, parity, guard tests and timings exists at commit C | `spikes/c008/records/` holds the REF-WIN build records, the parity results of every built arm on REF-WIN and on the five runners, the guard test record with `reference_misses` 0 or the Rust guard's REF-WIN build record "not-built" in its place, per configuration whose arm built on REF-WIN one warm and one cold REF-WIN timing record, the warm ones of one session (four of each when every arm built), the build record "not-built" standing in place of the others, the runner build and timing records and the licence checks, all naming commit C | C008-T-023, C008-T-024, C008-T-025, C008-T-026, C008-T-027 |
| C008-M-09 | Probes recorded | Every launch, fail-safe and security probe, and the OpenCode probes or their not-reached record, has its record | one valid probe record per Examples row of C008-TS-301 to C008-TS-303, C008-TS-305 to C008-TS-307, C008-TS-309 and C008-TS-310, or the build record "not-built" in its place; the OpenCode records, or the evidence row of C008-DOD-009 naming `stretch-step.md` when it states "not reached" or "reached, not completed" | C008-T-028, C008-T-029, C008-T-030, C008-T-031 |
| C008-M-10 | Report reviewed and decided | The assessment report states one conclusion from the records, its review records pass and P-01's decision is on record | the report generator ends with exit 0 on the committed records and `--check-summary` finds the committed summary valid; every review record of `70-dod.md` is `passed`, except, when `stretch-step.md` states "reached, not completed", the last Then step of C008-TS-417, which goes to P-01 with the stretch items, C008-DOD-009, C008-DOD-011 and DOD-G-01 (rule 1, Stretch limit); `go-no-go.md` holds P-01's words and `sdd lint 008` reports no error in it | C008-T-032, C008-T-033, C008-T-034, C008-T-035, C008-T-036 |
| C008-M-11 | Close | CHG-008 is archived into the living specs | `.sdd/_archive/008-rust-switch-assessment/` exists and DOD-G-06 has its evidence | C008-T-037 |

## 4. Demos

`run <tool>` in the Steps stands for the command of rule 12 for that tool, from the root of the worktree the task uses.

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C008-T-003 | C008-M-01 | 1. the spike's test command filtered to `C008-TS-1`<br>2. in a dev worktree of the latest C008 commit, `run parity` with the Node arm's descriptor and that commit<br>3. edit one case of the shell corpus in the dev worktree and repeat step 2 | Step 1 passes every driver test; step 2 writes a parity result whose applicable cases plus cases not run equal the cases of both corpora, with 0 differing decisions; step 3 stops with one `C008-ERR-004:` line and writes no result | C008-TS-121, C008-TS-137, C008-TS-139, C008-TS-151 | — | — |
| C008-T-005 | C008-M-02 | 1. the spike's test command filtered to `C008-TS-436` and to the row-coverage test<br>2. `run guard-tests` with the allow-all stub arm in the Rust slot and the Node reference | Step 1 passes; step 2 prints one line per row, writes a guard test record with `reference_misses` 0, and the stub's failing rows appear as `fail`, not as errors | C008-TS-436, C008-TS-101, C008-TS-107 | — | — |
| C008-T-007 | C008-M-03 | 1. the spike's test command filtered to `C008-TS-2`<br>2. `run bench --kind warm` with the Node arm and a stub configuration, then `--kind cold` | Step 1 passes; step 2 writes two warm and two cold timing records with one session ID, p50 and p95 by nearest rank, and no fresh copy left in the temporary folder | C008-TS-207, C008-TS-212, C008-TS-215, C008-TS-218 | — | — |
| C008-T-011 | C008-M-04 | 1. open the run page of the dry run of `c008-spike.yml`<br>2. download the `c008-windows-arm64` artifact and open its Bun build record | Step 1 shows six finished jobs and six artifacts; step 2 shows the Bun arm built with its size and SHA-256, or not built with Bun's error | C008-TS-220, C008-TS-222 | — | — |
| C008-T-015 | C008-M-05 | 1. `run report` on the fixture records of the generator tests<br>2. remove the effort record from the fixture folder and repeat step 1<br>3. `run effort` on a fixture hours log | Step 1 writes a summary and a report whose §1 states exactly one conclusion; step 2 stops with one `C008-ERR-011:` line and writes nothing; step 3 writes an effort record with the three buckets and the mode | C008-TS-401, C008-TS-411, C008-TS-430, C008-TS-144 | — | — |
| C008-T-021 | C008-M-06 | 1. in a dev worktree of the last port commit, `run guard-tests` with the Rust guard and the Node reference<br>2. `run parity` with the Rust guard's descriptor<br>3. open the end-of-port line of the hours log | Step 1 writes a dev guard test record and prints its failing rows; step 2 writes a dev parity result with its differing decisions; step 3 gives the reason, the box count, the `rust_guard` total and the stretch decision; after an end by the 90-hour stop or by P-01, step 3 also gives the release build's outcome, and steps 1 and 2 apply only when the guard built | C008-TS-105, C008-TS-112, C008-TS-149, C008-TS-144 | — | — |
| C008-T-022 | C008-M-07 | when the stretch step is reached and completed, the spike's test command filtered to `C008-TS-31`; otherwise open `spikes/c008/records/stretch-step.md` | The three stretch tests pass; or the record states that the stretch step was not reached, with the box count against the 45-hour time box; or it states "reached, not completed" with the stretch figure, the 16-hour limit and the last session's overrun, or P-01's stop | C008-TS-314, C008-TS-315, C008-DOD-009 | — | — |
| C008-T-027 | C008-M-08 | 1. list `spikes/c008/records/parity`, `guard-tests`, `timing` and `build`<br>2. `run report --records spikes/c008/records --out <tmp>` before the probes exist | Step 1 lists the REF-WIN and runner records, each naming commit C; step 2 stops with one `C008-ERR-011:` line naming a missing probe record, and with no other code | C008-TS-141, C008-TS-205, C008-TS-220, C008-DOD-013 | — | — |
| C008-T-031 | C008-M-09 | open `spikes/c008/records/probes/` and validate each file with the probe-record test helper | Each probe record is valid against C008-IF-006 and names its host version, arm, form or case, and outcome | C008-TS-301, C008-TS-305, C008-TS-310, C008-TS-308 | — | — |
| C008-T-036 | C008-M-10 | 1. `run report --records spikes/c008/records --out <tmp>` and compare its generated parts with the committed report<br>2. open `.sdd/008-rust-switch-assessment/go-no-go.md`<br>3. `sdd lint 008` | Step 1 gives the same generated parts; step 2 shows P-01's words, the date, the report's conclusion and whether the decision adopts it; step 3 reports no error in `go-no-go.md` | C008-TS-402, C008-TS-412, C008-TS-423 | — | — |
| C008-T-037 | C008-M-11 | — | — | — | no-visible-effect | The archive moves the change folder and adds the ADDED requirements and the glossary delta to the living specs; no tool of the spike changes |

## 5. P-01 decision points

| Point | Task | What P-01 decides |
|---|---|---|
| Push for the dry run | C008-T-011 | approve pushing `main` to the public repository so that `c008-spike.yml` can be dispatched |
| End of the port by stop | C008-T-016 to C008-T-021 | whether to stop the port before 90 hours of box count (rule 1 (c)), at any session of these tasks; the 90-hour stop itself needs no decision; a stop while C008-T-016 to C008-T-020 are open takes rule 1, Early end of the port |
| Stop of the stretch step | C008-T-022 | nothing at the stop: when no session can start under the 16-hour limit, the step stops by rule 1 (Taking a limit; Q-stretch-01) and P-01 is informed; P-01 may stop it earlier, with the same record |
| Bench window | C008-T-026 | confirms a window in which no CHG-004 bench, eval, replay or check runs on REF-WIN |
| Push for the measured run | C008-T-027 | approve pushing `main`, with the comparison commit, to the public repository |
| EICAR probe | C008-T-029 | is told before the EICAR file is created; no settings change (Q-probe-01) |
| Browser download | C008-T-030 | downloads the `c008-windows-x64` artifact in a signed-in browser session, if the implementer cannot |
| Go/no-go | C008-T-036 | decides on the assessment report; the conductor records the words verbatim |
| Stretch items after a stopped stretch step | C008-T-036 | only when `stretch-step.md` states "reached, not completed": one decision on the three stretch items, C008-DOD-009, C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417, a waiver of the three at the close, or a spec revision (rule 1, Stretch limit) |
| Archive | C008-T-037 | gives the go-ahead for `sdd archive 008` |
