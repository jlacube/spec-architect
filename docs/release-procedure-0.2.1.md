# Release procedure — Architect 0.2.1

How the spec owner releases Architect 0.2.1: the `architect-sdd` CLI on npm, the Copilot package and the Claude Code plugin.
Adapted from `docs/release-procedure-0.2.0.md` for tasks C021-T-009 to C021-T-011 of
`.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/`, with the checks per package of C021-ADR-002.

This sheet contains no account names, credentials or machine paths. Placeholders are written `<like-this>`.

## Who does what

| Step | Owner |
|---|---|
| Checks and dry runs (sections 1–2) | either |
| The paid checks of C021-T-010: the `TS-817-stop` session, the 24 Copilot runner rows and the VS Code checklist | the implementer, with **the spec owner's** own checklist steps and the two readings of the billing page |
| `npm publish`, the push, the tag and the GitHub release (sections 3 and 6) | **the spec owner only**, from their own accounts |
| Release records, the Copilot release check, task statuses, local commits (sections 4, 5, 7) | the implementer, once the spec owner gives the go-ahead or reports back |

Each publish step needs the spec owner's own go-ahead, recorded with its date in `docs/release-0.2.1-evidence.md`.
No step of this sheet spends money or runs model sessions; the paid checks of C021-T-010 come before it.
Every step can be retried, except one: **an npm version can be published only once.**

## Order

The order matters. Each generated doctor checks the exact CLI version, so a host package that ships before its CLI is on npm shows
an error to every adopter.

1. The release commit (C021-T-007) and the evidence of its Definition of Done (C021-T-008).
2. Packaging once and the free checks (C021-T-009): Claude Code zips, npm smoke test and tarball check, Copilot replay, phase probe.
3. The paid checks (C021-T-010) and a release-check dry run that prints `released`.
4. `architect-sdd@0.2.1` on npm (C021-T-011 step 1).
5. The Copilot release check and `zip.sha256` (C021-T-011 step 2).
6. The push of `main`, the `v0.2.1` tag and the GitHub release with the four assets (C021-T-011 steps 3 to 5).

Keep VS Code, GitHub Copilot Chat and Copilot CLI at the tested versions, updates off, until the release check of section 5 has run:
VS Code 1.145.2, Copilot Chat 0.73.0 (`plugins/architect/targets/copilot.json`), Copilot CLI 1.0.98 for the runner rows. The release
check refuses a drifted version (ERR-REL-006).

## The release commit

The release commit is `30ee137d` (C021-T-007), where `npm run check` passed, in this tree and in a clean checkout (C021-T-008).
Later commits change only `docs/`, `evals/results/`, `bench/results/` and `.sdd/`, so `src/`, `scripts/`, `plugins/`, `tests/` and
`CHANGELOG.md` stay equal to the release commit. The `v0.2.1` tag goes on a commit for which this holds.

## 1. Prepare

Use PowerShell 7 or a POSIX shell, with Node 22 first on PATH, from the repository root `<repo-root>`.

```powershell
git switch main
git status --short
git log -1 --oneline
git diff --stat 30ee137d HEAD -- src scripts plugins tests CHANGELOG.md
```

Expect:
- no change of yours left uncommitted;
- an empty diff. If it is not empty, stop and tell the conductor.

`dist/` must hold the five 0.2.1 files of C021-T-009 step 3: `architect-sdd-0.2.1.tgz`, `architect-copilot-0.2.1.zip`,
`architect-0.2.1.zip`, `architect-0.2.1-plugin.zip` and `architect-opencode-0.2.1.zip` (built, not published). Don't run
`npm run package` again; if a file is missing or its hash differs from `docs/release-0.2.1-evidence.md`, stop.

## 2. Checks (nothing is published)

```powershell
node scripts/release-check.mjs --target copilot --dry-run
npm run smoke:npm
node scripts/check/tarball.mjs dist/architect-sdd-0.2.1.tgz --spdx dist/copilot --spdx dist/opencode
node -e "console.log('sha512-'+require('crypto').createHash('sha512').update(require('fs').readFileSync('dist/architect-sdd-0.2.1.tgz')).digest('base64'))"
```

All four must exit 0. The dry run must print `released`. Compare the integrity value (`sha512-…`) with the value in section
"Packages" of `docs/release-0.2.1-evidence.md`. A different value means the tarball changed, so stop.

**Any other result: stop, publish nothing and tell the conductor.**

## 3. Publish the CLI to npm (spec owner)

```powershell
npm whoami
npm view architect-sdd@0.2.1
npm view architect-sdd dist-tags
```

Check:
- `npm whoami` prints `<your-npm-account>`.
- `npm view architect-sdd@0.2.1` gives **E404**, meaning the version is not on npm yet.
- `npm view architect-sdd dist-tags` shows `latest: 0.2.0`.

```powershell
npm publish ./dist/architect-sdd-0.2.1.tgz
```

- Write the leading `./`. Without it, npm reads `dist/…` as a GitHub repository and fails with `Permission denied (publickey)`.
- Give your two-factor code at npm's prompt, never as `--otp=…` on the command line.
- If the registry stages the version, approve it in the package's **Staged Packages** tab on npmjs.com.

Then check the result:

```powershell
npm view architect-sdd versions
npm view architect-sdd dist-tags
npm view architect-sdd@0.2.1 dist.integrity
```

Expect `0.2.1` in the versions, `latest: 0.2.1`, and the same `sha512-…` integrity as in section 2.

## 4. Record the CLI release (implementer)

The implementer writes `docs/releases/architect-sdd/0.2.1.md` with the version, the integrity, the release commit, the output of
`npm view` and the date, and records the publish step in `docs/release-0.2.1-evidence.md`.

## 5. Release the Copilot package (implementer, on the spec owner's go-ahead)

```powershell
node scripts/release-check.mjs --target copilot
```

- **Exit 0 (`released`):** it writes `docs/releases/copilot/0.2.1/release.json`.
- **Exit 1 (`refused`):** release nothing and tell the conductor.

Read the record:

```powershell
node -e "const r=require('./docs/releases/copilot/0.2.1/release.json');console.log(r.outcome,r.enforcement_mode,JSON.stringify(r.tested_versions),'exception:',JSON.stringify(r.exception),'refusals:',r.refusals.length)"
```

Expect `released sdd-mcp-server`, the tested versions `{"vscode":"1.145.2","copilot-chat":"0.73.0"}`, `exception: null` and
`refusals: 0`.

Write the zip's hash with a Unix line ending, so that `sha256sum -c` works on every system:

```powershell
[IO.File]::WriteAllText("docs\releases\copilot\0.2.1\zip.sha256", "$((Get-FileHash dist\architect-copilot-0.2.1.zip -Algorithm SHA256).Hash.ToLower())  architect-copilot-0.2.1.zip`n")
```

With a POSIX shell: `(cd dist && sha256sum -t architect-copilot-0.2.1.zip) > docs/releases/copilot/0.2.1/zip.sha256`.

Check it: `cd dist; sha256sum -c ../docs/releases/copilot/0.2.1/zip.sha256; cd ..` prints `OK`. Commit the record and the hash line.

The marketplace entry needs no edit: `.claude-plugin/marketplace.json` has no version field and resolves to
`plugins/architect/.claude-plugin/plugin.json`, which carries `0.2.1`.

## 6. Push, tag and GitHub release (spec owner)

1. Before the push, the implementer checks everything that `origin/main..HEAD` would make public, files and commit messages, for
   secrets, credentials and private data, and reports the result.
2. Push `main` only:

```powershell
git push origin main
```

3. Create the annotated tag on the commit the implementer proposes, whose `src/`, `scripts/` and `plugins/` equal the release commit
   (section 1 shows the check), and push only this tag, never `--tags` or `--mirror`:

```powershell
git tag -a v0.2.1 -m "Architect 0.2.1" <commit>
git push origin v0.2.1
git ls-remote --tags origin v0.2.1
```

4. Prepare the GitHub release from the tag, titled "Architect 0.2.1", with the text of `docs/releases/github-release-notes-0.2.1.md`,
   attaching exactly these four files:

   | Asset | From |
   |---|---|
   | `architect-0.2.1.zip` | `dist/` |
   | `architect-0.2.1-plugin.zip` | `dist/` |
   | `architect-copilot-0.2.1.zip` | `dist/` |
   | `zip.sha256` | `docs/releases/copilot/0.2.1/` |

   **Before you publish, compare the asset list of the draft with this table: four assets, these four names, and no npm tarball.**
   The first GitHub release of 0.2.0 lacked the plugin zip and held the npm tarball by mistake.
5. Publish the release.
6. Update your installed Architect plugin to 0.2.1: unpack `dist/architect-0.2.1.zip`, the marketplace folder with
   `.claude-plugin/marketplace.json` at its root, add that folder as the local marketplace and update the plugin, then start a new
   conductor session. `dist/architect-0.2.1-plugin.zip` holds the plugin alone, for upload UIs; it has no `marketplace.json`.

## 7. After the release (implementer)

Once the spec owner says go, the implementer:
1. records the tag, the GitHub release and its asset digests in `docs/release-0.2.1-evidence.md`; each asset digest must equal the
   SHA-256 of the checked file in `dist/`;
2. asks the conductor for the reviewer of C021-TS-408, who checks the published release: asset list, each package downloaded into a
   new empty folder, the hash of the Copilot zip, the versions, and the phase probe with the CLI of each of the four packages;
3. quotes each go-ahead of the spec owner with its date and reports C021-T-011 done; the archive of CHG-021 is C021-T-012.

## Rollback

| Problem | Action | Owner |
|---|---|---|
| The published CLI is defective (after section 3) | npm versions cannot be replaced. Run `npm deprecate architect-sdd@0.2.1 "<reason>"`, move `latest` back with `npm dist-tag add architect-sdd@0.2.0 latest`, and ship the fix as 0.2.2 in a new change. | spec owner |
| The Copilot package misbehaves (after section 6) | Stop sharing the 0.2.1 zip and name the version, the reason and its replacement in the README. | spec owner |
| The Claude Code plugin misbehaves (after section 6) | Reinstall the previous plugin version from the local marketplace; the pushed tag stays and the fix ships as 0.2.2. | spec owner |
| A wrong asset on the GitHub release (after section 6) | Edit the release: remove the wrong file and attach the checked one from `dist/`; the implementer records the change. | spec owner |
| A defect found before section 3 whose fix changes `src/`, `scripts/` or `plugins/` | Record the defect, reopen the owning task and the release commit task, fix and commit; redo the release commit, the package step and the checks of C021-T-009 and C021-T-010 that the fix touches. After section 3 a fix ships as 0.2.2. | conductor, decision by the spec owner |

## Never

- Publish an npm version twice, or publish before section 2 passes.
- Push all tags, a backup branch or anything other than `main` and `v0.2.1`.
- Attach the npm tarball to the GitHub release.
- Put credentials, tokens or two-factor codes in a command line, a file or a chat message.
