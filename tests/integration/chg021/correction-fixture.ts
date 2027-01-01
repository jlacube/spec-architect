// Timed gate fixtures of CHG-021 (test plan §2): change 001 of `../chg004/change-fixture.ts` at the clock times of one day, 2026-12-01
// (local time), the commands run through `SDD_TEST_NOW`. Usage reading is on unless a case turns it off; the setup runs with usage
// reading off and writes the entries of its gate events itself (as `../chg004/fixtures.ts` does), then the constitution.
//
// - "spec": `00-ideation` approved at 08:00, `10-spec` in review and the current phase, its window open since 08:00;
// - "plan": `10-spec` approved at 09:00, `20-plan` in review and the current phase, its window open since 09:00;
// - "correction": the correction fixture of C021-AC-101.1. As "plan", then at 11:30 a correction of `10-spec` is ordered: `10-spec` in
//   revision and the current phase, `20-plan` still in review, its window suspended.
//
// Transcripts: a turn that names the change from one minute after the opening of the first-pass window, 13 requests with total
// 1,200,000, cache reads 9,000,000, output 80,000 and working time 2 h 10 min; for "correction" also 11:31 to 12:01, 3 requests with
// total 300,000 and working time 30 min. Commands run at 12:15 unless a case names another time.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import { transcriptFolder } from "../../../src/io/paths.ts";
import { findRepositoryRoot } from "../../../src/io/repo-root.ts";
import { isoTime } from "../../../src/usage/entry.ts";
import { isUsageEntry, type UsageEntry } from "../../../src/usage/record.ts";
import { runBundled, type Result } from "../cli/helpers.ts";
import { approvedSpecFixture, type ChangeFixture, gateLog, mustRun, PLAN, specFixture } from "../chg004/change-fixture.ts";
import { constitution, USAGE_TABLE } from "../chg004/fixture.ts";
import { MIN, type Req, session, setupEntry, transcriptFixture } from "../chg004/fixtures.ts";

/** A local time of 2026-12-01. */
export const at = (h: number, m = 0, d = 1): number => new Date(2026, 11, d, h, m).getTime();

export type TimedState = "spec" | "plan" | "correction";

export interface TimedGiven {
  state: TimedState;
  /** "Read session usage": on (default) or off. */
  reading?: boolean;
  /** False: no transcript folder at all. */
  transcripts?: boolean;
  /** "setup" (default): the entries of the setup's gate events; "none": no `.sdd/usage.jsonl`; a number: that many lines, the setup entries first, then entries of change 009. */
  record?: "setup" | "none" | number;
}

export interface TimedFixture extends ChangeFixture {
  config: string;
  transcripts: string;
  /** Runs `sdd` at time `t` (default 12:15) with the transcript folder of the fixture; `env` adds to the environment. */
  at: (t: number, args: readonly string[], env?: Record<string, string>) => Result;
  /** Runs `sdd` at 12:15. */
  sdd: (...args: string[]) => Result;
  /** Sets "Read session usage". */
  reading: (on: boolean) => void;
  /** The bytes of `.sdd/usage.jsonl`, or null. */
  record: () => Buffer | null;
  /** The entries of the record, each checked against C004-IF-002. */
  entries: () => UsageEntry[];
  /** Path and SHA-256 of every file of the workspace folder. */
  snapshot: () => Map<string, string>;
  /** Replaces the value of a top-level field of `change.md` (`status: active` → `status: stopped`, …). */
  setField: (field: string, value: string) => void;
  /** The Gate log rows of change 001. */
  gateLog: () => string[][];
}

/** Sets the date of every Gate log row to 2026-12-01. */
function redateAll(f: ChangeFixture): void {
  const lines = f.read("change.md").split("\n");
  const text = lines.map((l) => l.replace(/^\| \d{4}-\d{2}-\d{2} \|/, "| 2026-12-01 |")).join("\n");
  writeFileSync(join(f.dir, "change.md"), text);
}

function listFiles(root: string): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else out.push(p);
    }
  };
  walk(root);
  return out.sort();
}

/** The three requests of the correction window: 11:41, 11:51 and 12:01, total 300,000, no cache reads, no output. */
export const correctionRequests = (): Req[] => [at(11, 41), at(11, 51), at(12, 1)].map((time) => ({ time, input: 100_000 }));

export function timedFixture(o: TimedGiven): TimedFixture {
  let f: ChangeFixture;
  let setup: UsageEntry[];
  let opened: number;
  if (o.state === "spec") {
    f = specFixture();
    f.edit("change.md", "  10-spec: { status: draft", "  10-spec: { status: in-review");
    f.edit("change.md", "\nphase: 00-ideation\n", "\nphase: 10-spec\n");
    opened = at(8);
    setup = [setupEntry("00-ideation", "approval", at(8))];
  } else {
    f = approvedSpecFixture();
    for (const [file, text] of Object.entries(PLAN)) {
      mkdirSync(dirname(join(f.dir, file)), { recursive: true });
      writeFileSync(join(f.dir, file), text);
    }
    f.edit("change.md", "  20-plan: { status: not-started", "  20-plan: { status: in-review");
    f.edit("change.md", "\nphase: 10-spec\n", "\nphase: 20-plan\n");
    opened = at(9);
    setup = [setupEntry("00-ideation", "approval", at(8)), setupEntry("10-spec", "approval", at(9))];
    if (o.state === "correction") {
      mustRun(f, "change", "revise", "001", "10-spec", "--kind", "correction", "--reason", "retention 45 days");
      setup.push(setupEntry("10-spec", "revise", at(11, 30), "correction"));
    }
  }
  redateAll(f);
  const lines = o.record ?? "setup";
  const file = join(f.root, ".sdd", "usage.jsonl");
  if (lines !== "none") {
    const n = lines === "setup" ? setup.length : lines;
    const all = [...setup, ...Array.from({ length: Math.max(0, n - setup.length) }, (_, i) => setupEntry("10-spec", "approval", at(7, i), null, "CHG-009"))].slice(0, n);
    writeFileSync(file, all.map((e) => JSON.stringify(e) + "\n").join(""));
  }

  const config = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-claude-config-")));
  const transcripts = transcriptFolder({ CLAUDE_CONFIG_DIR: config }, findRepositoryRoot(f.root));
  if (o.transcripts !== false) {
    mkdirSync(transcripts, { recursive: true });
    const name = o.state === "spec" ? "/architect:specify 001" : "/architect:plan 001";
    writeFileSync(join(transcripts, "s1.jsonl"), session("s1", { time: opened + MIN, text: name }, transcriptFixture(opened)));
    if (o.state === "correction") writeFileSync(join(transcripts, "s2.jsonl"), session("s2", { time: at(11, 31), text: "/architect:revise 001" }, correctionRequests()));
  }
  const reading = (on: boolean) => {
    mkdirSync(join(f.root, ".sdd", "_constitution"), { recursive: true });
    writeFileSync(join(f.root, ".sdd", "_constitution", "constitution.md"), constitution({ usage: USAGE_TABLE(on ? "yes" : "no") }));
  };
  reading(o.reading !== false);

  const record = () => (existsSync(file) ? readFileSync(file) : null);
  const run = (t: number, args: readonly string[], env: Record<string, string> = {}) =>
    runBundled([...args], { cwd: f.root, env: { CLAUDE_CONFIG_DIR: config, SDD_TEST_NOW: isoTime(t), ...env } });
  const cleanup = f.cleanup;
  return {
    ...f,
    config,
    transcripts,
    at: run,
    sdd: (...args) => run(at(12, 15), args),
    reading,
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
    snapshot: () => new Map(listFiles(f.root).map((p) => [relative(f.root, p).split(sep).join("/"), createHash("sha256").update(readFileSync(p)).digest("hex")])),
    setField: (field, value) => {
      const text = f.read("change.md");
      const re = new RegExp(`^${field}: .*$`, "m");
      if (!re.test(text)) throw new Error(`change.md has no field ${field}`);
      writeFileSync(join(f.dir, "change.md"), text.replace(re, () => `${field}: ${value}`));
    },
    gateLog: () => gateLog(f),
    cleanup: () => {
      cleanup();
      rmSync(config, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    },
  };
}

/** The correction fixture of C021-AC-101.1. */
export const correctionFixture = (o: Omit<TimedGiven, "state"> = {}): TimedFixture => timedFixture({ ...o, state: "correction" });

/** The difference of two snapshots: files added, removed and changed. */
export function diff(before: Map<string, string>, after: Map<string, string>): { added: string[]; removed: string[]; changed: string[] } {
  return {
    added: [...after.keys()].filter((k) => !before.has(k)),
    removed: [...before.keys()].filter((k) => !after.has(k)),
    changed: [...after.keys()].filter((k) => before.has(k) && before.get(k) !== after.get(k)),
  };
}

export const NO_CHANGE = { added: [], removed: [], changed: [] };
