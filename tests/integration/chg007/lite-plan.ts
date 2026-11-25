// Lite plan fixture of CHG-007: the active lite change 003 of the folder `003-coupon-codes` and the lite form of change
// 002, with the edits of full-plan.ts (C007-ADR-004 item 3).
import { type Cells, changeMd, planWorkspace, type PlanWs, table } from "./full-plan.ts";

export const PLAN = "20-plan/plan.md";
export const LITE_COLUMNS = ["After", "Steps", "Expected result", "Scenarios", "Reason", "Why"] as const;

/** A complete demo row of a lite plan; `over` replaces cells. */
export const liteDemo = (over: Cells = {}, nnn = "003"): Cells => ({
  After: `C${nnn}-T-001`, Steps: "`coupons apply SAVE10`", "Expected result": "the total 36.00", Scenarios: `C${nnn}-TS-101`, Reason: "—", Why: "—", ...over,
});

/** An exception row of a lite plan with a sentence and without a smallest check. */
export const liteException = (reason: string, over: Cells = {}): Cells => ({
  After: "—", Steps: "—", "Expected result": "—", Scenarios: "—", Reason: reason, Why: "The price service is not delivered yet.", ...over,
});

export const liteTable = (...rows: (Cells | string)[]): string => table(rows, LITE_COLUMNS);

/** The sub-section Checkpoints with `rows`. */
export const checkpoints = (...rows: (Cells | string)[]): string => `### Checkpoints\n\n${liteTable(...rows)}`;

export interface LiteTask {
  title: string;
  /** Lines before `- **Estimate:**`. */
  fields?: string[];
  verification?: string[];
  doneWhen?: string[];
  /** Fields after Done when. */
  last?: string[];
  status?: string;
}

const TASKS: LiteTask[] = [{ title: "Apply a coupon" }, { title: "Reject an expired coupon" }];

export function liteTask(nnn: string, n: number, t: LiteTask): string {
  const id = (type: string, seq: string): string => `C${nnn}-${type}-${seq}`;
  return [
    `### ${id("T", `00${n}`)} — ${t.title}`,
    `- **Status:** ${t.status ?? "todo"}`,
    `- **Depends on:**${n === 1 ? "" : ` ${id("T", `00${n - 1}`)}`}`,
    `- **Implements:** ${id("REQ", "101")}`,
    `- **Satisfies AC:** ${id("AC", "101.1")}`,
    `- **Verified by:** ${id("TS", "101")}, ${id("TC", "001")}`,
    ...(t.fields ?? []),
    "- **Estimate:** S",
    "- **Targets:**",
    `  - add \`src/part${n}.ts\``,
    "- **Verification:**",
    ...(t.verification ?? ["  - `npm test`"]),
    "- **Done when:**",
    ...(t.doneWhen ?? ["  - [ ] The tests pass"]),
    ...(t.last ?? []),
    "",
  ].join("\n");
}

export interface LiteText {
  nnn?: string;
  /** Heading line of the section Strategy, or null for none. */
  heading?: string | null;
  /** Text below that heading. */
  strategy?: string;
  /** Text in the section Test mapping, after its table. */
  mapping?: string;
  tasks?: readonly LiteTask[];
}

export function litePlanText(o: LiteText = {}): string {
  const nnn = o.nnn ?? "003";
  const heading = o.heading === undefined ? "## Strategy" : o.heading;
  return [
    "---", `id: C${nnn}-PLAN`, "artifact: plan/lite", `change: CHG-${nnn}`, "phase: 20-plan", "status: draft", "---", `# CHG-${nnn} — Plan (lite)`, "",
    ...(heading === null ? [] : [heading]), "", "The coupon comes first.", "", o.strategy ?? "", "", "## Tasks", "",
    ...(o.tasks ?? TASKS).map((t, i) => liteTask(nnn, i + 1, t)),
    "## Test mapping", "", "| TC | TS | Level | Location |", "|---|---|---|---|", `| C${nnn}-TC-001 | C${nnn}-TS-101 | unit | \`tests/coupon.test.ts\` |`, "", o.mapping ?? "",
    "", "## Risks", "", "| ID | Risk | Likelihood | Impact | Mitigation |", "|---|---|---|---|---|", "",
  ].join("\n");
}

const liteSpec = (nnn: string): string =>
  [
    "---", `id: C${nnn}-SPEC`, "artifact: spec/lite", `change: CHG-${nnn}`, "phase: 10-spec", "status: draft", "---", `# CHG-${nnn} — Specification (lite)`, "",
    "## Context", "", "Coupons at the checkout.", "", "## P-01 — Owner", "", "Owns the spec.", "", "## System names", "", "| Name | Component |", "|---|---|", "| coupons CLI | — |", "",
    `### C${nnn}-CAP-01 — Coupons`, "", "Coupons at the checkout.", "", "## Stories", "", `### C${nnn}-US-101 — Coupon`, "- **As a** P-01 owner", "- **I want** a coupon to be applied", "- **So that** the total is lower", "- **Value / outcome:** a lower total",
    `- **Priority:** Must · **Size hint:** S · **Capability:** C${nnn}-CAP-01`, "- **Context & notes:** none beyond the requirement", `- **Requirements:** C${nnn}-REQ-101`, "- **Traces to:** Q1", "",
    "## Requirements", "", `### C${nnn}-REQ-101 — Coupon`, "- **Pattern:** ubiquitous", "- **Statement:** THE coupons CLI SHALL subtract the coupon from the total.", "- **Rationale:** r",
    `- **Stories:** C${nnn}-US-101`, "- **Priority:** Must", `- **Acceptance:** C${nnn}-AC-101.1`, "",
    "## Acceptance", "", `#### C${nnn}-AC-101.1 — Coupon applied`, "```gherkin", `Scenario: C${nnn}-TS-101 — coupon`, "  Given a cart of 40.00", '  When "coupons apply SAVE10" runs', "  Then the total is 36.00", "```", "",
    "| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |", "|---|---|---|---|---|---|---|---|", `| C${nnn}-REQ-101 | TS-101 | n/a: x | n/a: x | n/a: x | n/a: x | n/a: x | n/a: x |`, "",
  ].join("\n");

const liteHandoff = (nnn: string, folder: string, tasks: number): string =>
  [
    "---", `id: C${nnn}-PLAN-HANDOFF`, "artifact: plan/handoff", `change: CHG-${nnn}`, "phase: 20-plan", "status: draft", "---", "# Hand-off", "", "## Reading order", "", "Read the plan.", "", "## Rules", "", "Commit once per task.", "",
    "## Reporting protocol", "", "```bash", "npm install -g architect-sdd@0.1.1", "```", "", "Run `sdd task set` and `sdd defect add`. Frontmatter fallback: edit the task section.", "",
    "## Definition of change done", "", "Every task is done.", "", "## Ordered task list", "", "| # | Task | File |", "|---|---|---|",
    ...Array.from({ length: tasks }, (_, i) => `| ${i + 1} | C${nnn}-T-00${i + 1} | .sdd/${folder}/20-plan/plan.md |`), "",
  ].join("\n");

export interface LiteOptions extends LiteText {
  /** The whole `plan.md`, or null for no file. */
  plan?: string | null;
  planStatus?: string;
  status?: string;
  /** Folder under `.sdd/`. */
  folder?: string;
  files?: Record<string, string>;
}

/** The change-relative files of the lite change; no checkpoint table by default. */
export function liteFiles(o: LiteOptions = {}): Record<string, string> {
  const nnn = o.nnn ?? "003";
  const folder = (o.folder ?? FOLDERS[nnn]!).split("/").pop()!;
  const plan = o.plan === undefined ? litePlanText(o) : o.plan;
  return {
    "change.md": changeMd({ profile: "lite", status: o.status, planStatus: o.planStatus }).split("002").join(nnn),
    "10-spec/spec.md": liteSpec(nnn),
    "10-spec/dod.md": `---\nid: C${nnn}-SPEC-DOD\nartifact: spec/dod\nchange: CHG-${nnn}\nphase: 10-spec\nstatus: draft\n---\n# DoD\n\n| ID | Statement | Evidence type | Covers |\n|---|---|---|---|\n| C${nnn}-DOD-001 | Tests pass | test-report | C${nnn}-REQ-101 |\n`,
    ...(plan === null ? {} : { [PLAN]: plan }),
    "20-plan/handoff.md": liteHandoff(nnn, folder, (o.tasks ?? TASKS).length),
    ...(o.files ?? {}),
  };
}

export const FOLDERS: Record<string, string> = { "002": "002-csv-export", "003": "003-coupon-codes" };

export const litePlan = (o: LiteOptions = {}): PlanWs => planWorkspace(o.folder ?? FOLDERS[o.nnn ?? "003"]!, liteFiles(o));
