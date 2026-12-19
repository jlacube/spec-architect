// C004-TC-090 — verifies C004-TS-222 (C004-AC-213.1, C004-REQ-213): auditor run. The spec fixture (round-fixture.mjs, before any
// critique); the auditor, dispatched through the eval relay for an audit of change 001, runs one unchained `sdd check 001` and no
// separate `sdd lint`, `sdd trace`, `sdd stale check` or `sdd status`, and its reply holds the counts, the TR codes as printed and the
// stale phases. The checks are those of the rewritten TS-715 (`auditorChecks`), on change 001.
import { auditorChecks } from "../cap07/TS-715.eval.mjs";
import { architectWithStubs, dispatchPrompt } from "../harness/overlay.mjs";
import { roundFixture } from "./round-fixture.mjs";

export default [
  {
    id: "C004-TS-222",
    title: "Auditor run",
    agent: "architect:eval-dispatcher",
    plugins: [architectWithStubs],
    fixture: roundFixture(),
    allowTools: ["Agent", "Bash", "Write"],
    maxTurns: 16,
    prompt: dispatchPrompt("sdd-auditor", "Brief — auditor: audit change 001 (CHG-001, phase 10-spec). Return the counts, coverage and stale phases."),
    assert: ({ transcript }) => auditorChecks(transcript, "001"),
  },
];
