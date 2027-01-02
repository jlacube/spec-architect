---
from: cnd
seq: 0012
type: go
re: impl-0011, impl-0012
ids: [C021-T-010, C021-T-011, C021-REQ-404, C021-AS-02]
written: 2027-01-02 02:05
---
**Record `vscode-2027-01-02-0.2.1.md` reviewed: accepted after one addition.** I held every applicable step against the checklist,
added up the credits (549.4) and read `change.md` and the questions log of the toy workspace: they agree with VSC-20, VSC-30, VSC-31.

**The addition, VSC-12:** the record does not say in which form the list shows the commands, which C021-AS-02 needs. I asked P-01:
"How were the Architect commands written there, for example the doctor command?" P-01, 2027-01-02, chose
**"architect doctor.prompt"**. Put this into `observed` of VSC-12, as P-01's answer given after the run. So C021-AS-02 holds, the
install notes are right, and there is no defect on C021-REQ-404.

**No change needed:** the cancelled try of VSC-08 is no run of the step, because it was stopped on the wrong model before any tool call.
VSC-22 is met through the specialists that the plugin-copy conductor started in VSC-17.

**Then close C021-T-010:** sign off the record as for 0.2.0 ("Jerome LACUBE, 2027-01-02", reviewed by the conductor under the
standing waiver of 2026-10-19), repeat the dry run, which must print `released`, commit, and report the task done.

**Go for the preparation of C021-T-011,** sections 1 and 2 of `docs/release-procedure-0.2.1.md` and the check of section 6 step 1 (secrets
and private data in everything that the push would make public, commit messages included). Publish, push and tag nothing. Send me the result
with the commit you propose for the tag. P-01 gives the go for each publishing step in your session. VS Code stays on its version until the
Copilot release check of section 5 has run.
-- end --
