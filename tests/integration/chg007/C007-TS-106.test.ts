// C007-TC-005 — verifies C007-TS-106 (C007-AC-103.1, C007-REQ-103): the template filled for two milestones raises no plan finding.
import assert from "node:assert/strict";
import { type Cells, demo, exception, fullPlan, M1, M2, rowLine, STRATEGY, withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";
import { pluginText } from "./text-rule.ts";

const ROWS: { cells: string[]; build: Cells[] }[] = [
  { cells: ["two complete demo rows"], build: [demo(), demo({ After: "C002-T-003", Milestone: "C002-M-02", Scenarios: "C002-TS-102" })] },
  { cells: ["two complete exception rows with the reason \"no-visible-effect\""], build: [exception("no-visible-effect"), exception("no-visible-effect", { Milestone: "C002-M-02" })] },
];

/** The shipped template with `rows` written below the header and the separator of the table of section `heading`. */
function filled(text: string, heading: string, rows: string[]): string {
  const lines = text.split("\n");
  const header = lines.findIndex((l, i) => l.startsWith("|") && i > lines.indexOf(heading));
  assert.ok(lines.includes(heading) && header > 0 && lines[header + 1]!.startsWith("|---"), heading);
  lines.splice(header + 2, 0, ...rows);
  return lines.join("\n");
}

outline("C007-TS-106", ROWS, ({ build }) => {
  const template = pluginText("templates/full/20-plan/10-strategy.md").split("{{P}}").join("C002").split("{{CHANGE}}").join("CHG-002");
  let text = filled(template, "## 3. Milestones", [M1, M2].map((m) => `| ${m.id} | Part | ${m.goal} | ${m.exit} | ${m.tasks} |`));
  text = filled(text, "## 4. Demos", build.map((r) => rowLine(r)));
  assert.ok(text.includes("<!-- Guidance: one row per milestone."));
  withPlan(fullPlan({ milestones: [M1, M2], strategy: text }), (ws) => {
    const { findings } = ws.lint();
    const named = findings.filter((f) => ["LINT-PLAN-001", "LINT-DEMO-001", "TR-13"].includes(f.code) && ["C002-M-01", "C002-M-02"].some((id) => f.ids?.includes(id) || f.message.includes(id)));
    assert.deepEqual(named, []);
    assert.deepEqual(findings.filter((f) => f.code === "TR-12" && f.path.endsWith(STRATEGY)), []);
  });
});
