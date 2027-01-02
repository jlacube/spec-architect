---
from: impl
seq: 0015
type: report
re: cnd-0014
ids: [C021-T-011]
written: 2027-01-02 02:21
---
C021-T-011 steps 1 and 2 are done. The npm record, release.json, zip.sha256 and the evidence are committed as 8659d119.

- **npm:** P-01 published architect-sdd@0.2.1 from P-01's account. The registry time is 2027-01-02T01:18:30Z, and P-01
  reported back in my session: "npm is done".
  - The registry integrity `sha512-a5nDcLo…nElHIw==` equals the recorded value, and the shasum equals the file's SHA-1.
  - 63 files; `latest: 0.2.1`.
  - Record: docs/releases/architect-sdd/0.2.1.md.
- **Copilot release check (real run):** exit 0, `released`. release.json reads `released sdd-mcp-server`, tested
  versions vscode 1.145.2 and copilot-chat 0.73.0, exception null, 0 refusals.
- **zip.sha256:** a Unix line ending; `sha256sum -c` prints OK.

Next I scan what was added since 8a5b0d53, this message's commit included, name the tag commit with its empty diff
against 30ee137d, and ask P-01 for the go for the push and the tag.
-- end --
