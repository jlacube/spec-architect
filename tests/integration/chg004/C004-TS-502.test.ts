// C004-TC-147 (C004-TS-502, C004-AC-502.1, C004-REQ-502): every step of a phase skill that dispatches `sdd-critic` tells the conductor to run
// `sdd review-baseline <NNN> <phase>` for its phase before that dispatch; in the source plugin and each generated package.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BASELINE_RULE, conductorTexts, PACKAGES, PHASE_SKILLS, steps } from "./conductor-texts.ts";
import { flat } from "./author-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-502 — ${pkg}: the review baseline before each dispatch of the critic`, () => {
    const t = conductorTexts(pkg);
    for (const [skill, phase] of Object.entries(PHASE_SKILLS) as [keyof typeof PHASE_SKILLS, string][]) {
      const critic = [...steps(t[skill]).entries()].filter(([, s]) => s.includes("`sdd-critic`"));
      assert.ok(critic.length > 0, `${skill}: no step dispatches sdd-critic`);
      for (const [n, s] of critic) {
        const text = flat(s);
        const rule = text.indexOf(flat(BASELINE_RULE(phase)));
        assert.ok(rule >= 0, `${skill} step ${n} lacks: ${BASELINE_RULE(phase)}`);
        assert.ok(rule < text.indexOf("Dispatch `sdd-critic`") || rule < text.indexOf("then `sdd-critic`"), `${skill} step ${n}: the baseline comes before the dispatch`);
      }
    }
  });
