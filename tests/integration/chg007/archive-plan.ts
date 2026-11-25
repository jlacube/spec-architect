// Demo evidence fixture of CHG-007: change 002 of either profile with an approved plan whose carrier tasks hold the demo-run
// step and the demo-run entry of C007-IF-01 §5, ready for `sdd archive` where asked. On the builders of gate-plan.ts.
import assert from "node:assert/strict";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { splitFrontmatter } from "../../../src/model/frontmatter.ts";
import { runBundled } from "../cli/helpers.ts";
import { type Cells, changeMd, demo, demos, FOLDER, fullFiles, type Milestone, type PlanWs, planWorkspace, STRATEGY, strategy, taskFile, taskPath } from "./full-plan.ts";
import { APPROVE, ok, phaseStatus, type Profile } from "./gate-plan.ts";
import { checkpoints, liteDemo, liteFiles, type LiteTask, litePlanText, PLAN } from "./lite-plan.ts";
import { contractFences } from "./text-rule.ts";

const id = (n: number): string => `C002-T-00${n}`;
const place = (n: number): string => `docs/demos/${FOLDER}/${id(n)}/`;

/** The demo-run step and the demo-run entry of task `n`, as the contract words them; `archive` for an archive task. */
export function runTexts(n: number, o: { archive?: boolean; place?: string } = {}): { step: string; entry: string } {
  const [step, entry] = o.archive === true ? contractFences("§5.4")[0]!.split("\n") : [contractFences("§5.1")[0]!, contractFences("§5.2")[0]!];
  const own = (text: string): string => {
    const out = text.replace(/docs\/demos\/004-csv-export\/C004-T-\d{3}\//, o.place ?? place(n));
    assert.ok(out.includes(`\`${o.place ?? place(n)}\``) && !out.includes("004-csv"), out);
    return out;
  };
  return { step: own(step!), entry: own(entry!) };
}

interface Carrier {
  n: number;
  archive?: boolean;
  place?: string;
}

/** Change 002 with `tasks` tasks, approved through the bundle; every carrier task holds its step and entry. */
function approved(profile: Profile, tasks: number, o: { marker?: number; carriers: Carrier[]; milestones: Milestone[]; rows: Cells[]; liteRows: Cells[] }): PlanWs {
  const texts = new Map(o.carriers.map((c) => [c.n, runTexts(c.n, c)]));
  const status = (n: number): string => (n === o.marker ? "todo" : "done");
  let files: Record<string, string>;
  if (profile === "full") {
    const own = (n: number): string => {
      const t = texts.get(n);
      const milestone = o.milestones.find((m) => m.tasks.includes(id(n)))!.id;
      return taskFile(n, milestone, {
        ...(t ? { verification: ["- `npm test`", t.step], doneWhen: ["- [ ] The tests pass", t.entry] } : {}),
        ...(n === o.marker ? { extra: ["archive_task: true"] } : {}),
      }).replace("\nstatus: todo\n", `\nstatus: ${status(n)}\n`);
    };
    files = { ...fullFiles({ tasks, milestones: o.milestones }), ...Object.fromEntries(Array.from({ length: tasks }, (_, i) => [taskPath(i + 1), own(i + 1)])), [STRATEGY]: strategy(o.milestones, demos(...o.rows)) };
  } else {
    const list: LiteTask[] = Array.from({ length: tasks }, (_, i) => {
      const t = texts.get(i + 1);
      return {
        title: `Part ${i + 1}`, status: status(i + 1), fields: i + 1 === o.marker ? ["- **Archive task:** true"] : [],
        ...(t ? { verification: ["  - `npm test`", `  ${t.step}`], doneWhen: ["  - [ ] The tests pass", `  ${t.entry}`] } : {}),
      };
    });
    files = { ...liteFiles({ nnn: "002", tasks: list }), [PLAN]: litePlanText({ nnn: "002", tasks: list, strategy: checkpoints(...o.liteRows) }) };
  }
  const ws = planWorkspace(FOLDER, { ...files, "change.md": changeMd({ profile }) });
  ok(ws, "gate", "approve", "002", "10-spec", "--note", "Approve", "--by", "p01");
  ok(ws, ...APPROVE);
  assert.equal(phaseStatus(ws), "approved");
  return ws;
}

const milestone = (n: number, tasks: string): Milestone => ({ id: `C002-M-0${n}`, goal: `Part ${n} is exported`, exit: "C002-TS-102 passes", tasks });

/** The change of C007-TS-128: approved, with `C002-T-003` as a carrier task whose step names `evidence`. */
export function evidencePlan(profile: Profile, evidence?: string): PlanWs {
  return approved(profile, 3, {
    carriers: [{ n: 3, ...(evidence === undefined ? {} : { place: evidence }) }],
    milestones: [milestone(1, `${id(1)}, ${id(2)}, ${id(3)}`)], rows: [demo({ After: id(3) })], liteRows: [liteDemo({ After: id(3) }, "002")],
  });
}

const ARCHIVE_ROW: Cells = { After: id(6), Steps: "1. open `.sdd/_archive/002-csv-export/`", "Expected result": "the archived change folder", Scenarios: "DOD-G-02" };

/**
 * A change ready for `sdd archive 002` with the archive task `C002-T-006`. `alone`: it is the only covered task of the last
 * milestone or row and carries an archive demo; otherwise that milestone covers `C002-T-005` too, which carries its demo.
 */
export function archivePlan(profile: Profile, alone: boolean): PlanWs {
  const first = alone ? [1, 2, 3, 4, 5] : [1, 2, 3, 4];
  const last = alone ? ARCHIVE_ROW : { After: id(5), Steps: "`orders export --day 2026-03-01`", "Expected result": "`orders.csv` opens with 3 rows", Scenarios: "C002-TS-102" };
  return approved(profile, 6, {
    marker: 6,
    carriers: alone ? [{ n: 5 }, { n: 6, archive: true }] : [{ n: 4 }, { n: 5 }],
    milestones: [milestone(1, first.map(id).join(", ")), milestone(2, alone ? id(6) : `${id(5)}, ${id(6)}`)],
    rows: [demo({ After: id(first.length) }), demo({ ...last, Milestone: "C002-M-02" })],
    liteRows: [liteDemo({ After: id(first.length) }, "002"), liteDemo(alone ? last : { ...last, Scenarios: "C002-TS-101" }, "002")],
  });
}

/** Records a file of demo evidence under the repository root. */
export function record(ws: PlanWs, rel: string, content: string | Uint8Array): void {
  const p = join(ws.root, ...rel.split("/"));
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
}

export const TRANSCRIPT = Array.from({ length: 40 }, (_, i) => `${i + 1}. orders export --order ${i + 1} gave 1 row`).join("\n") + "\n";
export const PNG = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);

/** What `sdd hash 002 20-plan` prints. */
export const hash = (ws: PlanWs): string => ok(ws, "hash", "002", "20-plan").stdout.trim();

const manifest = (text: string): string => String((splitFrontmatter(text).data?.["phases"] as Record<string, { approved_hash?: string }>)["20-plan"]!.approved_hash);
export const approvedHash = (ws: PlanWs): string => manifest(ws.read("change.md"));

/** Runs `sdd archive 002`; the archived change stands under `.sdd/_archive/`. */
export function archive(ws: PlanWs): { out: string; archived: string; approved: string } {
  const before = approvedHash(ws);
  const r = runBundled(["archive", "002"], { cwd: ws.root });
  assert.equal(r.code, 0, r.stdout + r.stderr);
  const archived = join(ws.root, ".sdd", "_archive", FOLDER);
  assert.ok(existsSync(archived) && !existsSync(ws.dir));
  return { out: r.stdout + r.stderr, archived, approved: before };
}
