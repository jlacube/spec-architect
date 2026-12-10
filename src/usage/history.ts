// Gate history of a change (C004-IF-003 §9 and §4 item 3, C004-ADR-003 `history.ts` row): the rows of its Gate log, the
// times of their gate events — approvals from the gate commits, Revise and Stop rows from the facts of main sessions —
// the creation time of the change, and `stateAt()`, its state at a time. `readGitHistory()` is the one `git log` call of a
// command (C004-CON-10); everything else here is pure, except the folder's birth time.
import { spawnSync } from "node:child_process";
import { statSync } from "node:fs";
import { nativeExecutable } from "../io/paths.ts";
import { parseBlocks } from "../model/blocks.ts";
import { isoDate } from "../workspace/change.ts";
import type { MainSessionFacts } from "./reader.ts";
import { PHASES_USAGE, type UsageEvent, type UsagePhase } from "./record.ts";

/** One row of a Gate log: a gate event of its phase. */
export interface GateRow {
  /** The Date cell, `YYYY-MM-DD` in local time (`isoDate()`). */
  date: string;
  /** The Gate cell as written: `G2 (spec)`. */
  gate: string;
  phase: UsagePhase;
  event: UsageEvent;
  /** For a Revise: the kind of the window it opens; `revision` for a row that records none (C004-IF-005 §2). */
  opens: "correction" | "revision" | null;
}

const PHASE_OF_GATE: Record<string, UsagePhase> = { G1: "00-ideation", G2: "10-spec", G3: "20-plan" };
const DECISION: Record<UsageEvent, string> = { approval: "Approved", revise: "Revise", stop: "Stop" };

/** The gate events of the `## Gate log` table of a `change.md`, in order; rows that are no gate decision are left out. */
export function gateLogRows(changeMd: string): GateRow[] {
  const b = parseBlocks(changeMd.split(/\r?\n/), 1);
  const at = b.headings.find((h) => h.level === 2 && /^Gate log\s*$/.test(h.text));
  if (!at) return [];
  const end = b.headings.find((h) => h.line > at.line && h.level <= 2)?.line ?? Infinity;
  const rows: GateRow[] = [];
  for (const r of b.tableRows) {
    if (r.line <= at.line || r.line >= end) continue;
    const [date = "", gate = "", cell = ""] = r.cells;
    const phase = PHASE_OF_GATE[/^G[123]\b/.exec(gate)?.[0] ?? ""];
    const decision = cell.replace(/\*/g, "").trim();
    // `Revision opened` is the hand-written form of the first rows of CHG-001.
    const event: UsageEvent | null = /^Approved\b/.test(decision) ? "approval" : /^(Revise|Revision opened)\b/.test(decision) ? "revise" : /^Stop/.test(decision) ? "stop" : null;
    if (!phase || !event || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    rows.push({ date, gate, phase, event, opens: event !== "revise" ? null : /\(correction\)/.test(decision) ? "correction" : "revision" });
  }
  return rows;
}

/** What the one `git log` call of a command gives (C004-IF-003 §9 item 1, §4 item 3). */
export interface GitHistory {
  /** False when the folder is in no git repository (or git is missing): no approval has a time. */
  repository: boolean;
  /** Committer times (epoch ms) of the gate commits, in commit order, by `<NNN> <G1|G2|G3>`. */
  approvals: Map<string, number[]>;
  /** Committer time of the earliest commit that adds a `change.md` to a folder of change NNN. */
  added: Map<string, number>;
}

export type RunGit = (root: string, args: string[]) => string | null;

/** `git` by the executable lookup of C002-IF-007, without a shell; null when it is missing or fails. */
const runGit: RunGit = (root, args) => {
  const exe = nativeExecutable("git");
  if ("error" in exe) return null;
  const r = spawnSync(exe.file, args, { cwd: root, encoding: "utf8", windowsHide: true, maxBuffer: 1 << 29 });
  return r.error || r.status !== 0 ? null : r.stdout;
};

/** Reads the commits under `.sdd/` of the workspace `root` with one `git log` call. */
export function readGitHistory(root: string, run: RunGit = runGit): GitHistory {
  const h: GitHistory = { repository: false, approvals: new Map(), added: new Map() };
  // No `--diff-filter`: it would drop the commits that add no file, which most gate commits are. Renames are off, so a
  // folder moved to `_archive/` reads as added there, later than its first commit.
  const out = run(root, ["-c", "core.quotepath=false", "-c", "log.showSignature=false", "log", "--topo-order", "--reverse", "--no-renames", "--name-status", "--relative", "--format=%x01%cI%x02%s", "--", ".sdd"]);
  // `git log` also fails in a repository without a commit, which holds no gate commit but is one.
  h.repository = out !== null || run(root, ["rev-parse", "--git-dir"]) !== null;
  if (out === null) return h;
  for (const commit of out.split("\u0001").slice(1)) {
    const [head = "", ...files] = commit.split("\n");
    const [iso = "", subject = ""] = head.split("\u0002");
    const time = Date.parse(iso);
    if (Number.isNaN(time)) continue;
    const gate = /^CHG-(\d{3}): (G[123]) \([a-z]+\) approved by ./.exec(subject);
    if (gate) {
      const key = `${gate[1]} ${gate[2]}`;
      h.approvals.set(key, [...(h.approvals.get(key) ?? []), time]);
    }
    for (const f of files) {
      const nnn = /^A\t\.sdd\/(?:_archive\/)?(\d{3})-[^/]+\/change\.md\r?$/.exec(f)?.[1];
      if (nnn !== undefined) h.added.set(nnn, Math.min(time, h.added.get(nnn) ?? Infinity));
    }
  }
  return h;
}

/** Birth time (epoch ms) of a change folder; null when the file system gives none (0). */
export function folderBirth(folder: string): number | null {
  try {
    const t = statSync(folder).birthtimeMs;
    return Number.isFinite(t) && t > 0 ? Math.floor(t) : null;
  } catch {
    return null;
  }
}

/** When a change was created: the earlier of both times (§4 item 3); null when it has neither. */
export function createdAt(added: number | null | undefined, birth: number | null): number | null {
  const times = [added, birth].filter((t): t is number => typeof t === "number");
  return times.length > 0 ? Math.min(...times) : null;
}

export interface RowTimes {
  /** One time per row; null where none was found. */
  times: (number | null)[];
  /** The `<reason>` of WARN-CLI-004 for the first row without a time or out of order; null when every row is timed. */
  failure: string | null;
}

const PHASE_WORDS: Record<string, UsagePhase> = { ideation: "00-ideation", spec: "10-spec", plan: "20-plan" };
const phaseOfWord = (w: string | null): UsagePhase | null => (w === null ? null : (PHASE_WORDS[w] ?? ((PHASES_USAGE as readonly string[]).includes(w) ? (w as UsagePhase) : null)));

/**
 * The times of a change's Gate log rows (§9 items 1 to 4). `nnn` is the change number, `sessions` the facts of the main
 * sessions read. A row that gets no time leaves the others as they are: the baseline needs `failure` null (all or
 * nothing), `stateAt()` takes the times that were found.
 */
export function timeRows(nnn: string, rows: readonly GateRow[], git: GitHistory, sessions: readonly MainSessionFacts[]): RowTimes {
  const calls = sessions.flatMap((s) => s.shellCalls).filter((c) => c.change === nnn).sort((a, b) => a.time - b.time);
  const revisePrompts = sessions.flatMap((s) => s.prompts).filter((p) => p.command === "/architect:revise" && p.named === nnn).sort((a, b) => a.time - b.time);
  const seen: Record<string, number> = {};
  const commitTimes = rows.map((r) => {
    if (r.event !== "approval") return null;
    const g = r.gate.slice(0, 2);
    const k = (seen[g] = (seen[g] ?? 0) + 1);
    return git.approvals.get(`${nnn} ${g}`)?.[k - 1] ?? null;
  });
  const times: (number | null)[] = [];
  let failure: string | null = git.repository || rows.length === 0 ? null : "not a git repository";
  let previous = -Infinity;
  rows.forEach((r, i) => {
    let time: number | null = commitTimes[i]!;
    if (r.event !== "approval") {
      const next = commitTimes.find((t, j) => j > i && t !== null) ?? Infinity;
      const within = (t: number) => t > previous && t < next;
      const call = calls.find((c) =>
        r.event === "stop"
          ? c.time > previous && (c.verb === "change stop" || (c.verb === "gate record" && c.decision === "stop"))
          : within(c.time) && c.phase === r.phase && (c.verb === "change revise" || (c.verb === "gate record" && c.decision === "revise")),
      );
      const prompt = r.event === "revise" ? revisePrompts.find((p) => within(p.time) && phaseOfWord(p.phaseWord) === r.phase) : undefined;
      time = call?.time ?? prompt?.time ?? null;
    }
    const inOrder = time !== null && time > previous;
    if (!inOrder && failure === null)
      failure =
        r.event === "approval" && time === null
          ? `no gate commit "CHG-${nnn}: ${r.gate} approved by <name>" was found for its approvals`
          : `no time found for the Gate log row ${r.date} ${r.gate} ${DECISION[r.event]}`;
    times.push(inOrder ? time : null);
    if (inOrder) previous = time!;
  });
  return { times, failure };
}

/** A change as `stateAt()` needs it. */
export interface ChangeHistory {
  rows: readonly GateRow[];
  /** Times of the rows, null where unknown (`timeRows()`); only those of the day of t are used. */
  times: readonly (number | null)[];
  /** Creation time; null counts as created before every t. */
  created: number | null;
  /** The folder is in `.sdd/_archive/`. */
  archived: boolean;
}

export interface ChangeState {
  active: boolean;
  approved: Record<UsagePhase, boolean>;
}

/** Last millisecond of a local day `YYYY-MM-DD`. */
const endOfDay = (date: string): number => {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return new Date(y, m - 1, d + 1).getTime() - 1;
};

/** The state of a change at `t` (C004-IF-003 §4 item 3): whether it is active, and which of its phases are approved. */
export function stateAt(c: ChangeHistory, t: number): ChangeState {
  const day = isoDate(new Date(t));
  const past = c.rows.map((r, i) => {
    if (r.date !== day) return r.date < day;
    const own = c.times[i] ?? null;
    if (own !== null) return own <= t;
    // Without a time, a row never lies before it was written: the next row that has a time, or the end of its day.
    const next = c.times.find((x, j) => j > i && x !== null) ?? Infinity;
    return Math.min(next, endOfDay(r.date)) <= t;
  });
  const approved: Record<UsagePhase, boolean> = { "00-ideation": false, "10-spec": false, "20-plan": false };
  let stopped = false;
  c.rows.forEach((r, i) => {
    if (!past[i]) return;
    if (r.event === "approval") approved[r.phase] = true;
    else if (r.event === "stop") stopped = true;
    else for (const p of PHASES_USAGE.slice(PHASES_USAGE.indexOf(r.phase))) approved[p] = false;
  });
  const active = (c.created === null || c.created <= t) && !stopped && (!c.archived || past.includes(false));
  return { active, approved };
}
