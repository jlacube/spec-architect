// Gate fixture of CHG-007: change 002 of either profile with its plan approved, reopened or stale. Every approval is made
// by the bundled CLI (C007-T-004). A plan "approved without a demo table" is approved by the command alone while its
// phase is `not-started`, in which no plan rule runs, so it has no waiver. A workspace is built once and copied.
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after } from "node:test";
import { splitFrontmatter } from "../../../src/model/frontmatter.ts";
import { type Result, runBundled } from "../cli/helpers.ts";
import { changeMd, demo, demos, fullFiles, FOLDER, M1, M2, type Milestone, type PlanWs, planWorkspace, planWs, STRATEGY, strategy } from "./full-plan.ts";
import { checkpoints, liteDemo, liteFiles, litePlanText, PLAN } from "./lite-plan.ts";

export type Profile = "full" | "lite";
/** How the plan was approved and what happened then. */
export type Stage = "approved" | "reopened" | "stale";

const MILESTONES = [M1, M2];
const ROWS = [demo(), demo({ After: "C002-T-003", Milestone: "C002-M-02", Steps: "`orders export --day 2026-03-01`", "Expected result": "`orders.csv` opens with 3 rows", Scenarios: "C002-TS-102" })];

/** The plan file of the profile, with or without its demo rows; `without` leaves out the row of one milestone. */
export const planText = (profile: Profile, withDemos: boolean, o: { milestones?: readonly Milestone[]; without?: string } = {}): string => {
  const milestones = o.milestones ?? MILESTONES;
  if (profile === "lite") return litePlanText({ nnn: "002", strategy: withDemos ? checkpoints(liteDemo({}, "002")) : "" });
  const rows = ROWS.filter((r) => milestones.some((m) => m.id === r["Milestone"]) && r["Milestone"] !== o.without);
  return strategy(milestones, withDemos ? demos(...rows) : "");
};

export const planFile = (profile: Profile): string => (profile === "full" ? STRATEGY : PLAN);

/** Runs the bundled CLI in the workspace and expects exit code 0. */
export function ok(ws: { root: string }, ...args: string[]): Result {
  const r = runBundled(args, { cwd: ws.root });
  assert.equal(r.code, 0, `${args.join(" ")}: ${r.stdout}${r.stderr}`);
  return r;
}

export const APPROVE = ["gate", "approve", "002", "20-plan", "--note", "Approve", "--by", "p01"];

export const phaseStatus = (ws: PlanWs, phase = "20-plan"): string =>
  ((splitFrontmatter(ws.read("change.md")).data?.["phases"] ?? {}) as Record<string, { status: string }>)[phase]!.status;

/** Sets the status of 20-plan in `change.md`, as the gate procedure does with `in-review`. */
export function setPlanStatus(ws: PlanWs, status: string): void {
  const before = ws.read("change.md");
  const text = before.replace(/^( {2}20-plan: \{ status: )[a-z-]+/m, `$1${status}`);
  assert.ok(text !== before || phaseStatus(ws) === status);
  ws.write("change.md", text);
  assert.equal(phaseStatus(ws), status);
}

/** The rows of the Gate log. */
export const gateLog = (ws: PlanWs): string[] => {
  const lines = ws.read("change.md").split("\n");
  const at = lines.findIndex((l) => /^## Gate log\b/i.test(l));
  return at < 0 ? [] : lines.slice(at).filter((l) => /^\| (?!Date|-)/.test(l) && !/^\|[-|\s]+$/.test(l));
};

export const waivers = (ws: PlanWs): unknown[] => (splitFrontmatter(ws.read("change.md")).data?.["waivers"] ?? []) as unknown[];

function build(profile: Profile, withDemos: boolean, stage: Stage, milestones: readonly Milestone[]): PlanWs {
  const files = profile === "full" ? fullFiles({ milestones }) : liteFiles({ nnn: "002" });
  const ws = planWorkspace(FOLDER, { ...files, [planFile(profile)]: planText(profile, withDemos, { milestones }), "change.md": changeMd({ profile, planStatus: withDemos ? "draft" : "not-started" }) });
  ok(ws, "gate", "approve", "002", "10-spec", "--note", "Approve", "--by", "p01");
  ok(ws, ...APPROVE);
  assert.deepEqual([phaseStatus(ws), waivers(ws), gateLog(ws).filter((l) => l.includes("LINT-DEMO-001"))], ["approved", [], []]);
  if (stage === "reopened") ok(ws, "change", "revise", "002", "20-plan", "--reason", "re-approve");
  if (stage === "stale") {
    ok(ws, "change", "revise", "002", "10-spec", "--reason", "D-001");
    ok(ws, "gate", "approve", "002", "10-spec", "--note", "Approve", "--by", "p01");
    assert.equal(phaseStatus(ws, "10-spec"), "approved");
  }
  return ws;
}

const built = new Map<string, PlanWs>();
after(() => {
  for (const ws of built.values()) ws.cleanup();
});

/** A copy of the workspace of change 002 whose plan was approved with or without demo rows. */
export function gatePlan(profile: Profile, withDemos: boolean, stage: Stage, milestones: readonly Milestone[] = MILESTONES): PlanWs {
  const key = JSON.stringify([profile, withDemos, stage, milestones.length]);
  let base = built.get(key);
  if (base === undefined) built.set(key, (base = build(profile, withDemos, stage, milestones)));
  const root = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-c007-gate-")));
  cpSync(base.root, root, { recursive: true });
  return planWs(root, FOLDER, () => rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }));
}

/** Runs `sdd gate approve 002 20-plan` and checks the outcome that a row of C007-TS-158 or C007-TS-159 states. */
export function approves(ws: PlanWs, o: { option: string; code: string; status: string; message: string }): void {
  const before = gateLog(ws).length;
  const r = runBundled([...APPROVE, ...(o.option === "" ? [] : o.option.split(" "))], { cwd: ws.root });
  assert.equal(r.code, Number(o.code), r.stdout + r.stderr);
  assert.equal(phaseStatus(ws), o.status);
  const log = gateLog(ws);
  if (o.message === "standard error holds ERR-CLI-010 and LINT-DEMO-001") {
    assert.ok(r.stderr.includes("ERR-CLI-010") && r.stderr.includes("LINT-DEMO-001"), r.stderr);
    assert.equal(log.length, before);
    return;
  }
  assert.equal(log.length, before + 1);
  const row = log[log.length - 1]!;
  if (o.message === "the Gate log row names no waiver") {
    assert.ok(!/LINT-/.test(row), row);
    assert.deepEqual(waivers(ws), []);
  } else {
    assert.equal(o.message, 'the Gate log row and the waivers of "change.md" name LINT-DEMO-001');
    assert.ok(row.includes("LINT-DEMO-001"), row);
    assert.ok(JSON.stringify(waivers(ws)).includes("LINT-DEMO-001"), JSON.stringify(waivers(ws)));
  }
}
