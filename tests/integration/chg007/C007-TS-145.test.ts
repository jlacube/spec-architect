// C007-TC-034 — verifies C007-TS-145 (C007-AC-122.1, C007-REQ-122): substance, numbers and links are not checked.
import { existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import { demo, demos, type FullOptions, fullPlan, M1, M2, taskFile, taskPath, withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";

const second = demo({ After: "C002-T-003", Milestone: "C002-M-02", Steps: "`orders export --day 2026-03-01`", "Expected result": "`orders.csv` opens with 3 rows", Scenarios: "C002-TS-102" });
const rest = (over = {}, two = {}): FullOptions => ({ rest: demos(demo(over), { ...second, ...two }) });

const ROWS: { cells: string[]; build: FullOptions }[] = [
  { cells: ["the steps \"node --version\" in both demo rows (a token demo)"], build: rest({ Steps: "`node --version`" }, { Steps: "`node --version`" }) },
  { cells: ["the same expected result in both demo rows"], build: rest({}, { "Expected result": demo()["Expected result"] }) },
  { cells: ["an After of C002-M-01 that names a task of C002-M-02"], build: rest({ After: "C002-T-003" }) },
  { cells: ["an After of C002-M-01 that names the last of 20 tasks in the Ordered task list section of \"handoff.md\""], build: { ...rest({ After: "C002-T-020" }), tasks: 20 } },
  { cells: ["an After of C002-M-01 that names C002-T-099, which no file defines"], build: rest({ After: "C002-T-099" }) },
  { cells: ["a carrier task whose \"Verification\" and \"Done when\" hold no demo run"], build: { ...rest(), files: { [taskPath(2)]: taskFile(2, "C002-M-01", { verification: ["- `npm test`"], doneWhen: ["- [ ] The tests pass"] }) } } },
  { cells: ["Scenarios of C002-M-01, a feature milestone, that hold C002-DOD-001 only"], build: rest({ Scenarios: "C002-DOD-001" }) },
  { cells: ["Scenarios of C002-M-01 that name C002-DOD-099, which no file defines"], build: rest({ Scenarios: "C002-DOD-099" }) },
  { cells: ["an After of C002-M-01 that names the task with the archive-task marker"], build: { ...rest(), files: { [taskPath(2)]: taskFile(2, "C002-M-01", { extra: ["archive_task: true"] }) } } },
  { cells: ["the row of C002-M-02 before the row of C002-M-01"], build: { rest: demos(second, demo()) } },
  { cells: ["no file under \"docs/demos/\""], build: rest() },
  { cells: ["Scenarios of C002-M-01, a feature milestone, that hold DOD-G-02 only"], build: rest({ Scenarios: "DOD-G-02" }) },
  { cells: ["Scenarios of C002-M-01 that name DOD-G-99, which the constitution does not hold"], build: rest({ Scenarios: "DOD-G-99" }) },
];

outline("C007-TS-145", ROWS, ({ build }) => {
  withPlan(fullPlan({ milestones: [M1, M2], ...build }), (ws) => {
    assert.equal(existsSync(join(ws.root, "docs", "demos")), false);
    assert.deepEqual(ws.demoFindings(), []);
  });
});
