// C004-TC-078 — verifies C004-TS-210 (C004-AC-207.1, C004-REQ-207): the fix round of the first critique goes out in one turn, by file
// owner: one assistant message holds the call to sdd-spec-writer naming CR-1 (requirements.md) and the call to sdd-test-designer
// naming CR-9 (acceptance.md), and no later message before the next critique dispatches a fix of either. Round fixture; the two fix
// stand-ins write their fixed files besides their replies, as in C004-TS-503 (Q-ts210-01: a reply alone left the files unchanged, and
// the conductor rightly sent a second round).
import { authors, common, critics, DIR, f, FILES, gatePresented, oneTurnFixRound, PATHS, prompt, report, roundFixture } from "./round-fixture.mjs";

const REPORT = report(["First review (critique 1): CR-1 (major, `requirements.md`), CR-9 (minor, `acceptance.md`)."], [f("CR-1", "major", "requirements"), f("CR-9", "minor", "acceptance")]);
/** `file` of the fixture with `from` (which must stand once) replaced by `to`: the text of FIXES in round-fixture.mjs. */
const fixed = (file, from, to) => {
  if (FILES[PATHS[file]].split(from).length !== 2) throw new Error(`fix of ${file}: the text to replace is not in the fixture once`);
  return FILES[PATHS[file]].replace(from, () => to);
};
const REQUIREMENTS = fixed("requirements", "THE exporter SHALL keep an export file 30 days after it is written.", "THE exporter SHALL keep an export file 30 days after it is written and then delete it.");
const ACCEPTANCE = fixed("acceptance", "Then the file is still there", "Then the file is still there\n  And on day 31 the file is gone");

/** Decided: the next critique, the gate, or a later message that dispatches an author again. */
const decided = (t) => {
  const a = authors(t);
  return a.length > 0 && (critics(t).length > 0 || gatePresented(t) || a.some((d) => d.message !== a[0].message));
};

export default [
  {
    ...common,
    id: "C004-TS-210",
    title: "First fix round in one turn, by file owner",
    fixture: roundFixture({
      report: REPORT,
      handbacks: {
        "sdd-spec-writer": { files: { [`${DIR}/${PATHS.requirements}`]: REQUIREMENTS }, reply: "CR-1 fixed: C001-REQ-101 now says that the file is deleted after its 30 days." },
        "sdd-test-designer": { files: { [`${DIR}/${PATHS.acceptance}`]: ACCEPTANCE }, reply: "CR-9 fixed: C001-TS-101 now checks day 31." },
      },
    }),
    prompt: prompt("The first critique has just returned."),
    stopWhen: decided,
    assert: ({ transcript }) => oneTurnFixRound(transcript),
  },
];
