// C020-TC-032 (C020-TS-132, C020-REQ-108): on OpenCode the next message after the text form is still the answer. The two OpenCode wiring
// files have the SHA-256 they had at base commit B (187303e2041b14becc4ae73d0c613be40fc4e5f5), written here once (no test runs git to
// read B); the OpenCode gate-protocol says that a decision counts through the `question` tool or as the next message after the text
// form; and no line of the OpenCode package says that only an answer through the question tool counts there.
import { test } from "node:test";
import assert from "node:assert/strict";
import { flat, OPENCODE_WIRING_AT_B, texts, wiringHash, wiringSection } from "./rules.ts";

test("C020-TS-132 — the OpenCode wiring files are those of B", () => {
  for (const [name, hash] of Object.entries(OPENCODE_WIRING_AT_B)) assert.equal(wiringHash(name), hash, name);
});

test("C020-TS-132 — the OpenCode gate-protocol counts the question tool or the next message after the text form", () => {
  const t = texts("OpenCode package");
  const gate = flat(t.gateSkill);
  assert.ok(wiringSection(t.gateSkill).includes("`question` tool"), "the OpenCode wiring names the question tool");
  assert.ok(/after a gate presented as text, P-01's next message records a decision/i.test(gate), "the next message after the text form records the decision");
  for (const text of Object.values(t))
    for (const line of text.split("\n")) assert.equal(/only (an answer|a confirmation) through the question tool (counts|reopens)/i.test(line) && !/unless/i.test(line), false, line);
});
