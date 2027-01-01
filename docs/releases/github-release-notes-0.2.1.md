Architect 0.2.1 is a patch release. It fixes faults of the `sdd` CLI found when the commands of 0.2.0 were reviewed, adds two notices of overlapping changes, and corrects release texts of 0.2.0. No stored approval hash, file format or usage record format changes, and no text of an agent, a skill or a hook changes except the archive command.

## What's in this release

| File | For |
|---|---|
| `architect-0.2.1.zip` | Claude Code: the marketplace folder to install from |
| `architect-0.2.1-plugin.zip` | Claude Code: the plugin alone, for upload UIs |
| `architect-copilot-0.2.1.zip` | VS Code with GitHub Copilot Chat |
| `zip.sha256` | SHA-256 of the Copilot package |
| npm: [`architect-sdd@0.2.1`](https://www.npmjs.com/package/architect-sdd) | the `sdd` CLI and the `sdd-mcp` server, required by the Copilot package |

## Fixed

- **Phase values and the place of a pack:** every `sdd` command that takes a phase, `sdd pack` and `sdd changes` with `--phase` included, accepts only `00-ideation`, `10-spec` or `20-plan` and refuses any other value with ERR-CLI-003, which names the value, and writes nothing. `sdd pack` writes a pack only into the `packs/` folder of the change it names. In 0.2.0 these two commands did not check the phase value, and a value with `..` could place a pack outside the change folder.
- **Figures during a correction:** with usage reading on, `sdd estimate` and `sdd gate show` of a phase whose window is suspended, because an earlier phase is being corrected or revised, print the `Measured` line of that window, and at `20-plan` the `Target` lines count it. 0.2.0 showed no figures for it until the correction ended.
- **Stop under the current phase:** `sdd gate record --decision stop` and `sdd change stop` record the Stop under the current phase of the change, whichever phase the command names: in the Gate log, in the usage entry and in the line that `sdd gate record` prints. In 0.2.0 `sdd gate record` used the phase that the command named.
- **No revise after the end of a change:** a revise of a stopped or archived change, and a Stop of an archived one, are refused with ERR-CLI-014 and write nothing. A second Stop of a stopped change prints `already stopped: CHG-<NNN>, nothing recorded`, writes nothing and succeeds.

## Added

- **Overlap warning at the archive:** when another active change cites a living requirement that `sdd archive` replaces or removes, the archive prints one `WARN-CLI-007` per overlap, in the dry run and in the real run, before its operations. The warning names the living requirement, the other change and its requirement, and says what that change has to do after the archive. The archive itself does what it did before; `/architect:archive` shows the warnings to you before asking to apply.
- **Overlap line at the gates:** `sdd gate show` of `10-spec` and `20-plan` prints an `Overlap:` line when this change and another active change both modify, remove or rename the same living requirement, unless both only rename it. The line names the living requirement, the other change and the citing requirement of each change, so the overlap is seen at G2 and G3, before either change is archived.

## Changed

- **Release texts of 0.2.0 corrected:** no heading of `CHANGELOG.md` says "not yet tagged" any more. The 0.2.0 entry now says that in an existing workspace usage reading stays off until the workspace opts in and that the new checks of 0.2.0 apply at once, and it names CHG-013. The install notes of the Copilot package give, beside the typed `/architect:<name>`, the name that the command list of VS Code shows, `architect <name>.prompt`.

## Known limitation

- For a stopped change whose Stop has no recorded time, `sdd estimate` and `sdd gate show` can still print a `Measured` line. Nothing wrong is saved; 0.2.0 shows the same for the active window. The fix comes with a later change.

## Install

**Claude Code** (2.1.295 or later, Node.js 20 or later, Git): unpack `architect-0.2.1.zip`, then in Claude Code:

```text
/plugin marketplace add <unpacked folder>
/plugin install architect@architect-local
```

To update from 0.2.0, add the new folder as the marketplace and update the plugin. In the repository you want to specify, start `claude --agent architect:sdd-conductor` and run `/architect:doctor`.

**VS Code with GitHub Copilot Chat** (tested on VS Code 1.145.2 with Copilot Chat 0.73.0):

```sh
npm install -g architect-sdd@0.2.1
```

Unpack `architect-copilot-0.2.1.zip` into a folder outside your repository, check it with `sha256sum -c zip.sha256` from the folder that holds the zip, then follow `INSTALL.md` in the package (`sdd install copilot --package <folder>`).

## Verified

- `npm run check` in a clean checkout of the release commit: every step passed, 4,384 tests, 0 failures. The `sdd` CLI of each of the four packages refuses an unknown phase value with ERR-CLI-003.
- Claude Code zips: version 0.2.1, CLI equal to the tracked bundle, `claude plugin validate` passed.
- npm: smoke test 14/14 probes on bash and PowerShell; tarball and licence header checks with 0 errors. <integrity of the published `architect-sdd@0.2.1` equal to the checked tarball: filled in after publication>
- Copilot: replay 0 differing for both enforcement mechanisms. <injection rows, VS Code checklist and release check: filled in after C021-T-010 and C021-T-011>
- Tested on Windows 11 x64. macOS and Linux are prepared but untested.
