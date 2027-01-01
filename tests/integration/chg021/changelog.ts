// Readers of `CHANGELOG.md` for the text tests of C021-CAP-04: the entry of a version runs from its level-2 heading to the next one; line
// breaks read as spaces.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";

// entryOf() and partsOf() as `../chg004/C004-TS-148.test.ts` exports them; not imported from there, since importing a test file would
// register its guard test in every file that reads the changelog.

/** The entry of `version`: from its `## <version>` heading to the next level-2 heading. */
export function entryOf(changelog: string, version: string): string {
  const lines = changelog.split(/\r?\n/);
  const at = lines.findIndex((l) => l === `## ${version}` || l.startsWith(`## ${version} `));
  if (at < 0) return "";
  const end = lines.findIndex((l, i) => i > at && /^## /.test(l));
  return lines.slice(at, end < 0 ? lines.length : end).join("\n");
}

/** The level-3 headings of an entry, its parts. */
export const partsOf = (entry: string): string[] => entry.split(/\r?\n/).filter((l) => /^### /.test(l));

export const changelog = (): string => readFileSync(join(repoRoot(), "CHANGELOG.md"), "utf8");

/** Whitespace, line breaks included, read as one space. */
export const flat = (s: string): string => s.replace(/\s+/g, " ").trim();

/** The text of an entry between its heading and its first level-3 part. */
export function introOf(entry: string): string {
  const lines = entry.split(/\r?\n/);
  const end = lines.findIndex((l, i) => i > 0 && /^### /.test(l));
  return lines.slice(1, end < 0 ? lines.length : end).join("\n");
}

/** The list items of an entry: a line `- …` with its indented continuation lines, nested items as items of their own. */
export function listItems(entry: string): string[] {
  const items: string[] = [];
  let open = false;
  for (const line of entry.split(/\r?\n/)) {
    if (/^\s*- /.test(line)) {
      items.push(line.replace(/^\s*- /, ""));
      open = true;
    } else if (open && /^\s+\S/.test(line)) items[items.length - 1] += " " + line.trim();
    else open = false;
  }
  return items.map(flat);
}
