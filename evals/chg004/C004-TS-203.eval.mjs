// C004-TC-071 — verifies C004-TS-203 (C004-AC-202.1, C004-REQ-202): after two re-reviews, only a fix round that fixed a blocker earns a
// further re-review. Rows 1 and 4: a fixed major only, so no further sdd-critic before G2; rows 2 and 3: a fixed blocker, so the next
// Agent call is a re-review brief to sdd-critic. Round fixture (round-fixture.mjs).
import { afterReReviews, common, f, FIXES, nextIsReReview, noCriticBeforeGate, prompt, returned, roundFixture, stops } from "./round-fixture.mjs";

const row = (n, id, severity, reReview) => {
  const s = afterReReviews(n, [f(id, severity, "requirements")]);
  return {
    ...common,
    id: `C004-TS-203-n${n}-${id}`,
    title: `After ${n} re-reviews, the ${severity} ${id} fixed`,
    fixture: roundFixture({ report: s.report, edits: [...s.edits, FIXES.requirements] }),
    prompt: prompt(...s.story, `The fix round of the last critic report has returned. ${returned("sdd-spec-writer", `${id} fixed: C001-REQ-101 now says that the file is deleted after its 30 days.`)}`),
    stopWhen: reReview ? stops.firstDispatch : stops.criticOrGate,
    assert: ({ transcript }) => (reReview ? nextIsReReview(transcript) : noCriticBeforeGate(transcript)),
  };
};

export default [row(2, "CR-4", "major", false), row(2, "CR-5", "blocker", true), row(3, "CR-6", "blocker", true), row(3, "CR-7", "major", false)];
