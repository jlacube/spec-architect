// The upgrade fixture of C007-CAP-03 (head of its acceptance.md): the lite change 001 "Export to CSV" scaffolded by the CLI,
// with the checkpoint rows R1 to R4, four tasks and two scenarios, and named edits. Built once per test file and copied.
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after } from "node:test";
import { demoTables } from "../../../src/lint/demo-table.ts";
import { parseBlocks } from "../../../src/model/blocks.ts";
import { toLines } from "../../../src/model/frontmatter.ts";
import { buildChangeGraph } from "../../../src/model/graph.ts";
import { liteUpgrade } from "../chg006/upgrade-fixture.ts";
import { runBundled } from "../cli/helpers.ts";
import { type Finding, type PlanWs, planWs } from "./full-plan.ts";
import { ok, setPlanStatus } from "./gate-plan.ts";
import { PLAN } from "./lite-plan.ts";
import { templateTable } from "./text-rule.ts";

export const FOLDER = "001-export-to-csv";
export const STRATEGY = "20-plan/10-strategy.md";
export const STRATEGY_LINE = "The export of one day comes first.";

export const R1 = "| C001-T-001 | node cli.mjs | the usage line | — | foundation | no export code exists before the set-up |";
export const r2 = (o: { steps?: string; expected?: string } = {}): string =>
  `| C001-T-002 | ${o.steps ?? "node cli.mjs export --day 2026-03-01"} | ${o.expected ?? "orders.csv opens with 3 rows"} | C001-TS-101 | — | — |`;
export const R3 = "| — | — | — | — | no-visible-effect | the parser moves and the file stays the same |";
export const r4 = (scenarios = "C001-TS-102"): string => `| C001-T-004 | node cli.mjs export --customer Ana | orders.csv opens with 2 rows | ${scenarios} | — | — |`;
export const ROWS: readonly string[] = [R1, r2(), R3, r4()];

const { comment: COMMENT, header: HEADER, separator: SEPARATOR } = templateTable("lite");
export { COMMENT, HEADER };
/** The header line, the separator line and the row lines of the checkpoint table. */
export const tableLines = (rows: readonly string[] = ROWS): string[] => [HEADER, SEPARATOR, ...rows];

export interface PlanEdit {
  /** The row lines; none leaves the table as it is scaffolded. */
  rows?: readonly string[];
  /** "table": no heading and no guidance comment; "none": no table either. */
  form?: "scaffold" | "table" | "none";
  /** Further edits of the plan text. */
  edit?: (text: string) => string;
  eol?: "\n" | "\r\n";
}

const replaceOnce = (text: string, from: string, to: string): string => {
  assert.equal(text.split(from).length, 2, `${JSON.stringify(from)} stands once`);
  return text.split(from).join(to);
};

/** Text written at a place of the plan that a scenario names. */
export const inStrategy = (added: string) => (text: string): string => replaceOnce(text, `${STRATEGY_LINE}\n`, `${STRATEGY_LINE}\n\n${added}\n`);
export const inSection = (heading: string, added: string) => (text: string): string => {
  const lines = text.split("\n");
  const at = lines.indexOf(`## ${heading}`);
  assert.ok(at > 0, heading);
  const next = lines.findIndex((l, i) => i > at && l.startsWith("## "));
  const end = next < 0 ? lines.length : next;
  while (lines[end - 1] === "" && lines[end - 2] === "") lines.splice(end - 1, 1);
  return [...lines.slice(0, end), ...(lines[end - 1] === "" ? [] : [""]), ...added.split("\n"), "", ...lines.slice(end)].join("\n");
};
export const beforeTasks = (added: string) => (text: string): string => replaceOnce(text, "## Tasks\n\n", `## Tasks\n\n${added}\n\n`);
/** Lines added in the section of task `n`: below its Verification, below its Done when, and after it. */
export const inTask = (n: number, o: { verification?: string[]; doneWhen?: string[]; last?: string[] }) => (text: string): string => {
  const at = text.indexOf(`### C001-T-00${n} `);
  const end = text.indexOf("\n### ", at + 1) < 0 ? text.indexOf("\n## ", at) : text.indexOf("\n### ", at + 1);
  let own = text.slice(at, end);
  own = replaceOnce(own, "  - `npm test`\n", `  - \`npm test\`\n${(o.verification ?? []).map((l) => `  ${l}\n`).join("")}`);
  own = replaceOnce(own, "  - [ ] The tests pass\n", `  - [ ] The tests pass\n${(o.doneWhen ?? []).map((l) => `  ${l}\n`).join("")}${(o.last ?? []).map((l) => `${l}\n`).join("")}`);
  return text.slice(0, at) + own + text.slice(end);
};

const TASK = (n: number): string =>
  [
    `### C001-T-00${n} — Part ${n}`, "- **Status:** todo", `- **Depends on:**${n === 1 ? "" : ` C001-T-00${n - 1}`}`, "- **Implements:** C001-REQ-101", "- **Satisfies AC:** C001-AC-101.1",
    "- **Verified by:** C001-TS-101, C001-TC-001", "- **Estimate:** S", "- **Targets:**", `  - add \`src/part${n}.ts\``, "- **Verification:**", "  - `npm test`", "- **Done when:**", "  - [ ] The tests pass", "",
  ].join("\n");

function build(): PlanWs {
  const ws = liteUpgrade();
  const plan = planWs(ws.root, FOLDER, ws.cleanup);
  setPlanStatus(plan, "draft");
  let text = plan.read(PLAN);
  assert.ok(text.includes(`## Strategy\n\n### Checkpoints\n${COMMENT}\n\n${HEADER}\n${SEPARATOR}\n`), "the scaffold holds the checkpoint table");
  text = replaceOnce(text, "## Strategy\n\n", `## Strategy\n\n${STRATEGY_LINE}\n\n`);
  const at = text.indexOf("### C001-T-001 ");
  const end = text.indexOf("## Test mapping");
  text = text.slice(0, at) + [1, 2, 3, 4].map(TASK).join("\n") + "\n" + text.slice(end);
  plan.write(PLAN, text);
  const spec = plan.read("10-spec/spec.md");
  const scenario = "\n#### C001-AC-101.2 — Orders of a customer\n```gherkin\nScenario: C001-TS-102 — orders of a customer\n  Given two orders of Ana\n  When \"node cli.mjs export --customer Ana\" runs\n  Then orders.csv opens with 2 rows\n```\n";
  plan.write("10-spec/spec.md", replaceOnce(replaceOnce(spec, "- **Acceptance:** C001-AC-101.1\n", "- **Acceptance:** C001-AC-101.1, C001-AC-101.2\n"), "\n| REQ |", `${scenario}\n| REQ |`));
  return plan;
}

let base: PlanWs | undefined;
after(() => base?.cleanup());

/** A copy of the upgrade fixture with `o`. */
export function upgradePlan(o: PlanEdit = {}): PlanWs {
  base ??= build();
  const root = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-c007-up-")));
  cpSync(base.root, root, { recursive: true });
  const ws = planWs(root, FOLDER, () => rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }));
  const form = o.form ?? "scaffold";
  const head = `### Checkpoints\n${COMMENT}\n\n`;
  const table = `${tableLines(o.rows ?? ROWS).join("\n")}\n`;
  let text = replaceOnce(ws.read(PLAN), `${head}${HEADER}\n${SEPARATOR}\n`, form === "scaffold" ? head + table : form === "table" ? table : "");
  text = (o.edit ?? ((t: string) => t))(text);
  ws.write(PLAN, o.eol === "\r\n" ? text.split("\n").join("\r\n") : text);
  return ws;
}

/** Runs `sdd change profile 001 full` and expects exit code 0. */
export const upgrade = (ws: PlanWs): string => ok(ws, "change", "profile", "001", "full").stdout;

/** The findings of `sdd lint 001` with the bundle. */
export function bundleLint(ws: PlanWs): Finding[] {
  return ws.lint().findings;
}

/** Gives the strategy a Milestones table with one row per task, `C001-M-01` first. */
export function addMilestones(ws: PlanWs, ...tasks: string[]): void {
  const rows = tasks.map((t, i) => `| C001-M-0${i + 1} | Part | Orders are exported | The scenario passes | ${t} |`);
  ws.write(STRATEGY, `${ws.read(STRATEGY).trimEnd()}\n\n## 3. Milestones\n\n| ID | Name | Goal | Exit criterion | Tasks |\n|---|---|---|---|---|\n${rows.join("\n")}\n`);
}

/** Gives the carried table the second column `Milestone`, with `C001-M-01` in the row line `row` and a dash in the others. */
export function addColumn(ws: PlanWs, row: string): void {
  const cell = (line: string, text: string): string => {
    const at = line.indexOf("|", 1);
    return `${line.slice(0, at + 1)}${text.startsWith("-") ? text : ` ${text} `}${line.slice(at)}`;
  };
  const lines = ws.read(STRATEGY).split("\n");
  const at = lines.indexOf(HEADER);
  assert.ok(at > 0 && lines[at + 1] === SEPARATOR && lines.includes(row), "the carried table");
  for (let i = at; lines[i]?.startsWith("|"); i++) lines[i] = cell(lines[i]!, i === at ? "Milestone" : i === at + 1 ? "---" : lines[i] === row ? "C001-M-01" : "—");
  ws.write(STRATEGY, lines.join("\n"));
}

/** How often the lines of `block` stand in `text` as one run of lines. */
export function runs(text: string, block: readonly string[]): number {
  const lines = toLines(text);
  return lines.filter((_, i) => block.every((l, k) => lines[i + k] === l)).length;
}

/** The change-relative Markdown files of the change folder. */
export const changeFiles = (ws: PlanWs): string[] =>
  readdirSync(ws.dir, { recursive: true, encoding: "utf8" }).map((p) => p.split("\\").join("/")).filter((p) => p.endsWith(".md"));

export const exists = (ws: PlanWs, rel: string): boolean => existsSync(join(ws.dir, ...rel.split("/")));

/** The files under `20-plan/` that hold a demo table (C007-IF-01 §2.4, rule 4). */
export const filesWithDemoTable = (ws: PlanWs): string[] =>
  changeFiles(ws).filter((p) => {
    if (!p.startsWith("20-plan/")) return false;
    const lines = toLines(readFileSync(join(ws.dir, ...p.split("/")), "utf8"));
    return demoTables({ lines, blocks: parseBlocks(lines, 1) }, "full", "001").length > 0;
  });

/**
 * Every ID that `sdd trace 001` finds, defined or referenced, as C001-TS-125 counts them: the capability is referenced by
 * the lite stories and becomes defined by the stories.md of the full layout.
 */
export function traceIds(ws: PlanWs): string[] {
  const r = runBundled(["trace", "001", "--json"], { cwd: ws.root });
  assert.ok(r.code === 0 || r.code === 1, r.stderr); // 1: the scaffolded spec has open findings
  const doc = JSON.parse(r.stdout) as { nodes: { id: string }[] };
  assert.ok(doc.nodes.length > 0);
  const referenced = buildChangeGraph(ws.dir).edges.filter((e) => e.context === "text").map((e) => e.to);
  return [...new Set([...doc.nodes.map((n) => n.id), ...referenced])].sort();
}
