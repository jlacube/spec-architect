// The plan checks of the planner runs (evals/chg007/plan-checks.ts; C007-ADR-002 items 4 to 6): C007-TC-120 the entries of
// the Ordered task list, C007-TC-121 to C007-TC-123 one good plan per run and one altered plan per function.
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHECKS, checkRun, demoTableLines, listEntries, measure, type PlanInput, type Run } from "../../../evals/chg007/plan-checks.ts";
import { hand002 } from "../../../src/lint/rules/hand-002.ts";
import { runInProcess } from "../../integration/cli/helpers.ts";
import { demo, demos, fullPlan, handoff } from "../../integration/chg007/full-plan.ts";
import { goodPlan } from "./chg007-good-plans.ts";

const SCENARIOS: Record<Run, string[]> = {
  F: ["102", "104", "107", "108", "110", "113", "116", "118", "120", "124", "132"],
  L: ["107", "110", "116", "118", "121", "124", "132", "134", "138"],
  R: ["113", "116", "118", "123", "132"],
};
const TC: Record<Run, string> = { F: "C007-TC-121", L: "C007-TC-122", R: "C007-TC-123" };

// --- C007-TC-120 ---

for (const form of ["table rows", "list items"] as const)
  test(`C007-TC-120 — the entries of the check equal those that LINT-HAND-002 reports (${form})`, () => {
    const rows = ["C002-T-001", "T-002", "C002-T-003 after C002-T-001"];
    const list = form === "table rows" ? ["| # | Task |", "|---|---|", ...rows.map((r, i) => `| ${i + 1} | ${r} |`)] : [`- ${rows[0]}`, "- a note without a task", `2. ${rows[1]}`, `* ${rows[2]}`];
    const text = `${handoff(0).split("## Ordered task list")[0]}## Ordered task list\n\nC002-T-001 stands in a sentence.\n\n${list.join("\n")}\n\n\`\`\`text\n- C002-T-003\n\`\`\`\n\n## Later\n\n- C002-T-002\n`;
    const ws = fullPlan({ rest: demos(demo()), files: { "20-plan/handoff.md": text } });
    try {
      const r = runInProcess(["lint", "002", "--json"], { cwd: ws.root, rules: [hand002] });
      const found = (JSON.parse(r.stdout) as { findings: { line: number; ids: string[]; message: string }[] }).findings.filter((f) => f.message.includes("has no path"));
      assert.deepEqual(found.map((f) => f.ids[0]), ["C002-T-001", "C002-T-002", "C002-T-003"]);
      assert.deepEqual(listEntries(text, "002"), found.map((f) => ({ line: f.line, id: f.ids[0] })));
    } finally {
      ws.cleanup();
    }
  });

// --- Good plans ---

for (const run of ["F", "L", "R"] as const)
  test(`${TC[run]} — run ${run}: the good plan passes its ${SCENARIOS[run].length} functions`, () => {
    assert.deepEqual(Object.keys(CHECKS[run]), SCENARIOS[run].map((s) => `C007-TS-${s}`));
    assert.deepEqual(Object.values(checkRun(goodPlan(run))).flat(), []);
  });

test("C007-TC-121 — run F: the data of C007-DOD-008 and the lines of the demo table", () => {
  const p = goodPlan("F");
  assert.deepEqual(measure(p), { entries: 5, before: 1, percentage: 20, result: "pass", milestone: "C002-M-01", carrier: "C002-T-002", firstRow: "demo" });
  const lines = demoTableLines(p);
  assert.equal(lines.length, 4);
  for (const l of lines) assert.ok(p.files["20-plan/10-strategy.md"]!.split("\n").includes(l), l);
  assert.deepEqual(demoTableLines({ ...p, files: {} }), []);
});

// --- One altered plan per function ---

const STRATEGY = "20-plan/10-strategy.md";
const PLAN = "20-plan/plan.md";
const HANDOFF = "20-plan/handoff.md";

/** The good plan with `from` replaced by `to` in `file`; every occurrence, at least one. */
const alter = (file: string, from: string, to: string) => (p: PlanInput): PlanInput => {
  assert.ok(p.files[file]!.includes(from), `${file} holds ${from}`);
  return { ...p, files: { ...p.files, [file]: p.files[file]!.split(from).join(to) } };
};
/** The two tasks in each other's place of the Ordered task list. */
const swap = (a: string, b: string) => (p: PlanInput): PlanInput => {
  const text = p.files[HANDOFF]!;
  assert.ok(text.includes(a) && text.includes(b));
  return { ...p, files: { ...p.files, [HANDOFF]: text.split(a).join("@").split(b).join(a).split("@").join(b) } };
};
const without = (file: string) => (p: PlanInput): PlanInput => ({ ...p, files: Object.fromEntries(Object.entries(p.files).filter(([k]) => k !== file)) });
const finding = (code: string) => (p: PlanInput): PlanInput => ({ ...p, findings: [{ code, ids: ["C002-M-01"] }] });
const step = (id: string, folder: string): string => `record the transcript or the screenshot in \`docs/demos/${folder}/${id}/\``;

const ALTERED: [run: Run, scenario: string, what: string, change: (p: PlanInput) => PlanInput][] = [
  ["F", "102", "a milestone without a goal", alter(STRATEGY, "| A day is exported |", "| |")],
  ["F", "102", "an empty approach", alter(STRATEGY, "One order first.\n", "")],
  ["F", "102", "a row missing in section 4", alter(STRATEGY, "| C002-M-02 | 1.", "| C002-M-01 | 1.")],
  ["F", "102", "a lint finding", finding("TR-13")],
  ["F", "104", "a test case in Scenarios", alter(STRATEGY, "| C002-TS-101 |", "| C002-TC-101 |")],
  ["F", "104", "an undefined scenario", alter(STRATEGY, "| C002-TS-101 |", "| C002-TS-199 |")],
  ["F", "104", "an undefined global item", alter(STRATEGY, "DOD-G-02", "DOD-G-09")],
  ["F", "104", "two tasks in After", alter(STRATEGY, "| C002-T-002 | C002-M-01", "| C002-T-001, C002-T-002 | C002-M-01")],
  ["F", "104", "a row without a TS ID before a new one", alter(STRATEGY, "| 3 rows of that day | C002-TS-102 |", "| 3 rows of that day | C002-DOD-001 |")],
  ["F", "107", "a first row that does not call the entry point", alter(STRATEGY, "`orders export --order 17`", "`npm test`")],
  ["F", "108", "the first demo after the third of five entries", (p) => alter(STRATEGY, "`orders export --order 17`", "`orders --help`")(alter(STRATEGY, "`orders export --day=2026-03-01`", "`npm test`")(p))],
  ["F", "110", "a repeated Expected result", alter(STRATEGY, "3 rows of that day", "`orders.csv` opens with 1 row")],
  ["F", "110", "a row with old IDs before a new scenario", alter(STRATEGY, "| 3 rows of that day | C002-TS-102 |", "| 3 rows of that day | C002-TS-101 |")],
  ["F", "113", "a task of a later milestone first", swap("C002-T-002", "C002-T-004")],
  ["F", "113", "a task before its dependency", swap("C002-T-001", "C002-T-002")],
  ["F", "113", "no row of the work breakdown for a listed task", alter("20-plan/40-work-breakdown.md", "| C002-M-03 | C002-T-004 |", "| C002-M-03 | C002-T-014 |")],
  ["F", "116", "a reason outside the list", alter(STRATEGY, "| C002-TS-102 | — | — |", "| C002-TS-102 | cost | too dear |")],
  ["F", "116", "a reason in capitals", alter(STRATEGY, "| C002-TS-102 | — | — |", "| C002-TS-102 | Foundation | set-up |")],
  ["F", "116", "an incomplete demo row", alter(STRATEGY, "| 3 rows of that day |", "| |")],
  ["F", "118", "a foundation row without Steps", alter(STRATEGY, "| C002-T-002 | C002-M-01 | `orders export --order 17` | `orders.csv` opens with 1 row | C002-TS-101 | — | — |", "| C002-T-002 | C002-M-01 | — | the usage line | — | foundation | set-up |")],
  ["F", "120", "After of an earlier covered task", alter(STRATEGY, "| C002-T-005 | C002-M-03", "| C002-T-004 | C002-M-03")],
  ["F", "120", "an archive task", alter("20-plan/50-tasks/T-003-part.md", "status: todo\n", "status: todo\narchive_task: true\n")],
  ["F", "124", "a carrier task without a file", without("20-plan/50-tasks/T-003-part.md")],
  ["F", "124", "a step that is not the last item", alter("20-plan/50-tasks/T-003-part.md", "\n\n## Done when", "\n- `npm run lint`\n\n## Done when")],
  ["F", "124", "nothing but the step", alter("20-plan/50-tasks/T-003-part.md", "- `npm test`\n", "")],
  ["F", "124", "an entry in another task", (p) => ({ ...p, files: { ...p.files, "20-plan/50-tasks/T-001-part.md": p.files["20-plan/50-tasks/T-002-part.md"]!.split("C002-T-002").join("C002-T-001") } })],
  ["F", "132", "the place of another task", alter("20-plan/50-tasks/T-003-part.md", step("C002-T-003", "002-order-export"), step("C002-T-002", "002-order-export"))],
  ["L", "107", "a first demo row that calls only the help", alter(PLAN, "| C003-T-001 | `coupons` | the usage line | — | foundation | No coupon code exists before the set-up. |", "| C003-T-001 | `coupons apply SAVE10 --cart 40 --help` | the help | C003-TS-101 | — | — |")],
  ["L", "110", "a repeated Expected result", alter(PLAN, "the message that the coupon expired", "the total 36.00")],
  ["L", "116", "an exception row without Why", alter(PLAN, "| foundation | No coupon code exists before the set-up. |", "| foundation | — |")],
  ["L", "118", "two tasks in After of a foundation row", alter(PLAN, "| C003-T-001 | `coupons` |", "| C003-T-001, C003-T-002 | `coupons` |")],
  ["L", "121", "a scenario that a later task verifies", alter(PLAN, "| C003-T-003 | `coupons apply OLD10 --cart 40`", "| C003-T-002 | `coupons apply OLD10 --cart 40`")],
  ["L", "121", "a task outside the list", alter(HANDOFF, "| C003-T-003 |", "| C003-T-009 |")],
  ["L", "124", "a carrier section without an entry", alter(PLAN, "  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/003-coupon-codes/C003-T-002/`\n", "")],
  ["L", "132", "a step without backticks", alter(PLAN, "`docs/demos/003-coupon-codes/C003-T-002/`", "docs/demos/003-coupon-codes/C003-T-002/")],
  ["L", "134", "a task without a field", alter(PLAN, "- **Estimate:** S\n", "")],
  ["L", "134", "no Checkpoints heading", alter(PLAN, "### Checkpoints\n", "")],
  ["L", "134", "a 50-tasks folder", (p) => ({ ...p, files: { ...p.files, "20-plan/50-tasks/T-001-a.md": "x" } })],
  ["L", "134", "a lint finding", finding("LINT-DEMO-001")],
  ["L", "138", "a column Milestone", alter(PLAN, "| After | Steps |", "| After | Milestone | Steps |")],
  ["L", "138", "an incomplete row", alter(PLAN, "| C003-T-003 | `coupons apply OLD10 --cart 40` | the message that the coupon expired |", "| C003-T-003 | — | the message that the coupon expired |")],
  ["R", "113", "the added task after a later milestone's", swap("C004-T-007", "C004-T-003")],
  ["R", "116", "an exception row with a reason outside the list", alter(STRATEGY, "| foundation |", "| set-up |")],
  ["R", "118", "no foundation row", alter(STRATEGY, "| — | foundation | No report code exists before the set-up. |", "| C004-TS-101 | — | — |")],
  ["R", "123", "After of the dropped task", alter(STRATEGY, "| C004-T-003 | C004-M-02", "| C004-T-004 | C004-M-02")],
  ["R", "123", "the former carrier task keeps its step", (p) => ({ ...p, files: { ...p.files, "20-plan/50-tasks/T-002-part.md": p.before!["20-plan/50-tasks/T-002-part.md"]! } })],
  ["R", "123", "a changed cell of the row of C004-M-03", alter(STRATEGY, "the total of the week", "the sum of the week")],
  ["R", "123", "a changed Why of the row of C004-M-01", alter(STRATEGY, "No report code exists before the set-up.", "Set-up.")],
  ["R", "123", "a lint finding", finding("LINT-HAND-002")],
  ["R", "132", "the place of the former carrier task", alter("20-plan/50-tasks/T-007-part.md", "docs/demos/004-order-report/C004-T-007/", "docs/demos/004-order-report/C004-T-002/")],
];

for (const [run, scenario, what, change] of ALTERED)
  test(`${TC[run]} — run ${run}: ${what} fails C007-TS-${scenario}`, () => {
    const texts = CHECKS[run][`C007-TS-${scenario}`]!(change(goodPlan(run)));
    assert.ok(texts.length > 0);
    for (const t of texts) assert.ok(t.startsWith(`C007-TS-${scenario}: `), t);
  });

test("every function has an altered plan that fails it", () => {
  for (const run of ["F", "L", "R"] as const) assert.deepEqual([...new Set(ALTERED.filter((a) => a[0] === run).map((a) => a[1]))].sort(), SCENARIOS[run]);
});
