---
id: "C021-PLAN-IMPACT-HOTSPOTS"
artifact: plan/impact
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Hotspots

Commit `d213217e`. ripwire is not installed, so no hotspot verb ran: churn is `git log --oneline -- <file> | wc -l`, one call per file;
complexity was not measured. Evidence E-114 to E-128.

## 1. Ranking

| File | Churn | Complexity | Task | Risk |
|---|---|---|---|---|
| `plugins/architect/scripts/sdd.mjs` | 106 | generated bundle | C021-COMP-001 to C021-COMP-005, C021-COMP-007 | every source task and the version bump rebuild it: parallel tasks conflict in it (E-114) |
| `src/cli/commands.ts` | 42 | not measured; 828 lines | C021-COMP-001, C021-COMP-002, C021-COMP-004 | phase check, gate-event printing and archive warnings in one file; open tasks of CHG-010 change it (E-114, E-115) |
| `src/cli/errors.ts` | 12 | not measured | C021-COMP-001 | new row; the catalogue test compares word for word; open tasks of CHG-010 change it (E-114, E-115) |
| `src/gate/gate.ts` | 4 | not measured; about 290 lines | C021-COMP-002, C021-COMP-004 | two separate edits, `record()` and `gateSummary()`; open tasks of CHG-010 change it (E-114, E-115) |
| `plugins/architect/commands/archive.md` | 3 | 18 lines | C021-COMP-006 | two scenarios pin line 15 and the line count (E-114) |

## 2. Other touched files

| Touched file | Churn | Component | Note |
|---|---|---|---|
| `src/usage/index.ts` | 3 | C021-COMP-003 | no open task of CHG-010 names it |
| `src/usage/estimate.ts` | 1 | C021-COMP-003 | the same |
| `src/gate/pack.ts` | 1 | C021-COMP-005 | open tasks of CHG-010 change it |
| `src/archive/plan.ts` | 4 | C021-COMP-004 | read only: the overlap rule does not use the plan |
| `CHANGELOG.md` | 5 | C021-COMP-007 | one owner |
| `plugins/architect/targets/copilot/install.md` | 7 | C021-COMP-007 | pinned texts (`regression-set.md` §3) |

## 3. Pairs of components that edit the same file

| Pair | File | Parts | What the planner can do |
|---|---|---|---|
| C021-COMP-001 and C021-COMP-002 | `commands.ts`, `gate.ts` | what `record()` returns (phase recorded, repeated Stop) and what the three command functions print | one task, or the engine task first and the printing after it |
| C021-COMP-001 and C021-COMP-004 | `commands.ts` | `archiveCmd()` calls the new module | the module first, in its own file; then the call |
| C021-COMP-002 and C021-COMP-004 | `gate.ts` | `gateSummary()` calls the new module | after the module, and not beside the `record()` task |
| C021-COMP-001 to 005 and C021-COMP-007 | the bundle | rebuild | serialise the commits; the version bump last |

C021-COMP-003 needs no edit of `gate.ts` as long as `estimate()` and `targetLines()` keep their parameters (inference from E-88).
C021-COMP-005 and C021-COMP-006 share no source file with another component; C021-COMP-006 does not rebuild the bundle.

## 4. Why `gate approve 021 10-spec --commit` ran for more than 10 minutes

The cause cannot be told from the code or from the files of the workspace. What follows separates what was read, what was measured from
existing records, and what is a guess. No `gate approve` and no other writing command ran for this section.

### 4.1 Read from code: what `gate approve` does that `gate show` does not

| Step | Cost by its nature | Can it take minutes |
|---|---|---|
| with `--commit`, preconditions: walk of the change folder, three git calls (E-116, E-120) | small | only if a git call hangs: no timeout (E-119) |
| the refusal checks twice, each a lint, a trace and the critic findings (E-117, E-118); `gate show` lints once | the cost of about one more `gate show` | no, by comparison |
| the usage entry: the same transcript read as `gate show` of this phase, main sessions and `subagents` files changed since the G1 approval (E-121, E-122) | the same as `gate show` | unlikely, since `gate show` was quick (inference) |
| ID and phase hashes, `approvals.json`, `git config user.name`, three atomic writes (E-117, E-123) | small; a blocked rename gives up after 0.36 s of waiting | no |
| rebuild of `registry.json` and `SDD.md` (E-124); `sdd check` does the same | the same as `sdd check`, which was quick | no |
| `git add`, `git commit -q`, `git rev-parse` (E-120) | git's own time, plus hooks, signing and automatic maintenance | yes in principle, all without timeout |

Ruled out as far as read: no git hook is installed (E-125), no signing or file-system monitor setting was found (E-125), and no plugin hook
runs after a shell call (E-126).

### 4.2 Measured from existing records

- The usage entry of the approval carries `17:34:45.998`, the time at which the usage step began; the commit object of the approval carries
  `17:38:10` (E-127). So **about 204 s lie between these two points**: the transcript read, the hashes and writes, the status rebuild,
  `git add` and `git commit` up to the object. At G1 the same stretch took 12.5 s.
- The remaining time, more than 6 minutes, lies before the usage step, after the commit object, or outside the CLI process. The repository
  holds neither the start nor the end of the command.
- No repack ran after the approval commit: every pack and the commit graph are older than the files the approval wrote (E-128).

### 4.3 Guesses, none confirmed

- Waiting outside the CLI: a permission question, or the shell tool before or after the process.
- Load on the machine: the other session in this working tree, antivirus scanning during the writes and the git calls. This would slow every
  step, the measured 204 s included.
- A git child that keeps the output pipes open after `git commit` has made the object, so that `spawnSync` does not return.

### 4.4 The measurement that settles it

At the next approval (G3, run by the conductor):

1. set `SDD_DEBUG=1`: the trace gives `usage.read` with its `ms`, and the elapsed time at `usage.read` and at `exit`;
2. set `GIT_TRACE2_PERF=<absolute path of a file outside the repository>`: it times every git process the CLI starts, with its children;
3. note the wall clock before and after the shell call, and whether a permission question appeared.

Reading of the result: `exit` far below the wall time means waiting outside the CLI; a large `usage.read` `ms` means the transcript read; a
large git process in the trace means git; time in none of them, with everything slow, points to machine load. For the past run, the times of
the tool call and of its result in the conductor's session give the true duration (timestamps only). `gate show` writes no `usage.read`
event, so only its `exit` time compares.

## 5. Evidence

- **E-114** `src/cli/commands.ts:786` › `COMMANDS` — churn of the files of sections 1 and 2, counted per file with `git log --oneline -- <file> | wc -l`.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-115** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-016-switch-gates-to-the-state-log.md:30` › `-` — targets `gate.ts`; further task files of CHG-010 name `commands.ts` (`C010-T-003` to `C010-T-006` among others), `errors.ts`, `gate.ts` and `pack.ts`; none of its 65 tasks is done (session status).
  - layer: grep · confidence: medium · commit: d213217e · disclosures: ripwire absent
- **E-116** `src/cli/commands.ts:183-210` › `gateApprove()` — `commitPreconditions` (:188), `approvalBlockers` (:189), `approve` (:198), `writeStatus` (:200), `commitApproval` (:205); `gateShow` (:171-176) only builds and prints the summary.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-117** `src/gate/gate.ts:238-263` › `approve()` — `approvalBlockers` again (:240), `takeUsage` (:241), `gitUser` (:243), `recordApproval` (:244), the write of `change.md` (:260), `keepUsage` (:261).
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-118** `src/gate/gate.ts:213-228` › `approvalBlockers()` — `lintPhase`, `buildTrace` and `criticFindings`.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-119** `src/gate/commit.ts:16-21` › `git()` — `spawnSync` with default pipes and no timeout.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-120** `src/gate/commit.ts:61-78` › `commitApproval()` — preconditions at :61-68 (walk, `rev-parse`, `var`, `diff --cached`), then `add`, `commit -q`, `rev-parse --short HEAD`.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-121** `src/usage/index.ts:367-387` › `usageForGateEvent()` — the event time is taken when the function is called (:367); the period starts at the earlier of the window opening and the last record entry (:383), while `openWindowFigures` starts at the window opening (:408).
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-122** `src/usage/reader.ts:384-413` › `readTranscripts()` — main sessions and `subagents` files whose modification time lies in the period.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-123** `src/io/atomic.ts:63-74` › `renameWithRetry()` — at most 8 retries with waits of 10 ms to 80 ms.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-124** `src/workspace/status.ts:206` › `writeStatus()` — called by `gate approve` (`commands.ts:200`) and by `check` (`src/cli/check.ts:56`).
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-125** `.git/config:1` › `-` — no `fsmonitor`, `gpgsign`, `hooksPath`, `untrackedCache` or maintenance setting in the repository configuration; `.git/hooks` holds only `.sample` files. The same keys were searched in the user's global configuration with no match; the system configuration sets `autocrlf` and `fscache`. Other keys were not read.
  - layer: grep · confidence: medium · commit: d213217e · disclosures: ripwire absent
- **E-126** `plugins/architect/hooks/hooks.json:4-23` › `-` — `PreToolUse` on shell calls runs `guard-bash` before the command; `PostToolUse` matches `Write` and `Edit` only. This is the repository's file; the installed copy was not compared.
  - layer: grep · confidence: medium · commit: d213217e · disclosures: ripwire absent
- **E-127** `.sdd/usage.jsonl:17` › `time` — `2026-12-30T17:34:45.998+01:00` for the `10-spec` approval of CHG-021; `git log` gives committer time `17:38:10` for `d213217e`; for G1, line 16 gives `12:12:49.517` and `48dcd0c3` `12:13:02`. One `10-spec` entry exists, so one run reached the append.
  - layer: grep · confidence: high · commit: d213217e · disclosures: usage.jsonl is changed in the working tree
- **E-128** `.git/objects/info/packs:1` › `-` — in the order by modification time that Glob returns, all three packs, the commit graph and this file come before `10-spec/70-dod.md`, `approvals.json`, `usage.jsonl` and `COMMIT_EDITMSG` of the change.
  - layer: grep · confidence: medium · commit: d213217e · disclosures: order only, no times read
