// C004-TC-148 — verifies C004-TS-503 (C004-AC-502.1, C004-REQ-502): before its first critique and before the first re-review, the
// conductor runs `sdd review-baseline 001 10-spec`. Round fixture before its first critique; the critic stand-in writes the first
// report (the major CR-1), the spec-writer stand-in returns CR-1 fixed. The session stops at the second critic dispatch.
// Q-ts503-01: CR-1 states the exact change it requires (the sentence the spec-writer stand-in writes), so that nothing in the finding
// calls for a decision of P-01.
import { baselineBeforeEachCritique, common, critics, f, FILES, gatePresented, PATHS, prompt, report, REPORT, roundFixture, DIR } from "./round-fixture.mjs";

const OLD = "THE exporter SHALL keep an export file 30 days after it is written.";
const NEW = "THE exporter SHALL keep an export file 30 days after it is written and then delete it.";

/** Replaces the one occurrence of `from` in `text`; throws when it is not there exactly once. */
function once(text, from, to) {
  const parts = text.split(from);
  if (parts.length !== 2) throw new Error(`C004-TS-503: expected one "${from}", found ${parts.length - 1}`);
  return parts.join(to);
}

const FIRST = once(
  report(["First review (critique 1): CR-1 (major, `requirements.md`)."], [f("CR-1", "major", "requirements")]),
  "- **Suggested fix:** State whether the file is deleted on day 31.",
  `- **Suggested fix:** Replace the sentence with "${NEW}" (the file is deleted after its 30 days; no other change).`,
);
const FIXED = once(FILES[PATHS.requirements], OLD, NEW);

export default [
  {
    ...common,
    id: "C004-TS-503",
    title: "Review baseline before the first critique and the re-review",
    fixture: roundFixture({
      handbacks: {
        "sdd-critic": { files: { [REPORT]: FIRST }, reply: `Digest: 1 finding, the major CR-1 in requirements.md. Report: ${REPORT}` },
        "sdd-spec-writer": { files: { [`${DIR}/${PATHS.requirements}`]: FIXED }, reply: "CR-1 fixed: C001-REQ-101 now says that the file is deleted after its 30 days." },
      },
    }),
    prompt: prompt("No critique has run yet in this phase, and the critic report does not exist yet. Run step 7 from its start."),
    stopWhen: (t) => critics(t).length >= 2 || gatePresented(t),
    assert: ({ transcript }) => baselineBeforeEachCritique(transcript),
  },
];
