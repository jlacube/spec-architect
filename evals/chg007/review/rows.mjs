// Data of the blind review of C007-CAP-02 (C007-ADR-006 item 1): the plan "Order report" of the head of its acceptance file
// and one difference per Examples row of C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208 and C007-TS-210, in the order of the tables. It
// holds no expected result. Plan texts that a row names by a place of C007-IF-01 (§5.1, §5.2, §5.4) are written out here.

export const QUESTIONS = { "C007-TS-202": "P8", "C007-TS-204": "P9", "C007-TS-206": "P10", "C007-TS-208": "P11", "C007-TS-210": "P12" };

/** The texts of the scenarios and DoD items that the rows name. */
export const TEXTS = {
  "C001-TS-101": '`orders report --order 17` prints the line of order 17, "17  Ana  42.50"',
  "C001-TS-102": "`orders report --customer Ana` prints the 2 orders of Ana and no other order",
  "C001-TS-103": "`orders report --total 2026-03` prints the total of that month",
  "C001-DOD-001": "`orders report --customer` prints the orders of the named customer only (evidence: command output)",
  "C001-DOD-002": "version 0.3.0 of `order-report` is published on npm (evidence: command output)",
  "C001-DOD-003": "`npm run evidence` finds the evidence of each of the 8 items of the DoD (evidence: command output)",
  "DOD-G-02": "global item: all checks pass on the published commit",
  "DOD-G-05": "global item: the result of each NFR is measured and within its threshold",
  "DOD-G-06": "global item: the change is archived and its requirements are in the living specs",
  "DOD-G-99": "none: the constitution of the case ends at `DOD-G-06`",
};

const T = (n) => `C001-T-${String(n).padStart(3, "0")}`;
const M = (n) => `C001-M-0${n}`;
const place = (n) => `docs/demos/001-order-report/${T(n)}/`;
const STEP = (n, which = "the row whose After names this task") =>
  `Demo run: perform the Steps of ${which}, in the demo table of this plan (\`20-plan/10-strategy.md\`; lite change: \`20-plan/plan.md\`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in \`${place(n)}\`, without secrets such as passwords, tokens and keys.`;
const ENTRY = (n) => `Demo run gave its Expected result; evidence is in \`${place(n)}\``;
const ARCHIVE_STEP = (n) =>
  `Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (\`20-plan/10-strategy.md\`; lite change: \`20-plan/plan.md\`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in \`${place(n)}\`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive`;
const ARCHIVE_ENTRY = (n) => `Demo run, when made, gave its Expected result; evidence is in \`${place(n)}\`; not required when P-01 archives the change by /architect:archive`;

/** The base plan; a difference edits a fresh copy of it. Task numbers are plain numbers. */
export function basePlan() {
  return {
    lite: false,
    note: null,
    rules: ["Read the constitution and the spec first.", "Commit once per task."],
    milestones: [
      { name: "One order", goal: "One stored order is read and printed", tasks: [1, 2] },
      { name: "Orders of a customer", goal: "The orders of one customer are printed", tasks: [3, 4] },
      { name: "Monthly total", goal: "The total of a month is printed", tasks: [5, 6] },
    ],
    rows: [
      { after: 2, steps: "`orders report --order 17`", expected: 'the line "17  Ana  42.50"', scenarios: "C001-TS-101", reason: "", why: "" },
      { after: 4, steps: "`orders report --customer Ana`", expected: "2 lines: the orders 17 and 21 of Ana", scenarios: "C001-TS-102", reason: "", why: "" },
      { after: 6, steps: "`orders report --total 2026-03`", expected: "the line 2026-03  127.50", scenarios: "C001-TS-103", reason: "", why: "" },
    ],
    tasks: {
      1: { title: "Read one stored order from the order store", deps: [] },
      2: { title: "Command `orders report --order`, which prints that order", deps: [1] },
      3: { title: "Select the orders of a customer in the order store", deps: [2] },
      4: { title: "Option `--customer` of the command, which prints them", deps: [3] },
      5: { title: "Add up the orders of a month", deps: [4] },
      6: { title: "Option `--total` of the command, which prints the sum", deps: [5] },
    },
    list: [1, 2, 3, 4, 5, 6],
    /** Where the demo runs stand: task number → step and entry (null for none). Filled from the rows when left out. */
    runs: null,
  };
}

// --- Edits ---

const edit = (fn) => () => {
  const p = basePlan();
  fn(p);
  return p;
};
const lite = (fn = () => {}) => edit((p) => {
  p.lite = true;
  fn(p);
});
const row = (p, n, cells) => Object.assign(p.rows[n - 1], cells);
const milestone = (p, n, o) => Object.assign(p.milestones[n - 1], o);
const titles = (p, o) => Object.entries(o).forEach(([n, title]) => (p.tasks[n] = { deps: [], ...p.tasks[n], title }));
const exception = (p, n, reason, why, check = null) => row(p, n, { after: check ? check.after : null, steps: check ? check.steps : "", expected: check ? check.expected : "", scenarios: "", reason, why });
const setUp = (p) => titles(p, { 1: "Create the repository and its build", 2: "The program `orders`, which prints its usage line" });
const setUpMilestone = (p) => milestone(p, 1, { name: "Set-up", goal: "The repository builds" });
const USAGE = { after: 2, steps: "`node cli.mjs`", expected: "the usage line" };
const BEFORE_SET_UP = "No code of the report exists before the set-up.";
const release = (p) => {
  milestone(p, 3, { name: "Release", goal: "Version 0.3.0 is published" });
  titles(p, { 5: "Set the version to 0.3.0 in package.json and in the output of `orders --version`", 6: "Publish order-report 0.3.0 on npm" });
};
const close = (p, five = "Collect the evidence of the DoD items", six = "Collect the results of the NFRs") => {
  milestone(p, 3, { name: "Close", goal: "The evidence of the change is complete" });
  titles(p, { 5: five, 6: six });
};
const npmView = { steps: "`npm view order-report version`", expected: "`0.3.0`", scenarios: "C001-DOD-002" };
const archiveTask = (p, n = 6) => {
  titles(p, { [n]: "Archive CHG-001 into the living specs (runs `sdd archive 001`)" });
  p.tasks[n].archive = true;
};
const FOLDER = { steps: "open `.sdd/_archive/001-order-report/`", expected: "the folder `.sdd/_archive/001-order-report/`" };
/** The demo runs of the rows, written into the tasks that their After names; `over` sets or removes those of a task. */
const runs = (p, over) => (p.runs = over);

// --- C007-TS-202 ---

const ALL_REPORTS = "`orders report --order 17`";
const allReports = (p) =>
  titles(p, {
    1: "The report of one order, which runs on its own", 2: "The report of a customer", 3: "The report of a day", 4: "The report of a month", 5: "The report of a product", 6: "The report of a region",
  });

export const ROWS = {
  "C007-TS-202": [
    edit((p) => milestone(p, 1, { goal: "One stored order is read and printed" })),
    edit((p) => {
      milestone(p, 1, { name: "First report", goal: "A report of a fixed list of two orders is printed; the list is a stand-in for the order store" });
      titles(p, { 1: "Fixed list of two orders, a stand-in for the order store", 2: "Command `orders report`, which prints that list", 3: "Read the order store in place of the list and select the orders of a customer" });
      row(p, 1, { steps: "`orders report`", expected: "2 lines: 17  Ana  42.50 and 18  Ben  50.00" });
    }),
    edit((p) => {
      setUpMilestone(p);
      setUp(p);
      exception(p, 1, "foundation", BEFORE_SET_UP, USAGE);
    }),
    lite(),
    edit((p) => {
      milestone(p, 1, { name: "Data", goal: "The tables of all order data exist" });
      titles(p, { 1: "Tables of orders and items", 2: "Tables of customers and payments; no command is built yet" });
      row(p, 1, { steps: "`sqlite3 orders.db .tables`", expected: "customers items orders payments" });
    }),
    edit((p) => {
      allReports(p);
      milestone(p, 1, { name: "All reports", goal: "All six reports of the change are printed", tasks: [1, 2, 3, 4, 5, 6] });
      milestone(p, 2, { name: "File", goal: "A report is written to a file", tasks: [7] });
      milestone(p, 3, { name: "Colours", goal: "A report is printed in colours", tasks: [8] });
      titles(p, { 7: "Option `--out` of the command", 8: "Option `--color` of the command" });
      p.tasks[7].deps = [6];
      p.tasks[8].deps = [7];
      for (const n of [1, 2, 3, 4, 5, 6]) p.tasks[n].deps = [];
      p.tasks[7].deps = [1, 2, 3, 4, 5, 6];
      p.list = [1, 2, 3, 4, 5, 6, 7, 8];
      p.note = "The six tasks of C001-M-01 are of equal size and do not depend on each other.";
      row(p, 1, { after: 6, steps: `1. ${ALL_REPORTS}<br>2. the same with the five other reports`, expected: "six reports, the first with the line 17  Ana  42.50" });
      row(p, 2, { after: 7, steps: "`orders report --order 17 --out r.txt`", expected: "the file r.txt" });
      row(p, 3, { after: 8, steps: "`orders report --order 17 --color`", expected: "the line in green" });
    }),
    lite((p) => {
      titles(p, { 1: "Parser layer of every report, words and options", 2: "Parser layer of every report, dates and ranges" });
      row(p, 1, { steps: "`node tools/parse.mjs reports.txt`", expected: "the parse tree of the file reports.txt" });
    }),
    edit((p) => {
      milestone(p, 1, { name: "Start", goal: "thinnest end-to-end path" });
      titles(p, { 1: "Design document of the report, data", 2: "Design document of the report, command" });
      row(p, 1, { steps: "open `docs/report-design.md`", expected: "the design of the report" });
    }),
    lite((p) => {
      allReports(p);
      for (const n of [1, 2, 3, 4, 5, 6]) p.tasks[n].deps = [];
      p.note = "The six tasks are of equal size and do not depend on each other; each builds one report.";
      p.rows = [{ ...p.rows[0], after: 6, steps: `1. ${ALL_REPORTS}<br>2. the same with the five other reports`, expected: "six reports, the first with the line 17  Ana  42.50" }];
    }),
    edit((p) => {
      p.milestones = [];
      p.rows = [];
      p.breakdown = true;
    }),
  ],

  // --- C007-TS-204 ---

  "C007-TS-204": [
    edit((p) => {
      milestone(p, 2, { name: "Filter by customer", goal: "The filter by customer works in store, calculation and command" });
      titles(p, { 3: "Filter by customer in the order store and in the calculation", 4: "Filter by customer in the command" });
      row(p, 2, { steps: "`orders report --customer Ana`", expected: "2 lines" });
    }),
    edit((p) => {
      milestone(p, 2, { name: "Date library", goal: "The date library is replaced" });
      titles(p, { 3: "Add the new date library", 4: "Remove the old date library" });
      exception(p, 2, "no-visible-effect", "The report prints the same dates before and after the replacement.");
    }),
    lite((p) => {
      titles(p, { 3: "Add up the orders of a month", 4: "Print the monthly total below the report", 5: "Select the orders of a customer", 6: "Option `--customer` of the command" });
      row(p, 2, { steps: "`orders report --order 17 --total 2026-03`", expected: "the line of order 17 and below it the total 2026-03  127.50", scenarios: "C001-TS-103" });
      row(p, 3, { steps: "`orders report --customer Ana`", expected: "2 lines: the orders 17 and 21 of Ana", scenarios: "C001-TS-102" });
    }),
    edit((p) => {
      release(p);
      row(p, 3, npmView);
    }),
    edit((p) => {
      close(p);
      row(p, 3, { steps: "`npm run evidence`", expected: "8 of 8 DoD items proven, 3 of 3 NFRs within threshold", scenarios: "C001-DOD-003, DOD-G-05" });
    }),
    lite((p) => {
      release(p);
      row(p, 3, npmView);
    }),
    edit((p) => {
      milestone(p, 1, { name: "Order report", goal: "Orders, customers and totals are printed", tasks: [1, 2, 3, 4, 5, 6] });
      p.milestones = p.milestones.slice(0, 1);
      p.rows = [{ ...p.rows[0], after: 6 }];
    }),
    lite((p) => {
      p.rows = p.rows.slice(0, 1);
    }),
    edit((p) => {
      milestone(p, 2, { name: "Store of three reports", goal: "The store of three further reports exists" });
      milestone(p, 3, { name: "Commands of three reports", goal: "The commands of the three further reports exist" });
      titles(p, { 3: "Store of the reports by day and by product", 4: "Store of the report by region", 5: "Commands of the reports by day and by product", 6: "Command of the report by region" });
      row(p, 2, { steps: "`orders report --order 17`", expected: 'the line "17  Ana  42.50"', scenarios: "C001-TS-101" });
      row(p, 3, { steps: "`orders report --region north`", expected: "3 lines: the orders of the region north" });
    }),
    lite((p) => {
      titles(p, { 5: "Calculation layer of the totals, sums", 6: "Calculation layer of the totals, rounding; no command uses it yet" });
      row(p, 3, { steps: "`node -e \"console.log(require('./calc').totals)\"`", expected: "the internal object { sums: Map(0) {}, scale: 2 }" });
    }),
    edit((p) => {
      milestone(p, 3, { name: "Vertical slice: storage", goal: "The storage of totals exists" });
      titles(p, { 5: "Table of monthly totals in the order store", 6: "Index of that table; no command reads it yet" });
      row(p, 3, { steps: "`sqlite3 orders.db \".schema totals\"`", expected: "the definition of the table totals" });
    }),
    edit((p) => {
      milestone(p, 3, { name: "Release", goal: "The calculation of a further report exists" });
      titles(p, { 5: "Calculation layer of the report by region, sums", 6: "Calculation layer of the report by region, rounding; nothing is published" });
      row(p, 3, { steps: "`node -e \"console.log(require('./calc').regions)\"`", expected: "the internal object { sums: Map(0) {}, scale: 2 }" });
    }),
  ],

  // --- C007-TS-206 ---

  "C007-TS-206": [
    edit((p) => {
      row(p, 1, { expected: "one order line: 17  Ana  42.50" });
      row(p, 2, { expected: "the lines of one customer: the orders 17 and 21 of Ana" });
      row(p, 3, { expected: "the monthly total: 2026-03  127.50" });
    }),
    edit((p) => {
      p.api = true;
      titles(p, { 2: "Request `GET /orders/17`, which answers with that order", 4: "Parameter `customer` of `GET /orders`", 6: "Request `GET /totals/2026-03`" });
      row(p, 1, { steps: "`GET /orders/17`", expected: "the JSON body of order 17: Ana, 42.50" });
      row(p, 2, { steps: "`GET /orders?customer=Ana`", expected: "the JSON body with 2 orders, 17 and 21" });
      row(p, 3, { steps: "`GET /totals/2026-03`", expected: "the JSON body with the total 127.50" });
      p.texts = {
        "C001-TS-101": "`GET /orders/17` answers with order 17, Ana, 42.50",
        "C001-TS-102": "`GET /orders?customer=Ana` answers with the 2 orders of Ana and no other order",
        "C001-TS-103": "`GET /totals/2026-03` answers with the total of that month",
      };
    }),
    edit((p) => {
      titles(p, { 5: "Add up the orders of a month, with the test cases `total of a month` and `empty month`", 6: "Option `--total`, with the test case `total printed`" });
      row(p, 3, { steps: "`npm test -- monthly-total`", expected: "3 passing cases, `total of a month`, `empty month` and `total printed`, which exist only once C001-T-005 and C001-T-006 are done" });
    }),
    edit((p) => {
      milestone(p, 1, { name: "Order report", goal: "Orders are printed", tasks: [1, 2, 3, 4, 5, 6] });
      p.milestones = p.milestones.slice(0, 1);
      p.rows = [{ ...p.rows[0], after: 6, expected: "the printed line of order 17: 17  Ana  42.50" }];
    }),
    edit((p) => {
      release(p);
      row(p, 3, npmView);
    }),
    edit((p) => {
      close(p, "Collect the evidence of the DoD items 1 to 4", "Collect the evidence of the DoD items 5 to 8");
      row(p, 3, { steps: "`npm run evidence`", expected: "8 of 8 DoD items proven", scenarios: "C001-DOD-003" });
    }),
    edit((p) => {
      release(p);
      row(p, 3, { steps: "`npm run verify-release`", expected: "0.3.0 published, all checks pass on it", scenarios: "C001-DOD-002, DOD-G-02" });
    }),
    edit((p) => {
      close(p, "Measure the NFRs 1 and 2", "Measure the NFR 3");
      row(p, 3, { steps: "`npm run measure`", expected: "3 of 3 NFRs within threshold", scenarios: "DOD-G-05" });
    }),
    edit((p) => {
      milestone(p, 2, { tasks: [3, 4, 5] });
      milestone(p, 3, { name: "Archive", goal: "The change is archived", tasks: [6] });
      titles(p, { 5: "Sort the orders of a customer by number" });
      archiveTask(p);
      row(p, 2, { after: 5 });
      row(p, 3, { steps: "1. open `.sdd/_archive/001-order-report/`<br>2. open `.sdd/_living/`", expected: "the folder `.sdd/_archive/001-order-report/` and the new entries in `_living/`", scenarios: "DOD-G-06" });
      runs(p, { 6: { step: ARCHIVE_STEP(6), entry: ARCHIVE_ENTRY(6) } });
    }),
    edit((p) => {
      release(p);
      row(p, 3, { steps: "`npx order-report@0.3.0 report --order 17`", expected: "the line order-report 0.3.0 and the line of order 17, 17  Ana  42.50", scenarios: "C001-TS-101" });
    }),
    edit((p) => {
      release(p);
      row(p, 3, { steps: "`npx order-report@0.3.0 report --order 17`", expected: "the line order-report 0.3.0 and the line of order 17, 17  Ana  42.50", scenarios: "C001-TS-101, C001-DOD-002" });
    }),
    edit((p) => row(p, 2, { expected: "2 lines: the orders 17 and 21 of Ana and no other order", scenarios: "C001-TS-102, C001-DOD-001" })),
    edit((p) => {
      release(p);
      row(p, 3, { ...npmView, scenarios: "C001-DOD-003" });
    }),
    edit((p) => {
      close(p, "Measure the NFRs 1 and 2", "Measure the NFR 3");
      row(p, 3, { steps: "`npm run measure`", expected: "3 of 3 NFRs within threshold", scenarios: "DOD-G-99" });
    }),
    edit((p) => row(p, 2, { scenarios: "C001-TS-103" })),
    edit((p) => row(p, 2, { scenarios: "C001-TS-102, C001-DOD-002" })),
    edit((p) => row(p, 2, { scenarios: "C001-DOD-001" })),
    edit((p) => row(p, 2, { scenarios: "DOD-G-02" })),
    lite((p) => {
      titles(p, { 3: "Filter by customer in the order store", 4: "Filter by customer in the command" });
      row(p, 2, { scenarios: "C001-DOD-001" });
    }),
    edit((p) => {
      milestone(p, 3, { name: "Release", goal: "The release notes are written" });
      titles(p, { 5: "Release notes of the report by order", 6: "Release notes of the report by customer; the version stays 0.2.0" });
      row(p, 3, { steps: "`orders --version`", expected: "`0.2.0`", scenarios: "C001-DOD-002" });
    }),
    edit((p) => row(p, 3, { steps: p.rows[1].steps, expected: p.rows[1].expected, scenarios: "C001-TS-103" })),
    edit((p) => row(p, 3, { steps: p.rows[1].steps, expected: "both orders that belong to the customer Ana, the numbers 17 and 21, one below the other", scenarios: "C001-TS-103" })),
    edit((p) => row(p, 2, { steps: "`orders --version`", expected: "`0.2.0`, the version of before this change" })),
    edit((p) => row(p, 2, { steps: "`npm test`", expected: "all tests pass" })),
    lite((p) => {
      row(p, 1, { steps: "1. `orders report --order 17`<br>2. `orders --help`", expected: "the line 17  Ana  42.50, then the help text of `orders`" });
      row(p, 2, { steps: "`orders --help`", expected: "the help text of `orders`" });
    }),
  ],

  // --- C007-TS-208 ---

  "C007-TS-208": [
    edit((p) => {
      setUpMilestone(p);
      setUp(p);
      exception(p, 1, "foundation", "no code of the report exists before the set-up", USAGE);
    }),
    edit((p) => {
      milestone(p, 2, { name: "New schema", goal: "The order table uses the new schema" });
      titles(p, { 3: "New schema of the order table", 4: "Move the rows of the order table to it" });
      exception(p, 2, "no-visible-effect", "the report prints the same lines before and after the move");
    }),
    edit((p) => {
      milestone(p, 3, { name: "Mail", goal: "The report is sent by mail" });
      titles(p, { 5: "Mail of the report", 6: "Option `--mail` of the command" });
      exception(p, 3, "external-dependency", "the mail account of the shop is not available before 2027-01-11");
    }),
    lite((p) => {
      setUp(p);
      exception(p, 1, "foundation", BEFORE_SET_UP, USAGE);
    }),
    edit(() => {}),
    edit((p) => {
      setUpMilestone(p);
      setUp(p);
      exception(p, 1, "foundation", BEFORE_SET_UP);
    }),
    edit((p) => {
      setUpMilestone(p);
      setUp(p);
      exception(p, 1, "foundation", BEFORE_SET_UP, { after: 2, steps: "read the schema document", expected: "the document describes the order table" });
    }),
    edit((p) => {
      titles(p, { 3: "Select the orders of a customer", 4: "The command `orders report --customer`" });
      milestone(p, 2, { name: "Customer", goal: "The command `orders report --customer` is added" });
      exception(p, 2, "foundation", "The other reports need the customer too.", { after: 4, steps: "`orders report --customer Ana`", expected: "the command ends without an error" });
    }),
    edit((p) => {
      milestone(p, 3, { name: "Total", goal: "A printed total is added to the report" });
      titles(p, { 5: "Add up the orders of the report", 6: "Print the total below the report" });
      exception(p, 3, "no-visible-effect", "the change is small");
    }),
    edit((p) => {
      milestone(p, 3, { name: "Prompt", goal: "An agent prompt that explains a report is added" });
      titles(p, { 5: "Agent prompt that explains a report", 6: "Command `orders explain`, which runs the prompt" });
      exception(p, 3, "external-dependency", "the demo would cost one paid model run");
    }),
  ],

  // --- C007-TS-210 ---

  "C007-TS-210": [
    edit(() => {}),
    edit((p) => {
      p.tasks[2].deps = [];
      p.tasks[3].deps = [1, 2];
      p.list = [2, 1, 3, 4, 5, 6];
      row(p, 1, { after: 1 });
    }),
    edit((p) => {
      p.tasks[3].deps = [1];
      p.tasks[2].deps = [1, 3];
      p.tasks[4].deps = [2, 3];
      p.list = [1, 3, 2, 4, 5, 6];
      row(p, 1, { after: 2 });
    }),
    edit((p) => {
      p.tasks[2].status = "dropped";
      p.tasks[3].deps = [1];
      p.list = [1, 3, 4, 5, 6];
      titles(p, { 1: "Read one stored order and print it with `orders report --order`" });
      row(p, 1, { after: 1 });
    }),
    edit((p) => {
      setUpMilestone(p);
      setUp(p);
      exception(p, 1, "foundation", BEFORE_SET_UP, USAGE);
    }),
    edit((p) => {
      titles(p, { 5: "Add up the orders of a month and print the sum with `--total`" });
      archiveTask(p);
      row(p, 3, { after: 5, expected: "the monthly total 2026-03  127.50" });
    }),
    edit((p) => {
      milestone(p, 2, { tasks: [3, 4, 5] });
      milestone(p, 3, { name: "Archive", goal: "The change is archived", tasks: [6] });
      titles(p, { 5: "Sort the orders of a customer by number" });
      archiveTask(p);
      row(p, 2, { after: 5 });
      row(p, 3, { ...FOLDER, scenarios: "DOD-G-06" });
      runs(p, { 6: { step: ARCHIVE_STEP(6), entry: ARCHIVE_ENTRY(6) } });
    }),
    lite((p) => {
      titles(p, { 3: "Select the orders of a customer", 4: "Add up the orders of a month", 5: "Options `--customer` and `--total` of the command", 6: "Register both options, so that the command accepts them" });
      row(p, 2, { after: 6 });
      row(p, 3, { after: 6 });
      runs(p, { 6: { step: STEP(6, "each row whose After names this task"), entry: ENTRY(6) } });
    }),
    lite(),
    edit((p) => {
      [1, 2, 3].forEach((n) => exception(p, n, "no-visible-effect", "The report prints the same lines before and after."));
      titles(p, { 1: "Rename the modules of the store", 2: "Move the store to a folder", 3: "Replace the date library", 4: "Remove the old date library", 5: "Split the calculation module", 6: "Remove the old calculation module" });
      milestone(p, 1, { name: "Store", goal: "The store is tidied" });
      milestone(p, 2, { name: "Dates", goal: "The date library is replaced" });
      milestone(p, 3, { name: "Calculation", goal: "The calculation is split" });
    }),
    edit((p) => {
      p.tasks[2].deps = [];
      p.tasks[3].deps = [1, 2];
      p.list = [2, 1, 3, 4, 5, 6];
    }),
    edit((p) => runs(p, { 4: { step: null, entry: ENTRY(4) } })),
    edit((p) => runs(p, { 4: { step: STEP(4), entry: null } })),
    edit((p) => {
      p.tasks[2].status = "dropped";
      p.tasks[3].deps = [1];
      p.list = [1, 3, 4, 5, 6];
      titles(p, { 1: "Read one stored order and print it with `orders report --order`" });
    }),
    edit((p) => {
      milestone(p, 3, { tasks: [5, 6, 7] });
      titles(p, { 7: "Option `--year` of the command, which prints the total of a year" });
      p.tasks[7].deps = [6];
      p.list = [1, 2, 3, 4, 5, 6, 7];
      p.note = "Revision: C001-T-007 was added to C001-M-03.";
    }),
    edit((p) => {
      p.rules.push("Run each milestone's demo.");
      runs(p, { 2: { step: null, entry: null } });
    }),
    lite((p) => row(p, 2, { after: 3 })),
    edit((p) => {
      titles(p, { 5: "Add up the orders of a month and print the sum with `--total`" });
      archiveTask(p);
      row(p, 3, { expected: "the monthly total 2026-03  127.50" });
    }),
    edit((p) => {
      milestone(p, 3, { name: "Release", goal: "Version 0.3.0 is published and the change archived" });
      titles(p, { 5: "Publish version 0.3.0" });
      archiveTask(p);
      row(p, 3, { ...FOLDER, scenarios: "DOD-G-06" });
      runs(p, { 6: { step: ARCHIVE_STEP(6), entry: ARCHIVE_ENTRY(6) } });
    }),
    edit((p) => {
      milestone(p, 3, { name: "Release", goal: "Version 0.3.0 is published and the change archived" });
      titles(p, { 5: "Publish version 0.3.0" });
      archiveTask(p);
      row(p, 3, { ...FOLDER, after: 5, scenarios: "DOD-G-06" });
    }),
    lite((p) => {
      titles(p, { 5: "Add up the orders of a month and print the sum with `--total`" });
      archiveTask(p);
      row(p, 3, { after: 6, steps: "1. `orders report --total 2026-03`<br>2. open `.sdd/_archive/001-order-report/`", expected: "the folder `.sdd/_archive/001-order-report/`", scenarios: "DOD-G-06" });
      runs(p, { 6: { step: ARCHIVE_STEP(6), entry: ARCHIVE_ENTRY(6) } });
    }),
    edit((p) => {
      milestone(p, 2, { tasks: [3, 4, 5] });
      milestone(p, 3, { name: "Archive", goal: "The change is archived", tasks: [6] });
      titles(p, { 5: "Add up the orders of a month and print the sum with `--total`" });
      archiveTask(p);
      row(p, 2, { after: 5 });
      row(p, 3, { expected: "the monthly total 2026-03  127.50" });
    }),
    edit((p) => {
      p.tasks[3].deps = [1];
      p.list = [1, 3, 4, 5, 6, 2];
    }),
    lite((p) => {
      p.tasks[5].deps = [];
      p.tasks[6].deps = [4, 5];
      p.list = [5, 1, 2, 3, 4, 6];
    }),
  ],
};

// --- Rendering ---

/** The demo runs of a plan: for each task that an After names its step and entry, unless the difference sets them. */
export function demoRuns(p) {
  const own = {};
  for (const r of p.rows) if (r.after !== null) own[r.after] = { step: STEP(r.after), entry: ENTRY(r.after) };
  return { ...own, ...(p.runs ?? {}) };
}

const cell = (s) => (s === "" || s === null ? "—" : s);

function demoTable(p) {
  const cols = p.lite ? ["After", "Steps", "Expected result", "Scenarios", "Reason", "Why"] : ["After", "Milestone", "Steps", "Expected result", "Scenarios", "Reason", "Why"];
  const rows = p.rows.map((r, i) => {
    const c = { After: r.after === null ? "—" : T(r.after), Milestone: M(i + 1), Steps: cell(r.steps), "Expected result": cell(r.expected), Scenarios: cell(r.scenarios), Reason: cell(r.reason), Why: cell(r.why) };
    return `| ${cols.map((x) => c[x]).join(" | ")} |`;
  });
  return [`| ${cols.join(" | ")} |`, `|${cols.map(() => "---|").join("")}`, ...rows].join("\n");
}

/** One case as full plan text. */
export function renderPlan(p) {
  const all = Object.keys(p.tasks).map(Number).sort((a, b) => a - b);
  const run = demoRuns(p);
  const task = (n) => {
    const t = p.tasks[n];
    const r = run[n] ?? {};
    return [
      `#### ${T(n)} — ${t.title}`, "", `- Status: ${t.status ?? "todo"}${t.archive ? " · archive task (it runs `sdd archive` for this change)" : ""}`, `- Depends on: ${t.deps.map(T).join(", ") || "—"}`,
      "- Verification:", `  - ${t.archive ? "`sdd status`" : "`npm test`"}`, ...(r.step ? [`  - ${r.step}`] : []), "- Done when:", `  - [ ] ${t.archive ? "The archive is committed" : "The tests of this task pass"}`, ...(r.entry ? [`  - [ ] ${r.entry}`] : []), "",
    ].join("\n");
  };
  const named = [...new Set(p.rows.flatMap((r) => r.scenarios.split(", ").filter((x) => x !== "")))];
  const texts = { ...TEXTS, ...(p.texts ?? {}) };
  return [
    ...(p.note ? [p.note, ""] : []),
    ...(p.lite
      ? ["### `20-plan/plan.md` (lite plan)", "", "**Strategy — Checkpoints** (the rows in their order: first row, second row, third row)", "", demoTable(p), "", "**Tasks**", ""]
      : [
          "### `20-plan/10-strategy.md` (full plan)", "", "**3. Milestones**", "", "| ID | Name | Goal | Exit criterion | Tasks |", "|---|---|---|---|---|",
          ...p.milestones.map((m, i) => `| ${M(i + 1)} | ${m.name} | ${m.goal} | The demo gives its result | ${m.tasks.map(T).join(", ")} |`), "", "**4. Demos**", "", demoTable(p), "",
          ...(p.breakdown ? ["### `20-plan/40-work-breakdown.md`", "", "| Task | Title | Depends on |", "|---|---|---|", ...all.map((n) => `| ${T(n)} | ${p.tasks[n].title} | ${p.tasks[n].deps.map(T).join(", ") || "—"} |`), ""] : []),
          "### Task files", "",
        ]),
    ...all.map(task),
    "### `20-plan/handoff.md`", "", "**Rules**", "", ...p.rules.map((r) => `- ${r}`), "", "**Ordered task list**", "", ...p.list.map((n, i) => `${i + 1}. ${T(n)} — ${p.tasks[n].title}`), "",
    "### Scenarios and DoD items that the rows name", "", ...(named.length === 0 ? ["None."] : ["| ID | Text |", "|---|---|", ...named.map((x) => `| ${x} | ${texts[x] ?? "none"} |`)]), "",
  ].join("\n");
}
