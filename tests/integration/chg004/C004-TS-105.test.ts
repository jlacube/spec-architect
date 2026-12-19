// C004-TC-006 (C004-TS-105, C004-AC-103.1, C004-REQ-103): the repository's README has a section whose heading holds "usage reading", and
// that section states "session transcripts", ".sdd/usage.jsonl", "local files only", "sends nothing off the machine", "off",
// "Read session usage" and "yes".
import { test } from "node:test";
import assert from "node:assert/strict";
import { flat } from "./author-texts.ts";
import { README, sectionOf } from "./readme.ts";

test("C004-TS-105 — README section on usage reading", () => {
  const section = flat(sectionOf(README(), "usage reading"));
  assert.ok(section, "README.md has no section whose heading holds \"usage reading\"");
  for (const s of ["session transcripts", ".sdd/usage.jsonl", "local files only", "sends nothing off the machine", "off", "Read session usage", "yes"])
    assert.ok(section.includes(s), `the section lacks "${s}"`);
});
