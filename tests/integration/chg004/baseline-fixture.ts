// The `gate-commits` fixture of the baseline scenarios (C004-TS-126, 127, 151, 153, 155, 159, 164): a workspace with usage
// reading on and change 005 of profile lite, whose Gate log rows and gate commits lie on 2026-12-01 (local time), and a
// transcript folder with one main session. `writeBaselineWorkspace()` writes into folders that the caller names, so that
// the demo of C004-T-008 (`10-strategy.md` §4) runs the CLI on the same workspace.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { transcriptFolder } from "../../../src/io/paths.ts";
import { findRepositoryRoot } from "../../../src/io/repo-root.ts";
import { isoTime } from "../../../src/usage/entry.ts";
import { isUsageEntry, type UsageEntry } from "../../../src/usage/record.ts";
import { runBundled, type Result } from "../cli/helpers.ts";
import { changeMd } from "../workspace-fixtures.ts";
import { constitution, USAGE_TABLE } from "./fixture.ts";

/** A local time of 2026-12-01. */
export const at = (h: number, m = 0): number => new Date(2026, 11, 1, h, m).getTime();

export type Gate = "G1 (ideation)" | "G2 (spec)" | "G3 (plan)";
export interface Row {
  gate: Gate;
  decision: "Approved" | "Revise" | "Stop";
  /** Time of the gate commit of an approval; none: approved without `--commit`. */
  commit?: number;
}

export interface Turn {
  time: number;
  prompt: string;
  /** Requests: their time and total (input tokens). */
  requests?: [number, number][];
  /** Main-session shell calls: their time and command. */
  calls?: [number, string][];
}

export const ROWS: Row[] = [
  { gate: "G1 (ideation)", decision: "Approved", commit: at(9) },
  { gate: "G2 (spec)", decision: "Approved", commit: at(11) },
  { gate: "G3 (plan)", decision: "Approved", commit: at(13) },
];
/** The rows of C004-TS-127, C004-TS-153 and C004-TS-164. */
export const REVISED: Row[] = [...ROWS, { gate: "G2 (spec)", decision: "Revise" }, { gate: "G2 (spec)", decision: "Approved", commit: at(15) }];

export const TURNS: Turn[] = [
  { time: at(8, 20), prompt: "/architect:ideate 005", requests: [[at(8, 30), 300]] },
  { time: at(9, 50), prompt: "/architect:specify 005", requests: [[at(10), 500]] },
  { time: at(11, 50), prompt: "/architect:plan 005", requests: [[at(12), 700]] },
];

function git(root: string, args: string[], time: number): void {
  const date = isoTime(time);
  const env = { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date, GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: join(root, ".no-git-config") };
  const r = spawnSync("git", ["-c", "user.name=p01", "-c", "user.email=p01@example.invalid", "-c", "commit.gpgsign=false", "-c", "core.autocrlf=false", ...args], { cwd: root, env, encoding: "utf8", windowsHide: true });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr}`);
}

/** One main-session transcript line per prompt, request and shell call. */
export function transcript(turns: readonly Turn[], session = "sess"): string {
  let n = 0;
  const assistant = (time: number, content: unknown, input: number) => ({ type: "assistant", timestamp: new Date(time).toISOString(), sessionId: session, message: { id: `msg_${session}_${n++}`, role: "assistant", content: [content], usage: { input_tokens: input, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 0 } } });
  const records = turns.flatMap((t) => [
    { type: "user", timestamp: new Date(t.time).toISOString(), sessionId: session, message: { role: "user", content: t.prompt } },
    ...[
      ...(t.requests ?? []).map(([time, total]) => assistant(time, { type: "text", text: "ok" }, total)),
      ...(t.calls ?? []).map(([time, command]) => assistant(time, { type: "tool_use", id: `toolu_${n}`, name: "Bash", input: { command } }, 0)),
    ].sort((a, b) => a.timestamp.localeCompare(b.timestamp)),
  ]);
  return records.map((r) => JSON.stringify(r) + "\n").join("");
}

export interface BaselineGiven {
  rows?: readonly Row[];
  turns?: readonly Turn[];
  /** The folder is a git repository (default). */
  repository?: boolean;
}

/** Writes the workspace into the empty folder `root` and its transcript into the configuration folder `config`; returns the transcript folder. */
export function writeBaselineWorkspace(root: string, config: string, o: BaselineGiven = {}): string {
  const rows = o.rows ?? ROWS;
  const dir = join(root, ".sdd", "005-x");
  mkdirSync(join(root, ".sdd", "_constitution"), { recursive: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, ".sdd", "SDD.md"), "# SDD workspace\n");
  writeFileSync(join(root, ".sdd", "_constitution", "constitution.md"), constitution({ usage: USAGE_TABLE("yes") }));
  const head = changeMd({ nnn: "005", title: "x", profile: "lite", phase: "20-plan" });
  const line = (r: Row) => `| 2026-12-01 | ${r.gate} | **${r.decision}** | "words" | none | unavailable |\n`;
  const log = (n: number) => writeFileSync(join(dir, "change.md"), head + rows.slice(0, n).map(line).join(""));
  if (o.repository !== false) {
    git(root, ["init", "-q"], at(8));
    rows.forEach((r, i) => {
      log(i + 1);
      if (r.commit === undefined) return;
      git(root, ["add", "--", ".sdd"], r.commit);
      git(root, ["commit", "-q", "-m", `CHG-005: ${r.gate} approved by p01`], r.commit);
    });
  }
  log(rows.length);
  const folder = transcriptFolder({ CLAUDE_CONFIG_DIR: config }, findRepositoryRoot(root));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "sess.jsonl"), transcript(o.turns ?? TURNS));
  return folder;
}

export interface BaselineWorkspace {
  root: string;
  config: string;
  transcripts: string;
  usage: (...args: string[]) => Result;
  /** The bytes of `.sdd/usage.jsonl`, or null when there is none. */
  record: () => Buffer | null;
  /** The entries of the record, each checked against C004-IF-002. */
  entries: () => UsageEntry[];
  cleanup: () => void;
}

export function baselineWorkspace(o: BaselineGiven = {}): BaselineWorkspace {
  const root = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-baseline-")));
  const config = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-claude-config-")));
  const transcripts = writeBaselineWorkspace(root, config, o);
  const file = join(root, ".sdd", "usage.jsonl");
  const record = () => (existsSync(file) ? readFileSync(file) : null);
  return {
    root,
    config,
    transcripts,
    usage: (...args) => runBundled(["usage", "005", ...args], { cwd: root, env: { CLAUDE_CONFIG_DIR: config } }),
    record,
    entries: () =>
      (record()?.toString("utf8") ?? "")
        .split("\n")
        .filter(Boolean)
        .map((l) => {
          const e: unknown = JSON.parse(l);
          if (!isUsageEntry(e)) throw new Error(`not an entry of C004-IF-002: ${l}`);
          return e;
        }),
    cleanup: () => {
      for (const d of [root, config]) rmSync(d, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    },
  };
}

/** Phase, event, time of day, kind and total of an entry. */
export const brief = (e: UsageEntry) => [e.phase, e.event, new Date(e.time).getTime(), e.kind, e.totals?.total ?? null];
