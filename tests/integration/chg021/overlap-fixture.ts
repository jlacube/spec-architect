// Overlap fixture and control fixture of C021-CAP-02 (C021-T-005; test plan §2, overlap-archive). Usage reading off (no Usage section
// in the constitution). `_living/CAP-orders.md` holds C001-REQ-101 to C001-REQ-103. Change 004 is active and meets every archive
// precondition (the archive fixture of cap09: G3 approved, tasks done or dropped); its C004-REQ-101 is MODIFIED C001-REQ-101. Change 005
// is active, with a draft spec; its C005-REQ-201 is MODIFIED C001-REQ-101. The control fixture has C005-REQ-201 ADDED: no overlap.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { runBundled, type Result } from "../cli/helpers.ts";
import { changeMd } from "../workspace-fixtures.ts";
import { archiveWorkspace, livingWith, type Req } from "../cap09/archive-fixture.ts";

export const TODAY = "2026-12-15";

/** A requirement of another change: its ID and the text of its Delta field. */
export interface OtherReq {
  id: string;
  delta: string;
  /** Extra text of the Rationale field (default "r"). */
  rationale?: string;
}

export interface OtherChange {
  nnn: string;
  status?: "active" | "stopped" | "archived";
  profile?: "full" | "lite";
  reqs: OtherReq[];
}

export interface OverlapOptions {
  /** Requirements of change 004 (default: C004-REQ-101 MODIFIED C001-REQ-101). */
  reqs?: Req[];
  /** Change 005 (default: active, full, C005-REQ-201 MODIFIED C001-REQ-101). */
  c005?: Partial<OtherChange>;
  /** Further changes. */
  others?: OtherChange[];
  /** Task statuses of change 004 (default done, dropped). */
  tasks?: string[];
  /** The control fixture: C005-REQ-201 is ADDED. */
  control?: boolean;
}

export interface OverlapFixture {
  root: string;
  cleanup: () => void;
  /** `sdd <args>` in the workspace with SDD_TEST_TODAY; `env` adds to the environment. */
  sdd: (args: readonly string[], env?: Record<string, string>) => Result;
  /** Path → SHA-256 of every file of the workspace. */
  snapshot: () => Map<string, string>;
  /** Path → content of every file under `.sdd/_living/` and `.sdd/_archive/004-*`. */
  archived: () => Map<string, string>;
}

export const req = (id: string, delta: string): Req => ({ cap: "orders", id, title: `Rule ${id.split("-REQ-")[1]}`, delta });

const DEFAULT_004: Req[] = [req("C004-REQ-101", "MODIFIED C001-REQ-101")];

function otherReqBlock(r: OtherReq): string {
  return [
    `### ${r.id} — Rule ${r.id.split("-REQ-")[1]}`,
    `- **Delta:** ${r.delta}`,
    "- **Pattern:** ubiquitous",
    "- **Statement:** THE order service SHALL keep orders.",
    `- **Rationale:** ${r.rationale ?? "r"}`,
    "- **Priority:** Must",
    "",
  ].join("\n");
}

/** The files of another change: `change.md` and its requirements, in a capability folder (full) or in `10-spec/spec.md` (lite). */
function otherFiles(c: OtherChange): Record<string, string> {
  const dir = `.sdd/${c.nnn}-other-${c.nnn}`;
  const lite = c.profile === "lite";
  const files: Record<string, string> = {
    [`${dir}/change.md`]: changeMd({
      nnn: c.nnn,
      profile: lite ? "lite" : "full",
      status: c.status ?? "active",
      phase: "10-spec",
      phases: { "00-ideation": { status: "approved", approved_hash: "sha256:" + "b".repeat(64), approved_at: "2026-12-01", approved_by: "p01" }, "10-spec": { status: "draft" } },
    }),
  };
  const body = c.reqs.map(otherReqBlock);
  if (lite)
    files[`${dir}/10-spec/spec.md`] = ["---", `id: "C${c.nnn}-SPEC"`, "artifact: spec/lite", `change: "CHG-${c.nnn}"`, "phase: 10-spec", "status: draft", "capability: orders", "---", `# CHG-${c.nnn} — Specification (lite)`, "", "## Requirements", "", ...body].join("\n");
  else
    files[`${dir}/10-spec/20-capabilities/CAP-01-orders/requirements.md`] = ["---", `id: "C${c.nnn}-CAP-01"`, "artifact: spec/requirements", 'capability: "orders"', "status: draft", "---", `# C${c.nnn}-CAP-01 — Requirements`, "", ...body].join("\n");
  return files;
}

function walk(root: string, dir: string, out: (rel: string, p: string) => void): void {
  if (!existsSync(dir)) return;
  for (const n of readdirSync(dir).sort()) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(root, p, out);
    else out(relative(root, p).split("\\").join("/"), p);
  }
}

export function overlapFixture(o: OverlapOptions = {}): OverlapFixture {
  const ws = archiveWorkspace({
    reqs: o.reqs ?? DEFAULT_004,
    tasks: o.tasks ?? ["done", "dropped"],
    living: {
      "CAP-orders.md": livingWith("orders", [
        ["C001-REQ-101", "Order intake"],
        ["C001-REQ-102", "Order cancel"],
        ["C001-REQ-103", "Order history"],
      ]),
    },
  });
  const c005: OtherChange = { nnn: "005", status: "active", profile: "full", reqs: [{ id: "C005-REQ-201", delta: o.control ? "ADDED" : "MODIFIED C001-REQ-101" }], ...o.c005 };
  for (const c of [c005, ...(o.others ?? [])])
    for (const [rel, text] of Object.entries(otherFiles(c))) {
      const p = join(ws.root, ...rel.split("/"));
      mkdirSync(dirname(p), { recursive: true });
      writeFileSync(p, text);
    }
  const root = ws.root;
  return {
    root,
    cleanup: ws.cleanup,
    sdd: (args, env = {}) => runBundled([...args], { cwd: root, env: { SDD_TEST_TODAY: TODAY, ...env } }),
    snapshot: () => {
      const m = new Map<string, string>();
      walk(root, root, (rel, p) => m.set(rel, createHash("sha256").update(readFileSync(p)).digest("hex")));
      return m;
    },
    archived: () => {
      const m = new Map<string, string>();
      const sdd = join(root, ".sdd");
      walk(sdd, join(sdd, "_living"), (rel, p) => m.set(rel, readFileSync(p, "utf8")));
      if (existsSync(join(sdd, "_archive")))
        for (const n of readdirSync(join(sdd, "_archive")).filter((x) => x.startsWith("004-"))) walk(sdd, join(sdd, "_archive", n), (rel, p) => m.set(rel, readFileSync(p, "utf8")));
      return m;
    },
  };
}

/** The WARN-CLI-007 lines of an output. */
export const warnings = (out: string): string[] => out.split(/\r?\n/).filter((l) => l.startsWith("WARN-CLI-007"));

/** The output without its WARN-CLI-007 lines. */
export const withoutWarnings = (out: string): string => out.split(/\r?\n/).filter((l) => !l.startsWith("WARN-CLI-007")).join("\n");

/** Files added, changed or removed between two snapshots. */
export function diff(before: Map<string, string>, after: Map<string, string>): { added: string[]; changed: string[]; removed: string[] } {
  return {
    added: [...after.keys()].filter((k) => !before.has(k)),
    changed: [...after.keys()].filter((k) => before.has(k) && before.get(k) !== after.get(k)),
    removed: [...before.keys()].filter((k) => !after.has(k)),
  };
}

export const NO_CHANGE = { added: [], changed: [], removed: [] };
