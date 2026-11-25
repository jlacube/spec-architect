// The one reader of the demo table of a plan (C007-ADR-001; C007-IF-01 §2 and §3): the rule LINT-DEMO-001, the plan
// checks of the planner runs and the tests read demo rows through it only (C007-CON-06). Pure.
import { parseBlocks } from "../model/blocks.ts";
import { findIds, parseId, type IdType } from "../model/ids.ts";
import { tables, type Table } from "./spec.ts";
import type { SpecDoc } from "./types.ts";

export type Profile = "lite" | "full";

/** The parts of a row, by the name of their column in C007-IF-01 §2.1. */
export const DEMO_PARTS = ["After", "Steps", "Expected result", "Scenarios"] as const;
export const EXCEPTION_PARTS = ["Reason", "Why"] as const;
export type DemoPart = (typeof DEMO_PARTS)[number] | (typeof EXCEPTION_PARTS)[number];

/** The closed list of C007-REQ-109 (C007-IF-01 §3). */
export const LISTED_REASONS = ["foundation", "no-visible-effect", "external-dependency"] as const;
export type ListedReason = (typeof LISTED_REASONS)[number];

export interface DemoRow {
  line: number;
  /** The cells as written, by lower-cased column name. */
  cells: ReadonlyMap<string, string>;
  /** The text of each part; an absent column and a cell of one dash are empty. */
  parts: Readonly<Record<DemoPart, string>>;
  /** The first milestone ID of the `Milestone` cell, or null when the row names none. */
  milestone: string | null;
  /** A row whose `Reason` is not empty states a demo exception, every other row a demo (§2.2). */
  kind: "demo" | "exception";
  /** The listed reason that `Reason` gives, or null. */
  reason: ListedReason | null;
  /** The parts that are not present for the lint (§2.1), in column order. */
  absent: ReadonlySet<DemoPart>;
  /** All four parts of a demo present, or both of a demo exception (§8). */
  complete: boolean;
}

export interface DemoTable {
  headerLine: number;
  /** Lower-cased column names. */
  header: readonly string[];
  rows: DemoRow[];
}

const DASH = /^[-–—]$/;

/** A global DoD item, bounded as the model bounds an ID (§2.4, rule 6; `SCAN` of src/model/ids.ts). */
const GLOBAL_ITEM = /(?<![A-Za-z0-9_§-])DOD-G-\d{2,}(?![A-Za-z0-9_-]|\.\w)/g;

/** The global items of a `Scenarios` cell. */
export const globalItems = (cell: string): string[] => [...cell.matchAll(GLOBAL_ITEM)].map((m) => m[0]);

const cellText = (raw: string | undefined): string => {
  const t = (raw ?? "").trim();
  return DASH.test(t) ? "" : t;
};

const idsOf = (text: string, change: string, types: readonly IdType[]): string[] =>
  findIds(text, change).map((h) => h.id).filter((id) => types.includes(parseId(id)?.type as IdType));

/** A demo table has the four columns of a demo or the two of a demo exception (§2.4, rule 4). */
function isDemoTable(t: Table): boolean {
  const has = (names: readonly string[]): boolean => names.every((n) => t.header.includes(n.toLowerCase()));
  return has(DEMO_PARTS) || has(EXCEPTION_PARTS);
}

/** The listed reason of a `Reason` cell: without its wrappers (C006-REQ-101), in any letter case (§3). */
function listedReason(cell: string): ListedReason | null {
  let v = cell.trim();
  while (v.length >= 2 && "*_`".includes(v[0]!) && v[0] === v[v.length - 1]) v = v.slice(1, -1).trim();
  return LISTED_REASONS.find((r) => r === v.toLowerCase()) ?? null;
}

function row(line: number, cells: ReadonlyMap<string, string>, change: string): DemoRow {
  const parts = Object.fromEntries([...DEMO_PARTS, ...EXCEPTION_PARTS].map((p) => [p, cellText(cells.get(p.toLowerCase()))])) as Record<DemoPart, string>;
  const reason = listedReason(parts.Reason);
  const present: Record<DemoPart, boolean> = {
    After: idsOf(parts.After, change, ["T"]).length > 0,
    Steps: parts.Steps !== "",
    "Expected result": parts["Expected result"] !== "",
    Scenarios: idsOf(parts.Scenarios, change, ["TS", "DOD"]).length > 0 || globalItems(parts.Scenarios).length > 0,
    Reason: reason !== null,
    Why: parts.Why !== "",
  };
  return {
    line,
    cells,
    parts,
    milestone: idsOf(cellText(cells.get("milestone")), change, ["M"])[0] ?? null,
    kind: parts.Reason === "" ? "demo" : "exception",
    reason,
    absent: new Set([...DEMO_PARTS, ...EXCEPTION_PARTS].filter((p) => !present[p])),
    complete: DEMO_PARTS.every((p) => present[p]) || EXCEPTION_PARTS.every((p) => present[p]),
  };
}

const FENCE = /^ {0,3}(`{3,}|~{3,})(.*)$/;

interface Line {
  text: string;
  /** 1-based number in the file. */
  no: number;
}

/**
 * The lines without their HTML comments (§2.4, rule 2; C007-ADR-001 item 2). One forward pass: a fence and a comment do
 * not open inside each other, the one that opens first holds until it ends; a `<!--` that is never closed is text; a
 * line of which a comment leaves nothing but blanks is dropped, the other lines keep their number. Fence lines stay,
 * so that a fence still ends a table.
 */
function withoutComments(lines: readonly Line[]): Line[] {
  const out: Line[] = [];
  let fence: string | null = null;
  let comment = false;
  lines.forEach(({ text, no }, i) => {
    if (fence !== null) {
      const m = FENCE.exec(text);
      if (m?.[1] && m[1][0] === fence[0] && m[1].length >= fence.length && (m[2] ?? "").trim() === "") fence = null;
      out.push({ text, no });
      return;
    }
    const opening = comment ? null : FENCE.exec(text);
    if (opening?.[1]) {
      fence = opening[1];
      out.push({ text, no });
      return;
    }
    let left = "";
    let rest = text;
    let touched = comment;
    for (;;) {
      if (comment) {
        const end = rest.indexOf("-->");
        if (end < 0) break;
        comment = false;
        rest = rest.slice(end + 3);
      }
      const start = rest.indexOf("<!--");
      const after = start < 0 ? "" : rest.slice(start + 4);
      if (start < 0 || !(after.includes("-->") || lines.slice(i + 1).some((l) => l.text.includes("-->")))) {
        left += rest;
        break;
      }
      left += rest.slice(0, start);
      rest = after;
      comment = true;
      touched = true;
    }
    if (touched && left.trim() === "") return;
    if (touched) fence = FENCE.exec(left)?.[1] ?? null;
    out.push({ text: left, no });
  });
  return out;
}

/** The section Strategy of a lite plan: its heading line and its last line, as the upgrade takes it (§2.4, rule 1). */
export function strategySection(doc: SpecDoc): { line: number; end: number } | null {
  const h = doc.blocks.headings.find((x) => x.level === 2 && x.text === "Strategy");
  return h ? { line: h.line, end: doc.blocks.sectionEnd(h.line) } : null;
}

/** The lines that hold the plan's demo table (§2.4, rule 1), without the frontmatter. */
function chosenLines(doc: SpecDoc, profile: Profile): Line[] {
  if (profile === "lite") {
    const s = strategySection(doc);
    return s === null ? [] : doc.lines.slice(s.line, s.end).map((text, i) => ({ text, no: s.line + 1 + i }));
  }
  const all = doc.lines.map((text, i) => ({ text, no: i + 1 }));
  const end = all[0]?.text === "---" ? all.findIndex((l, i) => i > 0 && l.text === "---") : -1;
  return all.slice(end + 1);
}

/** The demo tables of a parsed plan file, in the order of the file. */
export function demoTables(doc: SpecDoc, profile: Profile, change: string): DemoTable[] {
  const lines = withoutComments(chosenLines(doc, profile));
  const texts = lines.map((l) => l.text);
  const no = (line: number): number => lines[line - 1]!.no;
  return tables({ lines: texts, blocks: parseBlocks(texts, 1) }, "")
    .filter(isDemoTable)
    .map((t) => ({ headerLine: no(t.headerLine), header: t.header, rows: t.rows.map((r) => row(no(r.line), r.cells, change)) }));
}

/** The rows of the plan's demo table: those of all its demo tables (§2.4, rule 4). */
export const demoRows = (tables: readonly DemoTable[]): DemoRow[] => tables.flatMap((t) => t.rows);
