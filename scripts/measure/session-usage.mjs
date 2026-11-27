// Usage totals of the Claude Code sessions that wrote the plans of CHG-005 to CHG-007 (measurement brief of CHG-004,
// `.sdd/004-cost-and-token-efficiency/00-ideation/evidence/measurement-brief.md`).
//   node scripts/measure/session-usage.mjs [--projects <folder of the transcripts>] [--out <folder>]
// Reads the session transcripts of this repository (main sessions and the files under their `subagents`), read only, and writes
// `baseline.json` and `baseline.md`. Privacy: only numbers, agent types, short dispatch descriptions and folder groups leave this
// script; no conversation text, tool input or output, session or agent ID, account data or path outside the repository.
// Node built-ins only; no model session, no network.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..", "..");
const arg = (name, fallback) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : fallback);
const PROJECTS = arg("--projects", join(homedir(), ".claude", "projects", "C--Sandbox-ClaudeCode-Architect"));
const OUT = resolve(ROOT, arg("--out", join("docs", "chg004-usage")));

const MIN = 60_000;
const HOUR = 60 * MIN;
/** A silence of a subagent above this is taken as idle (a resumed agent, a limit), not as work. Guess, see the notes. */
const IDLE = 15 * MIN;
const ms = (iso) => Date.parse(iso);

// ---------------------------------------------------------------------------------------------------- windows

const commitTime = (sha) => ms(execFileSync("git", ["log", "-1", "--format=%cI", sha], { cwd: ROOT, encoding: "utf8" }).trim());
/**
 * The windows of the brief, §2: start = the first user command of the phase (read from the command records of the conductor's session: the command
 * name and the change number only), end = the gate commit. `command` is a list of command names; the first match after `after` counts.
 */
const WINDOWS = [
  { id: "CHG-005 G1", change: "005", command: ["/architect:ideate"], num: "005", end: "fef82eb" },
  { id: "CHG-005 G2", change: "005", command: ["/architect:specify"], num: "005", end: "b51cc34" },
  { id: "CHG-005 G3", change: "005", command: ["/architect:plan"], num: "005", end: "2de6fef" },
  { id: "CHG-005 later gates", change: "005", startCommit: "2de6fef", end: "0ab4f7c", extra: true },
  { id: "CHG-006 ideation", change: "006", command: ["/architect:new"], before: ["/architect:ideate", "006"], end: "b897028" },
  { id: "CHG-006 spec", change: "006", command: ["/architect:specify"], num: "006", end: "0be4891" },
  { id: "CHG-006 plan", change: "006", command: ["/architect:plan"], num: "006", end: "a6674d9" },
  { id: "CHG-006 revision", change: "006", command: ["/architect:revise"], num: "006", end: "d14f82e" },
  { id: "CHG-007 ideation", change: "007", command: ["/architect:new"], before: ["/architect:ideate", "007"], end: "96e3621" },
  { id: "CHG-007 spec", change: "007", command: ["/architect:specify"], num: "007", end: "6ae804b" },
  { id: "CHG-007 plan", change: "007", command: ["/architect:plan"], num: "007", end: "52d68a9" },
  { id: "CHG-007 revision", change: "007", command: ["/architect:revise"], num: "007", end: "83571ee" },
];
/** Implementation: the session that made the task commits, from the hand-off to the archive commit of the change. */
const IMPLEMENTATIONS = [
  { id: "CHG-005 implementation", startCommit: "2de6fef", end: "3314d7e" },
  { id: "CHG-006 implementation", command: ["/sdd-implement"], path: ".sdd/006-", end: "7bae733" },
  { id: "CHG-007 implementation", path: ".sdd/007-earliest-testable-planning/20-plan/handoff.md", end: "4f63642" },
];

// ---------------------------------------------------------------------------------------------------- reading

const notes = { hookRunsAll: 0, hookExitNotZeroAll: 0, files: 0, lines: 0, unreadable: 0, synthetic: 0, usageWithoutThinking: 0, usageLastNotMax: 0, requests: 0, toolUseRepeated: 0, toolResultRepeated: 0, metaMissing: 0, notInContext: 0, imageResults: 0 };

function readJsonl(file) {
  notes.files++;
  const out = [];
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (line.trim() === "") continue;
    notes.lines++;
    try {
      out.push(JSON.parse(line));
    } catch {
      notes.unreadable++;
    }
  }
  return out;
}

const textOf = (content) => (typeof content === "string" ? content : Array.isArray(content) ? content.filter((c) => c.type === "text").map((c) => c.text ?? "").join("") : "");
const zero = () => ({ input: 0, cache_creation_5m: 0, cache_creation_1h: 0, cache_creation: 0, cache_read: 0, output: 0, thinking: 0, total: 0 });
const addTo = (a, b) => (Object.keys(a).forEach((k) => (a[k] += b[k] ?? 0)), a);

/** The final usage of a message: the record with the most output tokens (the last one; `usageLastNotMax` counts the exceptions). */
function tokensOf(usages) {
  const u = usages.reduce((a, b) => ((b.output_tokens ?? 0) >= (a.output_tokens ?? 0) ? b : a));
  if (u !== usages.at(-1) && (u.output_tokens ?? 0) !== (usages.at(-1).output_tokens ?? 0)) notes.usageLastNotMax++;
  const t = zero();
  t.input = u.input_tokens ?? 0;
  t.cache_creation = u.cache_creation_input_tokens ?? 0;
  t.cache_creation_5m = u.cache_creation?.ephemeral_5m_input_tokens ?? 0;
  t.cache_creation_1h = u.cache_creation?.ephemeral_1h_input_tokens ?? 0;
  t.cache_read = u.cache_read_input_tokens ?? 0;
  t.output = u.output_tokens ?? 0;
  if (u.output_tokens_details?.thinking_tokens === undefined) notes.usageWithoutThinking++;
  t.thinking = u.output_tokens_details?.thinking_tokens ?? 0;
  t.total = t.input + t.cache_creation + t.output;
  return t;
}

/**
 * One transcript, reduced to what is counted: requests (by message ID, once), tool calls with their results (by tool-use ID, once), hook runs,
 * limit messages, compactions, the user records that open a turn. No text is kept; the command name and change number of a command record are.
 */
function digest(file) {
  const records = readJsonl(file);
  const byMessage = new Map();
  const tools = new Map();
  const d = { requests: [], tools: [], hooks: [], limits: [], compactions: [], opens: [], absorbed: [], first: Infinity, last: -Infinity, agentSetting: new Set(), stamps: [], versions: new Set(), cost: [] };
  let trigger = null;
  let opener = "unknown";
  for (const r of records) {
    if (r.type === "agent-setting") d.agentSetting.add(r.agentSetting);
    if (r.type === "cost-state") d.cost.push(r.totalCostUSD);
    if (r.version) d.versions.add(r.version);
    const t = r.timestamp ? ms(r.timestamp) : NaN;
    const counts = ["user", "assistant", "attachment", "system"].includes(r.type);
    if (counts && !Number.isNaN(t)) {
      d.first = Math.min(d.first, t);
      d.last = Math.max(d.last, t);
      d.stamps.push(t);
    }
    if (r.type === "assistant") {
      const m = r.message;
      if (r.error === "rate_limit") d.limits.push(t);
      if (m.model === "<synthetic>") {
        notes.synthetic++;
        continue;
      }
      let q = byMessage.get(m.id);
      if (!q) {
        q = { usages: [], start: trigger ?? t, end: t, model: m.model, effort: r.effort ?? null, opener, stop: null };
        byMessage.set(m.id, q);
      }
      q.usages.push(m.usage);
      q.end = Math.max(q.end, t);
      q.stop = m.stop_reason ?? q.stop;
      for (const c of m.content)
        if (c.type === "tool_use") {
          if (tools.has(c.id)) notes.toolUseRepeated++;
          else tools.set(c.id, { name: c.name, at: t, input: c.input ?? {}, result: null });
        }
      trigger = null;
      continue;
    }
    if (r.type === "user" && Array.isArray(r.message?.content) && r.message.content.some((c) => c.type === "tool_result")) {
      for (const c of r.message.content)
        if (c.type === "tool_result") {
          const u = tools.get(c.tool_use_id);
          if (!u) continue;
          if (u.result !== null) {
            notes.toolResultRepeated++;
            continue;
          }
          if (Array.isArray(c.content) && c.content.some((x) => x.type === "image")) notes.imageResults++;
          if (r.toolUseResult?.contentNotInModelContext === true) notes.notInContext++;
          u.result = { at: t, characters: textOf(c.content).length, background: r.toolUseResult?.status === "async_launched" };
        }
      trigger = t;
      continue;
    }
    if (r.type === "user") {
      const kind = r.origin?.kind ?? r.turnOrigin?.kind ?? (typeof r.turnOrigin === "string" ? r.turnOrigin : null);
      const k = kind === "task_notification" ? "task-notification" : kind;
      // Hand-backs and notifications carry the flag isMeta and open a turn all the same.
      if (!r.isMeta || k === "peer" || k === "task-notification") {
        const text = textOf(r.message?.content);
        const command = /<command-name>\s*(\/?[\w:.-]+)/.exec(text)?.[1] ?? null;
        const args = command ? (/<command-args>([\s\S]*?)<\/command-args>/.exec(text)?.[1] ?? "") : text;
        opener = r.isCompactSummary ? "compaction" : (k ?? "other");
        const handback = k === "peer" && r.origin?.handback !== undefined;
        d.opens.push({ at: t, kind: handback ? "hand-back" : opener, command, nums: [...new Set(args.match(/\b00[1-9]\b/g) ?? [])], path: /\.sdd[\\/][\w./\\-]+/.exec(text)?.[0]?.replaceAll("\\", "/") ?? null });
        if (handback) opener = "hand-back";
      }
      trigger = t;
      continue;
    }
    if (r.type === "attachment") {
      const a = r.attachment ?? {};
      if (a.type === "queued_command" && (a.commandMode === "task-notification" || a.origin?.kind === "task-notification" || a.origin?.kind === "peer")) d.absorbed.push(t);
      if (typeof a.type === "string" && a.type.startsWith("hook_") && a.hookEvent) notes.hookRunsAll++;
      if (a.type === "hook_non_blocking_error" && a.exitCode !== 0) notes.hookExitNotZeroAll++;
      if (typeof a.type === "string" && a.type.startsWith("hook_") && a.hookEvent) d.hooks.push({ at: t, event: a.hookEvent, duration: a.durationMs ?? null, exit: a.exitCode ?? null, error: a.type === "hook_non_blocking_error" });
      trigger ??= t;
    }
    if (r.type === "system" && r.subtype === "compact_boundary") d.compactions.push({ at: t, trigger: r.compactMetadata?.trigger ?? null, pre: r.compactMetadata?.preTokens ?? null, post: r.compactMetadata?.postTokens ?? null });
  }
  for (const q of byMessage.values()) {
    const tokens = tokensOf(q.usages);
    notes.requests++;
    d.requests.push({ start: Math.min(q.start, q.end), end: q.end, model: q.model, effort: q.effort, opener: q.opener, stop: q.stop, tokens, context: tokens.input + tokens.cache_creation + tokens.cache_read });
  }
  d.requests.sort((a, b) => a.end - b.end);
  d.tools = [...tools.values()].sort((a, b) => a.at - b.at);
  return d;
}

// ------------------------------------------------------------------------------------------------- helpers

const inWindow = (w) => (x) => (x.at ?? x.end) >= w.start && (x.at ?? x.end) < w.end;
const repoRel = (p) => {
  if (typeof p !== "string" || p === "") return null;
  let s = p.replaceAll("\\", "/").replace(/^\/([a-z])\//i, "$1:/");
  const root = ROOT.replaceAll("\\", "/");
  if (s.toLowerCase().startsWith(root.toLowerCase() + "/")) s = s.slice(root.length + 1);
  else if (/^[a-z]:\//i.test(s) || s.startsWith("/") || s.startsWith("..")) return null;
  return s.replace(/^\.\//, "").toLowerCase();
};
/** The folder group of a read path, §3 table 3. */
function group(path, change) {
  const p = repoRel(path);
  if (p === null) return "outside the repository";
  const own = new RegExp(`^\\.sdd/${change}-[^/]+/(00-ideation|10-spec|20-plan)/`).exec(p);
  if (own) return `own change ${own[1]}`;
  if (new RegExp(`^\\.sdd/${change}-[^/]+/`).test(p)) return "own change, other files";
  if (/^\.sdd\/(_archive\/|00\d-)/.test(p)) return "other changes and archive";
  if (/^\.sdd\/(_living|_constitution)\//.test(p)) return "_living and _constitution";
  for (const g of ["src", "tests", "evals", "plugins/architect", "docs"]) if (p.startsWith(g + "/")) return g;
  return "other in the repository";
}
const toolClass = (name) => (name.startsWith("mcp__") ? "MCP" : name === "WebFetch" || name === "WebSearch" ? "web" : name === "Bash" || name === "PowerShell" ? "Bash" : ["Read", "Grep", "Glob"].includes(name) ? name : "other");
const SDD = /(?:^|[\s"'&;|(=/\\])sdd(?:\.mjs|\.cmd)?(?=["'\s)]|$)/g;
const cleanText = (s) => String(s ?? "").replace(/[\w.+-]+@[\w.-]+/g, "<mail>").replace(/[A-Za-z]:[\\/][^\s"']*/g, "<path>").replace(/\s+/g, " ").slice(0, 60).replaceAll("|", "/");
const countBy = (list, key) => list.reduce((o, x) => ((o[key(x)] = (o[key(x)] ?? 0) + 1), o), {});
/** Merged intervals, sorted. */
function merge(list) {
  const out = [];
  for (const [a, b] of list.filter(([x, y]) => y > x).sort((p, q) => p[0] - q[0])) {
    const l = out.at(-1);
    if (l && a <= l[1]) l[1] = Math.max(l[1], b);
    else out.push([a, b]);
  }
  return out;
}
const clip = (list, a, b) => list.map(([x, y]) => [Math.max(x, a), Math.min(y, b)]).filter(([x, y]) => y > x);
const length = (list) => merge(list).reduce((s, [a, b]) => s + b - a, 0);
/** The parts of `list` that no interval of `cut` covers. */
function subtract(list, cut) {
  let rest = merge(list);
  for (const [c, d] of merge(cut)) rest = rest.flatMap(([a, b]) => (d <= a || c >= b ? [[a, b]] : [[a, Math.min(b, c)], [Math.max(a, d), b]].filter(([x, y]) => y > x)));
  return rest;
}
/** Intervals of work of a transcript: the time between records, without silences above IDLE. */
function active(d) {
  const s = [...d.stamps].sort((a, b) => a - b);
  return merge(s.slice(1).map((t, i) => [s[i], t]).filter(([a, b]) => b - a <= IDLE));
}

// ------------------------------------------------------------------------------------------------- load

const mainFiles = readdirSync(PROJECTS).filter((n) => n.endsWith(".jsonl"));
const sessions = mainFiles
  .map((n) => ({ file: n, digest: digest(join(PROJECTS, n)) }))
  .filter((s) => s.digest.first !== Infinity)
  .sort((a, b) => a.digest.first - b.digest.first);
sessions.forEach((s, i) => (s.label = `S${i + 1}`));
for (const s of sessions) {
  s.conductor = [...s.digest.agentSetting].some((a) => /sdd-conductor$/.test(a ?? ""));
  const dir = join(PROJECTS, s.file.replace(/\.jsonl$/, ""), "subagents");
  s.subs = [];
  if (!existsSync(dir)) continue;
  for (const e of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!e.isFile() || !e.name.endsWith(".jsonl")) continue;
    const file = join(e.parentPath, e.name);
    const metaFile = file.replace(/\.jsonl$/, ".meta.json");
    let meta = {};
    if (existsSync(metaFile)) meta = JSON.parse(readFileSync(metaFile, "utf8"));
    else notes.metaMissing++;
    const d = digest(file);
    if (d.requests.length === 0 && d.first === Infinity) continue;
    s.subs.push({ type: meta.agentType ?? "unknown", description: cleanText(meta.description), effort: meta.effort ?? null, d });
  }
  s.subs.sort((a, b) => a.d.first - b.d.first);
}

/** Start of a window and its session, by the rules of WINDOWS. */
function place(w, conductorOnly) {
  w.endAt = commitTime(w.end);
  if (w.startCommit) {
    w.startAt = commitTime(w.startCommit);
    const prev = WINDOWS.find((x) => x.id === "CHG-005 G3");
    w.session = conductorOnly ? prev.session : null;
    return;
  }
  for (const s of sessions) {
    if (conductorOnly !== s.conductor) continue;
    const o = s.digest.opens.filter((x) => x.at < w.endAt);
    let hit = -1;
    if (w.before) {
      const [cmd, num] = w.before;
      const i = o.findIndex((x) => x.command === cmd && x.nums.includes(num));
      if (i < 0) continue;
      for (let k = i; k >= 0 && hit < 0; k--) if (w.command.includes(o[k].command)) hit = k;
    } else if (w.command && w.num) hit = o.findIndex((x) => w.command.includes(x.command) && x.nums.includes(w.num));
    else if (w.command) {
      const i = o.findIndex((x) => x.path?.startsWith(w.path));
      for (let k = i; k >= 0 && hit < 0; k--) if (w.command.includes(o[k].command)) hit = k;
    } else hit = o.findIndex((x) => x.path === w.path);
    if (hit < 0) continue;
    w.session = s;
    w.startAt = o[hit].at;
  }
  if (!w.session) throw new Error(`no start found for the window ${w.id}`);
}
for (const w of WINDOWS) place(w, true);
for (const w of IMPLEMENTATIONS) place(w, false);
// The implementation session of CHG-005 is the one with the most requests between its G3 and its archive that is no conductor session.
{
  const w = IMPLEMENTATIONS[0];
  const n = (s) => s.digest.requests.filter((q) => q.end >= w.startAt && q.end < w.endAt).length;
  w.session = sessions.filter((s) => !s.conductor).sort((a, b) => n(b) - n(a))[0];
  w.others = sessions.filter((s) => !s.conductor && s !== w.session && n(s) > 0).map((s) => ({ session: s.label, requests: n(s) }));
}
for (const w of [...WINDOWS, ...IMPLEMENTATIONS]) Object.assign(w, { start: w.startAt, end_commit: w.end, end: w.endAt });

// ------------------------------------------------------------------------------------------------- measuring

const usage = (reqs) => {
  const models = {};
  const tokens = zero();
  for (const q of reqs) {
    addTo(tokens, q.tokens);
    models[q.model] ??= { requests: 0, ...zero() };
    models[q.model].requests++;
    addTo(models[q.model], q.tokens);
  }
  return { requests: reqs.length, tokens, models };
};
const sumUsage = (list) => {
  const out = { requests: 0, tokens: zero(), models: {} };
  for (const u of list) {
    out.requests += u.requests;
    addTo(out.tokens, u.tokens);
    for (const [m, v] of Object.entries(u.models)) {
      out.models[m] ??= { requests: 0, ...zero() };
      Object.keys(v).forEach((k) => (out.models[m][k] += v[k]));
    }
  }
  return out;
};

let dispatchNo = 0;
const written = new Map();
function dispatch(sub, w, order) {
  const d = sub.d;
  const u = usage(d.requests);
  const byContext = [...d.requests];
  const key = `${w.change}:${sub.type}`;
  const seen = written.get(key) ?? new Set();
  written.set(key, seen);
  const files = new Set(d.tools.filter((t) => ["Write", "Edit", "NotebookEdit"].includes(t.name)).map((t) => repoRel(t.input.file_path ?? t.input.notebook_path)).filter((p) => p !== null));
  const old = [...files].filter((f) => seen.has(f)).length;
  files.forEach((f) => seen.add(f));
  const mark = files.size === 0 ? "no written path" : old === 0 ? "first" : old === files.size ? "later" : "mixed";
  return {
    id: `D${++dispatchNo}`, window: w.id, order, agent: sub.type, description: sub.description,
    models: countBy(d.requests, (q) => q.model), efforts: countBy(d.requests, (q) => String(q.effort)), requests: u.requests, tokens: u.tokens, by_model: u.models,
    tools: countBy(d.tools, (t) => t.name), tool_calls: d.tools.length, first_context: byContext[0]?.context ?? null, largest_context: Math.max(0, ...byContext.map((q) => q.context)),
    duration_ms: d.last - d.first, active_ms: length(active(d)), started_at: new Date(d.first).toISOString(), written: { files: files.size, seen_before: old, mark }, rate_limit_messages: d.limits.length,
  };
}

/** Characters of tool results in the contexts of the subagents of a window (table 3). */
function fill(subs, change) {
  const tools = {}, read = {}, files = new Map();
  for (const s of subs)
    for (const t of s.d.tools) {
      if (!t.result) continue;
      const c = toolClass(t.name);
      tools[c] ??= { calls: 0, characters: 0 };
      tools[c].calls++;
      tools[c].characters += t.result.characters;
      if (t.name !== "Read") continue;
      const g = group(t.input.file_path, change);
      read[g] ??= { calls: 0, characters: 0 };
      read[g].calls++;
      read[g].characters += t.result.characters;
      const p = repoRel(t.input.file_path) ?? `outside:${String(t.input.file_path).toLowerCase()}`;
      const f = files.get(p) ?? { by: new Set(), times: 0, characters: 0, group: g };
      f.by.add(s);
      f.times++;
      f.characters += t.result.characters;
      files.set(p, f);
    }
  const shared = [...files.values()].filter((f) => f.by.size >= 3);
  const groups = {};
  for (const f of shared) {
    groups[f.group] ??= { files: 0, times: 0, characters: 0 };
    groups[f.group].files++;
    groups[f.group].times += f.times;
    groups[f.group].characters += f.characters;
  }
  const all = [...files.values()].reduce((a, f) => a + f.characters, 0);
  return { tools, read, shared_files: { files: shared.length, times: shared.reduce((a, f) => a + f.times, 0), characters: shared.reduce((a, f) => a + f.characters, 0), all_read_files: files.size, all_read_characters: all, by_group: groups } };
}

/** The main session in a window (table 4). */
function mainOf(w) {
  const d = w.session.digest;
  const reqs = d.requests.filter(inWindow(w));
  const all = d.requests;
  const gap = (min) => {
    const hit = reqs.filter((q) => {
      const i = all.indexOf(q);
      return i > 0 && q.start - all[i - 1].end > min;
    });
    return { requests: hit.length, cache_creation: hit.reduce((a, q) => a + q.tokens.cache_creation, 0), cache_read: hit.reduce((a, q) => a + q.tokens.cache_read, 0) };
  };
  const caused = reqs.filter((q) => q.opener === "task-notification" || q.opener === "hand-back");
  const absorbed = d.absorbed.filter((t) => t >= w.start && t < w.end);
  const midTurn = new Set(absorbed.map((t) => reqs.find((q) => q.end > t && q.start >= t - 1000)).filter((q) => q && !caused.includes(q)));
  const compactions = d.compactions.filter(inWindow(w)).map((c) => {
    const next = all.find((q) => q.start >= c.at || q.end > c.at + 1);
    return { trigger: c.trigger, pre_tokens: c.pre, post_tokens: c.post, next_request_context: next?.context ?? null, next_request_cache_creation: next?.tokens.cache_creation ?? null };
  });
  return {
    ...usage(reqs),
    context_start: reqs[0]?.context ?? null, context_end: reqs.at(-1)?.context ?? null, context_largest: reqs.length ? Math.max(...reqs.map((q) => q.context)) : null,
    openers: Object.fromEntries(Object.entries(countBy(reqs, (q) => q.opener)).sort((a, b) => b[1] - a[1])),
    caused_by_agents: { ...usage(caused), by_kind: { "task-notification": usage(caused.filter((q) => q.opener === "task-notification")), "hand-back": usage(caused.filter((q) => q.opener === "hand-back")) } },
    absorbed_mid_turn: { notifications: absorbed.length, requests_after: midTurn.size, tokens: sumUsage([usage([...midTurn])]).tokens },
    compactions, gap_over_5m: gap(5 * MIN), gap_over_1h: gap(HOUR), agent_calls: d.tools.filter((t) => t.name === "Agent" && t.at >= w.start && t.at < w.end).length,
    questions: d.tools.filter((t) => t.name === "AskUserQuestion" && t.at >= w.start && t.at < w.end).length, prompts: d.opens.filter((o) => o.at >= w.start && o.at < w.end && o.kind === "human").length,
  };
}

/** The elapsed time of a window, each moment given to the first class that applies (table 5). */
function timeOf(w, subs) {
  const d = w.session.digest;
  const span = [[w.start, w.end]];
  const reqs = d.requests;
  const main = clip(reqs.map((q) => [q.start, q.end]), w.start, w.end);
  const tools = d.tools.filter((t) => t.result);
  const spans = (pick) => clip(tools.filter(pick).map((t) => [t.at, t.result.at]), w.start, w.end);
  const question = spans((t) => t.name === "AskUserQuestion");
  const ownTools = spans((t) => t.name !== "AskUserQuestion" && t.name !== "Agent");
  const agents = clip(w.session.subs.flatMap((s) => active(s.d)), w.start, w.end);
  const limit = [], prompt = [];
  for (const at of d.limits) {
    const next = reqs.find((q) => q.start > at);
    limit.push([at, next?.start ?? w.end]);
  }
  for (const [i, q] of reqs.entries()) {
    const next = reqs[i + 1];
    if (!next || next.start <= q.end) continue;
    const o = d.opens.find((x) => x.at >= q.end - 1000 && x.at <= next.start + 1000 && (x.kind === "human" || x.command !== null));
    if (o && q.stop !== "tool_use") prompt.push([q.end, o.at]);
  }
  // The window starts with a command of P-01; the part before the first request is main.
  let rest = span;
  const take = (list) => {
    const before = length(rest);
    rest = subtract(rest, list);
    return before - length(rest);
  };
  const qOverlap = length(clip(question, w.start, w.end)) - length(subtract(question, agents));
  const out = { elapsed_ms: w.end - w.start };
  out.main_model_ms = take(main);
  out.question_open_ms = take(question);
  out.main_tools_ms = take(ownTools);
  out.only_subagents_ms = take(agents);
  out.limit_ms = take(clip(limit, w.start, w.end));
  out.waiting_for_prompt_ms = take(clip(prompt, w.start, w.end));
  out.unexplained_ms = length(rest);
  out.waiting_for_p01_ms = out.question_open_ms + out.waiting_for_prompt_ms;
  out.question_open_while_agents_ms = qOverlap;
  const groups = [];
  for (const s of [...subs].sort((a, b) => a.d.first - b.d.first)) {
    const g = groups.at(-1);
    const len = length(active(s.d));
    if (g && s.d.first < g.end) {
      g.end = Math.max(g.end, s.d.last);
      g.longest = Math.max(g.longest, len);
      g.n++;
    } else groups.push({ end: s.d.last, longest: len, n: 1 });
  }
  out.parallel_groups = { groups: groups.length, largest: Math.max(0, ...groups.map((g) => g.n)), sum_of_longest_ms: groups.reduce((a, g) => a + g.longest, 0) };
  return out;
}

/** CLI calls and hook runs of a window, main session and subagents (table 6). */
function cliOf(w, subs) {
  const pack = (list) => {
    const calls = list.flatMap((x) => x.tools).filter((t) => t.name === "Bash" || t.name === "PowerShell");
    const sdd = calls.map((t) => ({ t, n: (String(t.input.command ?? "").match(SDD) ?? []).length })).filter((c) => c.n > 0);
    // Parallel calls of one message wait for each other: their time is merged per transcript, not summed.
    const open = (x) => length(x.tools.filter((t) => sdd.some((c) => c.t === t) && t.result).map((t) => [t.at, t.result.at]));
    const hooks = {};
    for (const h of list.flatMap((x) => x.hooks)) {
      hooks[h.event] ??= { runs: 0, duration_ms: 0, not_recorded: 0, exit_not_zero: 0 };
      hooks[h.event].runs++;
      if (h.duration === null) hooks[h.event].not_recorded++;
      else hooks[h.event].duration_ms += h.duration;
      if (h.exit !== null && h.exit !== 0) hooks[h.event].exit_not_zero++;
    }
    return { shell_calls: calls.length, calls_with_sdd: sdd.length, sdd_named: sdd.reduce((a, c) => a + c.n, 0), calls_with_sdd_duration_ms: list.reduce((a, x) => a + open(x), 0), hooks };
  };
  const d = w.session.digest;
  return { main: pack([{ tools: d.tools.filter(inWindow(w)), hooks: d.hooks.filter(inWindow(w)) }]), subagents: pack(subs.map((s) => ({ tools: s.d.tools, hooks: s.d.hooks }))) };
}

const windows = [];
const dispatches = [];
for (const w of WINDOWS) {
  const subs = w.session.subs.filter((s) => s.d.first >= w.start && s.d.first < w.end);
  const list = subs.map((s, i) => dispatch(s, w, i + 1));
  dispatches.push(...list);
  const agents = sumUsage(list.map((x) => ({ requests: x.requests, tokens: x.tokens, models: x.by_model })));
  const main = mainOf(w);
  windows.push({
    id: w.id, extra: w.extra ?? false, session: w.session.label, start: new Date(w.start).toISOString(), end: new Date(w.end).toISOString(), end_commit: w.end_commit,
    main, subagents: { ...agents, dispatches: list.length, agent_time_ms: list.reduce((a, x) => a + x.duration_ms, 0), agent_active_ms: list.reduce((a, x) => a + x.active_ms, 0), by_type: countBy(list, (x) => x.agent) },
    both: sumUsage([main, agents]), elapsed_ms: w.end - w.start, fill: fill(subs, w.change), time: timeOf(w, subs), cli: cliOf(w, subs),
  });
}

const implementations = IMPLEMENTATIONS.map((w) => {
  const reqs = w.session.digest.requests.filter(inWindow(w));
  const subs = w.session.subs.filter((s) => s.d.first >= w.start && s.d.first < w.end);
  const agents = sumUsage(subs.map((s) => usage(s.d.requests)));
  const main = usage(reqs);
  return {
    id: w.id, session: w.session.label, start: new Date(w.start).toISOString(), end: new Date(w.end).toISOString(), end_commit: w.end_commit, elapsed_ms: w.end - w.start, main, subagents: { ...agents, dispatches: subs.length, agent_calls: w.session.digest.tools.filter((t) => t.name === "Agent" && t.at >= w.start && t.at < w.end).length },
    both: sumUsage([main, agents]), other_sessions_in_the_time: w.others ?? [],
  };
});

// The rest of the conductor sessions: what lies outside every window.
const outside = sessions.filter((s) => s.conductor).map((s) => {
  const mine = WINDOWS.filter((w) => w.session === s);
  const inAny = (t) => mine.some((w) => t >= w.start && t < w.end);
  const subs = s.subs.filter((x) => !inAny(x.d.first));
  return { session: s.label, main: usage(s.digest.requests.filter((q) => !inAny(q.end))), subagents: { ...sumUsage(subs.map((x) => usage(x.d.requests))), dispatches: subs.length } };
}).filter((x) => x.main.requests > 0 || x.subagents.dispatches > 0);

// Output and thinking by agent type (table 7).
const byType = {};
for (const x of dispatches) {
  byType[x.agent] ??= { dispatches: 0, requests: 0, output: 0, thinking: 0 };
  const b = byType[x.agent];
  b.dispatches++;
  b.requests += x.requests;
  b.output += x.tokens.output;
  b.thinking += x.tokens.thinking;
}
const mainOut = windows.reduce((a, w) => ({ dispatches: 0, requests: a.requests + w.main.requests, output: a.output + w.main.tokens.output, thinking: a.thinking + w.main.tokens.thinking }), { dispatches: 0, requests: 0, output: 0, thinking: 0 });
const output = { "main session": mainOut, ...byType };

// Check of the brief, §4: table 1 = table 2 + main session.
const checks = windows.map((w) => {
  const sum = sumUsage([w.main, ...dispatches.filter((x) => x.window === w.id).map((x) => ({ requests: x.requests, tokens: x.tokens, models: x.by_model }))]);
  const same = sum.requests === w.both.requests && Object.keys(zero()).every((k) => sum.tokens[k] === w.both.tokens[k]);
  return { window: w.id, table1_total: w.both.tokens.total, table2_plus_main: sum.tokens.total, requests: w.both.requests, equal: same };
});
if (checks.some((c) => !c.equal)) throw new Error("table 1 does not equal table 2 plus the main session");

const sessionList = sessions.map((s) => ({ label: s.label, conductor: s.conductor, first: new Date(s.digest.first).toISOString(), last: new Date(s.digest.last).toISOString(), requests: s.digest.requests.length, subagent_transcripts: s.subs.length, agent_calls: s.digest.tools.filter((t) => t.name === "Agent").length, compactions: s.digest.compactions.length, cost_records: s.digest.cost.length, last_recorded_cost_usd: s.digest.cost.at(-1) ?? null }));

const result = { made_by: "scripts/measure/session-usage.mjs", made_at: new Date().toISOString(), notes, sessions: sessionList, windows, implementations, conductor_sessions_outside_the_windows: outside, dispatches, output_by_agent_type: output, checks };

// ------------------------------------------------------------------------------------------------- Markdown

const int = (n) => (n === null || n === undefined ? "" : Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","));
const pct = (a, b) => (b ? `${((100 * a) / b).toFixed(1)} %` : "");
const hm = (t) => (t === null || t === undefined ? "" : t >= HOUR ? `${(t / HOUR).toFixed(2)} h` : t >= MIN ? `${(t / MIN).toFixed(1)} min` : `${(t / 1000).toFixed(1)} s`);
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map((h, i) => (i === 0 ? "---" : "---:")).join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
const short = (agent) => agent.replace(/^architect:/, "");
const models = (u) => Object.entries(u.models).map(([m, v]) => `${m} ${int(v.requests)}`).join(", ");
const list = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", ");
const TOK = ["input", "cache_creation_5m", "cache_creation_1h", "output", "thinking", "total", "cache_read"];

function markdown(r) {
  const W = r.windows, D = r.dispatches;
  const sum = (f) => W.reduce((a, w) => a + f(w), 0);
  const all = sumUsage(W.map((w) => w.both)), agents = sumUsage(W.map((w) => w.subagents)), mains = sumUsage(W.map((w) => w.main));
  const top = [...W].sort((a, b) => b.both.tokens.total - a.both.tokens.total);
  const type = {};
  for (const x of D) (type[short(x.agent)] ??= { total: 0, n: 0 }), (type[short(x.agent)].total += x.tokens.total), type[short(x.agent)].n++;
  const types = Object.entries(type).sort((a, b) => b[1].total - a[1].total);
  const tools = {}, read = {};
  for (const w of W) {
    for (const [k, v] of Object.entries(w.fill.tools)) (tools[k] ??= { calls: 0, characters: 0 }), (tools[k].calls += v.calls), (tools[k].characters += v.characters);
    for (const [k, v] of Object.entries(w.fill.read)) (read[k] ??= { calls: 0, characters: 0 }), (read[k].calls += v.calls), (read[k].characters += v.characters);
  }
  const toolChars = Object.values(tools).reduce((a, v) => a + v.characters, 0), readChars = Object.values(read).reduce((a, v) => a + v.characters, 0);
  const toolTop = Object.entries(tools).sort((a, b) => b[1].characters - a[1].characters), readTop = Object.entries(read).sort((a, b) => b[1].characters - a[1].characters);
  const marks = {};
  for (const x of D) (marks[x.written.mark] ??= { n: 0, total: 0 }), marks[x.written.mark].n++, (marks[x.written.mark].total += x.tokens.total);
  const el = sum((w) => w.elapsed_ms), T = (k) => sum((w) => w.time[k]);
  const hooks = {};
  for (const w of W) for (const part of [w.cli.main, w.cli.subagents]) for (const [k, h] of Object.entries(part.hooks)) (hooks[k] ??= { runs: 0, duration_ms: 0, not_recorded: 0, exit_not_zero: 0 }), Object.keys(h).forEach((x) => (hooks[k][x] += h[x]));
  const hookRuns = Object.values(hooks).reduce((a, h) => a + h.runs, 0), hookBad = Object.values(hooks).reduce((a, h) => a + h.exit_not_zero, 0);
  const firstCtx = [...D].map((x) => x.first_context).filter((x) => x !== null).sort((a, b) => a - b), largeCtx = [...D].map((x) => x.largest_context).sort((a, b) => a - b);
  const med = (a) => a[Math.floor(a.length / 2)] ?? 0;
  const caused = sum((w) => w.main.caused_by_agents.requests), causedTotal = sum((w) => w.main.caused_by_agents.tokens.total);
  const shared = { files: sum((w) => w.fill.shared_files.files), times: sum((w) => w.fill.shared_files.times), characters: sum((w) => w.fill.shared_files.characters) };
  const ten = [
    `Total (input + cache creation + output) of the ${W.length} windows: ${int(all.tokens.total)} tokens in ${int(all.requests)} requests; subagents ${pct(agents.tokens.total, all.tokens.total)} (${int(agents.tokens.total)}, ${D.length} dispatches), main sessions ${pct(mains.tokens.total, all.tokens.total)}.`,
    `Cache reads, apart: ${int(all.tokens.cache_read)} tokens, ${(all.tokens.cache_read / all.tokens.total).toFixed(1)} times the total; subagents ${pct(agents.tokens.cache_read, all.tokens.cache_read)}, main sessions ${pct(mains.tokens.cache_read, all.tokens.cache_read)}.`,
    `By type, of the total: cache creation ${pct(all.tokens.cache_creation, all.tokens.total)}, output ${pct(all.tokens.output, all.tokens.total)}, uncached input ${pct(all.tokens.input, all.tokens.total)}; thinking is ${pct(all.tokens.thinking, all.tokens.output)} of the output.`,
    `Largest windows: ${top.slice(0, 4).map((w) => `${w.id} ${int(w.both.tokens.total)} (${pct(w.both.tokens.total, all.tokens.total)})`).join(", ")}.`,
    `Agent types, of the subagent total: ${types.slice(0, 5).map(([k, v]) => `${k} ${pct(v.total, agents.tokens.total)} (${v.n})`).join(", ")}.`,
    `Context of a dispatch: first request median ${int(med(firstCtx))} tokens, largest request median ${int(med(largeCtx))}, highest ${int(largeCtx.at(-1))}.`,
    `Tool results in the contexts of subagents: ${int(toolChars)} characters; ${toolTop.slice(0, 4).map(([k, v]) => `${k} ${pct(v.characters, toolChars)}`).join(", ")}.`,
    `Read results: ${readTop.slice(0, 5).map(([k, v]) => `${k} ${pct(v.characters, readChars)}`).join(", ")}; files read by three or more dispatches of one window: ${int(shared.files)}, read ${int(shared.times)} times, ${pct(shared.characters, readChars)} of the Read characters.`,
    `Dispatches that wrote: first for their files ${marks.first?.n ?? 0} (${pct(marks.first?.total ?? 0, agents.tokens.total)} of the subagent total), later ${marks.later?.n ?? 0} (${pct(marks.later?.total ?? 0, agents.tokens.total)}), mixed ${marks.mixed?.n ?? 0} (${pct(marks.mixed?.total ?? 0, agents.tokens.total)}), without a written path ${marks["no written path"]?.n ?? 0} (${pct(marks["no written path"]?.total ?? 0, agents.tokens.total)}).`,
    `Elapsed ${hm(el)}: only subagents ${pct(T("only_subagents_ms"), el)}, waiting for P-01 ${pct(T("waiting_for_p01_ms"), el)}, main model ${pct(T("main_model_ms"), el)}, main tools ${pct(T("main_tools_ms"), el)}, limit ${pct(T("limit_ms"), el)}, unexplained ${pct(T("unexplained_ms"), el)}; ${int(caused)} of ${int(mains.requests)} main requests (${pct(causedTotal, mains.tokens.total)} of the main total) ran in turns that a notification or hand-back opened; ${int(hookBad)} of ${int(hookRuns)} recorded hook runs ended with an exit code other than 0.`,
  ];
  const uRow = (id, label, u, extra = []) => [id, label, int(u.requests), ...TOK.map((k) => int(u.tokens[k])), models(u), ...extra];
  const out = [];
  const p = (...x) => out.push(...x, "");
  p("# CHG-004 — Usage baseline of the planning windows of CHG-005, CHG-006 and CHG-007");
  p(ten.map((l, i) => `${i + 1}. ${l}`).join("\n"));
  p(`Made by \`${r.made_by}\` on ${r.made_at.slice(0, 10)} from the session transcripts of this repository on this PC (read only); the same numbers, per dispatch and window, stand in \`baseline.json\`. Task, rules and tables: \`.sdd/004-cost-and-token-efficiency/00-ideation/evidence/measurement-brief.md\`. "Total" is input + cache creation + output; cache reads stand apart.`);
  p("## Table 1 — Per window");
  p(table(["Window", "Part", "Requests", ...TOK.map((t) => t.replaceAll("_", " ")), "Models (requests)", "Dispatches", "Elapsed", "Agent time (first to last record)", "Agent time without silences > 15 min"],
    W.flatMap((w) => [
      uRow(`${w.id}${w.extra ? " *" : ""} (${w.session})`, "main session", w.main, ["", "", "", ""]),
      uRow("", "subagents", w.subagents, [w.subagents.dispatches, "", hm(w.subagents.agent_time_ms), hm(w.subagents.agent_active_ms)]),
      uRow("", "**both**", w.both, ["", hm(w.elapsed_ms), "", ""]),
    ]).concat([uRow("All windows", "main session", mains, ["", "", "", ""]), uRow("", "subagents", agents, [D.length, "", hm(sum((w) => w.subagents.agent_time_ms)), hm(sum((w) => w.subagents.agent_active_ms))]), uRow("", "**both**", all, ["", hm(el), "", ""])])));
  p("\\* An extra window: the gates of CHG-005 after its first G3 (`66fad5b`, `93a04bf`, `0ab4f7c`), which the brief does not name. It starts at the commit of the first G3 and covers the conductor's session only.");
  p(table(["Window", "Start (UTC)", "End (UTC)", "Gate commit"], W.map((w) => [w.id, w.start.slice(0, 16), w.end.slice(0, 16), `\`${w.end_commit}\``])));
  p("**Implementation sessions**, one total per change:");
  p(table(["Change", "Part", "Requests", ...TOK.map((t) => t.replaceAll("_", " ")), "Models (requests)", "Dispatches", "Elapsed"], r.implementations.flatMap((w) => [uRow(`${w.id} (${w.session})`, "main session", w.main, ["", ""]), uRow("", "subagents", w.subagents, [w.subagents.dispatches, ""]), uRow("", "**both**", w.both, ["", hm(w.elapsed_ms)])])));
  p("**Conductor sessions outside every window** (between a gate and the next command, other commands, work on other changes):");
  p(table(["Session", "Main requests", "Main total", "Dispatches", "Subagent total"], r.conductor_sessions_outside_the_windows.map((x) => [x.session, int(x.main.requests), int(x.main.tokens.total), x.subagents.dispatches, int(x.subagents.tokens.total)])));
  p("## Table 2 — Per dispatch");
  p("Order = by start inside the window. Files = written files (Write, Edit) and how many of them an earlier dispatch of the same agent type had written in the same change; `first` = none, `later` = all, `mixed` = some. Contexts = input + cache creation + cache read of one request.");
  for (const w of W) {
    const rows = D.filter((x) => x.window === w.id);
    p(`### ${w.id} — ${rows.length} dispatches`);
    if (rows.length)
      p(table(["ID", "Order", "Agent type", "Description", "Model", "Effort", "Requests", "Tool calls by tool", "input", "cache creation 5m", "cache creation 1h", "output", "thinking", "total", "cache read", "First context", "Largest context", "Duration", "Files (seen)", "Mark"],
        rows.map((x) => [x.id, x.order, short(x.agent), x.description, Object.keys(x.models).join(", "), Object.keys(x.efforts).join(", "), x.requests, list(x.tools), ...["input", "cache_creation_5m", "cache_creation_1h", "output", "thinking", "total", "cache_read"].map((k) => int(x.tokens[k])), int(x.first_context), int(x.largest_context), hm(x.duration_ms), `${x.written.files} (${x.written.seen_before})`, x.written.mark])));
  }
  p("## Table 3 — What fills the contexts of subagents");
  const classes = toolTop.map(([k]) => k);
  p("Characters of tool results (calls), by tool:");
  p(table(["Window", ...classes, "all"], [...W.map((w) => [w.id, ...classes.map((c) => (w.fill.tools[c] ? `${int(w.fill.tools[c].characters)} (${int(w.fill.tools[c].calls)})` : "")), int(Object.values(w.fill.tools).reduce((a, v) => a + v.characters, 0))]), ["All", ...classes.map((c) => `${int(tools[c].characters)} (${int(tools[c].calls)})`), int(toolChars)], ["Share", ...classes.map((c) => pct(tools[c].characters, toolChars)), ""]]));
  const gs = readTop.map(([k]) => k);
  p("Read, characters (calls) by folder group:");
  p(table(["Window", ...gs], [...W.map((w) => [w.id, ...gs.map((g) => (w.fill.read[g] ? `${int(w.fill.read[g].characters)} (${int(w.fill.read[g].calls)})` : ""))]), ["All", ...gs.map((g) => `${int(read[g].characters)} (${int(read[g].calls)})`)], ["Share", ...gs.map((g) => pct(read[g].characters, readChars))]]));
  p("Files read by three or more dispatches of one window:");
  p(table(["Window", "Files", "Times read", "Characters", "Share of the Read characters", "All files read", "By folder group (files, characters)"], W.map((w) => { const s = w.fill.shared_files; return [w.id, s.files, int(s.times), int(s.characters), pct(s.characters, s.all_read_characters), s.all_read_files, Object.entries(s.by_group).sort((a, b) => b[1].characters - a[1].characters).map(([k, v]) => `${k} ${v.files}, ${int(v.characters)}`).join("; ")]; })));
  p("## Table 4 — Main session");
  p(table(["Window", "Requests", "Context at start", "Context at end", "Largest", "Requests in turns opened by a notification", "by a hand-back", "Total of both", "Cache read of both", "Notifications absorbed mid-turn", "Requests right after them, outside those turns", "Agent calls", "Questions", "Prompts of P-01"],
    W.map((w) => { const m = w.main, c = m.caused_by_agents; return [w.id, int(m.requests), int(m.context_start), int(m.context_end), int(m.context_largest), int(c.by_kind["task-notification"].requests), int(c.by_kind["hand-back"].requests), int(c.tokens.total), int(c.tokens.cache_read), m.absorbed_mid_turn.notifications, m.absorbed_mid_turn.requests_after, m.agent_calls, m.questions, m.prompts]; })));
  p("Compactions, and the first request after each:");
  const comp = W.flatMap((w) => w.main.compactions.map((c) => [w.id, c.trigger, int(c.pre_tokens), int(c.post_tokens), int(c.next_request_context), int(c.next_request_cache_creation)]));
  p(comp.length ? table(["Window", "Trigger", "Tokens before", "Tokens after (recorded)", "Context of the next request", "Cache creation of the next request"], comp) : "None in a window.");
  p("Cache creation of requests that started after a gap (from the end of the request before):");
  p(table(["Window", "Requests after > 5 min", "Cache creation", "Cache read", "Requests after > 1 h", "Cache creation", "Cache read"], W.map((w) => [w.id, w.main.gap_over_5m.requests, int(w.main.gap_over_5m.cache_creation), int(w.main.gap_over_5m.cache_read), w.main.gap_over_1h.requests, int(w.main.gap_over_1h.cache_creation), int(w.main.gap_over_1h.cache_read)])));
  p("## Table 5 — Time");
  p(table(["Window", "Elapsed", "Main model working", "Main session's own tools", "Only subagents working", "Waiting for P-01: question open", "Waiting for P-01: prompt after a finished turn", "Gap that a limit message explains", "Unexplained", "Question open while subagents worked (inside the column before)", "Parallel groups (largest), sum of the longest agent of each"],
    [...W.map((w) => { const t = w.time; return [w.id, hm(t.elapsed_ms), hm(t.main_model_ms), hm(t.main_tools_ms), hm(t.only_subagents_ms), hm(t.question_open_ms), hm(t.waiting_for_prompt_ms), hm(t.limit_ms), hm(t.unexplained_ms), hm(t.question_open_while_agents_ms), `${t.parallel_groups.groups} (${t.parallel_groups.largest}), ${hm(t.parallel_groups.sum_of_longest_ms)}`]; }),
      ["All", hm(el), ...["main_model_ms", "main_tools_ms", "only_subagents_ms", "question_open_ms", "waiting_for_prompt_ms", "limit_ms", "unexplained_ms", "question_open_while_agents_ms"].map((k) => hm(T(k))), ""], ["Share", "", ...["main_model_ms", "main_tools_ms", "only_subagents_ms", "question_open_ms", "waiting_for_prompt_ms", "limit_ms", "unexplained_ms"].map((k) => pct(T(k), el)), "", ""]]));
  p("## Table 6 — CLI and hooks");
  p(table(["Window", "Part", "Shell calls", "Calls that name `sdd`", "`sdd` named", "Time of those calls"], W.flatMap((w) => [["main", w.cli.main], ["subagents", w.cli.subagents]].map(([k, c]) => [w.id, k, int(c.shell_calls), int(c.calls_with_sdd), int(c.sdd_named), hm(c.calls_with_sdd_duration_ms)]))));
  p("Hook runs of all windows, main sessions and subagents:");
  p(table(["Event", "Runs", "Time", "Runs without a recorded time", "Exit code other than 0"], Object.entries(hooks).sort((a, b) => b[1].runs - a[1].runs).map(([k, h]) => [k, int(h.runs), hm(h.duration_ms), int(h.not_recorded), int(h.exit_not_zero)])));
  p("## Table 7 — Thinking and output");
  p(table(["Agent type", "Dispatches", "Requests", "Output", "of it thinking", "Thinking share", "Output per request"], Object.entries(r.output_by_agent_type).sort((a, b) => b[1].output - a[1].output).map(([k, v]) => [short(k), v.dispatches || "", int(v.requests), int(v.output), int(v.thinking), pct(v.thinking, v.output), int(v.output / Math.max(1, v.requests))])));
  p("## Sessions");
  p("S1, S2, … by their first record. Recorded cost = `totalCostUSD` of the last `cost-state` record of a transcript, as the transcript gives it: it belongs to a run of the session and not to a window, and nothing here was computed from a price list.");
  p(table(["Session", "Conductor", "First record (UTC)", "Last record (UTC)", "Requests", "Subagent transcripts", "Agent calls", "Compactions", "Cost records", "Last recorded cost (USD, notional)"], r.sessions.map((s) => [s.label, s.conductor ? "yes" : "no", s.first.slice(0, 16), s.last.slice(0, 16), int(s.requests), s.subagent_transcripts, s.agent_calls, s.compactions, s.cost_records, s.last_recorded_cost_usd === null ? "" : s.last_recorded_cost_usd.toFixed(2)])));
  p("## What was not readable, and every rule that needed a guess");
  const n = r.notes;
  p([
    `- **Read:** ${int(n.files)} files, ${int(n.lines)} lines; ${int(n.unreadable)} lines not readable. Sessions that still ran at the time of the run (S11, S12) have more records later; their windows here were over.`,
    `- **Requests:** ${int(n.requests)} message IDs, each in one file only. A message stands on several lines with growing usage; the line with the most output tokens counts (${n.usageLastNotMax} message whose last line had fewer). ${n.synthetic} records of the model \`<synthetic>\` (error messages, no usage) are no requests. ${n.usageWithoutThinking} requests record no thinking tokens and count 0 there.`,
    `- **Tool calls:** ${int(n.toolUseRepeated)} tool-use IDs and ${int(n.toolResultRepeated)} results stand twice in a file and count once. Characters are those of the text of the result as the transcript holds it; ${int(n.imageResults)} results with images count their text only, and ${int(n.notInContext)} results carry the flag that some content was not in the model's context (guess: the text of the record is what counts). All sessions, not the windows only.`,
    "- **Model, effort:** as recorded in the messages. The meta file of a dispatch names the agent type and the description; mail addresses and absolute paths in a description would be replaced (none was needed unless `<mail>` or `<path>` stands in table 2).",
    "- **Window starts (guess):** CHG-005: `/architect:ideate`, `/architect:specify` and `/architect:plan` 005; the latest session with that command before the gate counts. CHG-006 and CHG-007 ideation: the `/architect:new` before `/architect:ideate`, because it creates the change. Revision of CHG-006: the first of its three `/architect:revise` commands, so the window covers all three gates and the time between them, part of which the implementation session of CHG-006 used. CHG-007 revision: `/architect:revise` 007.",
    "- **CHG-005 G2 and G3** end at the first approval (`b51cc34`, `2de6fef`); the later gates of CHG-005 are the extra window.",
    "- **Assignment:** a main request belongs to the window in which it ended, a dispatch, with all its requests, to the window in which its first record falls, also when it ran on after the gate.",
    "- **Implementation (guess):** CHG-005: the non-conductor session with the most requests between `2de6fef` and `3314d7e` (S2); other sessions in that time (" + r.implementations[0].other_sessions_in_the_time.map((x) => `${x.session} ${x.requests} requests`).join(", ") + ") are in no total. CHG-006: from `/sdd-implement` before the prompt with its hand-off to `7bae733`. CHG-007: from the prompt with its hand-off to `4f63642`; the measured session is the one that made this file.",
    "- **First, later, mixed:** by the paths of Write and Edit only. A file written by a shell command is not seen; a critic or auditor that writes its own report is `later` from its second dispatch on. The description of a dispatch was not used for the mark.",
    "- **Files read:** by the `file_path` of Read. Files read by a shell command, Grep or Glob have no folder group.",
    "- **Requests caused by agents:** those of a turn whose opening user record has the origin task notification or peer hand-back. Notifications that arrive inside a turn are counted apart (absorbed mid-turn), with the next request only.",
    "- **Compaction:** the request that writes the summary is not in the transcript as an assistant message, so its tokens are in no total.",
    "- **Gaps and cache:** a gap is the time from the end of one main request to the trigger of the next. Whether a cache had expired is not recorded; the cache creation after the gap is.",
    "- **Time:** each moment of a window goes to the first class that applies: main model, question open, own tools of the main session, only subagents, limit, prompt of P-01, unexplained. A main request starts at the record that triggered it, so the wait for the model service is part of it. The time of a permission prompt is part of the tool's time, because the records do not separate them. Subagents work between two records that are at most 15 minutes apart (guess); a longer silence is no work. A limit gap runs from a recorded `rate_limit` message of the main session to its next request.",
    "- **CLI:** a shell call counts when its command names `sdd`, `sdd.mjs` or `sdd.cmd` as a word (guess); its time is the whole call, from call to result, also when it runs other commands; calls that were open at the same time in one transcript (batches of parallel calls run one after the other) are merged, so no time counts twice there. Hook runs are those that left a record with an event name (PreToolUse, PostToolUse and others); for stop hooks the transcript records no duration. In all transcripts together " + int(n.hookExitNotZeroAll) + " of " + int(n.hookRunsAll) + " such runs ended with an exit code other than 0; " + int(hookBad) + " of them lie in a window of table 1.",
  ].join("\n"));
  p("## Checks");
  p(`Table 1 equals table 2 plus the main session in ${r.checks.filter((c) => c.equal).length} of ${r.checks.length} windows (requests, every token type; the script stops otherwise).`);
  return out.join("\n").trimEnd() + "\n";
}

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "baseline.json"), JSON.stringify(result, null, 1) + "\n");
writeFileSync(join(OUT, "baseline.md"), markdown(result));
console.log(`written ${basename(OUT)}/baseline.json and baseline.md; ${notes.files} files, ${notes.lines} lines, ${notes.unreadable} unreadable; ${dispatches.length} dispatches in ${windows.length} windows`);
