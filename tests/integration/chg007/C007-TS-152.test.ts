// C007-TC-006 — verifies C007-TS-152 (C007-AC-104.1, C007-REQ-104): measure, threshold and entry point of C007-NFR-601.
import assert from "node:assert/strict";
import { CHECKS, measure, type PlanInput } from "../../../evals/chg007/plan-checks.ts";
import { type Cells, demo, demos, exception, M1, M2, strategy } from "./full-plan.ts";
import { outline } from "./outline.ts";

interface Build {
  /** Entries of the list; its 1-based entries that carry the two milestones. */
  entries: number;
  one?: number;
  two?: number;
  /** Cells of the row of C002-M-01 and of C002-M-02; `exception` gives a whole exception row. */
  first?: Cells;
  second?: Cells;
  /** A list item without a task ID in the section. */
  note?: boolean;
}

const id = (n: number): string => `C002-T-00${n}`;
const command = (text: string): Cells => ({ Steps: `\`${text}\`` });
const ext = (milestone: string): Cells => exception("external-dependency", { Milestone: milestone });

const ROWS: { cells: string[]; build: Build }[] = [
  { cells: ["the 3rd of 6 entries carries C002-M-01", "2", "6", "pass"], build: { entries: 6, one: 3 } },
  { cells: ["the 4th of 6 entries carries C002-M-01", "3", "6", "fail"], build: { entries: 6, one: 4 } },
  { cells: ["the 3rd of 7 entries carries C002-M-01", "2", "7", "pass"], build: { entries: 7, one: 3 } },
  { cells: ["the 4th of 7 entries carries C002-M-01", "3", "7", "fail"], build: { entries: 7, one: 4 } },
  { cells: ["the 1st of 6 entries carries C002-M-01", "0", "6", "pass"], build: { entries: 6, one: 1 } },
  { cells: ["the 2nd of 2 entries carries C002-M-01 (one entry before it is always allowed)", "1", "2", "pass"], build: { entries: 2, one: 2 } },
  { cells: ["the 3rd of 5 task entries carries C002-M-01, and the section holds one list item without a task ID", "2", "5", "fail"], build: { entries: 5, one: 3, note: true } },
  { cells: ["the 1st of 6 entries carries C002-M-01, whose Steps are \"1. `orders export --order 17`<br>2. open `orders.csv`\"", "0", "6", "pass"], build: { entries: 6, one: 1, first: { Steps: "1. `orders export --order 17`<br>2. open `orders.csv`" } } },
  { cells: ["the 5th of 6 entries carries C002-M-01 and the 2nd C002-M-02", "1", "6", "pass"], build: { entries: 6, one: 5, two: 2 } },
  { cells: ["the 5th of 6 entries carries C002-M-01 and the 2nd C002-M-02, whose Steps run \"node --version\"", "4", "6", "fail"], build: { entries: 6, one: 5, two: 2, second: command("node --version") } },
  { cells: ["the row of C002-M-01 is a \"foundation\" row carried by the 1st of 6 entries, and the 3rd carries C002-M-02", "2", "6", "pass"], build: { entries: 6, first: exception("foundation", { After: id(1), Steps: "`orders`", "Expected result": "the usage line" }), two: 3 } },
  { cells: ["the row of C002-M-01 is a \"foundation\" row, whose smallest check runs \"orders export --order 17\" in the 1st of 6 entries, and the 4th carries C002-M-02", "3", "6", "fail"], build: { entries: 6, first: exception("foundation", { After: id(1), Steps: "`orders export --order 17`", "Expected result": "1 row" }), two: 4 } },
  { cells: ["the row of C002-M-01 is an \"external-dependency\" row, and the 1st of 6 entries carries C002-M-02, whose Steps run \"npm test\" (counts as 100 %)", "6", "6", "fail"], build: { entries: 6, first: ext("C002-M-01"), two: 1, second: command("npm test") } },
  { cells: ["6 entries are listed and both rows are exception rows (counts as 100 %)", "6", "6", "fail"], build: { entries: 6, first: ext("C002-M-01"), second: ext("C002-M-02") } },
  { cells: ["the 1st of 6 entries carries C002-M-01, whose Steps run \"orders export --help\", and C002-M-02 is an exception row (counts as 100 %)", "6", "6", "fail"], build: { entries: 6, one: 1, first: command("orders export --help"), second: ext("C002-M-02") } },
  { cells: ["the 1st of 6 entries carries C002-M-01, whose Steps run \"orders export --order 17 --version\", and C002-M-02 is an exception row (counts as 100 %)", "6", "6", "fail"], build: { entries: 6, one: 1, first: command("orders export --order 17 --version"), second: ext("C002-M-02") } },
  { cells: ["the 1st of 6 entries carries C002-M-01, whose Steps run \"orders export --order 99\", the input of no scenario, and the 4th C002-M-02", "3", "6", "fail"], build: { entries: 6, one: 1, first: command("orders export --order 99"), two: 4 } },
  { cells: ["the 1st of 6 entries carries C002-M-01, whose Scenarios hold C002-DOD-001 only, and the 4th C002-M-02", "3", "6", "fail"], build: { entries: 6, one: 1, first: { Scenarios: "C002-DOD-001" }, two: 4 } },
  { cells: ["the 1st of 6 entries carries C002-M-01, whose Steps give \"orders export --order 17\" without backticks (no code span), and the 4th C002-M-02", "3", "6", "fail"], build: { entries: 6, one: 1, first: { Steps: "orders export --order 17" }, two: 4 } },
];

function input(b: Build): PlanInput {
  const row = (own: Cells | undefined, base: Cells): Cells => (own?.["Reason"] !== undefined ? own : { ...base, ...own });
  const first = row(b.first, demo({ After: id(b.one ?? 1), Steps: "`orders export --order 17`", Scenarios: "C002-TS-101" }));
  const second = row(b.second, demo({ After: id(b.two ?? b.entries), Milestone: "C002-M-02", Steps: "`orders export --day 2026-03-01`", Scenarios: "C002-TS-102" }));
  const list = Array.from({ length: b.entries }, (_, i) => `- ${id(i + 1)} — Part ${i + 1} — \`.sdd/002-order-export/20-plan/50-tasks/T-00${i + 1}-part.md\``);
  if (b.note) list.splice(1, 0, "- Commit after each task.");
  const handoff = ["# Hand-off", "", "## Rules", "", "- Read C002-T-001 first.", "", "## Ordered task list", "", ...list, "", "## Definition of change done", "", "- C002-T-001 is done.", ""].join("\n");
  return {
    run: "F", findings: [], files: { "20-plan/10-strategy.md": strategy([M1, M2], demos(first, second)), "20-plan/handoff.md": handoff },
    spec: { nnn: "002", folder: "002-order-export", command: "orders export", whens: { "C002-TS-101": "orders export --order 17", "C002-TS-102": "orders export --day 2026-03-01" }, ids: ["C002-TS-101", "C002-TS-102", "C002-DOD-001"], globals: [] },
  };
}

outline("C007-TS-152", ROWS, ({ cells, build }) => {
  const p = input(build);
  const m = measure(p);
  assert.deepEqual([m.before, m.entries, m.result], [Number(cells[1]), Number(cells[2]), cells[3]]);
  const texts = CHECKS.F["C007-TS-108"]!(p);
  assert.equal(texts.length, cells[3] === "pass" ? 0 : 1, texts.join("; "));
  for (const t of texts) assert.ok(t.startsWith("C007-TS-108: "), t);
});
