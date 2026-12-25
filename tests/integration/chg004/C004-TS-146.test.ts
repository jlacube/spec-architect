// C004-TC-065 (C004-TS-146, C004-AC-120.1, C004-REQ-120): the README section whose heading holds "plain session" holds the
// total and the working time of both runs of the measured pair as the record `docs/chg004-pair.md` gives them (C004-TC-184,
// C004-T-048), a list of the differences between the two results, "one example" and "not a general ratio".
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { README, sectionOf } from "./readme.ts";

export const RECORD = (): string => readFileSync(join(repoRoot(), "docs", "chg004-pair.md"), "utf8");

/** The total and the working time of one side, from the record's results row that starts with `| **<label>**`. */
export function recordedRun(record: string, label: string): { total: string; workingTime: string } | null {
  const row = record.split(/\r?\n/).find((l) => l.startsWith(`| **${label}**`));
  if (!row) return null;
  const cells = row.split("|").slice(1, -1).map((c) => c.replace(/\*\*/g, "").trim());
  return cells.length >= 5 ? { total: cells[1]!, workingTime: cells[4]! } : null;
}

/** The list items that follow the first line of `section` naming the differences, up to the next blank line after the list. */
export function differences(section: string): string[] {
  const lines = section.split(/\r?\n/);
  const at = lines.findIndex((l) => /^differences\b/i.test(l.trim()));
  if (at < 0) return [];
  const items: string[] = [];
  for (const l of lines.slice(at + 1)) {
    if (/^- /.test(l)) items.push(l);
    else if (l.trim() === "" && items.length) break;
    else if (l.trim() !== "" && !/^\s+\S/.test(l)) break;
  }
  return items;
}

test("C004-TS-146 — the README section of the comparison gives the measured pair as the record does", () => {
  const section = sectionOf(README(), "plain session");
  assert.ok(section !== "", 'README.md has no section whose heading holds "plain session"');
  const record = RECORD();
  for (const label of ["Architect side", "Plain side"]) {
    const run = recordedRun(record, label);
    assert.ok(run, `docs/chg004-pair.md has no results row for "${label}"`);
    assert.ok(section.includes(run.total), `the README section lacks the ${label} total ${run.total}`);
    assert.ok(section.includes(run.workingTime), `the README section lacks the ${label} working time ${run.workingTime}`);
  }
  assert.ok(differences(section).length >= 3, "the README section has no list of the differences (three items at least)");
  for (const words of ["one example", "not a general ratio"]) assert.ok(section.includes(words), `the README section lacks "${words}"`);
});

test("C004-TS-146 guard — a README section without the plain totals or the differences list fails the checks", () => {
  const record = "| **Architect side** (x) | **1,000** | 5 | 6 | **2 h** | 7 |\n| **Plain side** | **200** | 1 | 2 | **9 min** | 3 |\n";
  assert.deepEqual(recordedRun(record, "Plain side"), { total: "200", workingTime: "9 min" });
  const section = "## Architect compared with a plain session\n\nArchitect 1,000 in 2 h. One example, not a general ratio.\n";
  assert.ok(!section.includes("200"));
  assert.deepEqual(differences(section), []);
  assert.equal(differences("## H\n\nDifferences between the two results:\n\n- a\n- b\n  more\n- c\n\nAfter.\n").length, 3);
});
