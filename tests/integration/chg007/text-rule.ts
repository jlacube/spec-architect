// The comparison rules of the skill-text, template and rubric tests of CHG-007 (C007-ADR-003; heads of the acceptance files
// of C007-CAP-01 and C007-CAP-02): sections, blocks, "states" and "literal", and the literal texts of C007-IF-01.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseBlocks } from "../../../src/model/blocks.ts";
import { splitFrontmatter, toLines } from "../../../src/model/frontmatter.ts";
import { repoRoot } from "../../helpers.ts";
import { specFile } from "../../helpers/spec-file.ts";

/** A file of the source plugin, by its path relative to `plugins/architect/`. */
export const pluginText = (rel: string): string => readFileSync(join(repoRoot(), "plugins", "architect", ...rel.split("/")), "utf8");

/** The body of a file: its lines without the frontmatter. */
export function body(text: string): string {
  const lines = toLines(text);
  if (splitFrontmatter(text).data === null || lines[0] !== "---") return lines.join("\n");
  return lines.slice(lines.indexOf("---", 1) + 1).join("\n");
}

/** The lines from the one heading that holds `name` to the next heading of the same or a higher level. */
export function section(text: string, name: string): string {
  const lines = toLines(text);
  const b = parseBlocks(lines, 1);
  const hits = b.headings.filter((h) => h.text.includes(name));
  if (hits.length !== 1) throw new Error(`${hits.length} headings hold ${JSON.stringify(name)}`);
  return lines.slice(hits[0]!.line - 1, b.sectionEnd(hits[0]!.line)).join("\n");
}

const LIST_ITEM = /^\s*(?:[-*+]|\d+[.)])\s+/;

/**
 * The blocks of a text, each with its lines joined by one space: a list item with its continuation lines and without its
 * nested items, a paragraph, a table row, a line of a fenced code block, an HTML comment. A heading line is no block.
 */
export function blocks(text: string): string[] {
  const lines = toLines(text);
  const parsed = parseBlocks(lines, 1);
  const headings = new Set(parsed.headings.map((h) => h.line));
  const markers = new Set(parsed.fences.flatMap((f) => [f.start, f.end]));
  const out: string[] = [];
  let open: string[] = [];
  let comment: string[] | null = null;
  const close = (): void => {
    if (open.length > 0) out.push(open.join(" "));
    open = [];
  };
  lines.forEach((raw, i) => {
    const no = i + 1;
    if (comment === null && parsed.inFence(no)) {
      close();
      if (!markers.has(no)) out.push(raw.trim());
      return;
    }
    let rest = raw;
    let left = "";
    let touched = comment !== null;
    for (;;) {
      if (comment !== null) {
        const end = rest.indexOf("-->");
        comment.push((end < 0 ? rest : rest.slice(0, end + 3)).trim());
        if (end < 0) break;
        out.push(comment.join(" "));
        comment = null;
        rest = rest.slice(end + 3);
      }
      const start = rest.indexOf("<!--");
      if (start < 0) {
        left += rest;
        break;
      }
      left += rest.slice(0, start);
      rest = rest.slice(start);
      comment = [];
      touched = true;
    }
    if (left.trim() === "") {
      if (!touched) close();
      return;
    }
    if (headings.has(no)) return close();
    if (left.trimStart().startsWith("|")) {
      close();
      out.push(left.trim());
      return;
    }
    if (LIST_ITEM.test(left)) close();
    open.push(left.trim());
  });
  close();
  return out;
}

const plain = (s: string): string => s.replace(/[`*]/g, "");

/** A text states a rule when one block holds every quoted string of it, in any order and letter case. */
export const states = (text: string, words: readonly string[]): boolean =>
  blocks(text).some((b) => words.every((w) => plain(b).toLowerCase().includes(plain(w).toLowerCase())));

/** A literal text stands in one block as it is given, letter case included. */
export const literal = (text: string, expected: string): boolean => blocks(text).some((b) => plain(b).includes(plain(expected)));

/**
 * The items of the rubric section: an item starts at `P` and a number that stands as a word, the text up to the next number
 * belongs to it; its lines are joined with one space (head of the acceptance file of C007-CAP-02).
 */
export function rubricItems(text: string): string[] {
  const joined = toLines(text).map((l) => l.trim()).join(" ");
  const starts = [...joined.matchAll(/(?<![\w-])P\d+(?![\w-])/g)].map((m) => m.index);
  return starts.map((s, i) => joined.slice(s, starts[i + 1]).trim());
}

/** The items that hold every one of `words`, wrappers dropped, without regard to case. */
export const itemsWith = (items: readonly string[], words: readonly string[]): string[] =>
  items.filter((item) => words.every((w) => plain(item).toLowerCase().includes(plain(w).toLowerCase())));

/** The quoted strings of a sentence of the spec, as `"before" and "covered tasks"` gives them. */
export const quoted = (sentence: string): string[] => [...sentence.matchAll(/"([^"]+)"/g)].map((m) => m[1]!);

/** The text of the fences in section `§<n>` of C007-IF-01 (`50-interfaces/plan-demos.md`). */
export function contractFences(name: string): string[] {
  const text = section(readFileSync(specFile("007", "10-spec/50-interfaces/plan-demos.md"), "utf8"), `${name} `);
  const lines = toLines(text);
  return parseBlocks(lines, 1).fences.map((f) => lines.slice(f.start, f.end - 1).join("\n"));
}

/** A literal text of C007-IF-01 §10: the guidance comment, the header line and the separator line of a template. */
export function templateTable(which: "full" | "lite"): { comment: string; header: string; separator: string } {
  const lines = contractFences("§10")[which === "full" ? 0 : 1]!.split("\n");
  const at = lines.findIndex((l) => l.startsWith("|"));
  return { comment: lines.find((l) => l.startsWith("<!--"))!, header: lines[at]!, separator: lines[at + 1]! };
}
