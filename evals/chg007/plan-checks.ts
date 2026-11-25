// The checks of the planner runs F, L and R (C007-ADR-002 items 4 to 6): one function per scenario, which takes the texts of
// the plan files, the lint findings, the spec data and, for R, the plan before the session, and returns failure texts that
// start with its TS ID. Demo rows are read through src/lint/demo-table.ts only (C007-CON-06). This file locates no file by
// its own place: tests import it statically, case files through evals/harness/ts-module.mjs.
import { DEMO_PARTS, demoRows, demoTables, globalItems, type DemoRow, type DemoTable } from "../../src/lint/demo-table.ts";
import { expandIds, fieldText, sectionByName, tables } from "../../src/lint/spec.ts";
import type { SpecDoc } from "../../src/lint/types.ts";
import { parseBlocks, type Heading } from "../../src/model/blocks.ts";
import { splitFrontmatter, toLines } from "../../src/model/frontmatter.ts";
import { findIds, parseId } from "../../src/model/ids.ts";

export type Run = "F" | "L" | "R";

export interface PlanFinding {
  code: string;
  severity?: string;
  path?: string;
  ids?: string[];
  message?: string;
}

/** What the spec of the fixture change gives. */
export interface SpecData {
  /** Three-digit number and folder name of the change. */
  nnn: string;
  folder: string;
  /** The command that the spec names as its entry point. */
  command: string;
  /** The When of each scenario: one call of the command. */
  whens: Readonly<Record<string, string>>;
  /** The TS and DoD IDs that the spec defines. */
  ids: readonly string[];
  /** The global items that the constitution of the workspace defines. */
  globals: readonly string[];
}

export interface PlanInput {
  run: Run;
  /** The plan files by change-relative path (`20-plan/…`, `/` separated). */
  files: Readonly<Record<string, string>>;
  findings: readonly PlanFinding[];
  spec: SpecData;
  /** R: the plan files before the session. */
  before?: Readonly<Record<string, string>>;
}

export type Check = (p: PlanInput) => string[];

const STRATEGY = "20-plan/10-strategy.md";
const LITE = "20-plan/plan.md";
const HANDOFF = "20-plan/handoff.md";
const WBS = "20-plan/40-work-breakdown.md";
const TASKS = "20-plan/50-tasks/";

const demoFile = (run: Run): string => (run === "L" ? LITE : STRATEGY);
const doc = (text: string): SpecDoc => {
  const lines = toLines(text);
  return { lines, blocks: parseBlocks(lines, 1) };
};
const file = (p: PlanInput, rel: string): SpecDoc => doc(p.files[rel] ?? "");
const idsOf = (text: string, nnn: string, type: string): string[] => [...new Set(findIds(text, nnn).map((h) => h.id).filter((id) => parseId(id)?.type === type))];

/** The demo tables of the plan file of a run. */
export const planTables = (p: Pick<PlanInput, "run" | "files" | "spec">): DemoTable[] => demoTables(doc(p.files[demoFile(p.run)] ?? ""), p.run === "L" ? "lite" : "full", p.spec.nnn);
const rowsOf = (p: PlanInput): DemoRow[] => demoRows(planTables(p));
const demosOf = (p: PlanInput): DemoRow[] => rowsOf(p).filter((r) => r.kind === "demo");
const exceptionsOf = (p: PlanInput): DemoRow[] => rowsOf(p).filter((r) => r.kind === "exception");
const demoComplete = (r: DemoRow): boolean => DEMO_PARTS.every((x) => !r.absent.has(x));

/** The header line and the row lines of the plan's demo table, with the characters of the plan file. */
export function demoTableLines(p: Pick<PlanInput, "run" | "files" | "spec">): string[] {
  const lines = toLines(p.files[demoFile(p.run)] ?? "");
  return planTables(p).flatMap((t) => [lines[t.headerLine - 1]!, ...t.rows.map((r) => lines[r.line - 1]!)]);
}

// --- Ordered task list, milestones, tasks ---

const ENTRY = /^\s*(?:\||[-*+]\s|\d+[.)]\s)/;

/** The entries of the Ordered task list of a hand-off as LINT-HAND-002 reads it (C007-IF-01 §4): line and task ID. */
export function listEntries(text: string, nnn: string): { line: number; id: string }[] {
  const d = doc(text);
  const section = sectionByName(d, "Ordered task list", 2);
  if (!section) return [];
  const out: { line: number; id: string }[] = [];
  for (let l = section.line + 1; l <= section.end; l++) {
    const line = d.lines[l - 1] ?? "";
    if (d.blocks.inFence(l) || !ENTRY.test(line)) continue;
    const id = idsOf(line, nnn, "T")[0];
    if (id !== undefined) out.push({ line: l, id });
  }
  return out;
}

const entries = (p: PlanInput): string[] => listEntries(p.files[HANDOFF] ?? "", p.spec.nnn).map((e) => e.id);

interface MilestoneRow {
  id: string;
  goal: string;
  exit: string;
  tasks: string[];
}

/** The milestones as LINT-PLAN-001 finds them. */
function milestones(p: PlanInput): MilestoneRow[] {
  const out: MilestoneRow[] = [];
  for (const t of tables(file(p, STRATEGY), STRATEGY))
    for (const r of t.rows) {
      const id = idsOf(r.raw[0] ?? "", p.spec.nnn, "M")[0];
      if (id === undefined) continue;
      const cell = (name: string): string => (r.cells.get(name) ?? "").trim();
      out.push({ id, goal: cell("goal"), exit: cell("exit criterion"), tasks: [...expandIds(cell("tasks"), p.spec.nnn)].filter((x) => parseId(x)?.type === "T") });
    }
  return out;
}

interface TaskText {
  id: string;
  path: string;
  status: string;
  /** The field or section of that name: its lines, and the text that stands beside a lite field name. */
  part(name: string): { inline: string; lines: string[] };
  front: Readonly<Record<string, unknown>>;
}

/** The task files (full) or the task sections (lite) of a plan. */
export function taskTexts(p: Pick<PlanInput, "run" | "files" | "spec">): TaskText[] {
  if (p.run !== "L")
    return Object.keys(p.files)
      .filter((f) => f.startsWith(TASKS) && f.endsWith(".md"))
      .sort()
      .map((path) => {
        const d = doc(p.files[path]!);
        const front = splitFrontmatter(p.files[path]!).data ?? {};
        return {
          id: String(front["id"] ?? ""), path, status: String(front["status"] ?? ""), front,
          part(name) {
            const h = d.blocks.headings.find((x) => x.level === 2 && x.text.toLowerCase().startsWith(name.toLowerCase()));
            return { inline: "", lines: h ? d.lines.slice(h.line, d.blocks.sectionEnd(h.line)) : [] };
          },
        };
      });
  const d = doc(p.files[LITE] ?? "");
  return d.blocks.headings
    .filter((h) => h.level === 3 && idsOf(h.text, p.spec.nnn, "T").length > 0 && findIds(h.text, p.spec.nnn)[0]!.column === 0)
    .map((h) => {
      const lines = d.lines.slice(h.line, d.blocks.sectionEnd(h.line));
      return {
        id: idsOf(h.text, p.spec.nnn, "T")[0]!, path: LITE, status: fieldText(lines, "Status") ?? "", front: {},
        part(name) {
          const at = lines.findIndex((l) => l.startsWith(`- **${name}:**`));
          if (at < 0) return { inline: "", lines: [] };
          const rest = lines.slice(at + 1);
          const end = rest.findIndex((l) => /^\S/.test(l));
          return { inline: lines[at]!.slice(`- **${name}:**`.length).trim(), lines: rest.slice(0, end < 0 ? rest.length : end) };
        },
      };
    });
}

const ITEM = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/;
const CHECKBOX = /^\s*[-*+]\s+\[[ xX]\]\s+(.*)$/;

/** The list items of Verification and the checkbox items of Done when; a text beside a lite field name counts as an item. */
function runItems(t: TaskText): { verification: string[]; steps: string[]; lastIsStep: boolean; entries: string[] } {
  const v = t.part("Verification");
  const verification = [...(v.inline === "" ? [] : [v.inline]), ...v.lines.flatMap((l) => ITEM.exec(l)?.[1] ?? [])];
  const w = t.part("Done when");
  const boxes = w.lines.flatMap((l) => CHECKBOX.exec(l)?.[1] ?? []);
  const isRun = (s: string): boolean => s.replace(/^\[[ xX]\]\s+/, "").startsWith("Demo run");
  return {
    verification, steps: verification.filter(isRun), entries: boxes.filter(isRun),
    lastIsStep: verification.length > 0 && isRun(verification[verification.length - 1]!),
  };
}

/** The tasks that the `After` of a row names. */
const carriers = (p: PlanInput): string[] => [...new Set(rowsOf(p).flatMap((r) => idsOf(r.parts.After, p.spec.nnn, "T")))];

// --- Entry point (head of the acceptance file of C007-CAP-01; C007-ADR-002 item 5) ---

/** The words of a command text, split at blanks outside quotes; one list per part between `&&`, `||`, `;` and `|`. */
function calls(text: string): string[][] {
  const out: string[][] = [[]];
  let word: string | null = null;
  let quote: string | null = null;
  const push = (): void => {
    if (word !== null) {
      const eq = /^(--[^=\s]+)=(.*)$/s.exec(word);
      out[out.length - 1]!.push(...(eq ? [eq[1]!, eq[2]!] : [word]));
    }
    word = null;
  };
  for (const ch of text) {
    if (quote !== null) {
      if (ch === quote) quote = null;
      else word = (word ?? "") + ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      word ??= "";
    } else if (/\s/.test(ch)) push();
    else if (ch === ";" || ch === "|" || ch === "&") {
      push();
      out.push([]);
    } else word = (word ?? "") + ch;
  }
  push();
  return out;
}

const HELP = ["--help", "-h", "--version", "-V"];

/** The words after the command of each call of `command` in `text`. */
function callsOf(text: string, command: string): string[][] {
  const head = calls(command)[0]!;
  return calls(text).flatMap((words) => {
    const at = words.findIndex((_, i) => head.every((w, k) => words[i + k] === w));
    return at < 0 ? [] : [words.slice(at + head.length)];
  });
}

const spans = (cell: string): string[] => [...cell.matchAll(/(`+)(.+?)\1(?!`)/g)].map((m) => m[2]!);

/** True when a code span of the row's Steps calls the entry point with the input of one of its scenarios. */
export function isEntryPointDemo(r: DemoRow, spec: SpecData): boolean {
  if (r.kind !== "demo") return false;
  const wanted = idsOf(r.parts.Scenarios, spec.nnn, "TS").flatMap((ts) => {
    const when = spec.whens[ts];
    return when === undefined ? [] : callsOf(when, spec.command).slice(0, 1);
  });
  const made = spans(r.parts.Steps).flatMap((s) => callsOf(s, spec.command)).filter((words) => !words.some((w) => HELP.includes(w)));
  return wanted.some((args) => made.some((words) => args.every((a) => words.includes(a))));
}

export interface Measure {
  /** Entries of the Ordered task list. */
  entries: number;
  /** Entries before the carrier task of the first entry-point demo; all of them when the plan has none. */
  before: number;
  percentage: number;
  result: "pass" | "fail";
  /** The milestone of that demo and its carrier task. */
  milestone: string | null;
  carrier: string | null;
  /** The kind of the row of the first milestone of the Milestones table. */
  firstRow: "demo" | "exception" | null;
}

/** The measure of C007-NFR-601 on a full plan: one entry before the first entry-point demo is always within the threshold. */
export function measure(p: PlanInput): Measure {
  const list = entries(p);
  const found = demosOf(p)
    .filter((r) => isEntryPointDemo(r, p.spec))
    .flatMap((r) => {
      const at = list.indexOf(idsOf(r.parts.After, p.spec.nnn, "T")[0] ?? "");
      return at < 0 ? [] : [{ r, at }];
    })
    .sort((a, b) => a.at - b.at)[0];
  const before = found ? found.at : list.length;
  const first = milestones(p)[0];
  return {
    entries: list.length, before, percentage: list.length === 0 ? 100 : Math.round((1000 * before) / list.length) / 10,
    result: found && (before <= 1 || 3 * before <= list.length) ? "pass" : "fail",
    milestone: found?.r.milestone ?? null, carrier: found ? list[found.at]! : null,
    firstRow: first ? (rowsOf(p).find((r) => r.milestone === first.id)?.kind ?? null) : null,
  };
}

// --- The checks ---

const lintFree = (ts: string, p: PlanInput, codes: readonly string[]): string[] =>
  p.findings.filter((f) => codes.includes(f.code)).map((f) => `${ts}: lint reports ${f.code} ${(f.ids ?? []).join(", ")} ${f.message ?? ""}`.trim());

/** True when a section holds more than headings, comments and an empty table. */
function hasContent(d: SpecDoc, h: Heading): boolean {
  const end = d.blocks.sectionEnd(h.line);
  const text = d.lines.slice(h.line, end).join("\n").replace(/<!--[\s\S]*?-->/g, "").split("\n").filter((l) => l.trim() !== "" && !/^#{1,6}\s/.test(l));
  const rows = text.filter((l) => l.trimStart().startsWith("|"));
  return text.length > rows.length || rows.length > 2;
}

const atLine = (r: DemoRow): string => `row on line ${r.line}`;
const scenarioIds = (r: DemoRow, nnn: string): { ts: string[]; dod: string[]; tc: string[]; all: string[] } => {
  const ts = idsOf(r.parts.Scenarios, nnn, "TS");
  const dod = [...idsOf(r.parts.Scenarios, nnn, "DOD"), ...globalItems(r.parts.Scenarios)];
  return { ts, dod, tc: idsOf(r.parts.Scenarios, nnn, "TC"), all: [...ts, ...dod] };
};

/** Scenarios of a demo row: TS or DoD IDs, one at least, no TC ID, each defined in the spec or in the constitution. */
function scenarioFaults(ts: string, r: DemoRow, spec: SpecData): string[] {
  const ids = scenarioIds(r, spec.nnn);
  return [
    ...(ids.all.length === 0 ? [`${ts}: ${atLine(r)} has no TS ID and no DoD ID in Scenarios`] : []),
    ...ids.tc.map((x) => `${ts}: ${atLine(r)} names the test case ${x} in Scenarios`),
    ...ids.all.filter((x) => !spec.ids.includes(x) && !spec.globals.includes(x)).map((x) => `${ts}: ${atLine(r)} names ${x}, which is not defined`),
  ];
}

/** Rows `old` that stand before a demo row with a TS ID that no earlier demo row holds. */
function beforeNewScenario(demos: readonly DemoRow[], nnn: string, old: (r: DemoRow, i: number) => boolean): DemoRow[] {
  const isNew = (j: number): boolean => {
    const seen = new Set(demos.slice(0, j).flatMap((r) => scenarioIds(r, nnn).ts));
    return scenarioIds(demos[j]!, nnn).ts.some((x) => !seen.has(x));
  };
  return demos.filter((r, i) => old(r, i) && demos.some((_, j) => j > i && isNew(j)));
}
const withoutTs = (ts: string, p: PlanInput): string[] =>
  beforeNewScenario(demosOf(p), p.spec.nnn, (r) => scenarioIds(r, p.spec.nnn).ts.length === 0).map((r) => `${ts}: ${atLine(r)} has no TS ID and stands before a demo row with a new one`);

const ts102: Check = (p) => {
  const T = "C007-TS-102";
  const d = file(p, STRATEGY);
  const out: string[] = [];
  for (const [name, re] of [["approach", /approach/i], ["sequencing rationale", /sequencing/i]] as const) {
    const h = d.blocks.headings.find((x) => re.test(x.text));
    if (!h || !hasContent(d, h)) out.push(`${T}: no non-empty section on the ${name}`);
  }
  const ms = milestones(p);
  if (ms.length === 0) out.push(`${T}: no milestone`);
  for (const m of ms) {
    if (!new RegExp(`^C${p.spec.nnn}-M-\\d+$`).test(m.id)) out.push(`${T}: milestone ID ${m.id}`);
    for (const [name, v] of [["goal", m.goal], ["exit criterion", m.exit], ["task IDs", m.tasks.join()]] as const) if (v === "") out.push(`${T}: ${m.id} has no ${name}`);
  }
  const h = d.blocks.headings.find((x) => x.level === 2 && /^4\. Demos\b/.test(x.text));
  const rows = h ? demoRows(planTables(p).filter((t) => t.headerLine > h.line && t.headerLine <= d.blocks.sectionEnd(h.line))) : [];
  if (!h) out.push(`${T}: no section "4. Demos"`);
  if (rows.map((r) => r.milestone).join() !== ms.map((m) => m.id).join()) out.push(`${T}: the rows of "4. Demos" name ${rows.map((r) => r.milestone ?? "none").join(", ") || "nothing"}, the milestones are ${ms.map((m) => m.id).join(", ")}`);
  for (const r of rows) if (!r.complete) out.push(`${T}: ${atLine(r)} is not complete`);
  return [...out, ...lintFree(T, p, ["LINT-PLAN-001", "LINT-DEMO-001", "TR-13"])];
};

const ts104: Check = (p) => {
  const T = "C007-TS-104";
  const list = entries(p);
  const ms = milestones(p).map((m) => m.id);
  const demos = demosOf(p);
  const out = demos.length === 0 ? [`${T}: no demo row`] : [];
  for (const r of demos) {
    const after = idsOf(r.parts.After, p.spec.nnn, "T");
    if (after.length !== 1 || !list.includes(after[0]!)) out.push(`${T}: After of the ${atLine(r)} is ${JSON.stringify(r.parts.After)}, not one task of the Ordered task list`);
    if (r.parts.Steps === "") out.push(`${T}: ${atLine(r)} has no Steps`);
    if (r.parts["Expected result"] === "") out.push(`${T}: ${atLine(r)} has no Expected result`);
    out.push(...scenarioFaults(T, r, p.spec));
    const own = idsOf(r.cells.get("milestone") ?? "", p.spec.nnn, "M");
    if (own.length !== 1 || !ms.includes(own[0]!)) out.push(`${T}: Milestone of the ${atLine(r)} is ${JSON.stringify(r.cells.get("milestone") ?? "")}, not one milestone`);
  }
  return [...out, ...withoutTs(T, p)];
};

const ts107: Check = (p) => {
  const T = "C007-TS-107";
  const rows = rowsOf(p);
  const first = p.run === "L" ? rows[0] : rows.find((r) => r.milestone === milestones(p)[0]?.id);
  if (!first) return [`${T}: no first row of the demo table`];
  if (first.kind === "exception") return first.complete ? [] : [`${T}: the first row is an incomplete exception row`];
  return [
    ...(isEntryPointDemo(first, p.spec) ? [] : [`${T}: the first row (line ${first.line}) is a demo that does not call the entry point ${p.spec.command} with the input of one of its scenarios`]),
    ...(first.parts["Expected result"] === "" ? [`${T}: the first row has no Expected result`] : []),
  ];
};

const ts108: Check = (p) => {
  const m = measure(p);
  if (m.result === "pass") return [];
  return [m.carrier === null ? "C007-TS-108: no entry-point demo (counts as 100 %)" : `C007-TS-108: ${m.before} of ${m.entries} entries stand before ${m.carrier}, the carrier of the first entry-point demo (more than one third)`];
};

const ts110: Check = (p) => {
  const T = "C007-TS-110";
  const rows = rowsOf(p);
  const demos = demosOf(p);
  const out = rows.slice(1).filter((r) => r.kind === "exception" && !r.complete).map((r) => `${T}: ${atLine(r)} is an incomplete exception row`);
  demos.forEach((r, i) => {
    if (demos.slice(0, i).some((x) => x.parts["Expected result"] === r.parts["Expected result"])) out.push(`${T}: ${atLine(r)} repeats the Expected result of an earlier row`);
  });
  const old = beforeNewScenario(demos, p.spec.nnn, (r, i) => {
    const seen = new Set(demos.slice(0, i).flatMap((x) => scenarioIds(x, p.spec.nnn).all));
    const own = scenarioIds(r, p.spec.nnn).all;
    return own.length > 0 && own.every((x) => seen.has(x));
  });
  return [...out, ...old.map((r) => `${T}: ${atLine(r)} adds no ID and stands before a demo row with a new TS ID`)];
};

/** The dependencies of each task: in F from the table of the work breakdown, in R from the task files. */
function dependencies(p: PlanInput, T: string): { deps: Map<string, string[]>; faults: string[] } {
  const deps = new Map<string, string[]>();
  const faults: string[] = [];
  if (p.run === "R") for (const t of taskTexts(p)) deps.set(t.id, (Array.isArray(t.front["depends_on"]) ? t.front["depends_on"] : []).map(String));
  else {
    const list = entries(p);
    const named = tables(file(p, WBS), WBS).flatMap((t) => {
      const col = t.header.findIndex((h) => /depend/.test(h));
      return col < 0 ? [] : [{ t, col }];
    });
    for (const { t, col } of named)
      for (const r of t.rows) {
        const own = r.raw.flatMap((c, i) => (i === col ? [] : idsOf(c, p.spec.nnn, "T")))[0];
        if (own !== undefined) deps.set(own, [...expandIds(r.raw[col] ?? "", p.spec.nnn)].filter((x) => parseId(x)?.type === "T"));
      }
    for (const id of list) if (!deps.has(id)) faults.push(`${T}: the table of 40-work-breakdown.md gives no dependencies of ${id}`);
  }
  return { deps, faults };
}

const ts113: Check = (p) => {
  const T = "C007-TS-113";
  const list = entries(p);
  const { deps, faults } = dependencies(p, T);
  const reach = (id: string, seen = new Set<string>()): Set<string> => {
    for (const d of deps.get(id) ?? [])
      if (!seen.has(d)) {
        seen.add(d);
        reach(d, seen);
      }
    return seen;
  };
  const ms = milestones(p);
  const covering = (id: string): number[] => ms.flatMap((m, i) => (m.tasks.includes(id) ? [i] : []));
  const out = [...faults, ...(list.length === 0 ? [`${T}: no Ordered task list`] : [])];
  list.forEach((id, at) => {
    const needs = reach(id);
    const own = covering(id);
    for (const earlier of list.slice(0, at)) {
      const theirs = covering(earlier);
      if (own.length > 0 && theirs.length > 0 && Math.min(...theirs) > Math.min(...own) && !needs.has(earlier)) out.push(`${T}: ${earlier}, which only a later milestone covers, stands before ${id}`);
    }
    for (const later of list.slice(at + 1)) if (needs.has(later)) out.push(`${T}: ${id} stands before ${later}, on which it depends`);
  });
  return out;
};

const ts116: Check = (p) => {
  const T = "C007-TS-116";
  const rows = rowsOf(p);
  return rows.flatMap((r) => {
    const exception = r.kind === "exception" && r.reason !== null && r.parts.Reason.includes(r.reason) && r.parts.Why !== "";
    if (r.kind === "exception" && !exception) return [`${T}: ${atLine(r)} is an exception row without a listed Reason in lower case and a Why`];
    return demoComplete(r) || exception ? [] : [`${T}: ${atLine(r)} is neither a complete demo nor an exception row`];
  });
};

const ts118: Check = (p) => {
  const T = "C007-TS-118";
  const own = exceptionsOf(p).filter((r) => r.reason === "foundation");
  const out = own.flatMap((r) => [
    ...(idsOf(r.parts.After, p.spec.nnn, "T").length === 1 ? [] : [`${T}: After of the foundation ${atLine(r)} holds not exactly one task ID`]),
    ...(r.parts.Steps === "" ? [`${T}: foundation ${atLine(r)} has no Steps`] : []),
    ...(r.parts["Expected result"] === "" ? [`${T}: foundation ${atLine(r)} has no Expected result`] : []),
  ]);
  return [...out, ...(p.run === "R" && own.length === 0 ? [`${T}: no foundation row`] : [])];
};

const ts120: Check = (p) => {
  const T = "C007-TS-120";
  const list = entries(p);
  const ms = milestones(p);
  const out = rowsOf(p).filter((r) => r.parts.Steps !== "").flatMap((r) => {
    const covered = (ms.find((m) => m.id === r.milestone)?.tasks ?? []).filter((t) => list.includes(t));
    const last = covered.sort((a, b) => list.indexOf(a) - list.indexOf(b)).at(-1);
    const after = idsOf(r.parts.After, p.spec.nnn, "T");
    return after.length === 1 && after[0] === last ? [] : [`${T}: After of the ${atLine(r)} is ${after.join(", ") || "empty"}, the last covered task of ${r.milestone ?? "no milestone"} is ${last ?? "none"}`];
  });
  return [...out, ...taskTexts(p).filter((t) => "archive_task" in t.front).map((t) => `${T}: ${t.path} has the key archive_task`)];
};

const ts121: Check = (p) => {
  const T = "C007-TS-121";
  const list = entries(p);
  const tasks = taskTexts(p);
  return rowsOf(p).filter((r) => r.parts.Steps !== "").flatMap((r) => {
    const after = idsOf(r.parts.After, p.spec.nnn, "T");
    const at = list.indexOf(after[0] ?? "");
    if (after.length !== 1 || at < 0) return [`${T}: After of the ${atLine(r)} is ${JSON.stringify(r.parts.After)}, not one task of the Ordered task list`];
    const verified = new Set(list.slice(0, at + 1).flatMap((id) => tasks.filter((t) => t.id === id).flatMap((t) => [t.part("Verified by").inline, ...t.part("Verified by").lines].flatMap((l) => [...expandIds(l, p.spec.nnn)]))));
    return scenarioIds(r, p.spec.nnn).ts.filter((x) => !verified.has(x)).map((x) => `${T}: ${x} of the ${atLine(r)} is verified neither by ${after[0]} nor by a task before it`);
  });
};

/** The demo-run step and the demo-run entry of each carrier task, and of no other task. */
function runFaults(T: string, p: PlanInput, named: readonly string[]): string[] {
  const tasks = taskTexts(p);
  const out = named.filter((id) => !tasks.some((t) => t.id === id)).map((id) => `${T}: the carrier task ${id} has no ${p.run === "L" ? "task section" : "task file"}`);
  for (const t of tasks) {
    const r = runItems(t);
    if (!named.includes(t.id)) {
      if (r.steps.length + r.entries.length > 0) out.push(`${T}: ${t.id} is no carrier task and holds a demo-run step or a demo-run entry`);
    } else {
      if (r.steps.length !== 1 || !r.lastIsStep) out.push(`${T}: ${t.id} holds ${r.steps.length} demo-run steps, ${r.lastIsStep ? "the last" : "not as the last"} list item of Verification`);
      if (r.entries.length !== 1) out.push(`${T}: ${t.id} holds ${r.entries.length} demo-run entries in Done when`);
    }
  }
  return out;
}

const ts124: Check = (p) => {
  const T = "C007-TS-124";
  const only = taskTexts(p).filter((t) => runItems(t).verification.length === 1 && runItems(t).steps.length === 1).map((t) => `${T}: the Verification of ${t.id} holds nothing but a demo-run step`);
  return [...runFaults(T, p, carriers(p)), ...only];
};

const ts132: Check = (p) => {
  const T = "C007-TS-132";
  const tasks = taskTexts(p);
  return carriers(p).flatMap((id) => {
    const t = tasks.find((x) => x.id === id);
    const r = t && runItems(t);
    const place = `docs/demos/${p.spec.folder}/${id}`;
    const names = (texts: readonly string[] | undefined): boolean => (texts ?? []).length > 0 && texts!.every((x) => spans(x).some((s) => s === place || s === `${place}/`));
    return [...(names(r?.steps) ? [] : [`${T}: the demo-run step of ${id} does not name \`${place}/\``]), ...(names(r?.entries) ? [] : [`${T}: the demo-run entry of ${id} does not name \`${place}/\``])];
  });
};

const FIELDS = ["Status", "Depends on", "Implements", "Satisfies AC", "Verified by", "Estimate", "Targets", "Verification", "Done when"];

const ts134: Check = (p) => {
  const T = "C007-TS-134";
  const text = p.files[LITE];
  if (text === undefined) return [`${T}: no plan.md`];
  const d = doc(text);
  const top = d.blocks.headings.filter((h) => h.level === 2).map((h) => h.text);
  const out = ["Strategy", "Tasks", "Test mapping", "Risks"].filter((s) => !top.includes(s)).map((s) => `${T}: no section ${s}`);
  const tasks = taskTexts(p);
  if (tasks.length === 0) out.push(`${T}: no task sub-section`);
  for (const t of tasks) {
    const lines = d.lines;
    const h = d.blocks.headings.find((x) => x.level === 3 && x.text.startsWith(t.id));
    const own = h ? lines.slice(h.line, d.blocks.sectionEnd(h.line)) : [];
    for (const f of FIELDS) if (!own.some((l) => l.startsWith(`- **${f}:**`))) out.push(`${T}: ${t.id} has no field ${f}`);
  }
  const strategy = d.blocks.headings.find((h) => h.level === 2 && h.text === "Strategy");
  const sub = strategy && d.blocks.headings.find((h) => h.level === 3 && h.text === "Checkpoints" && h.line > strategy.line && h.line <= d.blocks.sectionEnd(strategy.line));
  if (!sub || !planTables(p).some((t) => t.headerLine > sub.line && t.headerLine <= d.blocks.sectionEnd(sub.line) && t.rows.length > 0)) out.push(`${T}: no "### Checkpoints" with a checkpoint table of one or more rows in Strategy`);
  if (p.files[HANDOFF] === undefined) out.push(`${T}: no handoff.md`);
  if (Object.keys(p.files).some((f) => f.startsWith(TASKS))) out.push(`${T}: a folder 50-tasks`);
  return [...out, ...lintFree(T, p, ["LINT-TASK-004", "LINT-DEMO-001"])];
};

const ts138: Check = (p) => {
  const T = "C007-TS-138";
  const ids = taskTexts(p).map((t) => t.id);
  const rows = rowsOf(p);
  const out = rows.length === 0 ? [`${T}: no checkpoint row`] : [];
  for (const r of rows) {
    if (!r.complete) out.push(`${T}: ${atLine(r)} is not complete`);
    const after = idsOf(r.parts.After, p.spec.nnn, "T");
    const one = after.length === 1 && ids.includes(after[0]!);
    if (r.kind === "demo") {
      if (!one) out.push(`${T}: After of the ${atLine(r)} is not one task of the plan`);
      for (const x of ["Steps", "Expected result"] as const) if (r.parts[x] === "") out.push(`${T}: ${atLine(r)} has no ${x}`);
      out.push(...scenarioFaults(T, r, p.spec));
    } else {
      if (r.reason === null || r.parts.Why === "") out.push(`${T}: ${atLine(r)} has no listed Reason or no Why`);
      if (r.reason === "foundation" && (after.length === 0 || r.parts.Steps === "" || r.parts["Expected result"] === "")) out.push(`${T}: foundation ${atLine(r)} has no smallest check`);
    }
  }
  if (planTables(p).some((t) => t.header.includes("milestone"))) out.push(`${T}: the checkpoint table has a column Milestone`);
  return [...out, ...withoutTs(T, p)];
};

const AFTER: Readonly<Record<string, string>> = { "C004-M-01": "C004-T-007", "C004-M-02": "C004-T-003", "C004-M-03": "C004-T-005" };

const ts123: Check = (p) => {
  const T = "C007-TS-123";
  const rows = rowsOf(p);
  const old = demoRows(planTables({ run: p.run, files: p.before ?? {}, spec: p.spec }));
  const of = (list: readonly DemoRow[], m: string): DemoRow | undefined => list.find((r) => r.milestone === m);
  const out: string[] = [];
  for (const [m, task] of Object.entries(AFTER)) {
    const after = idsOf(of(rows, m)?.parts.After ?? "", p.spec.nnn, "T");
    if (after.join() !== task) out.push(`${T}: After of the row of ${m} is ${after.join(", ") || "empty"}, not ${task}`);
  }
  out.push(...runFaults(T, p, Object.values(AFTER)));
  for (const part of ["Reason", "Why", "Steps", "Expected result"] as const)
    if (of(rows, "C004-M-01")?.parts[part] !== of(old, "C004-M-01")?.parts[part]) out.push(`${T}: ${part} of the row of C004-M-01 changed`);
  const cells = (r: DemoRow | undefined): string => JSON.stringify(r ? [...r.cells] : null);
  if (cells(of(rows, "C004-M-03")) !== cells(of(old, "C004-M-03"))) out.push(`${T}: the row of C004-M-03 changed`);
  return [...out, ...lintFree(T, p, ["LINT-DEMO-001", "LINT-HAND-002"])];
};

/** The scenarios of each run and their checks (C007-ADR-002 item 4). */
export const CHECKS: Readonly<Record<Run, Readonly<Record<string, Check>>>> = {
  F: { "C007-TS-102": ts102, "C007-TS-104": ts104, "C007-TS-107": ts107, "C007-TS-108": ts108, "C007-TS-110": ts110, "C007-TS-113": ts113, "C007-TS-116": ts116, "C007-TS-118": ts118, "C007-TS-120": ts120, "C007-TS-124": ts124, "C007-TS-132": ts132 },
  L: { "C007-TS-107": ts107, "C007-TS-110": ts110, "C007-TS-116": ts116, "C007-TS-118": ts118, "C007-TS-121": ts121, "C007-TS-124": ts124, "C007-TS-132": ts132, "C007-TS-134": ts134, "C007-TS-138": ts138 },
  R: { "C007-TS-113": ts113, "C007-TS-116": ts116, "C007-TS-118": ts118, "C007-TS-123": ts123, "C007-TS-132": ts132 },
};

/** The failure texts of every scenario of a run; a run passes when all lists are empty. */
export const checkRun = (p: PlanInput): Record<string, string[]> => Object.fromEntries(Object.entries(CHECKS[p.run]).map(([ts, check]) => [ts, check(p)]));
