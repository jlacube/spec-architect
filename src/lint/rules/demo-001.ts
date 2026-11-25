// LINT-DEMO-001 (error): while the plan is open, a milestone of a full plan has neither a complete demo block nor a
// complete demo exception, or a lite plan has no complete checkpoint row (C007-REQ-122, C007-REQ-123, C007-REQ-124;
// C007-IF-01 §8). Presence only (C007-CON-02): no text and no link is judged.
import { findIds } from "../../model/ids.ts";
import { DEMO_PARTS, demoRows, demoTables, EXCEPTION_PARTS, strategySection, type DemoRow } from "../demo-table.ts";
import { tables } from "../spec.ts";
import type { LintChange, LintRule, RuleFinding, SpecDoc } from "../types.ts";

const STRATEGY = "20-plan/10-strategy.md";
const PLAN = "20-plan/plan.md";
const OPEN = ["draft", "in-review", "in-revision", "stale"];
const STOPPED = ["stopped", "archived"];

function open(c: LintChange): boolean {
  const status = c.graph.files.find((f) => f.path === "change.md")?.frontmatter?.["status"];
  return !c.folder.startsWith(".sdd/_archive/") && !STOPPED.includes(String(status ?? "")) && OPEN.includes(c.spec.planStatus ?? "");
}

/** The milestones as LINT-PLAN-001 finds them, each with the first row that holds its ID. */
function milestones(doc: SpecDoc, change: string): Map<string, number> {
  const out = new Map<string, number>();
  for (const t of tables(doc, STRATEGY))
    for (const r of t.rows) {
      const id = findIds(r.raw[0] ?? "", change).find((h) => h.id.includes("-M-"))?.id;
      if (id !== undefined && !out.has(id)) out.set(id, r.line);
    }
  return out;
}

/** The parts of the kind that the row sets out to state: those of an exception once `Reason` or `Why` is filled (§8). */
function lacks(r: DemoRow): string {
  const parts = EXCEPTION_PARTS.some((p) => r.parts[p] !== "") ? EXCEPTION_PARTS : DEMO_PARTS;
  return `the row on line ${r.line} lacks ${parts.filter((p) => r.absent.has(p)).join(", ")}`;
}

function full(c: LintChange): RuleFinding[] {
  const doc = c.spec.docs.get(STRATEGY);
  if (!doc) return [];
  const rows = demoRows(demoTables(doc, "full", c.change));
  return [...milestones(doc, c.change)].flatMap(([id, line]) => {
    const mine = rows.filter((r) => r.milestone === id);
    if (mine.some((r) => r.complete)) return [];
    const detail = mine[0] ? lacks(mine[0]) : "no row of the demo table names it";
    return [{ path: `${c.folder}/${STRATEGY}`, line, ids: [id], message: `${id} has no complete demo block and no complete demo exception: ${detail}` }];
  });
}

function lite(c: LintChange): RuleFinding[] {
  const doc = c.spec.docs.get(PLAN);
  if (!doc) return [];
  const tables = demoTables(doc, "lite", c.change);
  const rows = demoRows(tables);
  if (rows.some((r) => r.complete)) return [];
  const detail = tables.length === 0 ? "the Strategy section holds no checkpoint table" : rows[0] ? lacks(rows[0]) : "the checkpoint table has no row";
  return [{ path: `${c.folder}/${PLAN}`, line: tables[0]?.headerLine ?? strategySection(doc)?.line ?? 1, message: `No complete checkpoint row: ${detail}` }];
}

export const demo001: LintRule = {
  code: "LINT-DEMO-001",
  severity: "error",
  fix: "Give the milestone, or one row of the checkpoint table, a demo (After, Steps, Expected result, and Scenarios with a TS ID or a DoD ID, DOD-nnn or DOD-G-nn) or a demo exception (Reason foundation, no-visible-effect or external-dependency, and Why)",
  scope: "file",
  phase: "20-plan",
  check(ctx) {
    return ctx.changes.filter(open).flatMap((c) => (c.profile === "full" ? full(c) : lite(c)));
  },
};
