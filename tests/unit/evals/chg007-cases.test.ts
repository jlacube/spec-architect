// The planner eval cases of CHG-007 without a session: C007-TC-125 to C007-TC-127 the workspaces and briefs of the runs F, L
// and R, C007-TC-128 the saved plan and the regrade command. The eval modules locate files by their own place, so they are
// imported at run time by file URL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { PlanInput, Run } from "../../../evals/chg007/plan-checks.ts";
import { splitFrontmatter } from "../../../src/model/frontmatter.ts";
import { repoRoot } from "../../helpers.ts";
import { goodPlan } from "./chg007-good-plans.ts";

const load = (...rel: string[]): Promise<Record<string, unknown>> => import(pathToFileURL(join(repoRoot(), "evals", ...rel)).href) as Promise<Record<string, unknown>>;
const { makeWorkspace } = (await load("harness", "fixtures.mjs")) as { makeWorkspace: (f: unknown) => { root: string; cleanup: () => void } };
const fixtures = (await load("chg007", "fixtures.mjs")) as {
  DIRS: Record<Run, string>;
  SPEC: Record<Run, PlanInput["spec"]>;
  SCENARIOS: Record<Run, string[][]>;
  WORKSPACES: Record<Run, (root: string) => void>;
  planR: () => Record<string, string>;
};
const runCase = (await load("chg007", "run-case.mjs")) as {
  planInput: (run: Run, root: string) => PlanInput;
  planResult: (p: PlanInput) => PlanInput & { results: Record<string, string[]>; measure?: unknown };
  savePlan: (doc: unknown, dir: string, time?: string) => string;
  promptOf: (run: Run) => string;
};
const { regrade } = (await load("chg007", "regrade.mjs")) as { regrade: (doc: unknown) => { lines: string[]; pass: boolean } };

interface Case {
  id: string;
  agent: string;
  plugins: unknown[];
  fixture: unknown;
  maxTurns: number;
  prompt: string;
  assert: unknown;
}
const caseOf = async (run: Run): Promise<Case> => (await load("chg007", `C007-run-${run}.eval.mjs`))["default"] as Case;

function withRun(run: Run, body: (root: string, input: PlanInput) => void): void {
  const ws = makeWorkspace(fixtures.WORKSPACES[run]);
  try {
    const plan = join(ws.root, ...fixtures.DIRS[run].split("/"), "20-plan");
    if (!existsSync(plan)) throw new Error("no 20-plan");
    body(ws.root, runCase.planInput(run, ws.root));
  } finally {
    ws.cleanup();
  }
}

const statuses = (root: string, run: Run): Record<string, string> => {
  const phases = splitFrontmatter(readFileSync(join(root, ...fixtures.DIRS[run].split("/"), "change.md"), "utf8")).data?.["phases"] as Record<string, { status: string }>;
  return Object.fromEntries(Object.entries(phases).map(([k, v]) => [k, v.status]));
};

/** What every brief leaves to the skills and templates. */
function leavesOpen(prompt: string): void {
  for (const word of [/\bdemos?\b(?! run)/i, /evidence/i, /docs\//i, /first milestone/i, /order of/i, /foundation/i, /thinnest/i, /slice/i, /## 4/, /Checkpoints/i, /exception/i]) assert.ok(!word.test(prompt), `${word}: ${prompt}`);
}

for (const run of ["F", "L", "R"] as const)
  test(`run ${run}: the case row sets no spend cap of its own, at most 30 turns and no early stop`, async () => {
    const c = await caseOf(run);
    assert.deepEqual([c.id, c.agent, c.maxTurns, "maxBudgetUsd" in c, "stopWhen" in c], [`C007-run-${run}`, "architect:eval-dispatcher", 30, false, false]);
    assert.equal(c.fixture, fixtures.WORKSPACES[run]);
    assert.ok(c.prompt.startsWith("Dispatch: sdd-planner\n"));
  });

test("C007-TC-125 — run F: a full change with one command, four scenarios, no strategy; the brief of the spec", () => {
  withRun("F", (root, input) => {
    assert.deepEqual(statuses(root, "F"), { "00-ideation": "approved", "10-spec": "approved", "20-plan": "draft" });
    assert.deepEqual(input.files, {});
    assert.deepEqual(input.findings.filter((f) => f.code.startsWith("LINT-")), []);
    const spec = fixtures.SPEC.F;
    assert.equal(Object.keys(spec.whens).length, 4);
    const acceptance = readFileSync(join(root, ...fixtures.DIRS.F.split("/"), "10-spec", "20-capabilities", "CAP-01-export", "acceptance.md"), "utf8");
    const cli = readFileSync(join(root, ...fixtures.DIRS.F.split("/"), "10-spec", "50-interfaces", "cli.md"), "utf8");
    for (const [ts, when] of Object.entries(spec.whens)) {
      assert.ok(acceptance.includes(`When "${when}" runs`) && acceptance.includes(`Scenario: ${ts} —`), ts);
      assert.ok(when.startsWith(`${spec.command} `) && when.split(" ").length >= 3 && !/[\\/]|\.\w+$/.test(when), when);
      assert.ok(cli.includes(`\`${when}\``), when);
    }
    assert.equal((readFileSync(join(root, ...fixtures.DIRS.F.split("/"), "10-spec", "10-context", "current-state.md"), "utf8").match(/^- \*\*/gm) ?? []).length >= 3, true, "three layers or more");
  });
  const prompt = runCase.promptOf("F");
  for (const part of ["10-strategy.md", "40-work-breakdown.md", "the task file of each carrier task", "Ordered task list section", "Write no other task file", "Plan no archive task", "/architect:archive", "lint and trace findings that only the absent task files"]) assert.ok(prompt.includes(part), part);
  leavesOpen(prompt);
});

test("C007-TC-126 — run L: a lite change as scaffolded, its one demo finding in plan.md, which the brief has the planner write", () => {
  withRun("L", (root, input) => {
    assert.deepEqual(statuses(root, "L"), { "00-ideation": "approved", "10-spec": "approved", "20-plan": "draft" });
    assert.deepEqual(Object.keys(input.files), ["20-plan/handoff.md", "20-plan/plan.md"]);
    assert.ok(input.files["20-plan/plan.md"]!.includes("### Checkpoints\n<!-- Guidance:"));
    const found = input.findings.filter((f) => f.code === "LINT-DEMO-001");
    assert.deepEqual(found.map((f) => [f.path, f.message]), [[`${fixtures.DIRS.L}/20-plan/plan.md`, "No complete checkpoint row: the checkpoint table has no row"]]);
    assert.ok(runCase.promptOf("L").includes(`\`${found[0]!.path}\``));
    const spec = readFileSync(join(root, ...fixtures.DIRS.L.split("/"), "10-spec", "spec.md"), "utf8");
    assert.ok((spec.match(/^### C003-REQ-/gm) ?? []).length <= 3);
    for (const when of Object.values(fixtures.SPEC.L.whens)) assert.ok(spec.includes(`When "${when}" runs`) && when.startsWith("coupons ") && !/[\\/]/.test(when), when);
  });
  const prompt = runCase.promptOf("L");
  for (const part of ["plan.md", "Ordered task list section of the scaffolded `handoff.md`", "Plan no archive task", "/architect:archive"]) assert.ok(prompt.includes(part), part);
  leavesOpen(prompt);
});

test("C007-TC-127 — run R: the plan of C007-TS-123 in revision, without a demo finding; the brief names the two dependencies", () => {
  withRun("R", (root, input) => {
    assert.deepEqual(statuses(root, "R"), { "00-ideation": "approved", "10-spec": "approved", "20-plan": "in-revision" });
    assert.deepEqual(input.files, fixtures.planR());
    assert.deepEqual(input.findings, []);
    const strategy = input.files["20-plan/10-strategy.md"]!;
    for (const row of ["| C004-M-01 | Set-up | The project starts and reads orders | The usage line is printed | C004-T-001, C004-T-002 |", "| C004-T-002 | C004-M-01 |", "| C004-T-004 | C004-M-02 |", "| C004-T-005 | C004-M-03 |"]) assert.ok(strategy.includes(row), row);
    for (let n = 1; n <= 6; n++) {
      const path = Object.keys(input.files).find((f) => f.includes(`/T-00${n}-`))!;
      const front = splitFrontmatter(input.files[path]!).data ?? {};
      assert.deepEqual([front["depends_on"], "archive_task" in front], [n === 1 ? [] : [`C004-T-00${n - 1}`], n === 6]);
      assert.equal(input.files[path]!.includes("- Demo run: "), [2, 4, 5].includes(n), path);
      assert.equal(input.files[path]!.includes(`- [ ] Demo run gave its Expected result; evidence is in \`docs/demos/004-order-report/C004-T-00${n}/\``), [2, 4, 5].includes(n), path);
    }
    // The plan before the session: every check but the one on the revision accepts it.
    const results = runCase.planResult(input).results;
    assert.deepEqual(Object.entries(results).filter(([, t]) => t.length > 0).map(([ts]) => ts), ["C007-TS-123"]);
  });
  const prompt = runCase.promptOf("R");
  for (const part of ["`C004-T-007`", "`C004-M-01`", "it depends on `C004-T-002`, and `C004-T-006` depends on it", "Drop `C004-T-004`; its work moves into `C004-T-003`"]) assert.ok(prompt.includes(part), part);
  leavesOpen(prompt);
});

// --- C007-TC-128 ---

for (const run of ["F", "L", "R"] as const)
  test(`C007-TC-128 — run ${run}: a saved plan is graded again and its demo table printed with the characters of the plan file`, () => {
    const dir = mkdtempSync(join(tmpdir(), "sdd-c007-saved-"));
    try {
      const doc = runCase.planResult(goodPlan(run));
      const file = runCase.savePlan(doc, dir, "2026-11-25T00-00-00-000Z");
      assert.deepEqual(readdirSync(dir), [`C007-run-${run}-2026-11-25T00-00-00-000Z-plan.json`]);
      const r = spawnSync(process.execPath, [join(repoRoot(), "evals", "chg007", "regrade.mjs"), file], { encoding: "utf8" });
      assert.equal(r.status, 0, r.stdout + r.stderr);
      const out = r.stdout.split("\n");
      const scenarios = Object.keys(doc.results);
      assert.deepEqual(out.slice(0, scenarios.length), scenarios.map((ts) => `${ts}  pass`));
      const plan = doc.files[run === "L" ? "20-plan/plan.md" : "20-plan/10-strategy.md"]!.split("\n");
      const at = plan.findIndex((l) => l.startsWith("| After |"));
      const rows = plan.slice(at + 2).slice(0, plan.slice(at + 2).findIndex((l) => !l.startsWith("|")));
      const printed = out.indexOf("Demo table:");
      assert.ok(printed > scenarios.length - 1);
      assert.deepEqual(out.slice(printed + 1, printed + 2 + rows.length), [plan[at], ...rows]);
      if (run === "F") assert.deepEqual(out.slice(-7, -1), ["Entries of the Ordered task list: 5", "First entry-point demo: C002-M-01", "Its carrier task: C002-T-002", "Entries before it: 1", "Percentage: 20 % (pass)", "Row of the first milestone: demo"]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

test("C007-TC-128 — a plan that fails is printed in the same way, and a plan without a table is named as such", () => {
  const good = goodPlan("F");
  const failed = regrade({ ...good, files: { ...good.files, "20-plan/10-strategy.md": good.files["20-plan/10-strategy.md"]!.replace("C002-TS-101 |", "C002-TS-199 |") } });
  assert.equal(failed.pass, false);
  assert.ok(failed.lines.includes("C007-TS-104  FAIL") && failed.lines.some((l) => l.startsWith("  C007-TS-104: ")) && failed.lines.includes("Demo table:"));
  const none = regrade({ ...good, files: {} });
  assert.equal(none.pass, false);
  assert.ok(none.lines.includes("The plan holds no demo table.") && none.lines.includes("Percentage: 100 % (fail)"));
});

test("a saved plan that is written by hand is read back as it was saved", () => {
  const dir = mkdtempSync(join(tmpdir(), "sdd-c007-hand-"));
  try {
    const file = join(dir, "plan.json");
    writeFileSync(file, JSON.stringify(goodPlan("R")));
    assert.equal(regrade(JSON.parse(readFileSync(file, "utf8"))).pass, true);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
