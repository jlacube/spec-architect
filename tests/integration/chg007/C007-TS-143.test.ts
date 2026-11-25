// C007-TC-032 — verifies C007-TS-143 (C007-AC-122.1, C007-REQ-122): a milestone without a complete row is reported.
import assert from "node:assert/strict";
import { type Cells, demo, demos, exception, fullPlan, SMALLEST_CHECK, STRATEGY, withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";

const ONLY_MILESTONE: Cells = { Milestone: "C002-M-01" };
const WHY = "The order service is not delivered yet.";

const ROWS: { cells: string[]; build: Cells[] | null }[] = [
  { cells: ["no row of the demo table", "no row of the demo table names it"], build: [] },
  { cells: ["no section \"4. Demos\" and no demo table", "no row of the demo table names it"], build: null },
  { cells: ["a demo row whose After is blank", "the row on line L lacks After"], build: [demo({ After: "" })] },
  { cells: ["a demo row whose After is \"the last task\"", "the row on line L lacks After"], build: [demo({ After: "the last task" })] },
  { cells: ["a demo row whose Steps is blank", "the row on line L lacks Steps"], build: [demo({ Steps: "" })] },
  { cells: ["a demo row whose Expected result is blank", "the row on line L lacks Expected result"], build: [demo({ "Expected result": "" })] },
  { cells: ["a demo row whose Scenarios is blank", "the row on line L lacks Scenarios"], build: [demo({ Scenarios: "" })] },
  { cells: ["a demo row whose Scenarios is \"all scenarios\"", "the row on line L lacks Scenarios"], build: [demo({ Scenarios: "all scenarios" })] },
  { cells: ["a demo row whose Scenarios is C002-TC-001", "the row on line L lacks Scenarios"], build: [demo({ Scenarios: "C002-TC-001" })] },
  { cells: ["a demo row whose Scenarios is C002-REQ-101", "the row on line L lacks Scenarios"], build: [demo({ Scenarios: "C002-REQ-101" })] },
  { cells: ["a demo row whose Scenarios is \"DoD\"", "the row on line L lacks Scenarios"], build: [demo({ Scenarios: "DoD" })] },
  { cells: ["a demo row whose Scenarios is \"DOD-G-2\" (a global item with one digit)", "the row on line L lacks Scenarios"], build: [demo({ Scenarios: "DOD-G-2" })] },
  { cells: ["a demo row whose Scenarios is \"C002-DOD-G-02\" (a global item with a change number)", "the row on line L lacks Scenarios"], build: [demo({ Scenarios: "C002-DOD-G-02" })] },
  { cells: ["a demo row whose After is \"—\", whose Steps is \"-\" and whose Expected result is \"–\"", "the row on line L lacks After, Steps, Expected result"], build: [demo({ After: "—", Steps: "-", "Expected result": "–" })] },
  { cells: ["a row with the Milestone cell only", "the row on line L lacks After, Steps, Expected result, Scenarios"], build: [ONLY_MILESTONE] },
  { cells: ["an exception row whose Reason is blank and whose Why is a sentence", "the row on line L lacks Reason"], build: [exception("", { Why: WHY })] },
  { cells: ["a row with blank Steps and Reason, its other demo parts and its Why filled", "the row on line L lacks Reason"], build: [demo({ Steps: "", Reason: "", Why: WHY })] },
  { cells: ["an exception row with Reason cost and a sentence", "the row on line L lacks Reason"], build: [exception("cost")] },
  { cells: ["an exception row with Reason release and a sentence", "the row on line L lacks Reason"], build: [exception("release")] },
  { cells: ["an exception row with Reason \"external dependency\" (no hyphen) and a sentence", "the row on line L lacks Reason"], build: [exception("external dependency")] },
  { cells: ["an exception row with Reason \"*foundation\" (unpaired wrapper) and a sentence", "the row on line L lacks Reason"], build: [exception("*foundation")] },
  { cells: ["an exception row with Reason foundation, its smallest check and a blank Why", "the row on line L lacks Why"], build: [exception("foundation", { ...SMALLEST_CHECK, Why: "" })] },
  { cells: ["an exception row with Reason cost and a blank Why", "the row on line L lacks Reason, Why"], build: [exception("cost", { Why: "" })] },
  { cells: ["two rows that name it, the first with blank Steps, the second with blank Scenarios", "the row on line L lacks Steps"], build: [demo({ Steps: "" }), demo({ Scenarios: "" })] },
];

outline("C007-TS-143", ROWS, ({ cells, build }) => {
  withPlan(fullPlan({ rest: build === null ? "" : demos(...build) }), (ws) => {
    const lines = ws.read(STRATEGY).split("\n");
    const l = lines.findIndex((x) => x.startsWith("| ") && x.split(" | ")[1] === "C002-M-01") + 1;
    assert.equal(l > 0, cells[1]!.includes("line L"));
    const { code, findings } = ws.lint();
    const own = findings.filter((f) => f.code === "LINT-DEMO-001");
    assert.equal(own.length, 1, JSON.stringify(own));
    const f = own[0]!;
    assert.deepEqual([f.severity, f.path, f.line, f.ids], ["error", ".sdd/002-csv-export/20-plan/10-strategy.md", ws.lineOf(STRATEGY, (x) => x.startsWith("| C002-M-01 |")), ["C002-M-01"]]);
    assert.equal(f.message, `C002-M-01 has no complete demo block and no complete demo exception: ${cells[1]!.replace("line L", `line ${l}`)}`);
    assert.equal(code, 1);
  });
});
