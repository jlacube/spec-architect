// Overlap rule of C021-IF-002 §1 (C021-REQ-106, C021-REQ-201; C021-COMP-004): this change and another active change cite the same
// living requirement. One read-only function for both sides, the archive and the gate. It imports from `src/model/` only, uses neither
// the archive planner nor the lint engine (C021-CON-08), writes no file and words no line: the callers print the records.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { parseBlocks } from "../model/blocks.ts";
import { splitFrontmatter } from "../model/frontmatter.ts";
import { findIds } from "../model/ids.ts";

export type CitationTag = "MODIFIED" | "REMOVED" | "RENAMED";
export type OverlapSide = "archive" | "gate";

/** One overlap: the living requirement, the citing requirement here and the one of the other change, with their tags. */
export interface Overlap {
  living: string;
  requirement: string;
  tag: CitationTag;
  /** The other change, `CHG-<NNN>`. */
  other: string;
  otherRequirement: string;
  otherTag: CitationTag;
}

interface Citation {
  requirement: string;
  tag: CitationTag;
  living: string;
}

const TAGS: readonly CitationTag[] = ["MODIFIED", "REMOVED", "RENAMED"];
const REQ_HEADING = /^(C\d{3}-REQ-\d+)\b/;
const CHANGE_FOLDER = /^\d{3}-/;

/** The `status` of a change folder's `change.md`, or null when it cannot be read. */
function statusOf(changeDir: string): string | null {
  try {
    const fm = splitFrontmatter(readFileSync(join(changeDir, "change.md"), "utf8")).data as Record<string, unknown> | null;
    const s = fm?.["status"];
    return typeof s === "string" ? s : null;
  } catch {
    return null;
  }
}

/** The requirement files in `10-spec/` of a change folder: each capability's `requirements.md` (full) and `spec.md` (lite). */
function requirementFiles(changeDir: string): string[] {
  const spec = join(changeDir, "10-spec");
  const out: string[] = [];
  const caps = join(spec, "20-capabilities");
  if (existsSync(caps))
    for (const n of readdirSync(caps).sort()) {
      const f = join(caps, n, "requirements.md");
      if (existsSync(f)) out.push(f);
    }
  const lite = join(spec, "spec.md");
  if (existsSync(lite)) out.push(lite);
  return out;
}

/**
 * The citations of a change: a requirement whose `Delta` field starts with MODIFIED, REMOVED or RENAMED cites every full requirement ID
 * that the field names. An ID in another field, or in the field of an ADDED requirement, is no citation.
 */
function citations(changeDir: string): Citation[] {
  const out: Citation[] = [];
  for (const file of requirementFiles(changeDir)) {
    let text: string;
    try {
      text = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const lines = text.split(/\r?\n/);
    const b = parseBlocks(lines, 1);
    for (const h of b.headings) {
      const m = REQ_HEADING.exec(h.text);
      if (h.level !== 3 || !m) continue;
      const end = b.sectionEnd(h.line);
      const delta = b.fields.find((f) => f.line > h.line && f.line <= end && f.name === "Delta");
      if (!delta) continue;
      const tag = TAGS.find((t) => delta.value.trimStart().startsWith(t));
      if (!tag) continue;
      for (const hit of findIds(delta.value, null)) if (!hit.short && hit.id.includes("-REQ-")) out.push({ requirement: m[1]!, tag, living: hit.id });
    }
  }
  return out;
}

/** Whether a pair of tags overlaps on the given side (C021-IF-002 §1, table). */
function overlapsOn(side: OverlapSide, here: CitationTag, there: CitationTag): boolean {
  if (side === "archive") return here !== "RENAMED";
  return !(here === "RENAMED" && there === "RENAMED");
}

/** Whether this change takes part on the given side: active, or on the archive side archived with its folder directly under `.sdd/`. */
function ownStatusCounts(changeDir: string, side: OverlapSide): boolean {
  const s = statusOf(changeDir);
  if (s === "active") return true;
  return side === "archive" && s === "archived" && basename(dirname(changeDir)) === ".sdd";
}

const byId = (a: string, b: string) => a.localeCompare(b, "en", { numeric: true });

/**
 * The overlaps of the change in `changeDir` on one side, ordered by living requirement, other change, its citing requirement, then
 * the one here; one per such combination. Other changes are the folders directly under `.sdd/` whose `change.md` has the status
 * `active`, read one at a time; a folder whose status cannot be read is no other change.
 */
export function overlaps(root: string, changeDir: string, side: OverlapSide): Overlap[] {
  if (!ownStatusCounts(changeDir, side)) return [];
  const mine = citations(changeDir);
  if (mine.length === 0) return [];
  const sdd = join(root, ".sdd");
  const own = basename(changeDir);
  const found = new Map<string, Overlap>();
  for (const name of readdirSync(sdd).sort()) {
    if (!CHANGE_FOLDER.test(name) || name === own) continue;
    const dir = join(sdd, name);
    if (statusOf(dir) !== "active") continue;
    const other = `CHG-${name.slice(0, 3)}`;
    for (const t of citations(dir))
      for (const c of mine) {
        if (c.living !== t.living || !overlapsOn(side, c.tag, t.tag)) continue;
        const key = [c.living, other, t.requirement, c.requirement].join("\0");
        if (!found.has(key)) found.set(key, { living: c.living, requirement: c.requirement, tag: c.tag, other, otherRequirement: t.requirement, otherTag: t.tag });
      }
  }
  return [...found.values()].sort(
    (a, b) => byId(a.living, b.living) || byId(a.other, b.other) || byId(a.otherRequirement, b.otherRequirement) || byId(a.requirement, b.requirement),
  );
}
