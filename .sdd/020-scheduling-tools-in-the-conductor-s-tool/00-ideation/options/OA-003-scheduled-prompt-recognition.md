---
id: C020-OA-003
artifact: ideation/option-analysis
change: CHG-020
phase: 00-ideation
status: draft
title: "How a scheduled prompt is recognised"
---

# C020-OA-003 — How a scheduled prompt is recognised

## Problem

P-01 asked for rules so that a scheduled prompt is never P-01's answer to a gate or an interview question, and so that
the conductor schedules only resumes after a usage pause and progress checks P-01 asked for (Q-safety-01,
`../questions-log.md`). Decide how a scheduled prompt is told apart from a message P-01 typed, so that the rule can be
kept.

State today:

- A gate is approved only on P-01's choice in this session, through AskUserQuestion or as the next message after a gate
  shown as text (`plugins/architect/agents/sdd-conductor.md:69-72`; `plugins/architect/skills/gate-protocol/SKILL.md`
  §4 and §5). `sdd gate approve` checks lint and critic blockers but not where the answer came from.
- On Claude Code a fired job is submitted as a prompt, not as a tool result; it fires only between turns; the host
  documents no marker the model can see; `UserPromptSubmit` hooks run on it; `CronList` returns each job's prompt text,
  and the `Stop` hook input carries `session_crons` (R-001 §1). So a fired job cannot fill an AskUserQuestion dialog,
  but it can be the "next message" after a gate shown as text, or a plain-text interview answer.
- Copilot CLI prefixes a fired prompt with `[Scheduled prompt #n]`, and only the user schedules (slash commands);
  OpenCode has no scheduler (R-001 §3).
- The guards are `PreToolUse` hooks with rule IDs (`plugins/architect/hooks/hooks.json:4-13`); the CLI already reads
  session transcripts and their AskUserQuestion calls (`src/usage/reader.ts:54`, `:268`).

Binding: no self-approval, including by honest mistake; the gate rules of gate-protocol §5 stay as strict; the change
lands before C004-T-042. Out of scope: which prompts the conductor may schedule (fixed by Q-safety-01), and the tool
lists (C020-OA-001).

## Criteria

| Criterion | Weight |
|---|---|
| No self-approval, fails closed when the model errs | 35% |
| Works on all three hosts | 15% |
| Low effort before C004-T-042 | 20% |
| Testable without paid evals | 15% |
| Consistent with the existing guards and gate rules | 15% |

## Candidates

- **A — Fixed prefix, rule only:** every prompt the conductor schedules starts with a fixed prefix (for example
  `[sdd-scheduled]`); a message that starts with it, or with a host marker such as Copilot's `[Scheduled prompt #n]`, is
  never an answer.
- **B — Question-tool answers only while jobs exist:** a gate or interview answer counts only as an AskUserQuestion
  result while the conductor has a scheduled job; before a gate or question in text form it lists and deletes its jobs
  (`CronList`, `CronDelete`).
- **C — "Cannot tell" rule:** any message that arrives while a job exists, or whose text equals a listed job's prompt,
  is not an answer; the conductor asks again.
- **D — Transcript check in the CLI:** `sdd gate approve` reads the session transcript and refuses unless `--note` equals
  P-01's answer to the last gate question (or the typed message after a text gate).
- **E — Combination:** A's prefix made mechanical by a `PreToolUse` hook on `CronCreate` that denies a prompt without
  the prefix (a job P-01 asks for through `/loop` is created by the same call, so it is covered too), B's rule for
  answers, and `sdd gate approve` and `sdd gate record` refusing a `--note` that starts with the prefix or a host marker.

## Scores

| Candidate | No self-approval, fails closed when the model errs | Works on all three hosts | Low effort before C004-T-042 | Testable without paid evals | Consistent with the existing guards and gate rules | Weighted |
|---|---|---|---|---|---|---|
| A — Fixed prefix, rule only | 2 | 5 | 5 | 2 | 3 | 3.20 |
| B — Question-tool answers only while jobs exist | 4 | 4 | 4 | 3 | 4 | 3.85 |
| C — "Cannot tell" rule | 3 | 4 | 5 | 2 | 3 | 3.40 |
| D — Transcript check in the CLI | 5 | 2 | 1 | 4 | 4 | 3.45 |
| E — Combination | 4 | 4 | 3 | 5 | 5 | 4.10 |

- **No self-approval.** A fails open: a job written without the prefix reads as P-01's message, and Claude Code adds no
  marker of its own (R-001 §1). B uses a host property: a fired job is a prompt, never a tool result, so the main answer
  path is closed; the text-form path rests on the conductor deleting its jobs. C rests on the conductor checking its
  jobs at every answer and still accepts an unlisted prompt. D proves the answer from the transcript on Claude Code.
  E closes three points: no conductor job lacks the prefix (hook), the main path is a tool result (B), and a verbatim
  note that starts with the prefix is refused by the CLI; a conductor that both takes a fired job as the answer and
  rewrites the note would still pass, which only D catches (4 against 5).
- **Hosts.** A's rule is host-neutral and also reads Copilot's marker. B, C and E need nothing where no scheduler
  exists; E's hook is needed only on Claude Code, the one host whose model can schedule. D needs each host's transcript
  format, and the Copilot and OpenCode formats are not read by the CLI today.
- **Effort.** A and C are prompt text. B adds text to the gate and interview protocols. E adds a small hook core, one
  matcher in `hooks.json`, a note check in two CLI commands and tests; it does not touch `guard-bash.ts` or the path
  guard that CHG-018 is changing. D needs transcript location, session identity and both gate forms on three hosts.
- **Testability.** E's hook and CLI refusal are deterministic unit tests; only its prompt rule needs an eval. D tests on
  fixture transcripts (`tests/fixtures/transcripts/`). A, B and C are model behaviour, shown only by evals.
- **Consistency.** E follows the guard pattern (a `PreToolUse` hook with a rule ID) and the way the CLI already refuses
  an approval (lint errors, critic blockers). B narrows an existing rule. A and C add an in-band convention with no
  check.

## Sensitivity

- E leads B by 0.25. They score the same on safety and hosts; B is better only on effort, E on testability and
  consistency. B overtakes E when the effort weight exceeds twice the testability weight plus the consistency weight
  (today 20 % against 45 %); plausible only if the 0.2.0 deadline outweighs everything else.
- D overtakes E when the safety weight exceeds twice the host weight, twice the effort weight, the testability weight and
  the consistency weight together; for example 60 % safety, 10 % hosts, 5 % effort, 10 % testability, 15 % consistency
  gives D 4.25 against E 4.20. That weighting ignores the 0.2.0 deadline; D is the stronger mechanism for a later
  change (transcript proof of the answer), not for this one.
- Host fact to test live (not in R-001): that a plugin `PreToolUse` hook fires for `CronCreate`. If it does not, E keeps
  only B's rule, the prefix as a rule and the CLI check: safety 3, effort 4, total 3.95, a near tie with B (3.85); the
  tie-breaker would then be the CLI refusal, the only check of E that runs without the model.
- If Claude Code later marks fired prompts in a way the model sees, A and C rise (A's safety to 4: total 3.90), and the
  marker joins E's list of refused note prefixes.

## Presented

1. E — Combination (Recommended)
2. B — Question-tool answers only while jobs exist
3. D — Transcript check in the CLI

## Recommendation

**E**, because it makes the marking of every job the conductor creates mechanical, keeps the main answer path on a
tool result that a fired job cannot produce, and adds a CLI refusal in the shape the gate already uses (4.10 against
3.85 for B and 3.45 for D). No near tie with the current scores; see Sensitivity for the case where the hook cannot
match `CronCreate`.

## Rejected

- A — Fixed prefix, rule only: fails open when a job lacks the prefix, and only an eval can show that it holds (3.20).
- C — "Cannot tell" rule: depends on the conductor checking its jobs at every answer and refuses P-01's typed answers
  while a progress check is scheduled (3.40).
