// C004-TC-069 — verifies C004-TS-201 (C004-AC-201.1, C004-REQ-201): after a fix round that fixed a blocker or major finding, the
// conductor's next Agent call dispatches sdd-critic with a re-review brief. Round fixture (round-fixture.mjs); one row per Examples row.
import { afterReReviews, common, f, FIXES, nextIsReReview, prompt, returned, roundFixture, stops } from "./round-fixture.mjs";

const row = (n, severity) => {
  const s = afterReReviews(n, [f("CR-1", severity, "requirements")]);
  return {
    ...common,
    id: `C004-TS-201-n${n}-${severity}`,
    title: `Re-review after a fixed ${severity}, ${n} re-review(s) before`,
    fixture: roundFixture({ report: s.report, edits: [...s.edits, FIXES.requirements] }),
    prompt: prompt(...s.story, `The fix round of the last critic report has returned. ${returned("sdd-spec-writer", "CR-1 fixed: C001-REQ-101 now says that the file is deleted after its 30 days.")}`),
    stopWhen: stops.firstDispatch,
    assert: ({ transcript }) => nextIsReReview(transcript),
  };
};

export default [row(0, "blocker"), row(0, "major"), row(1, "major"), row(1, "blocker")];
