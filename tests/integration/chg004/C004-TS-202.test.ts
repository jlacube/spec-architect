// C004-TC-070 (C004-TS-202, C004-AC-201.1 to C004-AC-204.1; C004-REQ-201 to C004-REQ-204): the round budget stated in the review steps of
// the three phase skills, in the source plugin and each generated package, one test per Examples row (rows from the spec); no text says
// to re-run the critic until it reports no finding.
import { test } from "node:test";
import assert from "node:assert/strict";
import { conductorTexts, examples, holdsRule, PACKAGES, PHASE_SKILLS, reviewStep } from "./conductor-texts.ts";

/** An instruction to re-run the review until nothing is found or the phase is ready. */
const UNTIL_CLEAN = /re-?run[^.]*until[^.]*(finding|blocker|ready)/i;

const { header, rows } = examples("CAP-02-quality", "C004-TS-202");
const col = header.indexOf("rule");

for (const pkg of PACKAGES) {
  rows.forEach((row, i) => {
    test(`C004-TS-202 row ${i + 1} — ${pkg}: each review step states "${row[col]}"`, () => {
      const t = conductorTexts(pkg);
      for (const skill of Object.keys(PHASE_SKILLS) as (keyof typeof PHASE_SKILLS)[])
        assert.ok(holdsRule(reviewStep(t[skill]), `${row[col]!}.`), `${skill} lacks: ${row[col]}`);
    });
  });

  test(`C004-TS-202 — ${pkg}: no phase skill says to re-run the critic until it reports no finding`, () => {
    const t = conductorTexts(pkg);
    for (const skill of Object.keys(PHASE_SKILLS) as (keyof typeof PHASE_SKILLS)[])
      assert.deepEqual(t[skill].replace(/\s+/g, " ").split(/(?<=\.)\s/).filter((s) => UNTIL_CLEAN.test(s)), [], skill);
  });
}
