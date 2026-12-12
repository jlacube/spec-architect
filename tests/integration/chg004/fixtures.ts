// Fixtures of the gate-event scenarios of C004-T-015 (C004-TS-106 to 108, 113 to 116, 157, 158, 322 to 325, 332): the
// change 001 of change-fixture.ts in a given state, a constitution whose "## Usage" table is set per case, a usage record
// whose entries time the gate events before the one under test, and a transcript folder under a temporary
// CLAUDE_CONFIG_DIR. Change 001 stands for the change 002 of the CAP-01 scenarios: fixture IDs are examples
// (`CAP-02-quality/acceptance.md`). The setup runs with usage reading off; the constitution is written last. The Gate log
// rows of the setup are re-dated to the days of their entries, so that each row has its entry (C004-IF-003 §9).
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { transcriptFolder } from "../../../src/io/paths.ts";
import { findRepositoryRoot } from "../../../src/io/repo-root.ts";
import { isoTime } from "../../../src/usage/entry.ts";
import { isUsageEntry, type UsageEntry } from "../../../src/usage/record.ts";
import { runBundled } from "../cli/helpers.ts";
import { approvedFixture, approvedSpecFixture, type ChangeFixture, gateLog, mustRun, PLAN, specFixture } from "./change-fixture.ts";
import { constitution, USAGE_TABLE } from "./fixture.ts";

export const MIN = 60_000;

/** Local `YYYY-MM-DD` of a time. */
export const day = (t: number): string => isoTime(t).slice(0, 10);

export interface Req {
  time: number;
  input: number;
  cacheReads?: number;
  output?: number;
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
