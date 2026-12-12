// Fixtures of the gate-event scenarios of C004-T-015 (C004-TS-106 to 108, 113 to 116, 157, 158, 322 to 325, 332), and the
// scenario builder of the assignment scenarios of C004-T-053 at the end of this file. For C004-T-015: the
// change 001 of change-fixture.ts in a given state, a constitution whose "## Usage" table is set per case, a usage record
// whose entries time the gate events before the one under test, and a transcript folder under a temporary
// CLAUDE_CONFIG_DIR. Change 001 stands for the change 002 of the CAP-01 scenarios: fixture IDs are examples
// (`CAP-02-quality/acceptance.md`). The setup runs with usage reading off; the constitution is written last. The Gate log
// rows of the setup are re-dated to the days of their entries, so that each row has its entry (C004-IF-003 §9).
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { transcriptFolder } from "../../../src/io/paths.ts";
import { findRepositoryRoot } from "../../../src/io/repo-root.ts";
import { isoTime } from "../../../src/usage/entry.ts";
import { isUsageEntry, type UsageEntry } from "../../../src/usage/record.ts";
import { runBundled, type Result } from "../cli/helpers.ts";
import { changeMd } from "../workspace-fixtures.ts";
import { approvedFixture, approvedSpecFixture, type ChangeFixture, gateLog, mustRun, PLAN, SPEC, specFixture } from "./change-fixture.ts";
import { constitution, USAGE_TABLE } from "./fixture.ts";

export const MIN = 60_000;

/** Local `YYYY-MM-DD` of a time. */
export const day = (t: number): string => isoTime(t).slice(0, 10);

export interface Req {
  time: number;
  input: number;
  cacheCreation?: number;
  cacheReads?: number;
  output?: number;
  /** The message ID; two records with one ID are one request (C004-TS-110). */
  id?: string;
}

/** One main-session transcript: a prompt, then one assistant message per request (extra raw lines appended). */
export function session(id: string, prompt: { time: number; text: string }, requests: readonly Req[], extra: readonly string[] = []): string {
  const lines = [JSON.stringify({ type: "user", timestamp: new Date(prompt.time).toISOString(), sessionId: id, message: { role: "user", content: prompt.text } })];
  requests.forEach((r, i) =>
    lines.push(
      JSON.stringify({
        type: "assistant",
        timestamp: new Date(r.time).toISOString(),
        sessionId: id,
        message: { id: `msg_${id}_${i}`, role: "assistant", content: [{ type: "text", text: "ok" }], usage: { input_tokens: r.input, cache_creation_input_tokens: 0, cache_read_input_tokens: r.cacheReads ?? 0, output_tokens: r.output ?? 0 } },
      }),
    ),
  );
  return [...lines, ...extra].join("\n") + "\n";
}

/**
 * The transcript fixture of `CAP-03-gates/acceptance.md` in the window opened at `opened`: a `/architect:specify 001`
 * prompt one minute after, then 13 requests ten minutes apart: total 1,200,000, cache reads 9,000,000, output 80,000,
 * working time 2 h 10 min.
 */
export function transcriptFixture(opened: number): Req[] {
  const first = opened + MIN;
  return Array.from({ length: 13 }, (_, k) => (k < 12 ? { time: first + (k + 1) * 10 * MIN, input: 85_000, cacheReads: 700_000, output: 6_000 } : { time: first + 130 * MIN, input: 100_000, cacheReads: 600_000, output: 8_000 }));
}

export const FIXTURE_CELL = "total 1,200,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 10 min";

/** A live entry of change 001 whose figures are not measured: it times a gate event of the setup. */
export function setupEntry(phase: UsageEntry["phase"], event: UsageEntry["event"], time: number, opens: UsageEntry["opens"] = null, change = "CHG-001"): UsageEntry {
  return { schema: 1, change, phase, event, time: isoTime(time), kind: null, opens, baseline: false, host: "claude-code", window_opened: null, totals: null, by_role: null, unassigned: null, unreadable: { files: 0, lines: 0 } };
}

export type State =
  /** 00-ideation approved; 10-spec in review, its window opened at `opened`. */
  | "spec-in-review"
  /** 10-spec approved at `opened`, 20-plan in review and the current phase. */
  | "plan-in-review"
  /** Both phases approved, then a correction of 10-spec ordered at `opened`: 10-spec in revision, 20-plan stale. */
  | "correction";

export interface GateGiven {
  state?: State;
  /** The value of "Read session usage", or null for a constitution without a "## Usage" section. */
  usage?: string | null;
  /** The requests of the main session `s1` in the window; null: no transcript folder at all. */
  requests?: ((opened: number) => Req[]) | null;
  /** Writes further files into the transcript folder. */
  more?: (folder: string, opened: number) => void;
  /** Entries of another change written before the setup entries. */
  others?: number;
  /** Minutes from the opening of the window under test to now (default 140). */
  minutes?: number;
}

export interface GateWorkspace extends ChangeFixture {
  config: string;
  transcripts: string;
  /** The opening of the window under test. */
  opened: number;
  /** The bytes of `.sdd/usage.jsonl`, or null. */
  record: () => Buffer | null;
  /** The entries of the record, each checked against C004-IF-002. */
  entries: () => UsageEntry[];
}

/** Sets the date of the n-th Gate log row. */
function redate(f: ChangeFixture, n: number, date: string): void {
  const text = f.read("change.md");
  const row = gateLog(f)[n]!;
  const line = text.split("\n").filter((l) => /^\| \d{4}-\d{2}-\d{2} \|/.test(l))[n]!;
  if (!line.includes(row[1]!)) throw new Error(`row ${n}`);
  f.edit("change.md", line, line.replace(/^\| \d{4}-\d{2}-\d{2} \|/, `| ${date} |`));
}

export function gateWorkspace(o: GateGiven = {}): GateWorkspace {
  const state = o.state ?? "spec-in-review";
  const opened = Date.now() - (o.minutes ?? 140) * MIN;
  let f: ChangeFixture;
  let setup: UsageEntry[];
  if (state === "spec-in-review") {
    f = specFixture();
    f.edit("change.md", "  10-spec: { status: draft", "  10-spec: { status: in-review");
    setup = [setupEntry("00-ideation", "approval", opened)];
  } else if (state === "plan-in-review") {
    f = approvedSpecFixture();
    for (const [file, text] of Object.entries(PLAN)) {
      mkdirSync(dirname(join(f.dir, file)), { recursive: true });
      writeFileSync(join(f.dir, file), text);
    }
    f.edit("change.md", "  20-plan: { status: not-started", "  20-plan: { status: in-review");
    f.edit("change.md", "\nphase: 10-spec\n", "\nphase: 20-plan\n");
    setup = [setupEntry("00-ideation", "approval", opened - 60 * MIN), setupEntry("10-spec", "approval", opened)];
  } else {
    f = approvedFixture();
    mustRun(f, "change", "revise", "001", "10-spec", "--kind", "correction", "--reason", "retention 45 days");
    setup = [setupEntry("00-ideation", "approval", opened - 90 * MIN), setupEntry("10-spec", "approval", opened - 60 * MIN), setupEntry("20-plan", "approval", opened - 30 * MIN), setupEntry("10-spec", "revise", opened, "correction")];
  }
  setup.forEach((e, n) => redate(f, n, day(Date.parse(e.time))));
  const others = Array.from({ length: o.others ?? 0 }, (_, i) => setupEntry("10-spec", "approval", opened - (200 - i) * MIN, null, "CHG-009"));
  writeFileSync(join(f.root, ".sdd", "usage.jsonl"), [...others, ...setup].map((e) => JSON.stringify(e) + "\n").join(""));

  const config = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-claude-config-")));
  const transcripts = transcriptFolder({ CLAUDE_CONFIG_DIR: config }, findRepositoryRoot(f.root));
  const requests = o.requests === undefined ? transcriptFixture : o.requests;
  if (requests !== null) {
    mkdirSync(transcripts, { recursive: true });
    writeFileSync(join(transcripts, "s1.jsonl"), session("s1", { time: opened + MIN, text: "/architect:specify 001" }, requests(opened)));
    o.more?.(transcripts, opened);
  }
  mkdirSync(join(f.root, ".sdd", "_constitution"), { recursive: true });
  writeFileSync(join(f.root, ".sdd", "_constitution", "constitution.md"), constitution({ usage: o.usage === null ? null : USAGE_TABLE(o.usage ?? "yes") }));

  const file = join(f.root, ".sdd", "usage.jsonl");
  const record = () => (existsSync(file) ? readFileSync(file) : null);
  const cleanup = f.cleanup;
  return {
    ...f,
    config,
    transcripts,
    opened,
    sdd: (...args) => runBundled(args, { cwd: f.root, env: { CLAUDE_CONFIG_DIR: config } }),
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
      cleanup();
      rmSync(config, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    },
  };
}

// ---------------------------------------------------------------------------------------------------------------------
// C004-T-053: the assignment scenarios of C004-CAP-01 through the gate commands. The workspace is a git repository with
// change 002 (the spec and plan files of change-fixture.ts, renumbered) and the other changes a scenario names, each
// committed at its creation time; usage reading is on. Every gate command runs at the scenario's clock time on
// 2026-12-01 (local time) through `SDD_TEST_NOW`, so its entry, its Gate log row and its gate commit carry that time.

/** A local time of 2026-12-01. */
export const at = (h: number, m = 0): number => new Date(2026, 11, 1, h, m).getTime();

export interface Dispatch {
  start: number;
  /** `agentType` of its `.meta.json`; none: no meta file. */
  agentType?: string;
  requests?: Req[];
  /** Shell calls: their time and command. */
  calls?: [number, string][];
}

export interface Turn {
  time: number;
  prompt: string;
  requests?: Req[];
  /** Shell calls of the main session: their time and command. */
  calls?: [number, string][];
  /** Records that are no request and no call (a status line, the gate presented, …). */
  records?: number[];
  dispatches?: Dispatch[];
}

export interface OtherChange {
  nnn: string;
  /** Time of the commit that adds its `change.md`. */
  created: number;
  ideation?: "not-started" | "in-review";
}

export interface ScenarioGiven {
  /** Changes besides 002. */
  others?: OtherChange[];
  /** Time of the commit that adds change 002 (default 07:00). */
  created?: number;
}

export interface Scenario {
  root: string;
  config: string;
  transcripts: string;
  /** Runs `sdd` at time `t`; throws with its output when it fails. */
  at: (t: number, ...args: string[]) => Result;
  /** Runs `sdd` at time `t` and returns its result, failed or not. */
  try: (t: number, ...args: string[]) => Result;
  /** Writes the main sessions `s1`, `s2`, … with their dispatches. */
  sessions: (...sessions: (readonly Turn[])[]) => void;
  /** Sets "Read session usage". */
  reading: (on: boolean) => void;
  entries: () => UsageEntry[];
  /** The entries of change `CHG-<nnn>`. */
  of: (nnn: string) => UsageEntry[];
  cleanup: () => void;
}

type Line = { timestamp: string } & Record<string, unknown>;

const renumber = (text: string, nnn: string) => text.split("C001-").join(`C${nnn}-`).split("CHG-001").join(`CHG-${nnn}`);
const iso = (t: number) => new Date(t).toISOString();

function gitEnv(root: string, t: number): Record<string, string> {
  const date = isoTime(t);
  return { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date, GIT_AUTHOR_NAME: "p01", GIT_AUTHOR_EMAIL: "p01@example.invalid", GIT_COMMITTER_NAME: "p01", GIT_COMMITTER_EMAIL: "p01@example.invalid", GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: join(root, ".no-git-config") };
}

function git(root: string, t: number, ...args: string[]): void {
  const r = spawnSync("git", ["-c", "commit.gpgsign=false", "-c", "core.autocrlf=false", ...args], { cwd: root, env: { ...process.env, ...gitEnv(root, t) }, encoding: "utf8", windowsHide: true });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr}`);
}

/** The record of one request. */
const request = (session: string, r: Req, n: number, sidechain: boolean): Line => ({
  type: "assistant",
  timestamp: iso(r.time),
  sessionId: session,
  ...(sidechain ? { isSidechain: true } : {}),
  message: {
    id: r.id ?? `msg_${session}_${sidechain ? "a" : ""}${n}`,
    role: "assistant",
    content: [{ type: "text", text: "ok" }],
    usage: { input_tokens: r.input, cache_creation_input_tokens: r.cacheCreation ?? 0, cache_read_input_tokens: r.cacheReads ?? 0, output_tokens: r.output ?? 0 },
  },
});

/** The record of one shell call: no usage, so no request. */
const call = (session: string, time: number, command: string, n: number, sidechain: boolean): Line => ({
  type: "assistant",
  timestamp: iso(time),
  sessionId: session,
  ...(sidechain ? { isSidechain: true } : {}),
  message: { id: `msg_${session}_call_${n}`, role: "assistant", content: [{ type: "tool_use", id: `toolu_${session}_${n}`, name: "Bash", input: { command } }] },
});

/** Writes a file of records in time order, its modification time that of its last record. */
function writeRecords(file: string, records: readonly Line[]): void {
  const sorted = [...records].sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, sorted.map((r) => JSON.stringify(r) + "\n").join(""));
  const last = new Date(sorted.at(-1)!.timestamp);
  utimesSync(file, last, last);
}

export function scenario(o: ScenarioGiven = {}): Scenario {
  const root = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-scenario-")));
  const config = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-claude-config-")));
  const sdd = join(root, ".sdd");
  const put = (rel: string, text: string) => {
    mkdirSync(dirname(join(sdd, rel)), { recursive: true });
    writeFileSync(join(sdd, rel), text);
  };
  put("SDD.md", "# SDD workspace\n");
  const reading = (on: boolean) => put("_constitution/constitution.md", constitution({ usage: USAGE_TABLE(on ? "yes" : "no") }));
  reading(true);
  git(root, at(6), "init", "-q");
  git(root, at(6), "add", "--", ".sdd");
  git(root, at(6), "commit", "-q", "-m", "workspace");
  const changes: OtherChange[] = [{ nnn: "002", created: o.created ?? at(7), ideation: "in-review" }, ...(o.others ?? [])];
  for (const c of [...changes].sort((a, b) => a.created - b.created)) {
    const folder = `${c.nnn}-${c.nnn === "002" ? "export-to-csv" : "other"}`;
    put(`${folder}/change.md`, changeMd({ nnn: c.nnn, title: c.nnn === "002" ? "Export to CSV" : `Other ${c.nnn}`, phases: { "00-ideation": { status: c.ideation ?? "not-started" } } }));
    if (c.ideation === "in-review") put(`${folder}/00-ideation/ideation.md`, renumber(SPEC["00-ideation/ideation.md"]!, c.nnn));
    if (c.nnn === "002") for (const [rel, text] of Object.entries({ ...SPEC, ...PLAN })) if (!rel.startsWith("00-ideation/")) put(`${folder}/${rel}`, renumber(text, "002"));
    git(root, c.created, "add", "--", `.sdd/${folder}`);
    git(root, c.created, "commit", "-q", "-m", `CHG-${c.nnn}: created`);
  }
  const transcripts = transcriptFolder({ CLAUDE_CONFIG_DIR: config }, findRepositoryRoot(root));
  mkdirSync(transcripts, { recursive: true });
  const run = (t: number, args: string[]) => runBundled(args, { cwd: root, env: { CLAUDE_CONFIG_DIR: config, SDD_TEST_NOW: isoTime(t), ...gitEnv(root, t) } });
  const file = join(sdd, "usage.jsonl");
  const entries = () =>
    (existsSync(file) ? readFileSync(file, "utf8") : "")
      .split("\n")
      .filter(Boolean)
      .map((l) => {
        const e: unknown = JSON.parse(l);
        if (!isUsageEntry(e)) throw new Error(`not an entry of C004-IF-002: ${l}`);
        return e;
      });
  const sessions = (...all: (readonly Turn[])[]) =>
    all.forEach((turns, i) => {
      const id = `s${i + 1}`;
      let n = 0;
      let d = 0;
      const records: Line[] = [];
      for (const t of turns) {
        records.push({ type: "user", timestamp: iso(t.time), sessionId: id, message: { role: "user", content: t.prompt } });
        for (const r of t.requests ?? []) records.push(request(id, r, n++, false));
        for (const [time, command] of t.calls ?? []) records.push(call(id, time, command, n++, false));
        for (const time of t.records ?? []) records.push({ type: "system", timestamp: iso(time), sessionId: id, content: "status" });
        for (const x of t.dispatches ?? []) {
          const agent = join(transcripts, id, "subagents", `agent-${++d}.jsonl`);
          const own: Line[] = [{ type: "user", timestamp: iso(x.start), sessionId: id, isSidechain: true, message: { role: "user", content: "brief" } }];
          for (const r of x.requests ?? []) own.push(request(id, r, n++, true));
          for (const [time, command] of x.calls ?? []) own.push(call(id, time, command, n++, true));
          writeRecords(agent, own);
          if (x.agentType !== undefined) writeFileSync(agent.replace(/\.jsonl$/, ".meta.json"), JSON.stringify({ agentType: x.agentType }));
        }
      }
      writeRecords(join(transcripts, `${id}.jsonl`), records);
    });
  return {
    root,
    config,
    transcripts,
    at: (t, ...args) => {
      const r = run(t, args);
      if (r.code !== 0) throw new Error(`sdd ${args.join(" ")} at ${isoTime(t)}: ${r.stdout}${r.stderr}`);
      return r;
    },
    try: (t, ...args) => run(t, args),
    sessions,
    reading,
    entries,
    of: (nnn) => entries().filter((e) => e.change === `CHG-${nnn}`),
    cleanup: () => {
      for (const dir of [root, config]) rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    },
  };
}

/** The sum of the totals, or of the unassigned totals, of entries. */
export const sum = (entries: readonly UsageEntry[], key: "totals" | "unassigned"): number => entries.reduce((n, e) => n + (e[key]?.total ?? 0), 0);

/** `gate approve <nnn> <phase> --note Approve --by p01`, as the scenarios phrase it. */
export const approveArgs = (nnn: string, phase: string): string[] => ["gate", "approve", nnn, phase, "--note", "Approve", "--by", "p01"];
