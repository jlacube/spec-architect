---
id: C020-OA-001
artifact: ideation/option-analysis
change: CHG-020
phase: 00-ideation
status: draft
title: "Tools a target host lacks"
---

# C020-OA-001 — Tools a target host lacks

## Problem

CHG-020 adds `CronCreate`, `CronList`, `CronDelete` and `mcp__ccd_session_mgmt__get_usage` to the conductor's source
`tools:` field (`plugins/architect/agents/sdd-conductor.md:7`; scope answer of Q-scope-01, `../questions-log.md`). The
generator translates every source tool through the target's mapping table. Decide what the generated OpenCode and Copilot
packages do with these four names, which neither host offers as a tool the model can call (R-001 §3).

State today:

- A tool name without a key in the table stops generation with `ERR-GEN-001`; an empty list drops a tool on purpose
  (`scripts/generate/translate/frontmatter.ts:193-196`; `plugins/architect/targets/mapping-table.schema.json:116`).
  Precedent: `WebSearch`, `ToolSearch` and `Skill` map to `[]` on Copilot (`plugins/architect/targets/copilot.json:43`,
  `:46`, `:51`).
- The key pattern of `tools` is `^[A-Z][A-Za-z]+$` (`mapping-table.schema.json:118`), and `mcp_tool_names` reads only
  `mcp__plugin_architect_{server}__{tool}` (`copilot.json:55`). So the usage tool's name fits no table entry: every
  candidate except D needs a schema or generator change for that one name.
- The conductor already words two rules for a host without a tool: no task tools (`sdd-conductor.md:36-39`) and no
  question tool (`sdd-conductor.md:64-66`).

Host facts (R-001 §3): Copilot ignores unrecognised tool names in a custom agent (high, stated for custom agents in
general) and schedules prompts only through the user's slash commands (`/every`, `/after`); OpenCode has no built-in
scheduler, clock or usage tool, only community plugins, and does not document how it treats an unknown name (low).
Neither host has a 5-hour or weekly usage reading. R-001 researched the Copilot CLI; the repository's Copilot target is
VS Code with GitHub Copilot Chat (`copilot.json:7-8`). The scores below rely only on the agent-file rule, which R-001
rates as general.

Binding: C002-REQ-108 (an agent gets only the tools the table derives); the restatement of Q-scope-01 promises "a rule
for Copilot and OpenCode, a package check"; the change must land before C004-T-042 (0.2.0).

Out of scope: whether Claude Code itself accepts the four names in a main-thread plugin agent (R-001 follow-up
questions), and how a scheduled prompt is recognised (C020-OA-003).

## Criteria

| Criterion | Weight |
|---|---|
| Safe grants (no unvetted tool, no guard hole) | 25% |
| Correct conductor behaviour on all three hosts | 25% |
| Low effort before C004-T-042 | 20% |
| Testable without a live host | 15% |
| Consistent with the generator contract and existing rules | 15% |

## Candidates

- **A — Drop silently:** each of the four names maps to `[]` in both tables (and a drop form for the usage tool); no gap
  is recorded and the conductor's text stays unconditional.
- **B — Drop, record the gap, conditional rules:** as A, plus one gap row per tool and target in the target contract
  and the install notes; the conductor's scheduling and usage rules start with "when the session offers …" and say what
  to do otherwise (usage unknown, never zero; P-01 resumes the session); the package check asserts that the generated
  agents hold none of the four.
- **C — Map to a host equivalent:** OpenCode maps the cron tools to a community scheduler plugin's tool (for example
  `cron_create` of `opencode-cron-job`, R-001 §3) that the package installs; Copilot has no model-callable equivalent and
  drops them as in B.
- **D — Fail generation (do nothing):** no key is added; `ERR-GEN-001` stops generation for both targets until an
  equivalent exists.
- **E — Keep the name:** each table maps the name to itself, so the generated agents list `CronCreate` and the usage
  tool as written.

## Scores

| Candidate | Safe grants (no unvetted tool, no guard hole) | Correct conductor behaviour on all three hosts | Low effort before C004-T-042 | Testable without a live host | Consistent with the generator contract and existing rules | Weighted |
|---|---|---|---|---|---|---|
| A — Drop silently | 5 | 2 | 5 | 4 | 3 | 3.80 |
| B — Drop, record the gap, conditional rules | 5 | 5 | 4 | 5 | 5 | 4.80 |
| C — Map to a host equivalent | 2 | 3 | 2 | 2 | 3 | 2.40 |
| D — Fail generation | 5 | 1 | 1 | 4 | 3 | 2.75 |
| E — Keep the name | 3 | 3 | 4 | 3 | 2 | 3.05 |

- **Safe grants.** A, B and D grant nothing new. C grants a third-party plugin's tool that the project has not vetted
  (R-001 rates the plugins low: descriptions only). E grants names that are inert today but would switch on whatever a
  host or plugin later offers under the same name.
- **Behaviour on all hosts.** In A and E the generated conductor reads rules that tell it to schedule resumes and read
  usage with tools it lacks; it may try them or tell P-01 to switch a tool on, which the Hard rules forbid
  (`sdd-conductor.md:66`). B states the fallback, which also covers a Claude Code CLI session without the usage tool.
  C helps OpenCode only. D produces no package at all.
- **Effort.** All but D need the schema or generator change for the usage tool's name. B adds gap rows and a few
  conditional sentences. C adds a plugin dependency, its install step and a check of its behaviour. D costs no code but
  blocks the target packages of 0.2.0 (C004-T-042).
- **Testability.** B's grants, gap rows and wording are checked by generator tests and the package check
  (`TGT-TOOLS-001` style, C002-TS-114 rows). E's effect depends on how each host treats unknown names, which only a live
  run shows. C needs the plugin running.
- **Consistency.** B follows the empty-list precedent, the generator's "no silent drop" principle (the drop is written
  in the table and the gap is recorded) and the conductor's existing "when the session offers no … tool" wording. E
  breaks the intent of C002-REQ-108 (the table maps to host names) and needs a key form the schema refuses.

## Sensitivity

- B leads A by 1.00. With the scores fixed, A overtakes B only when the effort weight exceeds three times the host
  weight plus the testability weight plus twice the consistency weight; no plausible weighting does that.
- If the per-host rule were dropped from scope, A's host score could rise to 4 (a variant strips the cron rules from the
  generated conductor): A = 4.30, still 0.50 behind B.
- Host facts still open (R-001 follow-ups): if OpenCode rejects an agent with an unknown tool name, E's host score falls
  to 2 and its total to 2.80. If a vetted OpenCode scheduler plugin is adopted later, C's safety score could rise to 4
  (total 2.90), still last but one. If a Claude Code main-thread agent refuses to start with an unresolved entry, the
  usage tool cannot be listed unconditionally in any candidate; that is a Claude Code risk for the specification, not a
  factor of this table.

## Presented

1. B — Drop, record the gap, conditional rules (Recommended)
2. A — Drop silently
3. E — Keep the name

## Recommendation

**B**, because it grants nothing new, tells the conductor what to do where the tools are missing on every host, and
follows the empty-list precedent and the conductor's existing fallback wording (4.80 against 3.80 for A). No near tie.

## Rejected

- C — Map to a host equivalent: Copilot has no model-callable scheduler, and on OpenCode it would grant an unvetted
  third-party plugin's tool to the conductor (2.40).
- D — Fail generation: leaves 0.2.0 without OpenCode and Copilot packages, which C004-T-042 must produce (2.75).
