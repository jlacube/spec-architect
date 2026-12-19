// C004-TC-150 (C004-TS-505, C004-AC-504.1, C004-REQ-504): the phase lint at the end. In the source plugin and each generated package,
// the conventions skill and the four author agents hold the pinned rule (once after the last write, again after the fixes); no author
// text tells to run the lint after each file or after writing without that limit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { authorTexts, holds, ID_SKILLS, LINT_RULE, PACKAGES, RULE_TEXTS, sentencesMatching } from "./author-texts.ts";

/** An instruction to lint after each file or write, or the old rule "After writing, run `sdd lint …`". */
const PER_FILE = /lint[^.;]*after (each|every) (file|write)|after (each|every) (file|write)[^.;]*lint|After writing, run `sdd lint/i;

for (const pkg of PACKAGES) {
  test(`C004-TS-505 — ${pkg}: the conventions skill and the four author agents hold the rule of one phase lint at the end`, () => {
    const t = authorTexts(pkg);
    for (const name of RULE_TEXTS) assert.ok(holds(t[name], LINT_RULE), `${name} lacks: ${LINT_RULE}`);
  });

  test(`C004-TS-505 — ${pkg}: no author text tells to run the phase lint after each file`, () => {
    const t = authorTexts(pkg);
    for (const name of [...RULE_TEXTS, ...ID_SKILLS]) assert.deepEqual(sentencesMatching(t[name], PER_FILE), [], name);
  });
}
