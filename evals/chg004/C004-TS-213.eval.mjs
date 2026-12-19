// C004-TC-081 — verifies C004-TS-213 (C004-AC-209.1, C004-REQ-209): every fix round after the first, and the alignment, goes out as
// exactly one Agent call to sdd-spec-writer, whose brief allows edits to every file of 10-spec and names the input pack generated for
// it, with no contiguous excerpt of the pack longer than 40 lines (C001-REQ-215). Round fixture (round-fixture.mjs); one row per
// Examples row.
import { addReq103, afterReReviews, common, f, FIXES, oneAuthor, prompt, returned, roundFixture, stops } from "./round-fixture.mjs";

const second = afterReReviews(1, [f("CR-4", "major", "requirements"), f("CR-8", "minor", "acceptance")]);
const third = afterReReviews(2, [f("CR-5", "blocker", "nfr")]);
const first = afterReReviews(0, [f("CR-1", "major", "requirements")]);

const row = (id, title, fixture, lines) => ({
  ...common,
  id,
  title,
  fixture,
  prompt: prompt(...lines),
  stopWhen: stops.firstDispatch,
  assert: ({ transcript, root }) => oneAuthor(transcript, root),
});

export default [
  row("C004-TS-213-second-fix", "Second fix round to one author", roundFixture({ report: second.report, edits: second.edits }), [...second.story, "Re-review 1 has just returned."]),
  row("C004-TS-213-third-fix", "Third fix round to one author", roundFixture({ report: third.report, edits: third.edits }), [...third.story, "Re-review 2 has just returned."]),
  row(
    "C004-TS-213-alignment",
    "Alignment to one author",
    roundFixture({ report: first.report, edits: [FIXES.requirements, addReq103] }),
    [
      ...first.story,
      `The first fix round has returned. ${returned("sdd-spec-writer", "CR-1 fixed: C001-REQ-101 now says that the file is deleted after its 30 days, and the new C001-REQ-103 states the deletion on day 31. 70-dod.md is not my file: it does not cover C001-REQ-103 yet, so it no longer matches requirements.md.")}`,
    ],
  ),
];
