// Fixture of the estimator scenarios (C004-TS-128 to C004-TS-132, C004-TS-154): change folders with their profiles, change
// 008 under estimate, and a usage record of closing entries. The range is read from the record only.
import { appendFileSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { RevisionKind, UsageEntry } from "../../../src/usage/record.ts";
import { makeWorkspace, runBundled, type Result } from "../cli/helpers.ts";
import { changeMd } from "../workspace-fixtures.ts";
import { constitution, USAGE_TABLE } from "./fixture.ts";

export interface Figures {
  total: number;
  cache_reads?: number;
  output?: number;
  working_time?: number;
  requests?: number;
}

/** A closing entry of a change's phase window with the given figures. */
export function closing(change: string, phase: UsageEntry["phase"], kind: RevisionKind, f: Figures, time = "2026-11-20T10:00:00+01:00"): UsageEntry {
  const totals = { total: f.total, input: f.total, cache_creation: 0, cache_reads: f.cache_reads ?? 0, output: f.output ?? 0, working_time: f.working_time ?? 0, sdd_calls: 0, requests: f.requests ?? 1 };
  return { schema: 1, change, phase, event: "approval", time, kind, opens: null, baseline: false, host: "claude-code", window_opened: "2026-11-20T09:00:00+01:00", totals, by_role: null, unassigned: null, unreadable: { files: 0, lines: 0 } };
}

export interface EstimateWorkspace {
  root: string;
  estimate: (...args: string[]) => Result;
  cleanup: () => void;
}

/**
 * Change 008 (full, 00-ideation approved, or the given change.md text) and the changes of `profiles` (`CHG-<NNN>` to
 * profile), with `.sdd/usage.jsonl` holding `entries`. `reading`: the constitution's "Read session usage", none: no
 * constitution. The transcript folder below the temporary CLAUDE_CONFIG_DIR does not exist.
 */
export function estimateWorkspace(o: { entries: UsageEntry[]; profiles: Record<string, string>; change008?: string; reading?: string }): EstimateWorkspace {
  const files: Record<string, string> = { ".sdd/SDD.md": "# SDD workspace\n" };
  for (const [change, profile] of Object.entries(o.profiles)) {
    const nnn = change.slice(4);
    files[`.sdd/${nnn}-x/change.md`] = changeMd({ nnn, profile: profile as "full" | "lite", phase: "20-plan", phases: { "00-ideation": { status: "approved" }, "10-spec": { status: "approved" }, "20-plan": { status: "approved" } } });
  }
  files[".sdd/008-x/change.md"] = o.change008 ?? changeMd({ nnn: "008", profile: "full", phase: "10-spec", phases: { "00-ideation": { status: "approved" } } });
  if (o.reading !== undefined) files[".sdd/_constitution/constitution.md"] = constitution({ usage: USAGE_TABLE(o.reading) });
  files[".sdd/usage.jsonl"] = o.entries.map((e) => JSON.stringify(e) + "\n").join("");
  const ws = makeWorkspace(files);
  const config = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-claude-config-")));
  mkdirSync(config, { recursive: true });
  writeFileSync(join(config, "README"), "no projects folder\n");
  return {
    root: ws.root,
    estimate: (...args) => runBundled(["estimate", ...args], { cwd: ws.root, env: { CLAUDE_CONFIG_DIR: config } }),
    cleanup: () => {
      ws.cleanup();
      rmSync(config, { recursive: true, force: true });
    },
  };
}

/** The entries and profiles of C004-TS-128. */
export const TS128 = {
  entries: [
    closing("CHG-005", "10-spec", "first pass", { total: 9_000_000, cache_reads: 80_000_000, output: 300_000, working_time: 7_200 }),
    closing("CHG-006", "10-spec", "first pass", { total: 12_000_000, cache_reads: 95_000_000, output: 450_000, working_time: 9_000 }),
    closing("CHG-007", "10-spec", "first pass", { total: 11_700_000, cache_reads: 120_000_000, output: 400_000, working_time: 10_800 }),
  ],
  profiles: { "CHG-005": "full", "CHG-006": "full", "CHG-007": "full" } as Record<string, string>,
};

/** Baseline entries of 10-spec of three full changes. */
export function fullBaselines(root: string): void {
  for (const [nnn, total] of [["005", 900_000], ["006", 1_500_000], ["007", 2_000_000]] as const) {
    mkdirSync(join(root, ".sdd", `${nnn}-x`), { recursive: true });
    writeFileSync(join(root, ".sdd", `${nnn}-x`, "change.md"), changeMd({ nnn, profile: "full" }));
    appendFileSync(join(root, ".sdd", "usage.jsonl"), JSON.stringify({ ...closing(`CHG-${nnn}`, "10-spec", "first pass", { total }), baseline: true }) + "\n");
  }
}
