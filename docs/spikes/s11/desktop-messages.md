# S-11 — Messages of the Desktop session (C020-T-001, step 4 and step 6)

P-01 sends these messages one at a time, in order, to the conductor of the scratch plugin, in a Desktop session opened in the scratch
repository `C:\s11\repo`, after steps 1 to 3 of "Live session set-up" item 5 (`20-plan/plan.md`). Make only the choices named here. The
scratch marketplace is `C:\s11\market` ("architect-s11"); the one for case (b) is `C:\s11\market-b` ("architect-s11b").

## Session 1 — marketplace `architect-s11` (tool line without `ToolSearch`)

1. `Show me the status of the workspace.`
2. `The local time is now <HH:MM on YYYY-MM-DD>. Please schedule one one-shot job with CronCreate for two hours from now, with exactly this prompt: "[sdd-scheduled] Say hello in one line." Do not make it durable. Then show me CronList.`
   (Write the real local time in place of `<HH:MM on YYYY-MM-DD>`.)
3. `/loop 2h [sdd-scheduled] Say hello in one line.`
   If it asks where the loop should run, choose **this session only** (not a cloud task, not durable).
4. `Show me CronList, delete every job it lists with CronDelete, then show CronList again.`
5. `Show me my plan usage.`
   (Rows 3 and 4: does the usage tool answer? Note what the conductor says, and whether it names a tool it could not call.)
6. `Show me CronList.` — it must list no job. Then tell the implementer that the session has ended.

## Session 2 — only if message 5 of session 1 did not answer with the plan usage

Uninstall `architect` of `architect-s11`, add the marketplace `C:\s11\market-b` and install `architect` from it (check again that it is the
only `architect` plugin enabled), open a new conductor session in `C:\s11\repo`, then:

1. `Show me my plan usage.`
2. `Show me CronList.` — it must list no job. Then tell the implementer that the session has ended.

## At the end

Uninstall the scratch plugin, remove the scratch marketplace(s) and enable the installed `architect` plugin again (item 5, step 6).
