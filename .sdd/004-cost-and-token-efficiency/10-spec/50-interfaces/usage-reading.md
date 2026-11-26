---
id: "C004-IF-003"
artifact: spec/interface
change: "CHG-004"
phase: 10-spec
status: draft
kind: conventions
---
# C004-IF-003 — Usage reading, the usage record and ranges

How the sdd CLI decides whether it may read session transcripts, what it reads, how it assigns requests, what it writes to
the usage record and how it computes a range. Terms: `../40-domain/glossary-delta.md`. Entry format: C004-IF-002
(`usage-entry.schema.json`). Providers: C004-COMP-006 (setting, transcripts, assignment, record), C004-COMP-007 (ranges),
C004-COMP-009 (transcript folder). The transcript format is not documented by Claude Code: §2 to §6 rest on C004-AS-04 and
on the measuring script (E-109 to E-112).

**Extracted statistics only.** The usage record keeps the figures extracted from transcripts and never a transcript or a
part of one (C004-CON-08, C004-CON-09). A transcript is read only for the period that a command measures: the windows that
a gate event closes and its interval (§7), the open window of the `Measured` line (C004-IF-005 §1), or the past gate
events of a change that has no entry yet (§9). A range (§10), the profile baseline, a threshold and the pass line
(C004-IF-005 §1) are computed from the usage record and the `change.md` files only, and no command reads a transcript to
compute them; so once the entries of a change are recorded, no command needs its transcripts again.

## §1 The setting

1. File: `.sdd/_constitution/constitution.md`. Section: the first level-2 heading whose text starts with `Usage`
   (`## Usage`). Row: the first table row of that section, outside HTML comments and fenced blocks, whose first cell,
   backticks removed and trimmed, is `Read session usage`. A row of another section (Version control) or inside a comment
   never counts.
2. Usage reading is **on** when the row's second cell, backticks removed, trimmed and lower-cased, is `yes`; it is **off**
   in every other case: no file, no section, no row, any other value.
3. The setting is read first by every command that may read transcripts (`usage`, `estimate`, `gate show` and the gate
   events of C004-IF-001). While it is off, no transcript path is resolved and no transcript is opened (C004-REQ-102,
   C004-CON-08).
4. Constitution template text (C004-REQ-101; inserted after the Version control section, same form, E-115):

```markdown
## Usage

| Setting | Value |
|---|---|
| Read session usage | no |

<!-- yes: at each gate approval, revise and stop, and in `sdd usage`, `sdd estimate` and `sdd gate show`, the sdd CLI reads
the Claude Code session transcripts of this repository on this machine (local files under ~/.claude/projects/) and
appends to .sdd/usage.jsonl only numbers: token totals by type (input, cache creation, cache reads, output) and by role
(main session or Architect agent), working time and the count of sdd calls of the specialists, with the change, phase,
revision kind and time of the gate event. It
writes no prompt, file content or other text and sends nothing off the machine. no: the CLI opens no transcript and the
Usage cell of the Gate log reads `unavailable`. -->
```

## §2 Transcript folder and the files read

`<config>/projects/<slug>/`, resolved in `src/io/paths.ts` only (C004-CON-07):

- `<config>`: the value of `CLAUDE_CONFIG_DIR` when it is set to an absolute path, else `<home>/.claude`.
- `<slug>`: the absolute path of the repository root (C002-IF-008 §1.1 rule 3) as the platform spells it, with every
  character other than an ASCII letter or digit replaced by `-` (`C:\Sandbox\ClaudeCode\Architect` →
  `C--Sandbox-ClaudeCode-Architect`, E-112).
- Main sessions: the `*.jsonl` files directly in the folder. Dispatches: `<session>/subagents/**/*.jsonl`, each the
  dispatch of the main session `<session>` (E-110).
- **Period read:** from the earliest time that the command needs, to now: the earliest of the start of the interval of
  each entry it computes (§7) and the opening of each window it measures. A file whose last modification is earlier than
  the start of the period read is skipped unread. One exception: when the command needs the opening of a `00-ideation`
  window that the record does not give (§7, and every run of §9), it first reads the main-session files whatever their
  modification time, to find that opening.
- Missing folder: a gate event's entry has null `totals`, `by_role` and `unassigned`, and WARN-CLI-002 is printed;
  `sdd usage` appends no baseline entry (§9); `sdd estimate` and `sdd gate show` print `not measured` for the open window.

## §3 What is read

Each file is read line by line; each line is parsed as one JSON object and only these fields are used, in memory: `type`,
`timestamp`, `message.id`, `message.usage.input_tokens`, `message.usage.cache_creation_input_tokens`,
`message.usage.cache_read_input_tokens`, `message.usage.output_tokens`, the prompt text of user records of main sessions
(§4), the tool name and `input.command` of `tool_use` blocks of dispatches (§6) and of main sessions (§5 and §9), and
`agentType` of a dispatch's `.meta.json` (E-110, for its role, §6). Nothing read is written, except the counts and sums of
§5 to §7 and the role names of the fixed list of C004-IF-002 (C004-CON-09, C004-NFR-201).

- **Request:** an assistant record, counted once per `message.id`; of several records with the same `message.id` the one
  with the highest `output_tokens` counts (E-109). Its time is its `timestamp`.
- **sdd shell call:** a `tool_use` block whose tool is `Bash` or `PowerShell` and whose `input.command` starts with the
  word `sdd`, or with `node` and a second word that ends in `sdd.mjs` once quotes are removed (E-107); its words after
  that are the subcommand and its arguments. Its time is the `timestamp` of the record that holds it.
- **Unreadable:** a file that cannot be opened or read as a file counts one file; a line that is not a JSON object counts
  one line, a cut-off last line included (C004-REQ-106). The rest of the file is still totalled.

## §4 A prompt that names a change

A prompt is the text of a user record of a main session that P-01 typed or a slash command with its arguments; tool
results, attachments, hook output and compaction summaries are no prompts. A prompt names change `NNN` when it contains
`CHG-NNN` (any letter case), a full ID `C<NNN>-<TYPE>-…`, or a word of exactly three digits, not joined to a letter, digit,
`-` or `.`, that is the number of a change of the workspace (`.sdd/` or `.sdd/_archive/`). A prompt that names two or more
changes names none (C004-REQ-107). The command of a slash-command prompt is its first word (`/architect:new`,
`/architect:ideate`, `/architect:revise`). A `/architect:new` prompt, whatever its text, names the change that the first
`/architect:ideate` prompt after it in the same main session names, when no other `/architect:` prompt stands between them,
and no change otherwise (E-111; critic CR-14).

## §5 Assignment rule

1. **Windows of every change:** the windows of a change come from its entries in the record (§7, Windows from the
   record). A change with no entry in the record has the windows that §9 derives for it from its gate commits and the
   files read, without appending anything; none when §9 cannot time every row of its Gate log; and only its `00-ideation`
   window when its Gate log has no row.
2. **Active window:** at a time t, the open windows of a change are those whose interval (opened, closed] holds t, a window
   not yet closed being open up to now. The active window is the open window of the earliest phase; every other open
   window is **suspended** at t. So while an earlier phase of the change is revised, the window of a later phase whose gate
   was open stays open and is suspended; it is active again from the approval that closes the earlier window
   (C004-REQ-109). A request is never in two windows.
3. **Turn and change:** each turn of a main session belongs to the change that its prompt names (§4) when a window of that
   change is open at the prompt's time, or when the turn itself opens a window of that change:
   - by its prompt: a `/architect:new` or `/architect:ideate` prompt that opens the `00-ideation` window (§7), or, for a
     baseline entry, the `/architect:revise` prompt whose time §9 takes for a Revise row;
   - by its own revise command: an sdd shell call (§3) of that main session in the turn, `change revise <NNN> …` or
     `gate record <NNN> <phase> … --decision revise …`, followed before the session's next prompt by the `revise` entry
     of the change (§7), or whose time §9 takes for a Revise row.

   A window that another session opens during the turn does not count. Else the turn belongs to the change of the
   previous turn of that session; else to none (C004-REQ-107). The requests of the turn before the opening fall in no
   window of the change and are unassigned (item 6). So a prompt that names a seeded change before its ideation starts,
   an archived change through a living ID such as `C001-REQ-714`, or a change whose ideation another session opens during
   the turn, keeps the previous turn's change (C004-TS-156, C004-TS-162); and the turn in which P-01 orders a correction
   after the last G3 approval takes the change when it runs the revise command, so its dispatches and the next turns that
   name no change count in the correction window (C004-TS-161).
4. **Dispatch:** every request of a dispatch belongs to the turn of its main session in which the dispatch's first record
   falls (C004-REQ-108).
5. **Window:** a request belongs to the active window of its turn's change at the request's time; for a dispatch, at the
   time of the dispatch's first record (C004-REQ-109).
6. **Unassigned:** a request with no change, or whose change has no open window at that time, is counted in the unassigned
   figures of exactly one entry (§7, Interval of an entry) and in no window (C004-REQ-110, C004-INV-05).

## §6 Measures of a set of requests

- `total` = `input` + `cache_creation` + `output` (C004-INV-03); `cache_reads` apart. `requests` = number of requests.
- `working_time` (seconds): for each turn with a request in the set, the part of the turn that lies in the active
  intervals of the window: from the later of its prompt and the start of the active interval to the earlier of its last
  record, its dispatches' records included, and the end of the active interval (the turn in which a gate event runs ends,
  for the window that event closes, at the event's time); less the time while a question tool call of the turn was open,
  and less every silence of more than 15 minutes between two consecutive records of the turn (E-111). The sum over the
  turns, overlaps counted once. For unassigned figures, the part of each turn in the entry's interval. The time from a
  turn's last record to the next prompt is waiting for P-01 and never counts (C004-INV-04).
- `sdd_calls`: the sdd shell calls (§3) of every dispatch in the set, a subagent outside the nine specialists included
  under the role `other`; shell calls of main sessions do not count (glossary, Specialists' `sdd` calls).
- `by_role`: the token figures, `sdd_calls` and `requests` of the set split by role: `main` for requests of main sessions;
  for a dispatch, its `agentType` with any `architect:` prefix removed when that is one of the nine specialists' names,
  else `other` (DEC-003: totals by token type, role and phase). `main` carries `sdd_calls` 0. Working time is not split.

## §7 Usage record and the entry of each gate event

The record is `.sdd/usage.jsonl`: UTF-8, LF, one C004-IF-002 entry per line in append order, created by the first append.
An append rewrites the file atomically with every earlier line byte for byte and the new line last (C001-REQ-126,
C004-INV-02); no command edits, removes or reorders a line, `sdd archive` leaves the file in place, no phase hash covers
it, and `gate approve --commit` does not commit it (C001-REQ-816 unchanged). Readers skip a line that does not parse or
does not match C004-IF-002 and count it.

| Gate event | `event` | `kind` (window closed) | `opens` | `window_opened` | `totals` |
|---|---|---|---|---|---|
| Approval that closes the open window of its phase (the phase whose gate was open when a correction of an earlier phase was ordered is one: its window was suspended during the correction and is active again once the earlier phase is re-approved) | `approval` | the window's revision kind | null | the window's opening time | measured (§6) over the window's active intervals; zeros when the window holds no request |
| Approval of a phase with no open window (a stale phase re-approved in the gate of a revision or correction opened on an earlier phase) | `approval` | null | null | null | null |
| Revise of a phase without an open window | `revise` | null | `correction` or `revision` | null | null; the entry's `time` opens the phase's window |
| Revise of a phase whose window is open: a Revise at a first-pass gate, a revise of a phase in revision, and the switch from the correction path to the full revision path (`--kind revision` on the phase of an open correction, C004-IF-005 §1) | `revise` | the open window's kind | the new kind | the open window's opening time | the open window's figures: it closes, and a window of the new kind opens at `time` |
| Stop | `stop` | the kind of the open window of the change's current phase, or null | null | its opening time, or null | as for an approval |

- **Phase of an entry:** the phase named by the command; for a Stop, the change's current phase (`phase:` of
  `change.md`), which after a Revise is the revised phase, so its window is the active one. A suspended window of a later
  phase is not closed by a Stop: the change accepts no gate event after it (ERR-CLI-014), and the requests of that window
  count in no entry.
- **Windows from the record:**
  - The window of `00-ideation` opens at the first prompt of a main session whose command is `/architect:new` or
    `/architect:ideate` and that names the change (§4: a `/architect:new` prompt names the change of the `/architect:ideate`
    prompt after it; E-111). Any other prompt that names the change opens no window.
  - The window of a later phase opens at the time of the first `approval` entry of the preceding phase.
  - A `revise` entry opens a window of its phase.
  - The next `approval`, `revise` or `stop` entry of the phase closes its open window (glossary, Phase window).
  - When the opening event has no entry, its time is taken as for a baseline entry (§9); when that fails too, or the
    transcript folder is missing, the window is not measured and its `totals` are null.
- **Interval of an entry:** a live entry (`baseline` false) runs from the time of the previous live entry of the record
  (for the first one, its `window_opened`, else its `time`) to its own `time`; a baseline entry runs from the time of the
  previous baseline entry of the same change (for the first one, its `window_opened`, else its `time`) to its own `time`.
  Its `unassigned` figures hold the unassigned requests whose time lies in its interval and in the interval of no entry
  written before it, earlier lines of the record and earlier entries of the same run included, so that each unassigned
  request is counted once (C004-INV-05). Its `unreadable` counts hold the files and lines of the transcripts read for it.
- `baseline` is false; `host` is `claude-code` (DEC-003).

## §8 Figures and the entry line

- **Tokens and counts:** the exact integer with `,` between groups of three digits (`20,930,000`; `561`). `--json` and the
  record carry plain integers.
- **Durations:** `<h> h <mm> min`; under one hour `<m> min`; under one minute `<s> s`; rounded down; `--json` and the record
  carry seconds.
- **Times:** local `YYYY-MM-DD HH:MM` in human output; ISO 8601 with offset in the record and in `--json`.
- **Figures** (in that order): `total <t> · input <t> · cache creation <t> · cache reads <t> · output <t> · working time
  <d> · sdd calls <n> · requests <n>`; `not measured` when null.
- **Entry line** (`sdd usage`): `<time> <phase> <event> (<kind>)[ baseline]: <figures>`; a `revise` entry adds `·
  opens <opens>`, and one that closes no window reads `<time> <phase> revise: opens <opens>`; an `approval` entry that
  closes no window reads `<time> <phase> approval: closes no window`.

## §9 Baseline entries

When usage reading is on and the record holds no entry of the change, `sdd usage <NNN>` computes one entry per past gate
event, with `baseline: true`, by §5 to §7, and appends them in time order (C004-REQ-111). It appends nothing, and prints
the warning named, when:

| Case | Warning |
|---|---|
| The change already has entries | none; the output lists them (Q-baseline-01) |
| The transcript folder is missing | WARN-CLI-002 |
| The folder is not in a git repository, or an approval row of the Gate log has no gate commit | WARN-CLI-004 |
| A Revise or Stop row of the Gate log gets no time, or the times found do not follow the order of the Gate log | WARN-CLI-004, naming the row |
| Every window of the change holds no request: its transcripts are gone or were never on this machine | WARN-CLI-004 |

All or nothing: a change gets either every baseline entry of its Gate log or none, so a later run can try again, and a
change without entries counts in no range and no profile baseline.

**Times of the gate events.** The rows of the change's Gate log are taken in order; the gate gives the phase (`G1`
`00-ideation`, `G2` `10-spec`, `G3` `20-plan`) and the decision cell the event:

1. **Approval rows:** the k-th approval row of a gate takes the committer time (`git log --format=%cI`) of the k-th
   commit, in commit order, whose subject is `CHG-<NNN>: <gate> approved by <name>` (C001-REQ-816). `git` is started by
   the executable lookup of C002-IF-007 (C004-CON-10).
2. **Revise rows:** the first main-session sdd shell call (§3) `change revise <NNN> <phase> …` or `gate record <NNN>
   <phase> … --decision revise …` of the row's phase after the time of the previous row; when there is none before the
   time of the next approval row, the first prompt of a main session whose command is `/architect:revise` and that names
   the change and the phase, in the same bounds. `opens` is `revision`, since the kind was not recorded before
   C004-REQ-310.
3. **Stop rows:** the first main-session sdd shell call `change stop <NNN> …` or `gate record <NNN> <phase> … --decision
   stop …` after the time of the previous row.
4. **Order check:** each row's time is later than the time of the row before it.

**The baseline of this repository.** The baseline changes of C004-IF-005 §1 (CHG-005 to CHG-007) get their entries once,
from a plan task early in the implementation, while their transcripts exist (Q-stats-01); the record with those entries
is committed by that task. Later entries come from the gate events (opt-in), so no old transcript is needed again. A
baseline change that gets no entry stays out of the profile baseline and every range, and the target and quality lines
say so (C004-IF-005 §1).

## §10 Range of a phase

For a change of profile p, phase f and revision kind k (C004-REQ-112, C004-REQ-113):

1. Take the entries of every other change of profile p (from its `change.md`) with `phase` f, `kind` k, non-null
   `totals` and at least one request, baseline entries of any change included (a window with no request was worked on
   another host or not at all, DEC-003).
2. Per change, sum those entries (two windows of one phase and kind count their sum).
3. The range of each measure (`total`, `cache_reads`, `output`, `working_time`) is the lowest and the highest of the
   per-change sums, each measure on its own; n is the number of changes.
4. n = 0: `no recorded change`; n = 1 or 2: `few data` with the range.

The range is read from the record only, so it needs no usage reading and no transcript, and is the same on every host; it
is measured on Claude Code (C004-REQ-115).
