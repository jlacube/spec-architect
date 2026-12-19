// C004-TC-149 (C004-TS-504, C004-AC-503.1, C004-REQ-503): one `sdd id next` call per type and block. In the source plugin and each
// generated package, the conventions skill and the four author agents hold the pinned rule; every `sdd id next` that an author skill
// names for its own IDs carries `--count`; no author text tells to run `sdd id next` once per ID.
import { test } from "node:test";
import assert from "node:assert/strict";
import { authorTexts, holds, ID_RULE, ID_SKILLS, PACKAGES, RULE_TEXTS, sentencesMatching } from "./author-texts.ts";

/** An instruction to allocate one ID per call. */
const ONCE_PER_ID = /(call|run|once) (per|for each|for every) ID\b|\bone ID per call\b|\bonce per ID\b/i;

for (const pkg of PACKAGES) {
  test(`C004-TS-504 — ${pkg}: the conventions skill and the four author agents hold the rule of one call per type and block`, () => {
    const t = authorTexts(pkg);
    for (const name of RULE_TEXTS) assert.ok(holds(t[name], ID_RULE), `${name} lacks: ${ID_RULE}`);
  });

  test(`C004-TS-504 — ${pkg}: every \`sdd id next\` an author skill names carries --count`, () => {
    const t = authorTexts(pkg);
    for (const name of ID_SKILLS) {
      const calls = [...t[name].replace(/\s+/g, " ").matchAll(/`sdd id next [^`]*`/g)].map((m) => m[0]);
      assert.ok(calls.length > 0, `${name} names no sdd id next call`);
      for (const call of calls) assert.match(call, /--count <n>/, `${name}: ${call}`);
    }
  });

  test(`C004-TS-504 — ${pkg}: no author text tells to run sdd id next once per ID`, () => {
    const t = authorTexts(pkg);
    for (const name of [...RULE_TEXTS, ...ID_SKILLS]) assert.deepEqual(sentencesMatching(t[name], ONCE_PER_ID), [], name);
  });
}
