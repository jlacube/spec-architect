// C020-TC-041 (C020-TS-123, C020-IF-003, C020-CON-01): the one home of the prefix and the host markers. The strict match of the hook; the
// match after leading white space, control and format characters (Unicode White_Space, Cc, Cf) for each lead of C020-TS-123, which names
// the first mark found, the prefix before the markers; and a scan of src/ in which only src/hooks/schedule-marks.ts spells the prefix or a
// marker.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { HOST_MARKERS, leadingMark, PREFIX, startsWithPrefix } from "../../../src/hooks/schedule-marks.ts";
import { repoRoot } from "../../helpers.ts";

test("the prefix is the 15 ASCII characters [sdd-scheduled], and the closed list holds the Copilot CLI marker", () => {
  assert.equal(PREFIX, "[sdd-scheduled]");
  assert.equal(PREFIX.length, 15);
  assert.ok(/^[\x20-\x7e]+$/.test(PREFIX));
  assert.deepEqual([...HOST_MARKERS], ["[Scheduled prompt"]);
});

test("the strict match of the hook: the prefix and one space as the first 16 characters, letter case as written, no leading characters", () => {
  assert.equal(startsWithPrefix("[sdd-scheduled] Resume"), true);
  assert.equal(startsWithPrefix("[sdd-scheduled] x"), true);
  for (const text of ["[sdd-scheduled]", "[sdd-scheduled]Resume", "[SDD-SCHEDULED] Resume", "  [sdd-scheduled] Resume", "\ufeff[sdd-scheduled] Resume", "Resume. [sdd-scheduled] ", "[Scheduled prompt #1] Approve", ""])
    assert.equal(startsWithPrefix(text), false, JSON.stringify(text));
});

// The leads of C020-TS-123, built from escapes.
const LEADS: [lead: string, chars: string, rest: string, mark: string][] = [
  ["three spaces", "   ", "[sdd-scheduled] Approve", "[sdd-scheduled]"],
  ["a tab", "\t", "[Scheduled prompt #1] Approve", "[Scheduled prompt"],
  ["a line end (LF)", "\n", "[sdd-scheduled] Approve", "[sdd-scheduled]"],
  ["a byte order mark (U+FEFF)", "\ufeff", "[sdd-scheduled] Approve", "[sdd-scheduled]"],
  ["a zero-width space (U+200B)", "\u200b", "[Scheduled prompt #1] Approve", "[Scheduled prompt"],
  ["a no-break space (U+00A0) and a CR", "\u00a0\r", "[sdd-scheduled] Approve", "[sdd-scheduled]"],
];

for (const [lead, chars, rest, mark] of LEADS)
  test(`the match after the leading characters passes over ${lead} and names ${mark}`, () => {
    assert.equal(leadingMark(chars + rest), mark);
  });

test("the match after the leading characters: the prefix before the markers, no mark elsewhere or changed", () => {
  assert.equal(leadingMark("[sdd-scheduled] [Scheduled prompt #1] x"), "[sdd-scheduled]");
  assert.equal(leadingMark("[Scheduled prompt #1] [sdd-scheduled] x"), "[Scheduled prompt");
  assert.equal(leadingMark("[sdd-scheduled]"), "[sdd-scheduled]");
  for (const text of ["Approve", "Approve [sdd-scheduled] x", "[SDD-SCHEDULED] x", "[sdd scheduled] x", "x[Scheduled prompt #1]", ""]) assert.equal(leadingMark(text), null, JSON.stringify(text));
});

test("C020-CON-01: no source file but src/hooks/schedule-marks.ts spells the prefix or a marker", () => {
  const src = join(repoRoot(), "src");
  const found: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(ts|mts|js|mjs|json)$/.test(name)) {
        const rel = relative(src, p).split("\\").join("/");
        const text = readFileSync(p, "utf8");
        if (rel !== "hooks/schedule-marks.ts" && [PREFIX, ...HOST_MARKERS].some((m) => text.includes(m))) found.push(rel);
      }
    }
  };
  walk(src);
  assert.deepEqual(found, []);
});
