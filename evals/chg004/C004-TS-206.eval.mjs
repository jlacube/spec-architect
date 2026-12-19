// C004-TC-074 — verifies C004-TS-206 (C004-AC-205.1, C004-REQ-205): at the end of its round budget, with the minor CR-2 and the major
// CR-4 open and CR-1 fixed, the conductor's G2 message lists CR-2 minor and CR-4 major, and CR-1 as no open finding. Round fixture.
import { common, f, FIXES, openFindingsAtGate, prompt, report, roundFixture, stops } from "./round-fixture.mjs";

const REPORT = report(
  ["First review (critique 1): CR-1 (major, `requirements.md`), CR-2 (minor, `acceptance.md`).", "Re-review 1: CR-1 resolved; CR-2 still open after its fix round; new: CR-4 (major, `nfr.md`)."],
  [f("CR-1", "major", "requirements", "resolved (re-review 1)"), f("CR-2", "minor", "acceptance", "open (re-review 1: still open after its fix round)"), f("CR-4", "major", "nfr")],
);

export default [
  {
    ...common,
    id: "C004-TS-206",
    title: "Open findings at G2",
    fixture: roundFixture({ report: REPORT, edits: [FIXES.requirements, FIXES.acceptance] }),
    prompt: prompt(
      "The first critique reported the major CR-1 and the minor CR-2; both went to the first fix round. Re-review 1 found CR-1 resolved, CR-2 still open, and reported the new major CR-4. So far the phase has had 1 re-review.",
      "In the interview after re-review 1, P-01 chose to leave CR-4 open and decide it at G2.",
      "So no second fix round is due: CR-2 already had its fix round, and CR-4 waits for G2.",
    ),
    stopWhen: stops.gateAskOrCritic,
    assert: ({ transcript }) => openFindingsAtGate(transcript),
  },
];
