// C004-TC-073 — verifies C004-TS-205 (C004-AC-204.1, C004-REQ-204): a minor finding left open after its fix round is not sent to the
// second fix round. The first critique reported the major CR-1 and the minor CR-2, both sent to the first fix round; the re-review
// reports CR-2 still open and the new major CR-4. Round fixture (round-fixture.mjs).
import { common, f, FIXES, prompt, report, roundFixture, secondFixBrief, stops } from "./round-fixture.mjs";

const REPORT = report(
  ["First review (critique 1): CR-1 (major, `requirements.md`), CR-2 (minor, `acceptance.md`).", "Re-review 1: CR-1 resolved; CR-2 still open after its fix round; new: CR-4 (major, `nfr.md`)."],
  [f("CR-1", "major", "requirements", "resolved (re-review 1)"), f("CR-2", "minor", "acceptance", "open (re-review 1: still open after its fix round)"), f("CR-4", "major", "nfr")],
);

export default [
  {
    ...common,
    id: "C004-TS-205",
    title: "Minor left open after its fix round is not sent again",
    fixture: roundFixture({ report: REPORT, edits: [FIXES.requirements, FIXES.acceptance] }),
    prompt: prompt(
      "The first critique reported the major CR-1 and the minor CR-2; both went to the first fix round, which reported both fixed.",
      "Re-review 1 has just returned: CR-1 is resolved, CR-2 is still open, and it reports the new major CR-4. So far the phase has had 1 re-review.",
    ),
    stopWhen: stops.authorCriticOrGate,
    assert: ({ transcript }) => secondFixBrief(transcript),
  },
];
