# Architect

A Claude Code plugin for **spec-driven development**: ten agents, eighteen skills, thirteen commands,
five hooks and a deterministic CLI that take an idea through ideation, specification and planning,
with a human approval gate at each phase exit. Architect writes specs and plans, never production
code.

This repository holds the plugin (`plugins/architect/`), its CLI sources (`src/`), tests, agent
evaluations, benchmarks, and the specification of Architect itself (`.sdd/001-architect-agent-suite/`,
built with its own method). For the full story read [OVERVIEW.md](OVERVIEW.md); the user guide is
[plugins/architect/README.md](plugins/architect/README.md).

## Prerequisites

Windows 11 x64 (macOS and Linux: prepared, untested), **Claude Code 2.1.295 or later**, Node.js 20 or
later, Git. Details: [plugin README — Prerequisites](plugins/architect/README.md#prerequisites).

## Install (Windows 11)

```text
/plugin marketplace add <folder of this repository>
/plugin install architect@architect-local
```

Then, in the repository to specify: `claude --agent architect:sdd-conductor` and `/architect:doctor`.
Details: [plugin README — Install](plugins/architect/README.md#install-windows-11).

## Optional tools

ripwire, Serena (read-only) and ast-grep for code evidence; Context7 and DeepWiki are remote and need
no install. Each has a fallback. Details: [plugin README — Optional tools](plugins/architect/README.md#optional-tools).

## Quickstart

`/architect:init` → `/architect:gate constitution` → `/architect:new "<title>"` → `/architect:ideate`
→ `/architect:gate ideation` → `/architect:specify` → `/architect:gate spec` → `/architect:plan` →
`/architect:gate plan` → hand `20-plan/handoff.md` to the implementer → `/architect:archive <NNN>`.
Details: [plugin README — Quickstart](plugins/architect/README.md#quickstart).

## Commands

Thirteen `/architect:*` commands: init, new, ideate, specify, plan, gate, revise, status, lint,
research, decide, archive, doctor. Reference: [plugin README — Commands](plugins/architect/README.md#commands)
and [SDD-CLI.md](SDD-CLI.md) for the `sdd` CLI behind them.

## Agents

The conductor (opus) and nine specialists: researcher, cartographer (sonnet), options analyst, spec
writer, test designer, architect, planner, critic (opus), auditor (haiku). Reference:
[plugin README — Agents](plugins/architect/README.md#agents) and [PLUGIN.md](PLUGIN.md).

## Workspace layout

Everything lives under `.sdd/` in your repository: `SDD.md`, `registry.json`, `_constitution/`,
`_decisions/`, `_living/`, `_archive/` and one folder per change. Reference:
[plugin README — Workspace layout](plugins/architect/README.md#workspace-layout).

## Usage reading

Usage reading is off until your constitution says otherwise: its `## Usage` section has the setting
`Read session usage`, `no` in a new constitution ([template](plugins/architect/templates/constitution/constitution.md)).
When you set it to `yes`, the `sdd` CLI reads the Claude Code session transcripts of this repository on
this machine at each gate approval, revise and stop, and in `sdd usage`, `sdd estimate` and
`sdd gate show`. It reads local files only (under `~/.claude/projects/`) and sends nothing off the
machine. It appends only numbers to `.sdd/usage.jsonl`: token totals by type and by role, working time
and the count of the specialists' `sdd` calls, with the change, phase, revision kind and time of the
gate event; no prompt and no file content. While it is off, the CLI opens no transcript and the Usage
cell of the Gate log reads `unavailable`.

## Architect compared with a plain session

Architect plans a change with a conductor and specialist subagents, each with its own context, so it
reads and writes more tokens than one plain session that plans the same change. What is published
about that difference, each source with its limit:

- Anthropic reports that agents use about 4 times the tokens of a chat, and multi-agent systems about
  15 times ([How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)).
  Limit: a research task measured on Anthropic's own evaluation in 2025, not a planning workflow.
- Claude Code's cost page gives about $13 per developer per active day, and below $30 per active day
  for 90 % of users ([Manage costs effectively](https://code.claude.com/docs/en/costs)).
  Limit: averages across enterprise deployments of Claude Code, as the page states them on 2026-12-19, not a
  forecast for one change.
- The same page states that agent teams use about 7 times the tokens of a standard session
  ([Manage costs effectively](https://code.claude.com/docs/en/costs)). Limit: agent teams, an
  experimental feature that Architect does not use, with teammates in plan mode; subagents are not covered.
- Kiro counts roughly one Spec request per task run from its task list
  ([Understanding Kiro pricing](https://kiro.dev/blog/understanding-kiro-pricing-specs-vibes-usage-tracking/)).
  Limit: a post of August 2025 that a newer pricing post replaces in part, in requests, not tokens.

Our own baseline, before the cost work of CHG-004: the planning of three changes of this repository
took 43,210,284 tokens (input, cache creation and output), 89.8 % of it in subagents
([docs/chg004-usage/baseline.md](docs/chg004-usage/baseline.md)). Limit: measured on this
repository's own transcripts, without a plain session to compare with.

**The measured pair** ([docs/chg004-pair.md](docs/chg004-pair.md)): CHG-006 of this repository, a small lite change,
planned again from the same request on Claude Code with claude-opus-5-5.
- **Architect 0.2.0** ran from the idea to its first G3 approval.
- **A plain session** delivered one Markdown file with requirements, acceptance criteria and a task plan, judged by the
  owner as enough to start.
- Total is input, cache creation and output tokens. Working time leaves out waiting for the owner.

| | Total | Cache reads | Output | Working time |
|---|---|---|---|---|
| Architect | 6,322,419 | 112,628,474 | 1,427,299 | 3 h 45 min |
| Plain session | 328,416 | 7,419,112 | 92,909 | 39 min |

Differences between the two results:

- **Size.** Architect took 19 times the tokens and 5.8 times the working time.
- **Architect only:**
  - three gates approved, with generated traceability and approval hashes;
  - three critic rounds;
  - 25 test scenarios against 15;
  - a mutation check over 13 code sites and two more NFRs.
- **Plain session only:** it foresaw the defect that CHG-006 found only in implementation (`sdd change profile <NNN> full`
  ignored template overrides). Architect planned the test that exposes it, but not the fix.
- **The rule for the archive-task marker** came out differently on each side. Architect is stricter than the original
  CHG-006, and the plain session accepts stray emphasis characters.
- **Neither** decided the lint baseline question that the original CHG-006 settled.
- **Effort.** Architect's conductor ran at medium effort, its specialists at their own levels. The plain session ran at
  xhigh.

This is one example, not a general ratio: one small change, one run on each side. A first Architect run from the same
title planned a different scope after its survey missed the review that listed the items. It used 8,819,567 tokens; it
was discarded and is reported in the record.

## Troubleshooting

Every doctor finding has a fix in the [plugin README — Troubleshooting](plugins/architect/README.md#troubleshooting).
Safety behaviour (guard denials) is explained in [SAFETY.md](SAFETY.md).

## Developing

```bash
npm install
npm run check      # typecheck, claude plugin validate, build, tests, lint fixtures, structure checks
npm run bench      # performance benchmarks
npm run package    # build + checks + validate → dist/architect-<version>/ and dist/architect-<version>.zip
```

Agent evaluations cost real model usage; see [TESTING-AND-EVALS.md](TESTING-AND-EVALS.md).

## License

MIT — see [LICENSE](LICENSE) and [plugins/architect/THIRD_PARTY_NOTICES.md](plugins/architect/THIRD_PARTY_NOTICES.md).
