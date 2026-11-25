// C007-TC-031 — verifies C007-TS-142 (C007-AC-122.1, C007-REQ-122): a milestone with a complete row raises no finding.
import assert from "node:assert/strict";
import { type Cells, demo, demos, exception, fullPlan, SMALLEST_CHECK, withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[]; build: (Cells | string)[] }[] = [
  { cells: ["a demo row with After C002-T-001, two steps, an expected result and Scenarios C002-TS-101, C002-TS-102"], build: [demo({ After: "C002-T-001", Steps: "1. `orders export --order 17`<br>2. open `orders.csv`", Scenarios: "C002-TS-101, C002-TS-102" })] },
  { cells: ["a demo row whose After is T-001, whose Scenarios is TS-101 and whose Milestone is M-01 (short IDs)"], build: [demo({ After: "T-001", Scenarios: "TS-101", Milestone: "M-01" })] },
  { cells: ["a demo row whose After, Milestone and Scenarios stand in backticks"], build: [demo({ After: "`C002-T-001`", Milestone: "`C002-M-01`", Scenarios: "`C002-TS-101`" })] },
  { cells: ["a demo row whose Scenarios is C002-DOD-001"], build: [demo({ Scenarios: "C002-DOD-001" })] },
  { cells: ["a demo row whose Scenarios is DOD-001 (short ID)"], build: [demo({ Scenarios: "DOD-001" })] },
  { cells: ["a demo row whose Scenarios is C002-TS-101, C002-DOD-001"], build: [demo({ Scenarios: "C002-TS-101, C002-DOD-001" })] },
  { cells: ["a demo row whose Scenarios is DOD-G-02 (a global item of the constitution)"], build: [demo({ Scenarios: "DOD-G-02" })] },
  { cells: ["a demo row whose Scenarios is DOD-G-02 in backticks"], build: [demo({ Scenarios: "`DOD-G-02`" })] },
  { cells: ["a demo row whose Steps hold an escaped pipe, \"orders export | sort\", and whose other cells follow in their columns"], build: [demo({ Steps: "`orders export \\| sort`" })] },
  { cells: ["an exception row with Reason foundation, a sentence and a complete smallest check"], build: [exception("foundation", SMALLEST_CHECK)] },
  { cells: ["an exception row with Reason foundation and a sentence, but no smallest check"], build: [exception("foundation")] },
  { cells: ["an exception row with Reason no-visible-effect and a sentence"], build: [exception("no-visible-effect")] },
  { cells: ["an exception row with Reason external-dependency and a sentence"], build: [exception("external-dependency")] },
  { cells: ["an exception row with Reason Foundation (other letter case) and a sentence"], build: [exception("Foundation")] },
  { cells: ["an exception row with Reason NO-VISIBLE-EFFECT in backticks and a sentence"], build: [exception("`NO-VISIBLE-EFFECT`")] },
  { cells: ["an exception row with Reason **external-dependency** (wrapped) and a sentence"], build: [exception("**external-dependency**")] },
  { cells: ["one row with empty Steps, its other demo parts filled, and with a listed Reason and a sentence"], build: [demo({ Steps: "", Reason: "external-dependency", Why: "The order service is not delivered yet." })] },
  { cells: ["two rows that name it, the first with empty Steps, the second a complete demo row"], build: [demo({ Steps: "" }), demo()] },
];

outline("C007-TS-142", ROWS, ({ build }) => {
  withPlan(fullPlan({ rest: demos(...build) }), (ws) => {
    assert.equal(ws.lineOf("20-plan/10-strategy.md", (l) => l.startsWith("| C002-M-01 |")) > 0, true);
    assert.deepEqual(ws.demoFindings(), []);
  });
});
