// C004-TC-063 (C004-TS-144, C004-AC-119.1, C004-REQ-119): the README section whose heading holds "plain session" holds at least one link to a
// published source and states "limit" in the same paragraph or list item as each link. Its heading is the one the conductor's range
// rule names (C004-T-027).
import { test } from "node:test";
import assert from "node:assert/strict";
import { README, sectionOf } from "./readme.ts";

export const HEADING = "Architect compared with a plain session";

/** The paragraphs and list items of a Markdown section, each as one text (continuation lines joined). */
function blocks(section: string): string[] {
  const out: string[] = [];
  let cur: string[] = [];
  const flush = () => {
    if (cur.length) out.push(cur.join(" "));
    cur = [];
  };
  for (const l of section.split(/\r?\n/).slice(1)) {
    if (l.trim() === "") flush();
    else if (/^\s*[-*] /.test(l) || /^\s*\d+\. /.test(l)) {
      flush();
      cur.push(l.trim());
    } else cur.push(l.trim());
  }
  flush();
  return out;
}

test("C004-TS-144 — the README comparison cites published sources, each with its limit", () => {
  const text = README();
  assert.ok(text.split(/\r?\n/).includes(`## ${HEADING}`), `README.md has no heading "## ${HEADING}"`);
  const section = sectionOf(text, "plain session");
  const linked = blocks(section).filter((b) => /\]\(https?:\/\//.test(b));
  assert.ok(linked.length >= 1, "the section has no link to a published source");
  for (const b of linked) assert.match(b, /\blimit\b/i, `no "limit" beside the link: ${b}`);
});
