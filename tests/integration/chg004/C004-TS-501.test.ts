// C004-TC-146 (C004-TS-501, C004-AC-501.1, C004-REQ-501): the step of each phase skill that dispatches a fix round, an alignment or a
// re-review tells the conductor to write the input pack of the phase first (against the review baseline in a first pass, the last
// approval in a revision) and to name its path in the brief; one test per Examples row (rows from the spec), in the source plugin and
// each generated package. The section "Specialist brief" of phase-ideation and the conductor's brief rule name the pack too (E-167).
import { test } from "node:test";
import assert from "node:assert/strict";
import { conductorTexts, examples, holdsRule, PACK_RULE, PACKAGES, PHASE_SKILLS, reviewStep } from "./conductor-texts.ts";
import { flat } from "./author-texts.ts";

const { header, rows } = examples("CAP-05-conductor", "C004-TS-501");
const col = header.indexOf("dispatch");

for (const pkg of PACKAGES) {
  rows.forEach((row, i) => {
    test(`C004-TS-501 row ${i + 1} — ${pkg}: the pack in the brief of: ${row[col]}`, () => {
      const t = conductorTexts(pkg);
      for (const [skill, phase] of Object.entries(PHASE_SKILLS) as [keyof typeof PHASE_SKILLS, string][]) {
        const rule = PACK_RULE(phase);
        assert.match(rule, new RegExp(`\\ban? ${row[col]}\\b`), `the pinned rule names ${row[col]}`);
        assert.ok(holdsRule(reviewStep(t[skill]), rule), `${skill} lacks: ${rule}`);
      }
    });
  });

  test(`C004-TS-501 — ${pkg}: the brief form and the conductor's brief rule name the input pack`, () => {
    const t = conductorTexts(pkg);
    const brief = t["phase-ideation"].slice(t["phase-ideation"].indexOf("## Specialist brief"));
    assert.match(flat(brief), /packs\/<label>\.md` — the input pack of a fix round, an alignment or a re-review/);
    assert.match(flat(t["sdd-conductor"]), /in a fix, alignment or re-review brief the path of its input pack/);
  });
}
