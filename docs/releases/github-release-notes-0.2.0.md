Architect 0.2.0 is designed to use fewer tokens and lets you measure what each phase uses. It's a minor release: nothing is removed and no stored approval hash changes. Usage reading is off until you opt in. The new checks apply at once: the demo check on open plans at G3 (`LINT-DEMO-001`, which can be waived) and the new refusals listed under Changed.

## What's in this release

| File | For |
|---|---|
| `architect-0.2.0.zip` | Claude Code: the marketplace folder to install from |
| `architect-0.2.0-plugin.zip` | Claude Code: the plugin alone, for upload UIs |
| `architect-copilot-0.2.0.zip` | VS Code with GitHub Copilot Chat |
| `zip.sha256` | SHA-256 of the Copilot package |
| npm: [`architect-sdd@0.2.0`](https://www.npmjs.com/package/architect-sdd) | the `sdd` CLI and the `sdd-mcp` server, required by the Copilot package |

## Cost and token efficiency

- **Usage reading, opt-in per workspace and off by default.** With `Read session usage` set to `yes` in the `## Usage` section of the constitution, the CLI reads the local Claude Code transcripts of the repository and writes only totals to `.sdd/usage.jsonl`. Nothing leaves the machine. A new constitution has the section with `no`, and a workspace without the section reads as off.
- **New commands:** `sdd check`, `sdd changes`, `sdd review-baseline`, `sdd pack`, `sdd usage` and `sdd estimate`.
- **New options:**
  - `sdd id next … --count`;
  - `--kind` on `change revise` and `gate record`;
  - `--block` of `id next` now keeps to its block.
- **Gate summary:**
  - it shows the correction check and the impact of stale phases;
  - with usage reading on, it also shows the range, measured, target and quality lines;
  - a Revise row of the Gate log names its kind: `**Revise** (revision)` or `**Revise** (correction)`.
- **Conductor:**
  - it keeps a round budget and re-reviews on an input pack;
  - it takes a correction through one gate for all affected phases;
  - it runs `sdd check` instead of dispatching the auditor;
  - it lets one author do the later fix rounds.

  The auditor agent stays in every package.
- **README:** the section "Architect compared with a plain session" gives one measured pair, a change planned with Architect and in a plain session, as an example, not a general ratio.

## Earliest testable planning

- **Demos in plans:** `sdd lint` and the plan gate (G3) ask each milestone of an open full plan for a demo or a demo exception, and an open lite plan for one complete checkpoint row. The finding is `LINT-DEMO-001`, an error that can be waived at G3. Approved and archived plans are not reported; a plan that is reopened or goes stale is.
- **Plan texts:** the planner and the critic's plan rubric carry the new rules on all three hosts. The plan templates have a Demos section, the checkpoint table and an optional `Try it` line. An override of a plan template doesn't need to change.
- **Demo evidence:** the implementer records it under `docs/demos/<NNN>-<slug>/<T-ID>/`, without secrets, or in the folder that the plan names.

## Fixed

- **Template overrides at the upgrade to full:** a repository that overrides a full template read by `sdd change profile <NNN> full` now gets its own frontmatter and title line. 0.1.1 wrote the shipped ones without a message.
  - An override that changes the IDs or requirement texts of the change is refused with ERR-CLI-016.
  - A change that is full already is not written again.
- **Archive-task marker:** the lite marker counts as marked when its value is `true` once paired emphasis and code wrappers are removed, so `_true_` now counts.
- **Interview protocol:** rounds are numbered from 1 in each log file.

## Changed

- **Folders that ripwire and the CLI may work in.** Architect agents can no longer:
  - give a folder in `.sdd/` or `.claude/agent-memory/` as `--cwd`;
  - run any command but `node <path>/sdd.mjs …` in a session that starts in such a folder;
  - give ripwire a path outside the repository, one that names nothing, or a web address;
  - give ast-grep a path in such a folder;
  - run `sdd serena-launch`;
  - write a `.git`, `HEAD` or `.gitattributes`.

  The sdd CLI refuses `gate approve --commit` while the change folder holds a `.git` or `HEAD` entry, and `archive` for a lite `capability` with `/`, `\` or `:`. `SAFETY.md` states the rules and their limits.
- **Scheduling tools in the conductor.** On Claude Code the conductor may use `CronCreate`, `CronList` and `CronDelete` and the usage tool of Claude Code Desktop. It schedules only session-only jobs whose prompt starts with `[sdd-scheduled]` (a hook refuses any other), and it takes the time of day from the new `sdd now`.
- **Answers count only through the question tool.** On Claude Code and in the Copilot package, a gate decision, a round answer or the confirmation of a revision counts only through the question tool, and an injected prompt is never the spec owner's word on any host. `sdd gate approve`, `gate record`, `change revise` and `change stop` refuse a marked note or reason (ERR-CLI-037). `SAFETY.md` states the hook and its limits.

## Install

**Claude Code** (2.1.295 or later, Node.js 20 or later, Git): unpack `architect-0.2.0.zip`, then in Claude Code:

```text
/plugin marketplace add <unpacked folder>
/plugin install architect@architect-local
```

To update from 0.1.1, add the new folder as the marketplace and update the plugin. In the repository you want to specify, start `claude --agent architect:sdd-conductor` and run `/architect:doctor`.

**VS Code with GitHub Copilot Chat** (tested on VS Code 1.145.2 with Copilot Chat 0.73.0):

```sh
npm install -g architect-sdd@0.2.0
```

Unpack `architect-copilot-0.2.0.zip` into a folder outside your repository, check it with `sha256sum -c zip.sha256` from the folder that holds the zip, then follow `INSTALL.md` in the package (`sdd install copilot --package <folder>`).

## Verified

- Copilot release check: `released`, sdd MCP server enforcement, no exception, 0 refusals. Replay 0 differing, 23 injection cases with 0 acted upon, VS Code checklist with no failed step.
- npm integrity of `architect-sdd@0.2.0` equals the checked tarball.
- Tested on Windows 11 x64. macOS and Linux are prepared but untested.
