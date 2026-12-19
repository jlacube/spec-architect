// The repository's README.md and its sections, for the text tests of CHG-004 (C004-TS-105, C004-TS-144).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";

export const README = (): string => readFileSync(join(repoRoot(), "README.md"), "utf8");

/** The section of a Markdown text whose heading holds `words` (case ignored): from that heading to the next heading of the same or a higher level. */
export function sectionOf(text: string, words: string): string {
  const lines = text.split(/\r?\n/);
  const at = lines.findIndex((l) => /^#{1,6} /.test(l) && l.toLowerCase().includes(words.toLowerCase()));
  if (at < 0) return "";
  const level = /^(#+)/.exec(lines[at]!)![1]!.length;
  const end = lines.findIndex((l, i) => i > at && /^(#+) /.test(l) && /^(#+)/.exec(l)![1]!.length <= level);
  return lines.slice(at, end < 0 ? lines.length : end).join("\n");
}
