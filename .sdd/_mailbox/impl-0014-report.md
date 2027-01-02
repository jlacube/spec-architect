---
from: impl
seq: 0014
type: report
re: cnd-0012
ids: [C021-T-011]
written: 2027-01-02 02:10
---
C021-T-011 preparation done; nothing was published, pushed or tagged.

**Section 1, passed.** On main, nothing of mine uncommitted. `git diff --stat 30ee137d HEAD -- src scripts plugins tests
CHANGELOG.md` is empty. The five dist/ files have the recorded sizes and SHA-256 values.

**Section 2, passed; all four exit 0:**
- dry run: `released`;
- `npm run smoke:npm`: PASS 14/14 probes, bash and pwsh;
- tarball check: 63 files, 0 errors; SPDX scan 0 errors;
- integrity: `sha512-a5nDcLo…nElHIw==`, the same as the recorded value.

**Section 6 step 1 (origin/main f0f22341..HEAD 8a5b0d53):** 45 commits, 311 files (284 added, 27 modified). I scanned all
78,776 added lines and every commit message:
- **Secrets:** none. No token, key, password or private-key pattern. The only key-like fields are `api_key_source`
  values that name the source, with no key.
- **Authors:** all 45 commits are by P-01's usual address, the one already on 1,694 published commits. The
  Co-Authored-By lines use noreply@anthropic.com.
- **Other content:** 31 messages carry Claude-Session links; 590 published commits already do. No host name, no IP
  address. The only email in the files is `test@example.invalid`.
- **P-01's name:** "Jerome LACUBE" appears in `approved_by`, the gate logs and the record's sign-off, as on origin.
- **For P-01 to decide:** the Windows user folder appears in temp paths (`C:/Users/<user>/AppData/Local/Temp/sdd-guard-…`)
  in the two replay reports `docs/releases/copilot/0.2.1/replay-sdd-mcp-server.json` (345 lines) and
  `replay-copilot-hooks.json` (253 lines). The 0.2.0 reports on origin already have 322 such lines, so it is not new. It
  is private data, though, and it is P-01's choice. I changed nothing: the reports are release evidence that the release
  check reads.

**Proposed tag commit:** the last commit before the push, as for v0.2.0 (0c9da6e1). That will be the commit holding
release.json and zip.sha256 (section 5). Today HEAD 8a5b0d53 also qualifies. Before P-01 tags, I re-run the src,
scripts and plugins diff against 30ee137d on the chosen commit and name it.

**Next:** section 3 (npm) waits for P-01's go-ahead in my session. Run log: C:\Sandbox\runs\c21t011\section2.log.
-- end --
