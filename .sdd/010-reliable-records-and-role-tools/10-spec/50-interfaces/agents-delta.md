---
id: "C010-IF-012"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: agent definitions
---
# C010-IF-012 — Agent definitions (delta to C001-IF-09)

Provider: C010-COMP-015 to C010-COMP-017. Consumers: the plugin structure check `PLG-TOOLS-001` (`scripts/check/tools.mjs`), the test
`agents-if09.test.ts`, both through the delta reader of C020-COMP-005, and the generator.

## §1 Table rows

The table holds the four agents of C010-REQ-601. A row below takes the place of the row of C001-IF-09 with the same number; every
other row there stays. *Revised 2026-12-14 (CHG-020).* Both consumers read three tables in this order: C001-IF-09, then row A0 of
C020-IF-001 (CHG-020's `10-spec/spec.md`, in the active or the archived change folder), then this one; a row of a later table takes the
place of the row with the same number, so no archived file is changed. The delta reader that CHG-020 adds (C020-COMP-005) reads this
table as its third, once CHG-010 is built. This table has no row A0: the conductor's tools are those of C020-IF-001, and CHG-010 changes
only its duties (C010-COMP-015).

| # | name | model | effort | tools (exact set) | skills |
|---|---|---|---|---|---|
| A1 | `sdd-researcher` | sonnet | high | WebSearch, WebFetch, ToolSearch, `mcp__plugin_architect_context7__resolve-library-id`, `mcp__plugin_architect_context7__query-docs`, `mcp__plugin_architect_deepwiki__read_wiki_structure`, `mcp__plugin_architect_deepwiki__read_wiki_contents`, `mcp__plugin_architect_deepwiki__ask_wiki_question`, Read, Glob, Write | research-protocol, sdd-conventions |
| A3 | `sdd-options-analyst` | opus | high | Read, Grep, Glob, WebSearch, WebFetch, Write | options-analysis, sdd-conventions |
| A8 | `sdd-critic` | opus | xhigh | Read, Grep, Glob, Bash, Write | critique-rubrics, ears-requirements, sdd-conventions |
| A9 | `sdd-auditor` | haiku | low | Bash, Read | sdd-conventions |

Only A9 differs from C001-IF-09; the duties of all four change (§2). On the generated targets the server profiles of the auditor follow
from its tools (C002-REQ-117): the profile that writes files is gone.

## §2 Duties by tool

What an agent text and the skills that it loads may ask of an agent:

| Agent | Asked for | No longer asked for |
|---|---|---|
| critic | writes one new file below `reviews/`, under the name that its pack gives, after reading a file that nobody registered and that stands there already (C010-IF-004 §1), or in an old-report change the old report; in a fix check states a result for the findings that the brief names and nothing else (C010-IF-004 §3); runs `sdd review register` on its file and writes the file again after a refusal; reads with `sdd`, `git`, Read, Grep and Glob | changing a Status line; editing a file that exists, a refused review file and an old report apart, each of which it writes as a whole |
| auditor | runs `sdd check` (C004-REQ-213) and reports | writing a file itself |
| researcher, options-analyst | take IDs and the current date from the brief; correct the findings that come back with a write | `sdd lint`, `sdd id next`, "today's date" |

**Conductor.** It never writes or changes a file below `reviews/`, and it runs `sdd review register` only on a file that the critic wrote and
left unregistered, unchanged. A form error there goes back to the critic. The path guard enforces the first part where the host names
the agent (C010-IF-011 §3).

**Dispatch of a fix check** (C010-REQ-217). The conductor makes an input pack for it as for a re-review, against the baseline that stands: the
review baseline in a first pass, the last approval in a revision (C004-REQ-501). The brief names the pack and the findings to check. A fix check
is no critique in the sense of C004-REQ-502, so the conductor records no new review baseline before it, and the next re-review still gets
everything that changed since the last critique.

`sdd-conventions` is loaded by all nine specialists. Its rules on the CLI (allocate IDs, lint after writing, give free text in a file, read the
time with `sdd now`) name the agents that they hold for: those with a shell.

## §3 Times and dates

Every agent text carries the rule of C010-REQ-602 in two parts: state no date and no time that was not read from a tool or from
the brief, and say so when it is not known; with a shell, run `sdd now` in the same turn before stating the current time. The
conductor runs `sdd now` before it dispatches the researcher or the options-analyst, and writes the local date into the brief.
