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
  the start of the period read is skipped unread. Two exceptions: when the command needs the opening of a `00-ideation`
  window that the record does not give (§7, and every run of §9), it first reads the main-session files whatever their
  modification time, to find that opening; and to time a Gate log row of the day of a phase-command prompt without a
  number, it reads the main-session files modified on or after that day (§4 item 3).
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
results, attachments, hook output and compaction summaries are no prompts. The command of a slash-command prompt is its
first word (`/architect:new`, `/architect:ideate`, `/architect:revise`). A prompt names at most one change, by item 1 or
item 2, and no other rule gives a prompt a change (C004-REQ-107).

1. **By number.** A prompt names change `NNN` by number when it contains `CHG-NNN` (any letter case), a full ID
   `C<NNN>-<TYPE>-…`, or a word of exactly three digits, not joined to a letter, digit, `-` or `.`, that is the number of a
   change of the workspace (`.sdd/` or `.sdd/_archive/`). A prompt that names two or more changes by number names none.
2. **A phase command without a number.** A prompt whose command is a phase command (`/architect:ideate`,
   `/architect:specify`, `/architect:plan` or `/architect:revise`) and in which item 1 finds no change at all names the
   change that the command takes without a number: the single change of the workspace that qualifies at the prompt's time
   t by the table below; none when zero or several qualify (critic CR-16). The table follows the commands
   (`plugins/architect/commands/ideate.md:10-11`, `specify.md:10-11`, `plan.md:10-11`, `revise.md:10`). When the command
   asks P-01 which change, the answer is no prompt, so the prompt still names none.

   | Command | A change qualifies at t when it is active at t and |
   |---|---|
   | `/architect:ideate` | its `00-ideation` is not approved at t |
   | `/architect:specify` | its `00-ideation` is approved at t and its `10-spec` is not |
   | `/architect:plan` | its `10-spec` is approved at t and its `20-plan` is not |
   | `/architect:revise` | no further condition: the command takes the single active change |

3. **State of a change at t**, read from its Gate log, the gate commits and its creation time:
   - Each row of the Gate log is a gate event of its phase (`G1` `00-ideation`, `G2` `10-spec`, `G3` `20-plan`). A row
     whose Date is earlier than the day of t lies before t, and one whose Date is later lies after t (the day of t in the
     time zone of the Date cells). A row of the day of t lies at the time that §9 takes for it (items 1 to 3: an approval
     row at its gate commit; a Revise or Stop row at its main-session sdd shell call or, for a Revise row, its
     `/architect:revise` prompt), the main-session files modified on or after that day being read for it whatever the
     period read (§2); a row of that day that gets no time lies at the earlier of the time of the next row of the Gate log
     that has one and the end of that day, so it never lies before it was written.
   - A phase is **approved at t** when an approval of it lies at or before t and no Revise of it or of an earlier phase
     lies after that approval and at or before t.
   - A change is **created** at the earlier of two times, each at or after its real creation: the committer time
     (`git log --format=%cI`, local repository, no network; `git` started as in §9 item 1) of the earliest commit that adds
     a file `change.md` to its folder (`.sdd/NNN-*/` or `.sdd/_archive/NNN-*/`), and the birth time of that folder as the
     file system gives it (a time of 0 counts as none). `registry.json` records no creation time, so its history is not
     read. The folder time counts because agents never commit (C001-REQ-816): the folder that `sdd change new` creates often
     reaches git only with the G1 gate commit, after the change's own phase-command prompts; so a change whose folder is
     not committed is created at the folder's birth time. The folder counts and not `change.md`, because the CLI rewrites
     `change.md` at gate events, which can renew its file times. A change with neither time counts as created before every
     t: that can make a prompt name none, never a wrong change.
   - A change is **active at t** when it is created at or before t, no Stop of it lies at or before t, and its folder is in
     `.sdd/` or its Gate log has a row after t (an archived change takes no gate event after its archive). So a change
     created after the prompt never qualifies for it (C004-TS-166).
4. **`/architect:new` is no phase command.** Its prompt names a change only by number, so its turn keeps the previous
   turn's change (§5.3), and the window of the new change opens at its first `/architect:ideate` prompt (§7). The requests
   of the `/architect:new` turn (size estimate, profile, change folder) count for the previous turn's change or as
   unassigned (critic CR-15). No item depends on a prompt after the one it judges, so an entry written between the
   `/architect:new` prompt and the next `/architect:ideate` prompt counts the requests of the `/architect:new` turn as a
   later entry does, and once only (C004-INV-05; C004-TS-165).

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
   - by its prompt: an `/architect:ideate` prompt that opens the `00-ideation` window (§7), or, for a baseline entry, the
     `/architect:revise` prompt whose time §9 takes for a Revise row;
   - by its own revise call (below) of that change.

   A window that another session opens during the turn does not count. Else the turn belongs to the change that the
   previous turn of that session has at its end; else to none (C004-REQ-107). The requests of the turn before the opening
   fall in no window of the change and are unassigned (item 6). So a prompt that names a seeded change before its ideation
   starts, an archived change through a living ID such as `C001-REQ-714`, or a change whose ideation another session opens
   during the turn, keeps the previous turn's change (C004-TS-156, C004-TS-162); so does an `/architect:new` prompt that
   names no change by number (§4 item 4; C004-TS-163, C004-TS-165); and a phase command typed without a number counts for
   the change that the command takes (§4 item 2; C004-TS-166).

   **Revise call of a turn** (glossary delta): an sdd shell call (§3) of that main session in the turn, `change revise
   <NNN> …` or `gate record <NNN> <phase> … --decision revise …`, followed before the session's next prompt by the
   `revise` entry of change NNN (§7), or whose time §9 takes for a Revise row. From its revise call on, the turn belongs to
   change NNN, whatever its prompt names; a later revise call of the same turn moves it again (critic CR-16). The requests
   and dispatches of the turn before the call keep the change that the rule above gives. So the turn in which P-01 orders
   a correction after the last G3 approval, with or without the change number, takes the change when it runs the revise
   call, and its dispatches started from then and the next turns that name no change count in the correction window
   (C004-TS-161, C004-TS-167).
4. **Dispatch:** every request of a dispatch belongs to the turn of its main session in which the dispatch's first record
   falls (C004-REQ-108).
5. **Window:** a request belongs to the active window, at the request's time, of the change that its turn has at that time
   (item 3); for a dispatch, both at the time of the dispatch's first record (C004-REQ-109).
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
  - The window of `00-ideation` opens at the first prompt of a main session whose command is `/architect:ideate` and that
    names the change (§4, by number or without a number; critic CR-15: unlike the measuring script, E-111, a
    `/architect:new` prompt opens none). Any other prompt that names the change opens no window.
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
   the change by number (§4 item 1) and the phase, in the same bounds. `opens` is `revision`, since the kind was not recorded before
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
