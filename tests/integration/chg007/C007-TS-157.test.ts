// C007-TC-035 — verifies C007-TS-157 (C007-AC-122.1, C007-REQ-122): the demo table as the lint reads it.
import assert from "node:assert/strict";
import { COLUMNS, demo, demos, exception, fullPlan, rowLine, table, withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";

const without = (...names: string[]): string[] => COLUMNS.filter((c) => !names.includes(c));
const REVERSED = [...COLUMNS].reverse().map((c) => c.toUpperCase());
const upper = (cells: Record<string, string>): Record<string, string> => Object.fromEntries(Object.entries(cells).map(([k, v]) => [k.toUpperCase(), v]));
const COMPLETE = rowLine(demo());
const INCOMPLETE = rowLine(demo({ Steps: "" }));

const ROWS: { cells: string[]; build: string }[] = [
  { cells: ["a complete demo row in a table whose columns stand in another order and in capital letters", "0"], build: table([upper(demo())], REVERSED) },
  { cells: ["a complete demo row in a table with the columns After, Milestone, Steps, Expected result and Scenarios only", "0"], build: table([demo()], without("Reason", "Why")) },
  { cells: ["a complete exception row in a table with the columns Milestone, Reason and Why only", "0"], build: table([exception("external-dependency")], ["Milestone", "Reason", "Why"]) },
  { cells: ["a complete demo row in a table with the further column Owner", "0"], build: table([{ ...demo(), Owner: "Ana" }], [...COLUMNS.slice(0, 3), "Owner", ...COLUMNS.slice(3)]) },
  { cells: ["a complete demo row in a table under the heading \"### Checkpoints\"", "0"], build: `### Checkpoints\n\n${table([demo()])}` },
  { cells: ["a complete demo row whose Milestone cell is \"C002-M-01, C002-M-02\"", "0"], build: demos(demo({ Milestone: "C002-M-01, C002-M-02" })) },
  { cells: ["a complete demo row whose Milestone cell is \"C002-M-02, C002-M-01\"", "1"], build: demos(demo({ Milestone: "C002-M-02, C002-M-01" })) },
  { cells: ["a complete demo row in a table without the column Milestone", "1"], build: table([demo()], without("Milestone")) },
  { cells: ["a row for C002-M-01 in a table with the columns After, Milestone, Steps and Expected result, but not Scenarios", "1"], build: table([demo()], without("Scenarios", "Reason", "Why")) },
  { cells: ["a row for C002-M-01 in the sequencing table with the columns Decision, Reason and Source", "1"], build: "## 2. Sequencing rationale, continued\n\n| Decision | Reason | Source |\n|---|---|---|\n| C002-M-01 comes first | foundation | C002-REQ-101 |\n" },
  { cells: ["the demo table with a complete demo row inside a fenced code block", "1"], build: `## 4. Demos\n\n\`\`\`markdown\n${table([demo()])}\`\`\`\n` },
  { cells: ["the demo table whose only complete demo row stands in an HTML comment of three lines", "1"], build: demos("<!--", COMPLETE, "-->") },
  { cells: ["a demo table with an incomplete row for C002-M-01 in a one-line HTML comment and, on the next line, a complete demo row", "0"], build: demos(`<!-- ${INCOMPLETE} -->`, COMPLETE) },
  { cells: ["a demo table with a complete demo row for C002-M-01, then a commented-out row of one line, then an incomplete row for C002-M-01", "0"], build: demos(COMPLETE, `<!-- ${rowLine(demo({ Milestone: "C002-M-02" }))} -->`, INCOMPLETE) },
  { cells: ["a demo table with a commented-out row of three lines and, on the next line, a complete demo row", "0"], build: demos("<!--", INCOMPLETE, "-->", COMPLETE) },
];

outline("C007-TS-157", ROWS, ({ cells, build }) => {
  withPlan(fullPlan({ rest: build }), (ws) => {
    assert.equal(ws.demoFindings().length, Number(cells[1]), ws.read("20-plan/10-strategy.md"));
  });
});
