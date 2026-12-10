// Transcript reader (C004-ADR-002 items 2 to 5, C004-IF-003 §2 and §3): lists the main-session and dispatch files of the
// transcript folder, reads each line by line through one 1 MiB buffer, and reduces every line at once to facts — numbers,
// change numbers, enum values and times. No transcript text outlives the line callback (C004-CON-09, C004-NFR-201).
// Unreadable files and lines are counted and the other files still read (C004-REQ-106). Synchronous, Node built-ins only.
import { closeSync, existsSync, openSync, readdirSync, readFileSync, readSync, statSync } from "node:fs";
import { join } from "node:path";
import { numbersIn } from "./naming.ts";
import { ROLES, type Role } from "./record.ts";

/** One request: an assistant message, counted once per message ID (the record with the highest output counts). */
export interface RequestFact {
  time: number;
  input: number;
  cacheCreation: number;
  cacheReads: number;
  output: number;
}

/** A prompt of a main session (C004-IF-003 §4): its time, command word, the change it names by number. */
export interface PromptFact {
  time: number;
  /** The command word when it is one that a rule of §4 uses (`COMMANDS`), else null. */
  command: string | null;
  /** The change number that the prompt names by number (§4 item 1); null when it names none, or two or more. */
  named: string | null;
  /** The prompt names two or more changes by number: then item 2 of §4 gives it none either. */
  several: boolean;
  /** For `/architect:revise`: the phase word of its arguments (`00-ideation`, `ideation`, `spec`, …), or null. */
  phaseWord: string | null;
}

/** An sdd shell call of a main session reduced to verb, change, phase and decision (C004-IF-003 §3, §9). */
export interface ShellCallFact {
  time: number;
  /** The first two words of the subcommand, one of `VERBS`. */
  verb: string;
  change: string | null;
  phase: string | null;
  decision: string | null;
}

export interface Interval {
  start: number;
  /** null when the call got no result in the file. */
  end: number | null;
}

export interface MainSessionFacts {
  /** File name without `.jsonl`: the session ID, which names its `subagents` folder. */
  session: string;
  requests: RequestFact[];
  prompts: PromptFact[];
  shellCalls: ShellCallFact[];
  /** Question tool calls (`AskUserQuestion`), from the call to its result. */
  questions: Interval[];
  /** Times of every record, ascending. */
  times: number[];
}

export interface DispatchFacts {
  session: string;
  /** Time of the dispatch's first record. */
  first: number;
  role: Role;
  requests: RequestFact[];
  /** sdd shell calls of the dispatch. */
  sddCalls: number;
  times: number[];
}

export interface Unreadable {
  files: number;
  lines: number;
}

export interface ReadFacts {
  mains: MainSessionFacts[];
  dispatches: DispatchFacts[];
  unreadable: Unreadable;
  /** The main sessions whose file was read or tried: the `skip` of a later pass. */
  sessions: string[];
  files: number;
  lines: number;
}

export const BUFFER_SIZE = 1024 * 1024;

/** The command words kept of a prompt: the phase commands and `/architect:new` (§4). Any other word is transcript text. */
const COMMANDS: ReadonlySet<string> = new Set(["new", "ideate", "specify", "plan", "revise"].map((c) => `/architect:${c}`));
/** The verbs kept of a main session's sdd shell calls: those of the gate events (§5.3, §9). */
const VERBS: ReadonlySet<string> = new Set(["change revise", "change stop", "gate record", "gate approve"]);
/** Options of those verbs, and global ones, that take a value: the value is never the call's change or phase. */
const VALUE_OPTIONS: ReadonlySet<string> = new Set(["--reason", "--note", "--by", "--waive", "--usage", "--decision", "--kind", "--cwd"]);

/**
 * Calls `onLine` with each non-empty line of `file` (one trailing CR stripped), a last line without LF included, reading
 * through one buffer of `bufferSize` bytes and splitting at byte 0x0A. Throws when the file cannot be opened or read.
 */
export function forEachLine(file: string, onLine: (line: string) => void, bufferSize = BUFFER_SIZE): void {
  const fd = openSync(file, "r");
  try {
    const buf = Buffer.allocUnsafe(bufferSize);
    let carry: Buffer = Buffer.alloc(0);
    for (;;) {
      const n = readSync(fd, buf, 0, bufferSize, null);
      if (n === 0) break;
      const chunk: Buffer = carry.length > 0 ? Buffer.concat([carry, buf.subarray(0, n)]) : buf.subarray(0, n);
      let at = chunk.indexOf(0x0a);
      let from = 0;
      while (at >= 0) {
        emit(chunk.subarray(from, at), onLine);
        from = at + 1;
        at = chunk.indexOf(0x0a, from);
      }
      // Copy the rest: `buf` is reused by the next read.
      carry = Buffer.from(chunk.subarray(from));
    }
    if (carry.length > 0) emit(carry, onLine);
  } finally {
    closeSync(fd);
  }
}

function emit(bytes: Buffer, f: (line: string) => void): void {
  let line = bytes.toString("utf8");
  if (line.endsWith("\r")) line = line.slice(0, -1);
  if (line.trim() !== "") f(line);
}

/** Parses a line to an object, or null when it is no JSON object. */
function parse(line: string): Record<string, unknown> | null {
  try {
    const v: unknown = JSON.parse(line);
    return typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Calls `onRecord` per JSON object line; counts lines that are no object (a cut-off last line only when it does not parse). */
function readRecords(file: string, onRecord: (r: Record<string, unknown>) => void, counts: { lines: number; unreadable: Unreadable }): boolean {
  try {
    forEachLine(file, (line) => {
      counts.lines++;
      const r = parse(line);
      if (r === null) counts.unreadable.lines++;
      else onRecord(r);
    });
    return true;
  } catch {
    counts.unreadable.files++;
    return false;
  }
}

const obj = (v: unknown): Record<string, unknown> | null => (typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : null);
const num = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
const timeOf = (r: Record<string, unknown>): number | null => {
  const t = typeof r["timestamp"] === "string" ? Date.parse(r["timestamp"]) : NaN;
  return Number.isNaN(t) ? null : t;
};

/** Adds the request of an assistant record to `byId` (highest output wins). */
function takeRequest(r: Record<string, unknown>, t: number, byId: Map<string, RequestFact>): void {
  const m = obj(r["message"]);
  const u = obj(m?.["usage"]);
  const id = m?.["id"];
  if (!u || typeof id !== "string") return;
  const q: RequestFact = { time: t, input: num(u["input_tokens"]), cacheCreation: num(u["cache_creation_input_tokens"]), cacheReads: num(u["cache_read_input_tokens"]), output: num(u["output_tokens"]) };
  const had = byId.get(id);
  if (!had || q.output > had.output) byId.set(id, q);
}

/** The words of an sdd shell call after `sdd` or `node …sdd.mjs`, or null (C004-IF-003 §3). */
export function sddWords(command: string): string[] | null {
  // A quoted part stays in one word, so the text of `--reason "…"` is one value; a quote that never closes is a word.
  const words = (command.match(/(?:"(?:\\.|[^"\\])*"|'[^']*'|[^\s"'])+|["']/g) ?? []).map((w) => w.replace(/"((?:\\.|[^"\\])*)"|'([^']*)'/g, (_m, a?: string, b?: string) => a ?? b ?? ""));
  if (words[0] === "sdd") return words.slice(1);
  if (words[0] === "node" && words[1] !== undefined && words[1].endsWith("sdd.mjs")) return words.slice(2);
  return null;
}

/** An sdd call reduced to verb, change, phase and decision; null for a verb that no rule uses. */
export function shellFact(words: readonly string[], time: number): ShellCallFact | null {
  const plain: string[] = [];
  let decision: string | null = null;
  for (let i = 0; i < words.length; i++) {
    const w = words[i]!;
    if (!w.startsWith("-")) {
      plain.push(w);
      continue;
    }
    const eq = w.indexOf("=");
    const name = eq < 0 ? w : w.slice(0, eq);
    if (!VALUE_OPTIONS.has(name)) continue;
    const value = eq < 0 ? words[++i] : w.slice(eq + 1);
    if (name === "--decision" && (value === "revise" || value === "stop")) decision = value;
  }
  const verb = plain.slice(0, 2).join(" ");
  if (!VERBS.has(verb)) return null;
  const change = plain.slice(2).find((w) => /^\d{3}$/.test(w)) ?? null;
  const phase = plain.slice(2).find((w) => /^(00-ideation|10-spec|20-plan)$/.test(w)) ?? null;
  return { time, verb, change, phase, decision };
}

/** The text of a user record's content (string, or the text blocks of an array). */
function contentText(content: unknown): string | null {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return null;
  if (content.some((c) => obj(c)?.["type"] === "tool_result")) return null;
  const texts = content.map((c) => obj(c)).filter((c) => c?.["type"] === "text" && typeof c["text"] === "string").map((c) => c!["text"] as string);
  return texts.length > 0 ? texts.join("\n") : null;
}

/** True for a user record that an agent caused: a task notification or a hand-back, which P-01 did not type. */
function fromAgent(r: Record<string, unknown>): boolean {
  const kind = obj(r["origin"])?.["kind"] ?? obj(r["turnOrigin"])?.["kind"] ?? r["turnOrigin"];
  return kind === "task-notification" || kind === "task_notification" || kind === "peer";
}

/**
 * A prompt reduced to facts, or null when the user record is none (§4): a tool result, a meta record, a compaction
 * summary, hook or local command output, an agent's notification or hand-back, an interrupt. Text that the host adds in
 * tags (`<system-reminder>`, `<ide_…>`) was not typed by P-01 and names nothing.
 */
export function promptFact(r: Record<string, unknown>, t: number, numbers: ReadonlySet<string>): PromptFact | null {
  if (r["isMeta"] === true || r["isCompactSummary"] === true || r["isSidechain"] === true || fromAgent(r)) return null;
  const content = contentText(obj(r["message"])?.["content"]);
  if (content === null) return null;
  const text = content.replace(/<(system-reminder|ide_\w+)>[\s\S]*?<\/\1>/g, "").trim();
  if (text === "" || /^(<(local-command|bash-|user-memory|task-notification)|\[Request interrupted by user)/.test(text)) return null;
  const tagged = /<command-name>\s*\/?([\w:.-]+)\s*<\/command-name>/.exec(text);
  const word = tagged ? `/${tagged[1]!}` : text.split(/\s+/)[0]!;
  const words = tagged ? (/<command-args>([\s\S]*?)<\/command-args>/.exec(text)?.[1] ?? "") : text;
  const command = COMMANDS.has(word) ? word : null;
  const phaseWord = command === "/architect:revise" ? (/(?<![\w-])(00-ideation|10-spec|20-plan|ideation|spec|plan)(?![\w-])/.exec(words)?.[1] ?? null) : null;
  const found = numbersIn(words, numbers);
  return { time: t, command, named: found.length === 1 ? found[0]! : null, several: found.length > 1, phaseWord };
}

/** Facts of one main-session file. */
function readMain(file: string, session: string, numbers: ReadonlySet<string>, counts: { lines: number; unreadable: Unreadable }): MainSessionFacts | null {
  const byId = new Map<string, RequestFact>();
  const prompts: PromptFact[] = [];
  const shellCalls: ShellCallFact[] = [];
  const openQuestions = new Map<string, Interval>();
  const questions: Interval[] = [];
  const times: number[] = [];
  const ok = readRecords(
    file,
    (r) => {
      const t = timeOf(r);
      if (t === null) return;
      if (["user", "assistant", "attachment", "system"].includes(r["type"] as string)) times.push(t);
      if (r["isSidechain"] === true) return;
      if (r["type"] === "assistant") {
        takeRequest(r, t, byId);
        const content = obj(r["message"])?.["content"];
        if (Array.isArray(content))
          for (const c of content.map(obj)) {
            if (c?.["type"] !== "tool_use") continue;
            const input = obj(c["input"]);
            if ((c["name"] === "Bash" || c["name"] === "PowerShell") && typeof input?.["command"] === "string") {
              const words = sddWords(input["command"]);
              const call = words && shellFact(words, t);
              if (call) shellCalls.push(call);
            }
            if (c["name"] === "AskUserQuestion" && typeof c["id"] === "string" && !openQuestions.has(c["id"])) {
              const q: Interval = { start: t, end: null };
              openQuestions.set(c["id"], q);
              questions.push(q);
            }
          }
      } else if (r["type"] === "user") {
        const content = obj(r["message"])?.["content"];
        if (Array.isArray(content))
          for (const c of content.map(obj)) {
            if (c?.["type"] !== "tool_result" || typeof c["tool_use_id"] !== "string") continue;
            const q = openQuestions.get(c["tool_use_id"]);
            if (q && q.end === null) q.end = t;
          }
        const p = promptFact(r, t, numbers);
        if (p) prompts.push(p);
      }
    },
    counts,
  );
  if (!ok) return null;
  times.sort((a, b) => a - b);
  prompts.sort((a, b) => a.time - b.time);
  shellCalls.sort((a, b) => a.time - b.time);
  return { session, requests: [...byId.values()].sort((a, b) => a.time - b.time), prompts, shellCalls, questions, times };
}

/** The role of a dispatch from its `agentType` (C004-IF-003 §6). */
export function roleOf(agentType: unknown): Role {
  if (typeof agentType !== "string") return "other";
  const name = agentType.replace(/^architect:/, "");
  return name !== "main" && name !== "other" && (ROLES as readonly string[]).includes(name) ? (name as Role) : "other";
}

/** Facts of one dispatch file. */
function readDispatch(file: string, session: string, counts: { lines: number; unreadable: Unreadable }): DispatchFacts | null {
  let role: Role = "other";
  const meta = file.replace(/\.jsonl$/, ".meta.json");
  if (existsSync(meta)) {
    try {
      role = roleOf(obj(JSON.parse(readFileSync(meta, "utf8")))?.["agentType"]);
    } catch {
      role = "other";
    }
  }
  const byId = new Map<string, RequestFact>();
  const times: number[] = [];
  let sddCalls = 0;
  const seen = new Set<string>();
  const ok = readRecords(
    file,
    (r) => {
      const t = timeOf(r);
      if (t === null) return;
      if (["user", "assistant", "attachment", "system"].includes(r["type"] as string)) times.push(t);
      if (r["type"] !== "assistant") return;
      takeRequest(r, t, byId);
      const content = obj(r["message"])?.["content"];
      if (Array.isArray(content))
        for (const c of content.map(obj)) {
          if (c?.["type"] !== "tool_use" || (c["name"] !== "Bash" && c["name"] !== "PowerShell")) continue;
          const id = typeof c["id"] === "string" ? c["id"] : null;
          if (id !== null && seen.has(id)) continue;
          if (id !== null) seen.add(id);
          const input = obj(c["input"]);
          if (typeof input?.["command"] === "string" && sddWords(input["command"]) !== null) sddCalls++;
        }
    },
    counts,
  );
  if (!ok || times.length === 0) return null;
  times.sort((a, b) => a - b);
  return { session, first: times[0]!, role, requests: [...byId.values()].sort((a, b) => a.time - b.time), sddCalls, times };
}

export interface ReadOptions {
  /** Start of the period read (epoch ms): files last modified earlier are skipped unread; null reads every file. */
  since: number | null;
  /** Read every main-session file whatever its modification time (the `00-ideation` exception of §2). */
  allMainSessions?: boolean;
  /** Read no dispatch file: the second pass of C004-ADR-002 item 2, `since` then being the day of the Gate log row. */
  mainSessionsOnly?: boolean;
  /** Main sessions already read or tried by an earlier pass, skipped. */
  skip?: ReadonlySet<string>;
  /** Change numbers of the workspace (`.sdd/` and `.sdd/_archive/`), for the naming rule. */
  numbers: ReadonlySet<string>;
}

const mtimeOf = (p: string): number | null => {
  try {
    return statSync(p).mtimeMs;
  } catch {
    return null;
  }
};

/** Every `*.jsonl` file under `dir`, recursively. */
function jsonlUnder(dir: string, out: string[] = []): string[] {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) jsonlUnder(p, out);
    else if (e.name.endsWith(".jsonl")) out.push(p);
  }
  return out;
}

/**
 * Reads the transcript folder (which must exist): main sessions are the `*.jsonl` entries directly in it (an entry that
 * is no readable file counts one unreadable file), dispatches the `<session>/subagents/**\/*.jsonl` files.
 */
export function readTranscripts(folder: string, o: ReadOptions): ReadFacts {
  const counts = { lines: 0, unreadable: { files: 0, lines: 0 } };
  const mains: MainSessionFacts[] = [];
  const dispatches: DispatchFacts[] = [];
  const sessions: string[] = [];
  let files = 0;
  const inPeriod = (m: number | null) => o.since === null || m === null || m >= o.since;
  const names = readdirSync(folder).filter((n) => n.endsWith(".jsonl")).sort();
  for (const name of names) {
    const session = name.slice(0, -".jsonl".length);
    if (o.skip?.has(session)) continue;
    const file = join(folder, name);
    if (!o.allMainSessions && !inPeriod(mtimeOf(file))) continue;
    files++;
    sessions.push(session);
    const facts = readMain(file, session, o.numbers, counts);
    if (facts) mains.push(facts);
  }
  for (const session of o.mainSessionsOnly ? [] : readdirSync(folder).filter((n) => !n.endsWith(".jsonl")).sort()) {
    const sub = join(folder, session, "subagents");
    if (!existsSync(sub)) continue;
    for (const file of jsonlUnder(sub).sort()) {
      if (!inPeriod(mtimeOf(file))) continue;
      files++;
      const facts = readDispatch(file, session, counts);
      if (facts) dispatches.push(facts);
    }
  }
  return { mains, dispatches, unreadable: counts.unreadable, sessions, files, lines: counts.lines };
}

/** The data of the one `SDD_DEBUG` event `usage.read` of a command, over all its passes (C004-ADR-002 item 5). */
export function readTrace(passes: readonly Pick<ReadFacts, "files" | "lines" | "unreadable">[], ms: number): { files: number; lines: number; unreadable_files: number; unreadable_lines: number; ms: number } {
  const sum = (f: (p: (typeof passes)[number]) => number) => passes.reduce((n, p) => n + f(p), 0);
  return { files: sum((p) => p.files), lines: sum((p) => p.lines), unreadable_files: sum((p) => p.unreadable.files), unreadable_lines: sum((p) => p.unreadable.lines), ms: Math.round(ms) };
}
