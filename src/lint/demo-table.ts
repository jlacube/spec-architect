// The one reader of the demo table of a plan (C007-ADR-001; C007-IF-01 §2 and §3): the rule LINT-DEMO-001, the plan
// checks of the planner runs and the tests read demo rows through it only (C007-CON-06). Pure.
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
  rows: DemoRow[];
}

const DASH = /^[-–—]$/;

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

function listedReason(cell: string): ListedReason | null {
  return LISTED_REASONS.find((r) => r === cell) ?? null;
}

function row(line: number, cells: ReadonlyMap<string, string>, change: string): DemoRow {
  const parts = Object.fromEntries([...DEMO_PARTS, ...EXCEPTION_PARTS].map((p) => [p, cellText(cells.get(p.toLowerCase()))])) as Record<DemoPart, string>;
  const reason = listedReason(parts.Reason);
  const present: Record<DemoPart, boolean> = {
    After: idsOf(parts.After, change, ["T"]).length > 0,
    Steps: parts.Steps !== "",
    "Expected result": parts["Expected result"] !== "",
    Scenarios: idsOf(parts.Scenarios, change, ["TS", "DOD"]).length > 0,
    Reason: reason !== null,
    Why: parts.Why !== "",
  };
  return {
    line,
    parts,
    milestone: idsOf(cellText(cells.get("milestone")), change, ["M"])[0] ?? null,
    kind: parts.Reason === "" ? "demo" : "exception",
    reason,
    absent: new Set([...DEMO_PARTS, ...EXCEPTION_PARTS].filter((p) => !present[p])),
    complete: DEMO_PARTS.every((p) => present[p]) || EXCEPTION_PARTS.every((p) => present[p]),
  };
}

/** The demo tables of a parsed plan file, in the order of the file. */
export function demoTables(doc: SpecDoc, profile: Profile, change: string): DemoTable[] {
  if (profile === "lite") return [];
  return tables(doc, "")
    .filter(isDemoTable)
    .map((t) => ({ headerLine: t.headerLine, rows: t.rows.map((r) => row(r.line, r.cells, change)) }));
}

/** The rows of the plan's demo table: those of all its demo tables (§2.4, rule 4). */
export const demoRows = (tables: readonly DemoTable[]): DemoRow[] => tables.flatMap((t) => t.rows);
