---
id: C010-OA-002
artifact: ideation/option-analysis
change: CHG-010
phase: 00-ideation
status: draft
title: "Conductor tools: clock, commits of records, pull request view"
---

# C010-OA-002 — Conductor tools: clock, commits of records, pull request view

## Problem

Decide how the conductor reads the time, commits its own `.sdd/` records and sees the state of pull requests and CI.
Today it can do none of these, so it invented times that ran about 4 hours ahead (`A-05`, `B-07`), P-01 typed 24 shell
commands in one session, 15 of them git (`A-06`), and it could not say whether a pull request was ready (`A-12`).
P-01 asked for all three in Q-outcome-01 (`../questions-log.md`, round 1).

State today:

- The Bash guard lets an Architect agent run `sdd`, version probes, two code-search tools and eight git read verbs
  (`src/hooks/guard-bash.ts:360`, `:414`). `date`, `gh` and chained commands are denied.
- Only `sdd gate approve --commit` commits. It refuses when anything is staged, and it adds the whole change folder
  (`src/gate/commit.ts:25-41`), which swept critic drafts into gate commits (`A-06`).

Binding constraints:

- The sdd CLI makes no network connection (C001-NFR-202; constitution, Forbidden technologies), runs one process per
  call, and keeps exact work out of the model (principle 2).
- A wrong allow is worse than a refusal. Any push stays with P-01 (constitution, Language & conventions).
- The working tree is shared: code, and anything that an implementer session has staged, is never committed. Status
  lines that the CLI wrote into shared record files may be (corrected after critic CR-22; ideation section 8).
- CHG-004 is built first. Its `sdd check` joins lint, trace, stale check and status in one call (C004-IF-001), which
  removes most of the need for chained commands; chaining stays refused in every candidate.

Out of scope here: the smaller guard refusals of `C-31` and the toolchain probes of `A-23`. They are fixed rows in the
same table, they do not depend on this choice, and they need no material decision.

## Criteria

| Criterion | Weight |
|---|---|
| No wrong allow | 30% |
| Covers what P-01 asked for (clock, commits, pull requests) | 25% |
| Exact times and commits | 20% |
| Low build and upkeep effort | 15% |
| Works on every host | 10% |

## Candidates

- **A — Guard only:** no new sdd verb. The guard lets `date`, `git add`, `git commit` and `gh` read commands through,
  by exact rows. `C-31` proposes the same idea as a deny-list of write flags; that form is judged under Rejected.
- **B — sdd verbs and guarded `gh` reads:** `sdd now` prints the time, `sdd commit` commits named `.sdd/` files, and
  the guard gets exact rows for a few `gh` read commands, which the shell runs, not the CLI.
- **C — Everything through sdd verbs:** as B, but `sdd pr` starts `gh` itself and prints the result.
- **D — Per-project opt-in list:** each project lists the extra commands its agents may run; the guard reads the list.
- **E — sdd verbs only (do less):** `sdd now` and `sdd commit`; P-01 or the implementer still reports pull requests.

What the verbs do in B, C and E:

- **`sdd now`** prints local time with its offset, in the form CHG-004 uses for its records (C004-IF-004 §1), and UTC. It writes
  nothing. A conductor rule goes with it: never state a time that was not read from a tool.
- **`sdd commit`** takes an explicit list of files. Each must resolve, as written and after links, to a place under
  `.sdd/`. It refuses a file that already has staged content. It commits by path, which git documents as
  "disregarding any contents that have been staged for other paths"
  ([git-commit](https://git-scm.com/docs/git-commit)), so an implementer's staged code stays staged and stays out. It has
  no amend and no push. Git runs the repository's commit hooks, as it does for gate commits today.

What the guard admits in B: `gh pr list`, `gh pr view`, `gh pr checks`, `gh run list` and `gh run view`, each with an
exact list of flags. Refused: `--web`, which opens a browser
([gh pr view](https://cli.github.com/manual/gh_pr_view)); `--watch`, which waits
([gh pr checks](https://cli.github.com/manual/gh_pr_checks)); `--repo`, so reads stay on this repository; the sibling
verbs `cancel`, `delete`, `download` and `rerun` ([gh run view](https://cli.github.com/manual/gh_run_view)); and `gh api`, which
turns into a POST as soon as a parameter is added ([gh api](https://cli.github.com/manual/gh_api)).

## Scores

| Candidate | No wrong allow | Covers what P-01 asked for (clock, commits, pull requests) | Exact times and commits | Low build and upkeep effort | Works on every host | Weighted |
|---|---|---|---|---|---|---|
| A — Guard only | 3 | 5 | 2 | 3 | 3 | 3.30 |
| B — sdd verbs and guarded `gh` reads | 4 | 5 | 5 | 3 | 4 | 4.30 |
| C — Everything through sdd verbs | 4 | 5 | 5 | 2 | 5 | 4.25 |
| D — Per-project opt-in list | 2 | 4 | 2 | 3 | 3 | 2.75 |
| E — sdd verbs only | 5 | 3 | 5 | 4 | 5 | 4.35 |

- **No wrong allow.** E adds no shell command to the guard. B and C add five GitHub read commands, whose output is text
  written by others (data, principle 4). A must judge `git commit` from its words alone and cannot see what is staged.
  D rests on a list that a person writes; kept under `.sdd/`, the agents could widen it themselves.
- **Coverage.** E leaves out pull requests, one of the three things P-01 named. D covers them only after a set-up in
  each project.
- **Exactness.** The verbs fix the time form and check the paths in code. In A and D the model chooses the date format
  and the commit paths.
- **Effort.** E: two verbs, one writing row and its guard cases (C004-IF-006 shows the pattern). B adds the `gh` rows
  and their cases. C adds a parser for `gh` output. A and D need one guard shape per shell command.
- **Hosts.** Verbs work wherever `sdd` runs. The `gh` rows need `gh` installed and signed in, and they hold only where
  the host's own shell runs the command (see Recommendation).

## Sensitivity

- E leads B by 0.05. Two points of weight moved from "No wrong allow" to coverage (28 % and 27 %) put B ahead (4.32
  against 4.31). That is plausible: P-01 chose this outcome in Q-outcome-01.
- If P-01 seldom asks about pull requests, E's coverage rises to 4 and its lead to 0.30. The evidence is mixed: none
  of the 24 typed commands of `A-06` is listed as `gh`, but P-01 asked how to allow the `gh` commands.
- C would overtake B with one more point on effort (4.40), but a constraint excludes it, not its score.

## Presented

1. B — sdd verbs and guarded `gh` reads (Recommended)
2. E — sdd verbs only

## Recommendation

**B**, because it is the only candidate that covers the clock, the commits and the pull requests without a network call by the CLI.
Its total (4.30) is lower than E's (4.35). Tie-breaker: E leaves out pull requests, which P-01 named in Q-outcome-01,
and B contains E. The verbs are built first and the `gh` rows last, so the rows can be dropped without touching the
rest if the size limit of Q-scope-01 is reached.

Points the specification must settle if B is chosen:

- **sdd MCP server.** It uses the same guard core but starts the allowed command itself
  (`src/mcp/tools/shell.ts:235`, `:269`). A `gh` row there would let an sdd process start a program that connects. The
  `gh` rows should therefore apply to hook callers only, so hosts served by that server get the clock and the commits
  but no pull request view.
- **Files both sessions write.** `change.md`, `registry.json`, `SDD.md` and the task files can hold an implementer's
  uncommitted status. `sdd commit` needs a rule for them; `B-08` shows a registry part missed that way. The safe
  default is to refuse and name the file.
- **Gate commits.** Whether `sdd gate approve --commit` keeps adding the whole change folder.
- **`gh` aliases.** An alias can run a shell expression
  ([gh alias set](https://cli.github.com/manual/gh_alias_set)); the page does not say whether one can replace a
  built-in command. Test it before the rows are admitted.

## Rejected

- A — Guard only: the guard cannot see staged content, so it cannot keep an implementer's work out of a commit, and
  times stay free-form. Its deny-list form scores 1 on "No wrong allow" (total 2.70): an unknown write flag would pass.
- C — Everything through sdd verbs: the CLI would reach GitHub through `gh`, against C001-NFR-202 and the
  constitution's ban on network access; it would need a constitution change first.
- D — Per-project opt-in list: every project needs a set-up, a list written too wide is a wrong allow, and commits stay
  unchecked shell commands.
