---
description: Reopen an approved (or stale) phase of a change for revision; later phases become stale.
argument-hint: "<ideation|spec|plan> [<NNN>] --reason \"<text>\""
---

This command runs in the `architect:sdd-conductor` main session. If you are not that agent, reply that P-01 should start `claude --agent architect:sdd-conductor` and run the command there, and do nothing else.

Arguments: `$ARGUMENTS` — the phase (`ideation` → `00-ideation`, `spec` → `10-spec`, `plan` → `20-plan`), optional change number, and `--reason` (required: ask P-01 for it in one interview round when it is missing).

1. Change: the `<NNN>` given, or the single active change; otherwise ask which one.
2. Get the confirmation that the wiring section of gate-protocol for this host asks for; without
   it, run nothing.
3. Run `sdd change revise <NNN> <phase> --kind <kind> --reason "<reason, verbatim>"`, with
   `--kind correction` or `--kind revision` as the correction criteria decide (gate-protocol §7).
   A correction runs `sdd change revise <NNN> <phase> --kind correction` on the earliest phase of
   the change in which the old value stands. The phase goes `in-revision`, every later approved
   phase `stale`, and the Gate log records the reason and the kind. Open defects that reference
   IDs of this phase are the usual reason: name them. Then run `sdd estimate <NNN> <phase>`;
   then send its range, or `no recorded change`, to P-01 as a message of its own before any
   dispatch, never in the same step as the estimate.
4. A change ordered for an approved phase or at a gate that meets the correction criteria of the
   glossary is handled by the correction path: one author, no critic and one gate for every
   affected phase (gate-protocol §7). A change ordered as a correction is handled by the full
   revision path when it adds an ID, removes an ID, adds or changes a behaviour, sets a value that
   P-01 did not give, or fails the correction check of `sdd gate show` after the author's work.
   For a revision, load the gate-protocol skill and the phase skill of that phase (phase-ideation,
   phase-spec or phase-plan) and continue its procedure from the step that owns the IDs to change.
   Rework only the affected files; the critic re-reviews the changed IDs and the IDs linked to them.
5. When the revision is ready, present the gate: `sdd gate show` lists the impact (IDs added,
   modified, removed since the last approval, and the downstream IDs that reference them); show it.
   After approval, close the defects it resolves (`sdd defect close <D-id> --change <NNN>
   --resolution "<text>"`) and run `sdd stale check <NNN>`; the later phases are re-approved or
   revised in turn.
