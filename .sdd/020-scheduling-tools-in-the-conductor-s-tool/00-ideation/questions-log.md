---
id: "C020-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-020"
phase: 00-ideation
status: draft
---
# CHG-020 — Questions log (00-ideation)

## Round 1 — 2026-12-12

### Q-scope-01 — Should CHG-020 also add the usage-reading tool and a clock?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 3 (cumulative scopes; no OA file, the candidates are scope sizes)
- **Why it matters:** decides which files the change touches (agent tool list only, or also the bash guard) and whether it overlaps CHG-018's guard files.
- **Restatement shown with the question:** the installed 0.1.1 conductor lists CronCreate, CronList and CronDelete, added by hand and in no commit; 0.2.0 is built from the repository and would drop them; the change makes them official (repository tool list, a rule for Copilot and OpenCode, a package check) before C004-T-042.
- **Options:**
  1. Scheduling tools only (Recommended) — smallest change, sure to land before C004-T-042; usage tool and clock stay with CHG-010 (G-1, G-2 of `.sdd/_notes/2026-12-12-conductor-tool-gaps.md`).
  2. Add the usage tool — gives the conductor its 95% pacing check in 0.2.0; desktop-app-only tool, needs the per-host rule.
  3. Usage tool and clock — also allows `date` in the bash guard: a guard change with corpus cases, overlapping CHG-018's files, about half a day more.
- **Sources:** P-01's request "we need the cron stuff to be added officially on the tools list"; gaps note G-1, G-2, G-9.
- **Answer:** 1 + 3
- **Extracted instructions:**
  - "1 + 3" → scope = the scheduling tools (option 1) plus the usage-reading tool and the clock (option 3). The restatement stands (no correction given).

### Q-safety-01 — Should CHG-020 add rules on scheduled prompts to the conductor's prompt?
- **Blocking:** yes · **Material:** no
- **Why it matters:** a scheduled prompt reaches the conductor as if P-01 typed it; without a rule, a prompt the conductor scheduled itself could seem to meet "P-01's choice in this session" at a gate.
- **Options:**
  1. Add the rules (Recommended) — a scheduled prompt is never P-01's answer to a gate or an interview question; the conductor schedules only resumes after a usage pause or progress checks P-01 asked for.
  2. Tool list only — fewer files, but the gate rule relies on the wording "in this session".
- **Sources:** conductor Hard rules; gate-protocol §5.
- **Answer:** Add the rules (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-12

### Q-hosts-01 — How should the OpenCode and Copilot packages handle the scheduling tools and the usage tool?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C020-OA-001)
- **Why it matters:** decides the target mapping tables, a schema change for the usage tool's name, and whether the conductor's scheduling and usage rules are worded per host.
- **Options:**
  1. Drop, record gap (Recommended) — 4.80: those packages do not list the tools, each gap gets a row in the target table, and the conductor's rules say what to do where a tool is missing.
  2. Drop silently — 3.80: least work, but the generated conductor reads rules for tools it lacks.
  3. Keep the name — 3.05: Copilot ignores unknown names; OpenCode behaviour undocumented; a later tool of that name would be granted.
- **Rejected:** Map to a host equivalent — no model-callable scheduler on Copilot, only community plugins on OpenCode (2.40); Fail generation — 0.2.0 must ship both packages (2.75).
- **Sources:** Q-hosts-01 of the options analyst; C020-OA-001, C020-R-001, C002-REQ-108
- **Answer:** Drop, record gap (Recommended)
- **Extracted instructions:** none

### Q-clock-01 — Which form should the conductor's clock take?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C020-OA-002)
- **Why it matters:** decides whether CHG-020 changes the bash guard (overlapping CHG-018's files) or builds the read-only `sdd now` that CHG-010 specified (C010-DEC-002, C010-REQ-405); also settles whether the text of option 3 of Q-scope-01 ("allows date in the bash guard") fixed the form.
- **Options:**
  1. sdd now in CHG-020 (Recommended) — 4.80: no guard change, no overlap with CHG-018, works on every host through the CLI; CHG-010 gets a small revision.
  2. date in bash guard — 2.80: the form named in option 3's text, but touches CHG-018's guard files and needs OpenCode and Windows rows.
  3. Time from a hook — 2.80: documented for Claude Code only; the time goes stale within a long turn.
- **Rejected:** Get-Date in the PowerShell dialect — not through the MCP command tool (2.15); No new clock in CHG-020 — against the scope answer (3.10).
- **Sources:** Q-clock-01 of the options analyst; C020-OA-002, C020-R-001, C010-DEC-002, C010-REQ-405
- **Answer:** sdd now in CHG-020 (Recommended)
- **Extracted instructions:** none (the answer settles that Q-scope-01 fixed the scope, not the form)

### Q-scheduled-01 — How should the conductor tell a scheduled prompt from a message P-01 typed?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C020-OA-003)
- **Why it matters:** decides whether CHG-020 adds a hook on CronCreate and a note check in `sdd gate approve` and `sdd gate record`, or only prompt rules.
- **Options:**
  1. Prefix + hook + CLI check (Recommended) — 4.10: a hook makes every job the conductor schedules carry a fixed prefix; the CLI refuses a note starting with it; needs a live test that the hook fires on CronCreate.
  2. Question-tool answers only — 3.85: while jobs exist, gates and rounds accept only question-tool answers.
  3. Transcript check in CLI — 3.45: strongest proof on Claude Code, too large before 0.2.0.
- **Rejected:** Fixed prefix, rule only — fails open (3.20); Cannot-tell rule — refuses typed answers while a progress check is scheduled (3.40).
- **Sources:** Q-scheduled-01 of the options analyst; C020-OA-003, C020-R-001
- **Answer:** Prefix + hook + CLI check (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-12

### Q-size-01 — Keep the lite profile although the scope touches five places?
- **Blocking:** yes · **Material:** no
- **Why it matters:** the scope of rounds 1 and 2 touches the conductor and gate-protocol texts, the target tables and schema, a new `sdd now` command, the note check of `sdd gate approve` and `sdd gate record`, and a new hook on CronCreate; the lite limit is 2 modules (requirements about 8 to 10 against 10).
- **Options:**
  1. Keep lite (Recommended) — one or two small requirements per place; fast enough to land before C004-T-042; the over-limit recorded as P-01's choice.
  2. Switch to full — about double the writing time per phase.
  3. Trim the scope — move the clock or the hook and CLI check to CHG-010, after 0.2.0.
- **Sources:** constitution Profile thresholds; precedent CHG-018 Q-archivepath-01
- **Answer:** Keep lite (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-12-12

### Q-scheduled-02 — Keep the question-tool rule, in a stronger form?
- **Blocking:** no · **Material:** no
- **Why it matters:** the critic (CR-4) found that the option chosen in Q-scheduled-01 did not describe the rule that only question-tool answers count, which the ideation had included; CR-3 found that "while scheduled jobs exist" fails for a one-shot job, which is deleted when its prompt arrives.
- **Question as asked:** in any session where the conductor has scheduled a job, a gate decision or a round answer counts only when it comes through the question tool, never as typed text?
- **Options:**
  1. Yes, stronger form (Recommended) — a fired job can never produce a question-tool answer, so one-shot jobs, jobs without the prefix and old 0.1.1 jobs are closed too; cost: in such sessions a typed "Approve" after a text-form gate does not count.
  2. No, drop the rule — prefix, hook and CLI check only; jobs without the prefix remain a path.
- **Sources:** Q-scheduled-02 of the critic; C020-OA-003 (candidate E); critic-report CR-3, CR-4
- **Answer:** Yes, stronger form (Recommended)
- **Extracted instructions:** none

## Round 5 — 2026-12-12

### Q-scheduled-03 — Which condition should the question-tool rule of G-4 use?
- **Blocking:** yes · **Material:** no
- **Why it matters:** the critic's re-review (CR-10) found that whether the conductor has scheduled a job "in this session" lives only in its memory, which compaction can erase; this replaces the condition of Q-scheduled-02.
- **Options:**
  1. Hosts with scheduling (Recommended) — on any host that offers the scheduling tools (Claude Code), a gate or round answer counts only through the question tool, always; no memory needed. Way out: if the question dialog fails, P-01 runs `sdd gate approve` in a terminal.
  2. Keep "scheduling session" — the conductor records in a small `.sdd` file when it schedules; more moving parts; typed answers still count in sessions with no jobs.
- **Sources:** critic-report CR-10, CR-12; Q-scheduled-02
- **Answer:** Hosts with scheduling (Recommended)
- **Extracted instructions:** none

### Q-order-01 — Build CHG-020 as one block after CHG-018, with CHG-004 paused until it is done?
- **Blocking:** yes · **Material:** no
- **Why it matters:** the critic's re-review (CR-11) found that CHG-020's text changes need its code first (schema, tool check, `sdd now`), so G-5's split of text and code commits cannot hold.
- **Options:**
  1. One block, CHG-004 waits (Recommended) — simplest and safe for CHG-004's paid runs; 0.2.0 moves about one day later.
  2. Let CHG-004 go first — CHG-020 lands after the paid runs and before C004-T-042; its text changes restart the paid runs of every conductor case.
- **Sources:** critic-report CR-1, CR-11; `.sdd/004-cost-and-token-efficiency/20-plan/10-strategy.md`
- **Answer:** One block, CHG-004 waits (Recommended)
- **Extracted instructions:** none
