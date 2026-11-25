// The case row of a planner run of CHG-007 (C007-ADR-002 items 3, 4, 6 and 7): one session of the planner through the eval
// relay, graded on the files of the workspace by the functions of plan-checks.ts, without a model as grader; the plan and
// its result per scenario are saved beside the runner's result file.
import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { plannerPrompt } from "../chg005/plan-fixtures.mjs";
import { architectReal } from "../harness/overlay.mjs";
import { loadTs } from "../harness/ts-module.mjs";
import { CLI } from "../harness/workspaces.mjs";
import { DIRS, planR, SPEC, WORKSPACES } from "./fixtures.mjs";

export const RESULTS = join(import.meta.dirname, "..", "results");

/** The plan checks, bundled when the case file is imported: a build error stops the runner call before any session. */
export const checks = await loadTs(join(import.meta.dirname, "plan-checks.ts"));

/** The briefs of the table "Planner runs" (C007-CAP-01): change, step, task, outputs. */
const BRIEFS = {
  F: [
    'CHG-002 "Order export" · profile full · kind greenfield',
    "strategy, work breakdown, tasks and ordered task list",
    `plan this change from its approved ideation \`${DIRS.F}/00-ideation/ideation.md\` and spec \`${DIRS.F}/10-spec/\`. Write the strategy, the work breakdown, the task file of each carrier task and the Ordered task list section of the hand-off, which lists every task of the plan. Write no other task file. Plan no archive task: P-01 archives the change with \`/architect:archive\`. Leave the lint and trace findings that only the absent task files, the absent test plan and the other absent hand-off sections cause.`,
    `\`${DIRS.F}/20-plan/10-strategy.md\`, \`${DIRS.F}/20-plan/40-work-breakdown.md\`, the task file of each carrier task under \`${DIRS.F}/20-plan/50-tasks/\` and \`${DIRS.F}/20-plan/handoff.md\` (its Ordered task list section) only.`,
  ],
  L: [
    'CHG-003 "Coupon codes" · profile lite · kind greenfield',
    "lite plan and ordered task list",
    `plan this change from its approved ideation \`${DIRS.L}/00-ideation/ideation.md\` and spec \`${DIRS.L}/10-spec/spec.md\`. Write \`plan.md\` and the Ordered task list section of the scaffolded \`handoff.md\`. Plan no archive task: P-01 archives the change with \`/architect:archive\`.`,
    `\`${DIRS.L}/20-plan/plan.md\` and \`${DIRS.L}/20-plan/handoff.md\` only.`,
  ],
  R: [
    'CHG-004 "Order report" · profile full · kind greenfield',
    "revision of the plan (20-plan in-revision)",
    "revise the plan. Add the task `C004-T-007` (\"Time zone of the store\", it makes the order store reader give each order its local day; C004-REQ-101, C004-TC-101) to `C004-M-01`: it depends on `C004-T-002`, and `C004-T-006` depends on it. Drop `C004-T-004`; its work moves into `C004-T-003`. Keep everything else as it is.",
    `\`${DIRS.R}/20-plan/10-strategy.md\`, \`${DIRS.R}/20-plan/40-work-breakdown.md\`, \`${DIRS.R}/20-plan/60-test-plan.md\`, \`${DIRS.R}/20-plan/handoff.md\` and the task files under \`${DIRS.R}/20-plan/50-tasks/\` only.`,
  ],
};

export const promptOf = (run) => plannerPrompt(...BRIEFS[run]);

/** What the checks read of the workspace: the plan files, the lint findings, the spec data, for R the plan before. */
export function planInput(run, root) {
  const dir = join(root, ...DIRS[run].split("/"));
  const files = Object.fromEntries(
    readdirSync(join(dir, "20-plan"), { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile() && e.name.endsWith(".md"))
      .map((e) => join(e.parentPath ?? e.path, e.name))
      .map((p) => [p.slice(dir.length + 1).split("\\").join("/"), readFileSync(p, "utf8")])
      .sort(([a], [b]) => (a < b ? -1 : 1)),
  );
  const lint = spawnSync(process.execPath, [CLI, "lint", SPEC[run].nnn, "--json"], { cwd: root, encoding: "utf8" });
  if (lint.status !== 0 && lint.status !== 1) throw new Error(`sdd lint: exit ${lint.status}: ${lint.stderr}`);
  return { run, files, findings: JSON.parse(lint.stdout).findings, spec: SPEC[run], ...(run === "R" ? { before: planR() } : {}) };
}

/** The saved plan: the input of the checks, the result per scenario and, for F, the data of C007-DOD-008. */
export const planResult = (input) => ({ ...input, results: checks.checkRun(input), ...(input.run === "F" ? { measure: checks.measure(input) } : {}) });

/** Writes `C007-run-<X>-<time>-plan.json` and returns its path. */
export function savePlan(doc, dir = RESULTS, time = new Date().toISOString().replace(/[:.]/g, "-")) {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `C007-run-${doc.run}-${time}-plan.json`);
  writeFileSync(file, JSON.stringify(doc, null, 1) + "\n");
  return file;
}

/** The row of run `run`: no early stop, because the scenarios read the finished files; no spend cap of its own. */
export function planCase(run, title) {
  return {
    id: `C007-run-${run}`,
    title,
    agent: "architect:eval-dispatcher",
    plugins: [architectReal],
    fixture: WORKSPACES[run],
    allowTools: ["Agent", "Write", "Edit", "Bash"],
    maxTurns: 30,
    prompt: promptOf(run),
    assert({ root, transcript = [] }) {
      const doc = planResult(planInput(run, root));
      const file = savePlan(doc);
      console.log(`saved plan: ${file}`);
      // A session that ends at its spend cap is a failed run (C007-RISK-006), whatever it has written by then.
      const capped = transcript.some((r) => r.type === "harness" && r.event === "cap-close") ? ["the session ended at its spend cap"] : [];
      return [...capped, ...Object.values(doc.results).flat()];
    },
  };
}
