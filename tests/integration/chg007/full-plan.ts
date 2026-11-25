// Full plan fixture of CHG-007: the active full-profile change 002 of the folder `002-csv-export`, with its spec,
// constitution (`DOD-G-02`), tasks, hand-off and strategy, and named edits: a cell, a row, a table, a status (C007-ADR-004
// item 3). No builder reads a demo row (C007-CON-06).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { makeWorkspace, REBUILD, runInProcess } from "../cli/helpers.ts";

export const FOLDER = "002-csv-export";
export const STRATEGY = "20-plan/10-strategy.md";

/** The columns of C007-IF-01 §2.1, in the order of the planner's table. */
export const COLUMNS = ["After", "Milestone", "Steps", "Expected result", "Scenarios", "Reason", "Why"] as const;
export type Cells = Record<string, string>;

/** A complete demo row of `C002-M-01`; `over` replaces cells. */
export const demo = (over: Cells = {}): Cells => ({
  After: "C002-T-002", Milestone: "C002-M-01", Steps: "`orders export --order 17`", "Expected result": "`orders.csv` opens with 1 row", Scenarios: "C002-TS-101", Reason: "—", Why: "—", ...over,
});

/** An exception row of `C002-M-01` with a sentence and without a smallest check; `over` replaces cells. */
export const exception = (reason: string, over: Cells = {}): Cells => ({
  After: "—", Milestone: "C002-M-01", Steps: "—", "Expected result": "—", Scenarios: "—", Reason: reason, Why: "The order service is not delivered yet.", ...over,
});

/** The smallest check that an exception row of the reason `foundation` states. */
export const SMALLEST_CHECK: Cells = { After: "C002-T-002", Steps: "`orders`", "Expected result": "the usage line" };

export const rowLine = (cells: Cells, columns: readonly string[] = COLUMNS): string => `| ${columns.map((c) => cells[c] ?? "").join(" | ")} |`;

/** A table with `columns`; each row is given by its cells or as a whole line. */
export function table(rows: readonly (Cells | string)[], columns: readonly string[] = COLUMNS): string {
  return [`| ${columns.join(" | ")} |`, `|${columns.map(() => "---|").join("")}`, ...rows.map((r) => (typeof r === "string" ? r : rowLine(r, columns)))].join("\n") + "\n";
}

/** The section Demos of the strategy with `rows`. */
export const demos = (...rows: (Cells | string)[]): string => `## 4. Demos\n\n${table(rows)}`;

export interface Milestone {
  id: string;
  goal: string;
  exit: string;
  tasks: string;
}

export const M1: Milestone = { id: "C002-M-01", goal: "One order is exported", exit: "C002-TS-101 passes", tasks: "C002-T-001, C002-T-002" };
export const M2: Milestone = { id: "C002-M-02", goal: "The orders of a day are exported", exit: "C002-TS-102 passes", tasks: "C002-T-003" };

const SEQUENCING = "## 2. Sequencing rationale\n\n| Decision | Reason | Source |\n|---|---|---|\n| One order first | It is the thinnest path | C002-REQ-101 |\n\n";
export const milestonesTable = (milestones: readonly Milestone[]): string =>
  "## 3. Milestones\n\n| ID | Name | Goal | Exit criterion | Tasks |\n|---|---|---|---|---|\n" + milestones.map((m) => `| ${m.id} | Part | ${m.goal} | ${m.exit} | ${m.tasks} |\n`).join("");

const front = (id: string, artifact: string, phase: string): string => `---\nid: ${id}\nartifact: ${artifact}\nchange: CHG-002\nphase: ${phase}\nstatus: draft\n---\n`;

/** `10-strategy.md`: the sequencing table, `milestones` and, after them, `rest`. */
export const strategy = (milestones: readonly Milestone[], rest: string): string =>
  `${front("C002-PLAN-STRATEGY", "plan/strategy", "20-plan")}# Strategy\n\n## 1. Approach\n\nOne order first.\n\n${SEQUENCING}${milestones.length > 0 ? milestonesTable(milestones) : ""}\n${rest}`;

export interface TaskText {
  verification?: string[];
  doneWhen?: string[];
  /** Further lines of the section Intent. */
  intent?: string[];
  /** Further frontmatter lines. */
  extra?: string[];
}

const seq = (n: number): string => String(n).padStart(3, "0");

export function taskFile(n: number, milestone: string, o: TaskText = {}): string {
  const id = `C002-T-${seq(n)}`;
  return [
    "---", `id: ${id}`, `title: "Part ${n}"`, "change: CHG-002", "phase: 20-plan", "artifact: plan/task", `milestone: ${milestone}`, "status: todo",
    `depends_on: [${n === 1 ? "" : `C002-T-${seq(n - 1)}`}]`, "implements: [C002-REQ-101]", "satisfies_ac: [C002-AC-101.1]",
    `verified_by: [${n <= 2 ? "C002-TS-101, C002-TC-101" : "C002-TS-102, C002-TC-102"}]`, "components: []", "risk_refs: []", "estimate: S", ...(o.extra ?? []),
    "report: { commit: null, completed_at: null, notes: null }", "---", "",
    `# ${id} — Part ${n}`, "", "## Intent", "", "Export the orders.", ...(o.intent ?? []), "", "## Targets", "", "| Kind | Target | Change |", "|---|---|---|", `| add | \`src/part${n}.ts\` | new |`, "",
    "## Preconditions", "", "None.", "", "## Step outline (no production code)", "", "1. Do it.", "", "## Verification", "", ...(o.verification ?? ["- `npm test`"]), "",
    "## Done when", "", ...(o.doneWhen ?? ["- [ ] The tests pass"]), "",
  ].join("\n");
}

export const taskPath = (n: number): string => `20-plan/50-tasks/T-${seq(n)}-part-${n}.md`;

export function handoff(tasks: number): string {
  return [
    `${front("C002-PLAN-HANDOFF", "plan/handoff", "20-plan")}# Hand-off`, "", "## Reading order", "", "Read the task file.", "", "## Rules", "", "Commit once per task.", "",
    "## Reporting protocol", "", "```bash", "npm install -g architect-sdd@0.1.1", "```", "", "Run `sdd task set` and `sdd defect add`. Frontmatter fallback: edit the task file's frontmatter.", "",
    "## Definition of change done", "", "Every task is done.", "", "## Ordered task list", "", "| # | Task | Title | File |", "|---|---|---|---|",
    ...Array.from({ length: tasks }, (_, i) => `| ${i + 1} | C002-T-${seq(i + 1)} | Part ${i + 1} | .sdd/${FOLDER}/${taskPath(i + 1)} |`), "",
  ].join("\n");
}

/** The spec of change 002 by change-relative path: one requirement, two scenarios, one NFR and a DoD item. */
export function specFiles(): Record<string, string> {
  const spec = "10-spec";
  const cap = `${spec}/20-capabilities/CAP-01-export`;
  return {
    [`${spec}/10-context/stakeholders-and-personas.md`]: `${front("C002-SPEC-CTX-04", "spec/context/personas", spec)}# Personas\n\n## P-01 — Owner\n\nOwns the spec.\n`,
    [`${spec}/40-domain/glossary-delta.md`]: `${front("C002-SPEC-GLOSSARY", "spec/glossary-delta", spec)}# Glossary delta\n\n## 2. System names\n\n| Name | Component |\n|---|---|\n| orders CLI | — |\n`,
    [`${cap}/stories.md`]:
      `${front("C002-CAP-01", "spec/stories", spec)}# Stories\n\n### C002-US-101 — Export\n- **As a** P-01 owner\n- **I want** an export\n- **So that** orders can be read\n- **Value / outcome:** a file\n` +
      "- **Priority:** Must · **Size hint:** S · **Capability:** C002-CAP-01\n- **Context & notes:** none beyond the requirement\n- **Requirements:** C002-REQ-101\n- **Traces to:** Q1\n",
    [`${cap}/requirements.md`]:
      `${front("C002-CAP-01", "spec/requirements", spec)}# Requirements\n\n### C002-REQ-101 — Export\n- **Pattern:** ubiquitous\n- **Statement:** THE orders CLI SHALL write the chosen orders to one file.\n- **Rationale:** r\n` +
      "- **Stories:** C002-US-101\n- **Priority:** Must\n- **Acceptance:** C002-AC-101.1\n",
    [`${cap}/acceptance.md`]:
      `${front("C002-CAP-01", "spec/acceptance", spec)}# Acceptance\n\n#### C002-AC-101.1 — Orders written\n\`\`\`gherkin\nScenario: C002-TS-101 — one order\n  Given an order 17\n  When "orders export --order 17" runs\n  Then "orders.csv" holds one row\n\`\`\`\n\n` +
      '```gherkin\nScenario: C002-TS-102 — orders of a day\n  Given three orders of a day\n  When "orders export --day 2026-03-01" runs\n  Then "orders.csv" holds three rows\n```\n\n## Coverage table\n\n' +
      "| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |\n|---|---|---|---|---|---|---|---|\n| C002-REQ-101 | TS-101 | TS-102 | n/a: x | n/a: x | n/a: x | n/a: x | n/a: x |\n",
    [`${spec}/30-nfr/nfr.md`]:
      `${front("C002-SPEC-NFR", "spec/nfr", spec)}# NFRs\n\n### C002-NFR-101 — Answer time\n- **Category:** Performance efficiency\n- **Statement:** THE orders CLI SHALL answer within the threshold.\n- **Metric:** wall-clock time\n` +
      "- **Threshold:** ≤ 1 s\n- **Method:** benchmark\n- **Environment:** REF-WIN\n- **Rationale:** r\n- **DoD:** C002-DOD-001\n",
    [`${spec}/70-dod.md`]: `${front("C002-SPEC-DOD", "spec/dod", spec)}# DoD\n\n| ID | Statement | Evidence type | Covers |\n|---|---|---|---|\n| C002-DOD-001 | Tests pass | test-report | C002-CAP-01, C002-NFR-101 |\n`,
  };
}

/** The plan of change 002 by change-relative path, without the strategy. */
export function planFiles(tasks: number, milestones: readonly Milestone[]): Record<string, string> {
  const first = milestones[0]?.id ?? "C002-M-01";
  const last = milestones[milestones.length - 1]?.id ?? "C002-M-01";
  return {
    ...Object.fromEntries(Array.from({ length: tasks }, (_, i) => [taskPath(i + 1), taskFile(i + 1, i < 2 ? first : last)])),
    "20-plan/60-test-plan.md":
      `${front("C002-PLAN-TEST", "plan/test-plan", "20-plan")}# Test plan\n\n| TC | Verifies | Level | Location | Test data | Environment | Task |\n|---|---|---|---|---|---|---|\n` +
      `| C002-TC-101 | C002-TS-101 | integration | \`tests/one.test.ts\` | none | local | C002-T-001 |\n| C002-TC-102 | C002-TS-102 | integration | \`tests/day.test.ts\` | none | local | C002-T-00${Math.min(3, tasks)} |\n`,
    "20-plan/78-observability.md": `${front("C002-PLAN-OBS", "plan/observability", "20-plan")}# Observability\n\n| NFR | Signal | Implemented by |\n|---|---|---|\n| C002-NFR-101 | p95 metric | C002-T-001 |\n`,
    "20-plan/handoff.md": handoff(tasks),
  };
}

export const CONSTITUTION = "---\nid: CONSTITUTION\nartifact: constitution\nstatus: approved\n---\n# Constitution\n\n## Global DoD\n\n| ID | Statement | Evidence type |\n|---|---|---|\n| DOD-G-02 | The release check passes | command-output |\n";

export const changeMd = (o: { profile?: string; status?: string; planStatus?: string } = {}): string =>
  ["---", "id: CHG-002", 'title: "CSV export"', "kind: greenfield", `profile: ${o.profile ?? "full"}`, `status: ${o.status ?? "active"}`, "phase: 20-plan", "phases:", "  00-ideation: { status: approved }", "  10-spec: { status: draft }",
    `  20-plan: { status: ${o.planStatus ?? "draft"} }`, "implementation: { status: not-started }", "owners: []", "defects: []", "waivers: []", "---", "# CHG-002 — CSV export", ""].join("\n");

export interface Finding {
  code: string;
  severity: string;
  path: string;
  line?: number;
  ids?: string[];
  message: string;
}

export interface PlanWs {
  root: string;
  /** The change folder, absolute. */
  dir: string;
  read(rel: string): string;
  write(rel: string, text: string): void;
  /** 1-based number of the one line of `rel` that `at` accepts. */
  lineOf(rel: string, at: (line: string) => boolean): number;
  /** `sdd lint <NNN> [args] --json` in process. */
  lint(...args: string[]): { code: number; findings: Finding[] };
  /** The LINT-DEMO-001 findings of that run. */
  demoFindings(): Finding[];
  cleanup(): void;
}

/** The plan workspace at `root` whose change folder is `.sdd/<folder>`. */
export function planWs(root: string, folder: string, cleanup: () => void): PlanWs {
  const dir = join(root, ".sdd", ...folder.split("/"));
  const path = (rel: string): string => join(dir, ...rel.split("/"));
  const read = (rel: string): string => readFileSync(path(rel), "utf8");
  const nnn = /(\d{3})-[^/]*$/.exec(folder)![1]!;
  const lint = (...args: string[]): { code: number; findings: Finding[] } => {
    const r = runInProcess(["lint", nnn, ...args, "--json"], { cwd: root });
    if (r.code !== 0 && r.code !== 1) throw new Error(`lint exit ${r.code}: ${r.stderr}`);
    return { code: r.code, findings: (JSON.parse(r.stdout) as { findings: Finding[] }).findings };
  };
  return {
    root, dir, read, lint, cleanup,
    write: (rel, text) => writeFileSync(path(rel), text),
    lineOf(rel, at) {
      const hits = read(rel).split("\n").flatMap((l, i) => (at(l) ? [i + 1] : []));
      if (hits.length !== 1) throw new Error(`${rel}: ${hits.length} such lines`);
      return hits[0]!;
    },
    demoFindings: () => lint().findings.filter((f) => f.code === "LINT-DEMO-001"),
  };
}

/** A workspace that holds `files` (change-relative) in the change folder `folder`, and the constitution. */
export function planWorkspace(folder: string, files: Record<string, string>, more: Record<string, string> = {}): PlanWs {
  const ws = makeWorkspace({
    ".sdd/SDD.md": "# SDD workspace\n", ".sdd/_constitution/constitution.md": CONSTITUTION, ...more,
    ...Object.fromEntries(Object.entries(files).map(([rel, text]) => [`.sdd/${folder}/${rel}`, text])), ".sdd/registry.json": REBUILD,
  });
  return planWs(ws.root, folder, ws.cleanup);
}

export interface FullOptions {
  milestones?: readonly Milestone[];
  /** Text after the Milestones table. */
  rest?: string;
  /** The whole strategy, or null for no file. */
  strategy?: string | null;
  tasks?: number;
  planStatus?: string;
  status?: string;
  /** Folder under `.sdd/`. */
  folder?: string;
  /** Change-relative files that replace or add one. */
  files?: Record<string, string>;
}

/** The change-relative files of the full change 002; one milestone and no demo table by default. */
export function fullFiles(o: FullOptions = {}): Record<string, string> {
  const milestones = o.milestones ?? [M1];
  const text = o.strategy === undefined ? strategy(milestones, o.rest ?? "") : o.strategy;
  return {
    "change.md": changeMd({ status: o.status, planStatus: o.planStatus } as { status?: string; planStatus?: string }), ...specFiles(), ...planFiles(o.tasks ?? 3, milestones),
    ...(text === null ? {} : { [STRATEGY]: text }), ...(o.files ?? {}),
  };
}

export const fullPlan = (o: FullOptions = {}): PlanWs => planWorkspace(o.folder ?? FOLDER, fullFiles(o));

/** Runs `body` on the workspace and removes it. */
export function withPlan(ws: PlanWs, body: (ws: PlanWs) => void): void {
  try {
    body(ws);
  } finally {
    ws.cleanup();
  }
}
