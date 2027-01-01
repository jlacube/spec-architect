// Overlap fixture of C021-AC-106.1 (C021-T-006; test plan §2, overlap-gate), beside the archive one of C021-CAP-02: two full brownfield
// changes 004 and 007, both active; `_living/CAP-billing.md` holds C002-REQ-044 and C002-REQ-045. Change 004 holds C004-REQ-014 in its
// 10-spec, change 007 holds C007-REQ-005; each scenario gives their Delta lines. Usage reading is off (no Usage section).
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { makeWorkspace, REBUILD, runBundled, type Result } from "../cli/helpers.ts";
import { changeMd, SDD_MD } from "../workspace-fixtures.ts";
import { livingWith } from "../cap09/archive-fixture.ts";

type PhaseStatus = "not-started" | "draft" | "in-review" | "approved" | "in-revision" | "stale";
const H = "sha256:" + "c".repeat(64);
const phase = (status: PhaseStatus) => (status === "approved" ? { status, approved_hash: H, approved_at: "2026-12-01", approved_by: "p01" } : { status });

export interface GateReq {
  id: string;
  delta: string;
  rationale?: string;
}

export interface GateChange {
  nnn: string;
  status?: "active" | "stopped" | "archived";
  profile?: "full" | "lite";
  /** Current phase (default 10-spec). */
  phase?: "00-ideation" | "10-spec" | "20-plan";
  /** Phase states (default: 00-ideation approved, 10-spec in-review, 20-plan not-started). */
  phases?: Partial<Record<"00-ideation" | "10-spec" | "20-plan", PhaseStatus>>;
  /** No `10-spec` folder at all. */
  noSpec?: boolean;
  /** Under `.sdd/_archive/` instead of directly under `.sdd/`. */
  archivedFolder?: boolean;
  reqs: GateReq[];
}

function reqBlock(r: GateReq): string {
  return [
    `### ${r.id} — Rule ${r.id.split("-REQ-")[1]}`,
    `- **Delta:** ${r.delta}`,
    "- **Pattern:** ubiquitous",
    "- **Statement:** THE billing service SHALL bill.",
    `- **Rationale:** ${r.rationale ?? "r"}`,
    "- **Priority:** Must",
    "",
  ].join("\n");
}

function changeFiles(c: GateChange): Record<string, string> {
  const dir = `.sdd/${c.archivedFolder ? "_archive/" : ""}${c.nnn}-change-${c.nnn}`;
  const lite = c.profile === "lite";
  const p = { "00-ideation": "approved", "10-spec": "in-review", "20-plan": "not-started", ...c.phases } as Record<"00-ideation" | "10-spec" | "20-plan", PhaseStatus>;
  const files: Record<string, string> = {
    [`${dir}/change.md`]: changeMd({
      nnn: c.nnn,
      profile: lite ? "lite" : "full",
      status: c.status ?? "active",
      phase: c.phase ?? "10-spec",
      phases: { "00-ideation": phase(p["00-ideation"]), "10-spec": phase(p["10-spec"]), "20-plan": phase(p["20-plan"]) },
    }).replace("kind: greenfield", "kind: brownfield"),
  };
  if (c.noSpec) return files;
  const body = c.reqs.map(reqBlock);
  if (lite)
    files[`${dir}/10-spec/spec.md`] = ["---", `id: "C${c.nnn}-SPEC"`, "artifact: spec/lite", `change: "CHG-${c.nnn}"`, "phase: 10-spec", "status: draft", "capability: billing", "---", `# CHG-${c.nnn} — Specification (lite)`, "", "## Requirements", "", ...body].join("\n");
  else
    files[`${dir}/10-spec/20-capabilities/CAP-01-billing/requirements.md`] = ["---", `id: "C${c.nnn}-CAP-01"`, "artifact: spec/requirements", 'capability: "billing"', "---", `# C${c.nnn}-CAP-01 — Requirements`, "", ...body].join("\n");
  return files;
}

export interface GateOverlapFixture {
  root: string;
  cleanup: () => void;
  sdd: (...args: string[]) => Result;
  /** Path → SHA-256 of every file of the workspace. */
  snapshot: () => Map<string, string>;
}

/** The fixture with the two changes as given, and further changes. `c004`/`c007` null leaves the change out. */
export function gateOverlapFixture(c004: Partial<GateChange> | null, c007: Partial<GateChange> | null, others: GateChange[] = []): GateOverlapFixture {
  const files: Record<string, string> = {
    ".sdd/SDD.md": SDD_MD,
    ".sdd/registry.json": REBUILD,
    ".sdd/_living/CAP-billing.md": livingWith("billing", [
      ["C002-REQ-044", "Refunds"],
      ["C002-REQ-045", "Invoices"],
    ]),
  };
  const all: GateChange[] = [];
  if (c004) all.push({ nnn: "004", reqs: [{ id: "C004-REQ-014", delta: "MODIFIED C002-REQ-044" }], ...c004 });
  if (c007) all.push({ nnn: "007", reqs: [{ id: "C007-REQ-005", delta: "MODIFIED C002-REQ-044" }], ...c007 });
  for (const c of [...all, ...others]) Object.assign(files, changeFiles(c));
  const ws = makeWorkspace(files);
  const root = ws.root;
  return {
    root,
    cleanup: ws.cleanup,
    sdd: (...args) => runBundled(args, { cwd: root }),
    snapshot: () => {
      const m = new Map<string, string>();
      const walk = (dir: string) => {
        for (const n of readdirSync(dir).sort()) {
          const p = join(dir, n);
          if (statSync(p).isDirectory()) walk(p);
          else m.set(relative(root, p).split("\\").join("/"), createHash("sha256").update(readFileSync(p)).digest("hex"));
        }
      };
      walk(root);
      return m;
    },
  };
}

/** The `Overlap:` lines of an output. */
export const overlapLines = (out: string): string[] => out.split(/\r?\n/).filter((l) => l.startsWith("Overlap:"));
