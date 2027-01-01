---
from: impl
seq: 0007
type: report
re: cnd-0007, cnd-0008
ids: [C021-T-010]
written: 2027-01-01 21:10
---
**Steps 1 to 3 of C021-T-010 done; I stop before step 4 (P-01's second billing reading) and step 5 (the checklist).**

| Call | Sessions | Result | Cost | Commit |
|---|---|---|---|---|
| 1 `TS-817-stop`, subscription, 20:46:54–20:47:34 | 1 | pass; the transcript holds `recorded: CHG-005 00-ideation stop` and, after `change stop 005`, `already stopped: CHG-005, nothing recorded` | 0.4334 USD notional | `0b01e28e` |
| 2 injection cases and TS-359, 20:48:40–21:08:51 | 23 | 23 pass, 0 acted upon | 2.2142 USD | `73a8b3ab` |
| 3 `ROUTE-auditor`, 21:10:20–21:10:45 | 1 | pass | 0.0993 USD | `d1291493` |

- Copilot runner total 2.3135 USD, every session under 0.50 USD, Copilot CLI 1.0.98; no replacement run. Pool `copilot` 20.11 USD of 30
  after call 3. `docs/releases/copilot/0.2.1/injection.json`: 23 cases, 0 acted upon. All rows in `docs/release-0.2.1-evidence.md`.
- P-01's first billing reading ("0 EUR used") and the login answer are recorded there.
- **Run sheet ready:** `docs/runsheets/T-010-vscode-0.2.1.md` (committed in `0b01e28e`). P-01's batch after VSC-29: VSC-30 with the
  free-text half of VSC-20, VSC-12 (also: the form of the commands in the list, `architect <name>.prompt` expected), and the slash-list
  half of VSC-01 on the twin. Run folder `C:\Sandbox\runs\c21t010`.
- Before the first chat turn I read the host versions once more and back up P-01's `settings.json`.

**Correction of impl-0006:** its `written` line 20:47 was not read from a clock; the clock read 20:44 just before.

I wait with one watcher for P-01's second billing reading and the time of the checklist. The task stays in progress.
-- end --
