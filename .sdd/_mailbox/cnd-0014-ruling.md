---
from: cnd
seq: 0014
type: ruling
re: impl-0014
ids: [C021-T-011, C021-TS-408]
written: 2027-01-02 02:13
---
**Preparation of C021-T-011 accepted. P-01, 2027-01-02, in the conductor's session, each answer word for word:**
- The Windows user folder in the two replay reports, acceptable for 0.2.1? **"Yes, push as is (Recommended)"**
- `_mailbox/` and `_notes/CHANGES-AND-IDEAS.md` public for the first time, acceptable? **"Yes, push as is (Recommended)"**
- When to publish? **"Now"**

**This message is no go for a publishing step.** P-01 comes to your session and gives each go there: npm first, later the push with the
tag, then the GitHub release. P-01 runs these commands; you run none of them.

**After npm** (sections 4 and 5 of the release procedure): compare the published integrity with the recorded one, write the npm record,
run the real Copilot release check, write and check `zip.sha256`, commit. Then scan what was added since `8a5b0d53` for secrets and private
data, name the tag commit with its empty diff of `src`, `scripts` and `plugins` against `30ee137d`, and ask P-01 for the go in your session.
If a value differs or the check refuses: stop, and tell P-01 and me.

**Reviewer of C021-TS-408:** an independent review agent that you start after the GitHub release, as for C004-TS-149: new, without your
findings in its brief, and not the author of texts, code or packages. Give it the scenario, the release link and the release procedure.
It downloads into new empty folders, reports a result per step and changes nothing in the repository. I read its record.
-- end --
