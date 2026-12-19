// C004-TC-006 (C004-TS-105, C004-AC-103.1, C004-REQ-103): the repository's README has a section whose heading holds "usage reading", and
// that section states "session transcripts", ".sdd/usage.jsonl", "local files only", "sends nothing off the machine", "off",
// "Read session usage" and "yes".
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { flat } from "./author-texts.ts";

/** The section of a Markdown text whose heading holds `words`: from that heading to the next heading of the same or a higher level. */
export function sectionOf(text: string, words: string): string {
  const lines = text.split(/\r?\n/);
  const at = lines.findIndex((l) => /^#{1,6} /.test(l) && l.toLowerCase().includes(words));
  if (at < 0) return "";
  const level = /^(#+)/.exec(lines[at]!)![1]!.length;
  const end = lines.findIndex((l, i) => i > at && /^(#+) /.test(l) && /^(#+)/.exec(l)![1]!.length <= level);
  return lines.slice(at, end < 0 ? lines.length : end).join("\n");
}

test("C004-TS-105 — README section on usage reading", () => {
  const section = flat(sectionOf(readFileSync(join(repoRoot(), "README.md"), "utf8"), "usage reading"));
  assert.ok(section, "README.md has no section whose heading holds \"usage reading\"");
  for (const s of ["session transcripts", ".sdd/usage.jsonl", "local files only", "sends nothing off the machine", "off", "Read session usage", "yes"])
    assert.ok(section.includes(s), `the section lacks "${s}"`);
});
