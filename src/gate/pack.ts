// Input packs (C004-REQ-405, C004-REQ-406; C004-IF-004 §4): one generated file per dispatch under `<change>/packs/`, with
// the text, file and line of the changed IDs of a phase since a baseline, of the IDs a dispatch names and of the IDs linked to
// both, the removed IDs, and the open findings of the phase's critic report. Packs lie outside every phase folder, and
// `generated: true` keeps the workspace model from reading them, so no hash, stale check, lint or trace sees them.
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { CliError } from "../cli/errors.ts";
import { writeTextAtomic } from "../io/atomic.ts";
import { parseBlocks } from "../model/blocks.ts";
import { toLines } from "../model/frontmatter.ts";
import { buildChangeGraph, type ChangeGraph, type GraphNode, loadWorkspace } from "../model/graph.ts";
import { findIds } from "../model/ids.ts";
import { compareIds } from "../trace/model.ts";
import { isoTime } from "../usage/entry.ts";
import { criticFindings, criticReportPath } from "./critic-parse.ts";
import { changedIds, linkedIds, phaseBaseline, sinceKind, sinceLabel } from "./revise.ts";

export const PACKS_DIR = "packs";
/** `--name` of C004-IF-001. */
export const LABEL = /^[a-z0-9-]{1,40}$/;

/** The default label: `<phase>-<since word>-<YYYYMMDD-HHMMSS>` in local time. */
export function defaultLabel(phase: string, since: string, now: Date): string {
  const t = isoTime(Math.floor(now.getTime() / 1000) * 1000);
  return `${phase}-${sinceKind(since)}-${t.slice(0, 10).replace(/-/g, "")}-${t.slice(11, 19).replace(/:/g, "")}`;
}

/**
 * The full IDs of `--ids` entries (full or short form, C001-REQ-112), sorted and without repeats, or the first entry that is
 * no ID or that the change does not define.
 */
export function namedIds(graph: ChangeGraph, entries: readonly string[]): { ids: string[] } | { bad: string } {
  const ids = new Set<string>();
  for (const entry of entries) {
    const hits = findIds(entry, graph.change);
    const id = hits.length === 1 && hits[0]!.raw === entry ? hits[0]!.id : null;
    if (id === null || !graph.byId.has(id)) return { bad: entry };
    ids.add(id);
  }
  return { ids: [...ids].sort(compareIds) };
}

export interface PackResult {
  /** Absolute path of the pack. */
  path: string;
  bytes: number;
  changed: number;
  named: number;
  linked: number;
  removed: number;
  findings: number;
}

/** A run of backticks one longer than the longest inside `text`, at least three (C004-IF-004 §4). */
const fenceFor = (text: string) => "`".repeat(Math.max(3, ...[...text.matchAll(/`+/g)].map((m) => m[0].length + 1)));

const fenced = (text: string) => {
  const fence = fenceFor(text);
  return [`${fence}text`, text, fence];
};

/** Lines `from` to `to` (1-based, inclusive) of a file, LF line endings, without trailing blank lines. */
function block(file: string, from: number, to: number): string {
  const lines = toLines(readFileSync(file, "utf8")).slice(from - 1, to);
  while (lines.length > 0 && lines.at(-1)!.trim() === "") lines.pop();
  return lines.join("\n");
}

/**
 * Writes the input pack of `phase` against the baseline `since` as `<change>/packs/<label>.md`, replacing a pack of the same
 * label, and `packs/.gitignore` with the first pack. Throws ERR-CLI-023 when the phase lacks the baseline; nothing is
 * written then. The writer checks the whole label itself, the default one included, before it creates a folder or a file, and
 * throws ERR-CLI-016 for one outside `[a-z0-9-]{1,40}` (C021-ADR-001; C021 architecture §6.1): no command line reaches it.
 */
export function writePack(changeDir: string, phase: string, since: string, named: readonly string[], label: string, now: Date = new Date()): PackResult {
  if (!LABEL.test(label)) throw new CliError("ERR-CLI-016", { detail: `pack label ${label} does not match [a-z0-9-]{1,40}` });
  const base = phaseBaseline(changeDir, phase, since);
  if ("missing" in base) throw new CliError("ERR-CLI-023", { baseline: since, phase, reason: base.missing });
  const graph = buildChangeGraph(changeDir);
  const c = changedIds(changeDir, phase, base.ids, graph);
  const changed = [...c.added, ...c.modified];
  const inC = new Set(changed);
  const n = named.filter((id) => !inC.has(id));
  const links = linkedIds(graph, [...changed, ...n]);
  const linkedTo = new Map<string, string[]>();
  for (const [id, others] of links) for (const other of others) linkedTo.set(other, [...(linkedTo.get(other) ?? []), id]);

  // The definition of an ID: in the phase for a changed ID, else the first one of this change, else of another active change.
  let others: ChangeGraph[] | undefined;
  const definition = (id: string, inPhase: boolean): { node: GraphNode; folder: string | null; dir: string } | null => {
    const own = graph.byId.get(id) ?? [];
    const node = (inPhase ? own.find((x) => x.file.startsWith(`${phase}/`)) : undefined) ?? own[0];
    if (node) return { node, folder: null, dir: changeDir };
    others ??= loadWorkspace(dirname(changeDir)).changes.filter((g) => g.dir !== changeDir);
    for (const g of others) {
      const x = g.byId.get(id)?.[0];
      if (x) return { node: x, folder: basename(g.dir), dir: g.dir };
    }
    return null;
  };
  const entry = (id: string, inPhase: boolean, suffix = ""): string[] => {
    const d = definition(id, inPhase);
    if (!d) return [`\`${id}\`${suffix}`];
    const file = d.folder === null ? d.node.file : `.sdd/${d.folder}/${d.node.file}`;
    return [`\`${id}\` — \`${file}:${d.node.line}\`${suffix}`, ...fenced(block(join(d.dir, ...d.node.file.split("/")), d.node.startLine, d.node.endLine))];
  };
  const orNone = (lines: string[]) => (lines.length > 0 ? lines : ["none"]);
  const sorted = (ids: Iterable<string>) => [...ids].sort(compareIds);

  const linked = sorted([...linkedTo.keys()]);
  const findings = criticFindings(changeDir, phase).filter((f) => f.status === "open");
  const report = criticReportPath(changeDir, phase);
  const reportBlocks = report ? parseBlocks(toLines(readFileSync(report, "utf8")), 1) : null;
  const findingLines = findings.flatMap((f) => [`\`${f.id}\` — ${f.severity} — \`${f.file}:${f.line}\``, ...fenced(block(report!, f.line, reportBlocks!.sectionEnd(f.line)))]);

  const kind = sinceKind(since);
  const change = `CHG-${graph.change}`;
  const text = [
    "---",
    "artifact: input-pack",
    `change: ${change}`,
    `phase: ${phase}`,
    "generated: true",
    `baseline: { kind: ${kind}, ref: ${JSON.stringify(base.ref)} }`,
    `created: ${isoTime(Math.floor(now.getTime() / 1000) * 1000)}`,
    `ids: [${named.join(", ")}]`,
    "---",
    `# Input pack — ${change} ${phase} since ${sinceLabel(kind, base.ref)}`,
    "",
    "Generated by `sdd pack`; outside every approval hash. Open the files for more context.",
    "",
    "## 1. Changed IDs",
    "### Added",
    ...orNone(sorted(c.added).flatMap((id) => entry(id, true))),
    "### Modified",
    ...orNone(sorted(c.modified).flatMap((id) => entry(id, true))),
    "### Removed",
    ...orNone(sorted(c.removed).map((id) => `- \`${id}\``)),
    "",
    "## 2. Named IDs",
    ...orNone(sorted(n).flatMap((id) => entry(id, false))),
    "",
    "## 3. Linked IDs",
    ...orNone(linked.flatMap((id) => entry(id, false, ` — linked to ${sorted(linkedTo.get(id)!).map((x) => `\`${x}\``).join(", ")}`))),
    "",
    "## 4. Open findings",
    ...orNone(findingLines),
    "",
  ].join("\n");

  const dir = join(changeDir, PACKS_DIR);
  mkdirSync(dir, { recursive: true });
  const path = join(dir, `${label}.md`);
  writeTextAtomic(path, text);
  if (!existsSync(join(dir, ".gitignore"))) writeTextAtomic(join(dir, ".gitignore"), "*\n");
  return { path, bytes: Buffer.byteLength(text, "utf8"), changed: changed.length, named: n.length, linked: linked.length, removed: c.removed.length, findings: findings.length };
}
