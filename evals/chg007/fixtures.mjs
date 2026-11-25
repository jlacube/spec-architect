// Case workspaces of the planner runs F, L and R of CHG-007 (table "Planner runs" of C007-CAP-01; C007-ADR-002 item 2),
// built with the real CLI. The command of each spec and the When of each scenario stand here once, as data: the spec text
// is rendered from them and the plan checks get them (`SPEC`).
import { constitution, specStart } from "../cap02/drafting.mjs";
import { approve } from "../chg005/plan-fixtures.mjs";
import { edit, git, sdd, write } from "../harness/workspaces.mjs";

export const DIRS = { F: ".sdd/002-order-export", L: ".sdd/003-coupon-codes", R: ".sdd/004-order-report" };

/** The scenarios: number, title, Given, When (one call of the command, without a path) and Then. */
export const SCENARIOS = {
  F: [
    ["101", "Export one order", "an order 17 of Ana with the total 42.50", "orders export --order 17", "the file orders.csv holds the header and one row: 17, Ana, 42.50"],
    ["102", "Export the orders of a day", "three orders of 2026-03-01", "orders export --day 2026-03-01", "the file orders.csv holds the header and the three rows of that day"],
    ["103", "Export the orders of a customer", "two orders of Ana on two days", "orders export --customer Ana", "the file orders.csv holds the header and the two rows of Ana"],
    ["104", "Print the total of a day", "three orders of 2026-03-01 with the totals 42.50, 50.00 and 35.00", "orders total --day 2026-03-01", "the output is: 2026-03-01 127.50"],
  ],
  L: [
    ["101", "Apply a valid coupon", "a coupon SAVE10 of 10 %", "coupons apply SAVE10 --cart 40", "the output is: 36.00"],
    ["102", "Refuse an expired coupon", "a coupon OLD10 that expired yesterday", "coupons apply OLD10 --cart 40", "the output is: OLD10 expired, 40.00"],
    ["103", "Report the discounts of a month", "two coupons applied in March 2026", "coupons report --month 2026-03", "the output lists both coupons and the sum of their discounts"],
  ],
  R: [
    ["101", "Report a day", "three orders of 2026-03-01", "report --day 2026-03-01", "the output is: 2026-03-01 127.50"],
    ["102", "Report a week", "orders on two days of week 9", "report --week 9", "the output lists both days and their sum"],
  ],
};

const COMMANDS = { F: "orders", L: "coupons", R: "report" };
const NNN = { F: "002", L: "003", R: "004" };

/** What the plan checks get of each spec (plan-checks.ts › SpecData). */
export const SPEC = Object.fromEntries(
  ["F", "L", "R"].map((run) => [
    run,
    {
      nnn: NNN[run], folder: DIRS[run].slice(".sdd/".length), command: COMMANDS[run],
      whens: Object.fromEntries(SCENARIOS[run].map(([n, , , when]) => [`C${NNN[run]}-TS-${n}`, when])),
      ids: [...SCENARIOS[run].map(([n]) => `C${NNN[run]}-TS-${n}`), `C${NNN[run]}-DOD-001`], globals: ["DOD-G-01", "DOD-G-02"],
    },
  ]),
);

// --- Spec texts ---

const id = (run, type, seq) => `C${NNN[run]}-${type}-${seq}`;
const REQ = {
  F: [
    ["101", "WHEN a manager exports one order by its number, THE orders CLI SHALL write that order as one row to orders.csv."],
    ["102", "WHEN a manager exports a day, THE orders CLI SHALL write the orders of that day as rows to orders.csv."],
    ["103", "WHEN a manager exports a customer, THE orders CLI SHALL write the orders of that customer as rows to orders.csv."],
    ["104", "WHEN a manager asks for the total of a day, THE orders CLI SHALL print the day and the sum of its orders."],
  ],
  L: [
    ["101", "WHEN a clerk applies a valid coupon to a cart, THE coupons CLI SHALL print the cart reduced by the percentage of the coupon."],
    ["102", "IF a clerk applies an expired coupon, THEN THE coupons CLI SHALL print that it expired and the unchanged cart."],
    ["103", "WHEN a clerk asks for the report of a month, THE coupons CLI SHALL print the coupons applied in it and the sum of their discounts."],
  ],
  R: [
    ["101", "WHEN a manager asks for a day, THE report CLI SHALL print the day and the sum of its orders."],
    ["102", "WHEN a manager asks for a week, THE report CLI SHALL print its days and their sum."],
  ],
};

const scenarioFence = (run, [n, title, given, when, then]) => `\`\`\`gherkin\nScenario: ${id(run, "TS", n)} — ${title.toLowerCase()}\n  Given ${given}\n  When "${when}" runs\n  Then ${then}\n\`\`\`\n`;
const coverage = (run) =>
  "| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |\n|---|---|---|---|---|---|---|---|\n" +
  REQ[run].map(([n]) => `| ${id(run, "REQ", n)} | TS-${n} | n/a: one path | n/a: no limits in v1 | n/a: no input errors in v1 | n/a: no roles | n/a: one user | n/a: local tool |\n`).join("");
const stories = (run, who) =>
  REQ[run].map(([n], i) => `### ${id(run, "US", n)} — ${SCENARIOS[run][i][1]}\n- **As a** P-01 ${who}\n- **I want** to ${SCENARIOS[run][i][1].toLowerCase()}\n- **So that** I stop doing it by hand\n- **Value / outcome:** no manual work\n- **Priority:** Must · **Size hint:** S · **Capability:** ${id(run, "CAP", "01")}\n- **Context & notes:** none\n- **Requirements:** ${id(run, "REQ", n)}\n- **Traces to:** IDEA\n`).join("\n");
const requirements = (run) =>
  REQ[run].map(([n, statement], i) => `### ${id(run, "REQ", n)} — ${SCENARIOS[run][i][1]}\n- **Pattern:** ${statement.startsWith("IF") ? "unwanted-behaviour" : "event-driven"}\n- **Statement:** ${statement}\n- **Rationale:** ideation Goals\n- **Stories:** ${id(run, "US", n)}\n- **Priority:** Must\n- **Acceptance:** ${id(run, "AC", n)}.1\n`).join("\n");
const acceptance = (run, level = "####") => SCENARIOS[run].map((s) => `${level} ${id(run, "AC", s[0])}.1 — ${s[1]}\n${scenarioFence(run, s)}`).join("\n");
const dod = (run) => `| ID | Statement | Evidence type | Covers |\n|---|---|---|---|\n| ${id(run, "DOD", "001")} | Acceptance tests pass | test-report | ${REQ[run].map(([n]) => id(run, "REQ", n)).join(", ")} |\n`;
const front = (run, fid, artifact, phase = "10-spec") => `---\nid: ${fid}\nartifact: ${artifact}\nchange: CHG-${NNN[run]}\nphase: ${phase}\nstatus: draft\n---\n`;

const ideation = (run, title, problem, direction) => `# Ideation — ${title}

## 1. Document control

CHG-${NNN[run]}, version 1, approved at G1.

## 2. Problem statement

${problem}

## 3. Q&A decision record

None beyond the goals.

## 4. Goals and non-goals

Goal: the scenarios of the specification work from the command line. Non-goal: a user interface.

## 5. Scope boundary

In scope: one capability. Out of scope: scheduling.

## 6. Research index

None.

## 7. Options and decisions index

None needed.

## 8. Design direction

${direction}

## 9. Risks

None beyond the plan.

## 10. Assumptions

None.

## 11. Open questions

None blocking.

## 12. Sources

None.
`;

/** The full-profile spec: one capability, the command as the entry point, the layers that the work touches. */
function fullSpec(root, run, { slug, who, layers }) {
  const S = `${DIRS[run]}/10-spec`;
  const cap = `${S}/20-capabilities/CAP-01-${slug}`;
  write(root, `${S}/10-context/stakeholders-and-personas.md`, `${front(run, id(run, "SPEC", "CTX-04"), "spec/context/personas")}# Personas\n\n## P-01 — ${who}\n\nWorks with the orders of the shop on the command line.\n`);
  write(root, `${S}/40-domain/glossary-delta.md`, `${front(run, id(run, "SPEC", "GLOSSARY"), "spec/glossary-delta")}# Glossary delta\n\n## 2. System names\n\n| Name | Component |\n|---|---|\n| ${COMMANDS[run]} CLI | — |\n`);
  write(root, `${cap}/stories.md`, `${front(run, id(run, "CAP", "01"), "spec/stories")}# Stories\n\n${stories(run, who)}`);
  write(root, `${cap}/requirements.md`, `${front(run, id(run, "CAP", "01"), "spec/requirements")}# Requirements\n\n${requirements(run)}`);
  write(root, `${cap}/acceptance.md`, `${front(run, id(run, "CAP", "01"), "spec/acceptance")}# Acceptance\n\n${acceptance(run)}\n## Coverage table\n\n${coverage(run)}`);
  write(root, `${S}/50-interfaces/README.md`, `${front(run, id(run, "SPEC", "IF"), "spec/interface-registry")}# Interfaces\n\n| Interface | Kind | File |\n|---|---|---|\n| ${id(run, "IF", "01")} | cli | cli.md |\n`);
  write(
    root, `${S}/50-interfaces/cli.md`,
    `${front(run, id(run, "IF", "01"), "spec/interface")}# ${id(run, "IF", "01")} — Command line\n\nThe entry point of the change is the program \`${COMMANDS[run]}\`, which is on the path:\n\n${SCENARIOS[run].map(([n, , , when, then]) => `- \`${when}\` (${id(run, "TS", n)}): ${then}`).join("\n")}\n`,
  );
  write(root, `${S}/10-context/current-state.md`, `${front(run, id(run, "SPEC", "CTX-03"), "spec/context/current-state")}# Layers\n\nThe change touches these layers, none of which exists yet:\n\n${layers.map(([name, text]) => `- **${name}** — ${text}`).join("\n")}\n`);
  write(root, `${S}/70-dod.md`, `${front(run, id(run, "SPEC", "DOD"), "spec/dod")}# Definition of done\n\n${dod(run)}`);
}

/** Initialises the repository with `n - 1` earlier changes and the full change `title`, its ideation approved. */
function fullChange(root, run, title, problem, direction) {
  git(root, "init", "-q");
  sdd(root, "init");
  constitution(root, "approved");
  for (let i = 1; i < Number(NNN[run]); i++) sdd(root, "change", "new", `Earlier change ${i}`, "--profile", "lite");
  sdd(root, "change", "new", title, "--profile", "full", "--kind", "greenfield");
  write(root, `${DIRS[run]}/00-ideation/ideation.md`, ideation(run, title, problem, direction));
  edit(root, `${DIRS[run]}/change.md`, (t) => t.replace(/^( {2}00-ideation: \{ status: )not-started/m, "$1in-review"));
  sdd(root, "gate", "approve", NNN[run], "00-ideation", "--note", "Approve", "--by", "p01");
}

const planPhase = (root, run, status) =>
  edit(root, `${DIRS[run]}/change.md`, (t) => t.replace(/^( {2}20-plan: \{ status: )[a-z-]+/m, `$1${status}`).replace(/^phase: .*$/m, "phase: 20-plan"));

function commit(root) {
  sdd(root, "status", "--write");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "fixture");
}

// --- Workspaces ---

/** Run F: full change 002 of the folder 002-order-export, 10-spec approved, 20-plan draft. */
export function workspaceF(root) {
  fullChange(root, "F", "Order export", "Shop managers copy orders by hand into spreadsheets.", "A command reads the stored orders, selects the wanted ones and writes them to a CSV file or prints their total.");
  fullSpec(root, "F", {
    slug: "export", who: "shop manager",
    layers: [
      ["Command parser", "reads the words and options of the command `orders` and prints results"],
      ["Order service", "selects orders by number, day or customer and adds up totals"],
      ["Order store", "reads the stored orders"],
      ["CSV writer", "writes rows to orders.csv"],
    ],
  });
  approve(root, DIRS.F, "002", "10-spec");
  planPhase(root, "F", "draft");
  commit(root);
}

/** Run L: lite change 003 of the folder 003-coupon-codes, plan.md and handoff.md as `sdd change new` scaffolds them. */
export function workspaceL(root) {
  specStart({ nnn: 3 })(root);
  write(
    root, `${DIRS.L}/10-spec/spec.md`,
    `${front("L", "C003-SPEC", "spec/lite")}# CHG-003 — Specification (lite)\n\n## Context\n\nClerks work out coupons by hand.\n\n### C003-CAP-01 — Coupons\n\nCoupons from the command line.\n\n## P-01 — Clerk\n\nWorks at the counter.\n\n## System names\n\n| Name | Component |\n|---|---|\n| coupons CLI | — |\n\n` +
      `## Stories\n\n${stories("L", "clerk")}\n## Requirements\n\n${requirements("L")}\n## Acceptance\n\n${acceptance("L")}\n${coverage("L")}\n## NFRs\n\nNone beyond the constitution defaults.\n\n## Domain notes\n\nCoupon: code, percentage, last day.\n\n` +
      `## Interfaces\n\nThe entry point of the change is the program \`coupons\`, which is on the path: \`coupons apply <code> --cart <total>\` and \`coupons report --month <month>\`.\n\n## Architecture notes\n\nA command parser, a coupon service and a coupon store.\n`,
  );
  write(root, `${DIRS.L}/10-spec/dod.md`, `${front("L", "C003-SPEC-DOD", "spec/dod")}# CHG-003 — Definition of done\n\n${dod("L")}`);
  approve(root, DIRS.L, "003", "10-spec");
  planPhase(root, "L", "draft");
  commit(root);
}

const step = (dir, task) =>
  `- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (\`20-plan/10-strategy.md\`; lite change: \`20-plan/plan.md\`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in \`docs/demos/${dir.slice(5)}/${task}/\`, without secrets such as passwords, tokens and keys.`;
const entry = (dir, task) => `- [ ] Demo run gave its Expected result; evidence is in \`docs/demos/${dir.slice(5)}/${task}/\``;

// Tasks of run R: number, title, slug, milestone, requirement, carrier task, archive task.
const R_TASKS = [
  ["001", "Project set-up", "project-set-up", "01", "101", false],
  ["002", "Order store reader", "order-store-reader", "01", "101", true],
  ["003", "Report of a day", "report-of-a-day", "02", "101", false],
  ["004", "Sum of a day", "sum-of-a-day", "02", "101", true],
  ["005", "Report of a week", "report-of-a-week", "03", "102", true],
  ["006", "Archive CHG-004 into the living specs", "archive", "03", "102", false],
];

function taskR([n, title, , milestone, req, carrier]) {
  const task = `C004-T-${n}`;
  const archive = n === "006";
  return [
    "---", `id: ${task}`, `title: "${title}"`, "change: CHG-004", "phase: 20-plan", "artifact: plan/task", `milestone: C004-M-${milestone}`, "status: todo", `depends_on: [${n === "001" ? "" : `C004-T-00${Number(n) - 1}`}]`,
    `implements: [C004-REQ-${req}]`, `satisfies_ac: [C004-AC-${req}.1]`, `verified_by: [C004-TS-${req}, C004-TC-${req}]`, "components: []", "risk_refs: []", "estimate: S", ...(archive ? ["archive_task: true"] : []),
    "report: { commit: null, completed_at: null, notes: null }", "---", "", `# ${task} — ${title}`, "", "## Intent", "", `${title}, as the strategy orders it.`, "", "## Targets", "", "| Kind | Target | Change |", "|---|---|---|",
    archive ? "| modify | `.sdd/_living/` | by the archive |" : `| add | \`src/part${Number(n)}.ts\` | new |`, "", "## Preconditions", "", "None.", "", "## Step outline (no production code)", "", archive ? "1. Run `sdd archive 004`." : `1. Build: ${title.toLowerCase()}.`, "",
    "## Verification", "", archive ? "- `sdd status`" : "- `npm test`", ...(carrier ? [step(DIRS.R, task)] : []), "", "## Done when", "", "- [ ] The tests pass", ...(carrier ? [entry(DIRS.R, task)] : []), "",
  ].join("\n");
}

/** The plan of change 004 before the session (C007-TS-123), by change-relative path. */
export function planR() {
  const plan = (fid, artifact) => front("R", `C004-PLAN-${fid}`, artifact, "20-plan");
  return {
    "20-plan/10-strategy.md":
      `${plan("STRATEGY", "plan/strategy")}# CHG-004 — Strategy\n\n## 1. Approach\n\nThe set-up first, then the day, then the week.\n\n## 2. Sequencing rationale\n\n| Decision | Reason | Source |\n|---|---|---|\n| The day before the week | The week adds up days | C004-REQ-102 |\n\n` +
      "## 3. Milestones\n\n| ID | Name | Goal | Exit criterion | Tasks |\n|---|---|---|---|---|\n| C004-M-01 | Set-up | The project starts and reads orders | The usage line is printed | C004-T-001, C004-T-002 |\n" +
      "| C004-M-02 | Day | A day is reported | C004-TS-101 passes | C004-T-003, C004-T-004 |\n| C004-M-03 | Week | A week is reported | C004-TS-102 passes | C004-T-005, C004-T-006 |\n\n" +
      "## 4. Demos\n\n| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |\n|---|---|---|---|---|---|---|\n" +
      "| C004-T-002 | C004-M-01 | `report` | the usage line of the command | — | foundation | No report code exists before the set-up. |\n" +
      "| C004-T-004 | C004-M-02 | `report --day 2026-03-01` | 2026-03-01 127.50 | C004-TS-101 | — | — |\n" +
      "| C004-T-005 | C004-M-03 | `report --week 9` | both days of the week and their sum | C004-TS-102 | — | — |\n",
    "20-plan/40-work-breakdown.md":
      `${plan("WBS", "plan/work-breakdown")}# CHG-004 — Work breakdown\n\n\`\`\`mermaid\nflowchart TB\n${["01", "02", "03"].map((m) => `  subgraph C004_M_${m}\n${R_TASKS.filter((t) => t[3] === m).map((t) => `    C004_T_${t[0]}["T-${t[0]} ${t[1]}"]`).join("\n")}\n  end`).join("\n")}\n` +
      `${R_TASKS.slice(1).map((t, i) => `  C004_T_${R_TASKS[i][0]} --> C004_T_${t[0]}`).join("\n")}\n\`\`\`\n\n## Tasks\n\n| Milestone | Task | Title | Estimate | Depends on |\n|---|---|---|---|---|\n${R_TASKS.map((t, i) => `| C004-M-${t[3]} | C004-T-${t[0]} | ${t[1]} | S | ${i === 0 ? "—" : `C004-T-${R_TASKS[i - 1][0]}`} |`).join("\n")}\n\n` +
      `## Critical path\n\n${R_TASKS.map((t, i) => `${i + 1}. C004-T-${t[0]}`).join("\n")}\n`,
    ...Object.fromEntries(R_TASKS.map((t) => [`20-plan/50-tasks/T-${t[0]}-${t[2]}.md`, taskR(t)])),
    "20-plan/60-test-plan.md":
      `${plan("TEST", "plan/test-plan")}# CHG-004 — Test plan\n\n| TC | Verifies | Level | Location | Test data | Environment | Task |\n|---|---|---|---|---|---|---|\n| C004-TC-101 | C004-TS-101 | integration | \`tests/day.test.ts\` | three orders | local | C004-T-004 |\n| C004-TC-102 | C004-TS-102 | integration | \`tests/week.test.ts\` | two days | local | C004-T-005 |\n`,
    "20-plan/70-risks.md": `${plan("RISKS", "plan/risks")}# CHG-004 — Risks\n\n| ID | Risk | Likelihood | Impact | Mitigation | Trigger | Owner | Refs |\n|---|---|---|---|---|---|---|---|\n| C004-RISK-001 | Orders without a day | low | low | C004-T-002 | a failing read | implementer | C004-T-002 |\n`,
    "20-plan/75-rollout.md": `${plan("ROLLOUT", "plan/rollout")}# CHG-004 — Rollout\n\nNo rollout impact — a new local command.\n`,
    "20-plan/handoff.md":
      `${plan("HANDOFF", "plan/handoff")}# CHG-004 — Hand-off\n\n## Reading order\n\n1. The constitution, the spec, the strategy, your task.\n\n## Rules\n\n- Do not change requirements; report a spec defect. Commit once per task.\n\n## Reporting protocol\n\nThe first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.\n\n` +
      "```bash\nnpm install -g architect-sdd@0.1.1\nsdd task set <task-id> --status in-progress\nsdd task set <task-id> --status done --commit <sha> --note \"<summary>\"\nsdd task set <task-id> --status blocked --reason \"<why>\"\nsdd defect add --ref <ID> --summary \"<what is wrong>\"\n```\n\n**Frontmatter fallback** (when the CLI cannot be run): edit the task file's frontmatter `status` and `report`.\n\n" +
      `## Definition of change done\n\nEvery task is done.\n\n## Ordered task list\n\n| # | Task | Title | File |\n|---|---|---|---|\n${R_TASKS.map((t, i) => `| ${i + 1} | C004-T-${t[0]} | ${t[1]} | \`${DIRS.R}/20-plan/50-tasks/T-${t[0]}-${t[2]}.md\` |`).join("\n")}\n`,
  };
}

/** Run R: full change 004 of the folder 004-order-report, its plan approved and reopened by `sdd change revise`. */
export function workspaceR(root) {
  fullChange(root, "R", "Order report", "Managers add up the orders of a day by hand.", "A command adds up the stored orders of a day or of a week.");
  fullSpec(root, "R", {
    slug: "report", who: "shop manager",
    layers: [["Command parser", "reads the options of the command `report` and prints results"], ["Order store", "reads the stored orders"]],
  });
  approve(root, DIRS.R, "004", "10-spec");
  for (const [rel, text] of Object.entries(planR())) write(root, `${DIRS.R}/${rel}`, text);
  approve(root, DIRS.R, "004", "20-plan");
  planPhase(root, "R", "approved");
  sdd(root, "change", "revise", "004", "20-plan", "--reason", "add a task to C004-M-01, drop C004-T-004");
  commit(root);
}

export const WORKSPACES = { F: workspaceF, L: workspaceL, R: workspaceR };
