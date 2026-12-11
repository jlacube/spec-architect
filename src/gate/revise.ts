// Change-set engine (C004-REQ-402, C004-REQ-404; C004-IF-004 §2 and §3, C004-ADR-004): the IDs added, modified and removed
// in a phase since a baseline — its last approval, its review baseline or a commit — by the per-ID content hashes of
// C001-REQ-814, and the IDs linked to them. The revision impact of `sdd gate show` (C001-REQ-813) is a caller of it.
import { spawnSync } from "node:child_process";
import { CliError } from "../cli/errors.ts";
import { nativeExecutable } from "../io/paths.ts";
import { buildChangeGraph, type ChangeGraph, type GraphEdge, type GraphNode, inListOrder, parseText } from "../model/graph.ts";
import { compareIds } from "../trace/model.ts";
import { nodeHashes, PHASES, readApprovals } from "./hash.ts";
import { readReviewBaselines } from "./review-baseline.ts";

export interface Impact {
  added: string[];
  modified: string[];
  removed: string[];
  /** IDs (or `file:<path>`) outside the changed set whose text references a changed ID. */
  downstream: string[];
}

export interface ChangedIds {
  added: string[];
  modified: string[];
  removed: string[];
}

const sorted = (xs: Iterable<string>) => [...xs].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

/** The IDs of a phase that differ from `baseline` (per-ID hashes), each list in ID order. */
export function changedIds(changeDir: string, phase: string, baseline: Readonly<Record<string, string>>, graph: ChangeGraph = buildChangeGraph(changeDir)): ChangedIds {
  const now = nodeHashes(graph.nodes, phase);
  return {
    added: sorted(Object.keys(now).filter((id) => !(id in baseline))),
    modified: sorted(Object.keys(now).filter((id) => id in baseline && baseline[id] !== now[id])),
    removed: sorted(Object.keys(baseline).filter((id) => !(id in now))),
  };
}

/**
 * The linked IDs of each ID of `ids` (§3): one edge away in either direction, over references in plain text only, without
 * the IDs of the set itself and without files. A removed ID has no block, so only references to it count.
 */
export function linkedIds(graph: ChangeGraph, ids: Iterable<string>): Map<string, string[]> {
  const links = new Map<string, Set<string>>([...ids].map((id) => [id, new Set<string>()]));
  const link = (id: string, other: string) => {
    if (!links.has(other) && !other.startsWith("file:")) links.get(id)?.add(other);
  };
  for (const e of graph.edges) {
    if (e.context !== "text") continue;
    link(e.from, e.to);
    link(e.to, e.from);
  }
  return new Map([...links].map(([id, set]) => [id, [...set].sort(compareIds)]));
}

export type RunGit = (cwd: string, args: string[]) => string | null;

/** Read-only `git` by the executable lookup of C002-IF-007, without a shell; null when it is missing or fails. */
const runGit: RunGit = (cwd, args) => {
  const exe = nativeExecutable("git");
  if ("error" in exe) return null;
  const r = spawnSync(exe.file, args, { cwd, encoding: "utf8", windowsHide: true, maxBuffer: 1 << 28 });
  return r.error || r.status !== 0 ? null : r.stdout;
};

/** A baseline of a phase: its hashes and what names it, or why it does not exist (`<reason>` of ERR-CLI-023). */
export type Baseline = { ids: Record<string, string>; ref: string } | { missing: string };

/**
 * The per-ID hashes of a phase at a commit (§2): its Markdown files, read with `git ls-tree` and `git show` and parsed in the
 * order of `buildChangeGraph()`, so that the first definition wins as in `approvals.json`. A phase folder absent at the
 * commit gives an empty baseline. `ref` is the full hash of the commit.
 */
export function baselineAt(changeDir: string, phase: string, commit: string, run: RunGit = runGit): Baseline {
  // A value that starts with `-` is refused before git sees it (C004-CON-10).
  const sha = commit.startsWith("-") ? null : run(changeDir, ["rev-parse", "--verify", "--quiet", `${commit}^{commit}`])?.trim();
  if (!sha) return { missing: run(changeDir, ["rev-parse", "--git-dir"]) === null ? "not a git repository" : `${commit} is not a commit of this repository` };
  // Paths relative to the change folder, where git runs.
  const listed = run(changeDir, ["ls-tree", "-r", "-z", "--name-only", sha, "--", `${phase}/`]) ?? "";
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  for (const file of inListOrder(listed.split("\0").filter((f) => f.endsWith(".md")))) {
    const text = run(changeDir, ["show", `${sha}:./${file}`]);
    if (text === null) throw new Error(`git show ${sha}:./${file} failed`);
    parseText(text, file, null, nodes, edges);
  }
  return { ids: nodeHashes(nodes, phase), ref: sha };
}

export type SinceKind = "approval" | "review" | "commit";
export const sinceKind = (since: string): SinceKind => (since === "approval" || since === "review" ? since : "commit");

/** The baseline that a `--since` value names for a phase (§2). */
export function phaseBaseline(changeDir: string, phase: string, since: string): Baseline {
  if (sinceKind(since) === "commit") return baselineAt(changeDir, phase, since);
  if (since === "approval") {
    const a = readApprovals(changeDir)[phase];
    return a?.ids ? { ids: a.ids, ref: a.approved_at } : { missing: "the phase has no approval" };
  }
  const r = readReviewBaselines(changeDir)[phase];
  return r ? { ids: r.ids, ref: r.recorded_at } : { missing: "no review baseline is recorded for the phase" };
}

/** `approval <date>`, `review <time>` or `commit <short sha>` (C004-IF-001, Output `changes`). */
export const sinceLabel = (kind: SinceKind, ref: string): string => `${kind} ${kind === "commit" ? ref.slice(0, 7) : kind === "review" ? ref.slice(0, 16).replace("T", " ") : ref}`;

export interface ChangedId {
  id: string;
  file: string;
  line: number;
  linked: string[];
}

export interface PhaseChanges {
  phase: string;
  ref: string;
  added: ChangedId[];
  modified: ChangedId[];
  removed: { id: string; linked: string[] }[];
}

/**
 * The changed IDs of a phase, or of every phase that has the baseline, in phase order, each with its linked IDs. Throws
 * ERR-CLI-023 when the named phase, or every phase, lacks the baseline.
 */
export function changesSince(changeDir: string, since: string, phase?: string): PhaseChanges[] {
  const graph = buildChangeGraph(changeDir);
  const out: PhaseChanges[] = [];
  let missing = "";
  for (const p of phase === undefined ? PHASES : [phase]) {
    const b = phaseBaseline(changeDir, p, since);
    if ("missing" in b) {
      missing ||= b.missing;
      continue;
    }
    const c = changedIds(changeDir, p, b.ids, graph);
    const linked = linkedIds(graph, [...c.added, ...c.modified, ...c.removed]);
    const placed = (ids: string[]): ChangedId[] =>
      [...ids].sort(compareIds).map((id) => {
        const n = graph.byId.get(id)!.find((x) => x.file.startsWith(`${p}/`))!;
        return { id, file: n.file, line: n.line, linked: linked.get(id)! };
      });
    out.push({ phase: p, ref: b.ref, added: placed(c.added), modified: placed(c.modified), removed: [...c.removed].sort(compareIds).map((id) => ({ id, linked: linked.get(id)! })) });
  }
  if (out.length === 0) throw new CliError("ERR-CLI-023", { baseline: since, phase: phase ?? "any phase", reason: missing });
  return out;
}

/** The human lines of `sdd changes` (C004-IF-001). */
export function changesLines(since: string, phases: readonly PhaseChanges[]): string[] {
  const linked = (ids: string[]) => `linked ${ids.join(", ") || "none"}`;
  return phases.flatMap((p) => {
    const head = `${p.phase} since ${sinceLabel(sinceKind(since), p.ref)}`;
    if (p.added.length + p.modified.length + p.removed.length === 0) return [`${head}: no change`];
    return [
      `${head}: ${p.added.length} added · ${p.modified.length} modified · ${p.removed.length} removed`,
      ...p.added.map((x) => `  added ${x.id} (${x.file}:${x.line}) — ${linked(x.linked)}`),
      ...p.modified.map((x) => `  modified ${x.id} (${x.file}:${x.line}) — ${linked(x.linked)}`),
      ...p.removed.map((x) => `  removed ${x.id} — ${linked(x.linked)}`),
    ];
  });
}

/** The `--json` document of `sdd changes`; `ref` is the latest one when the phases listed have different ones. */
export function changesJson(change: string, since: string, phases: readonly PhaseChanges[]): Record<string, unknown> {
  return {
    change,
    since: { kind: sinceKind(since), ref: sorted(phases.map((p) => p.ref)).at(-1) },
    phases: phases.map(({ phase, added, modified, removed }) => ({ phase, added, modified, removed })),
  };
}

/** The impact of a phase since its last approval, or null when it has never been approved. */
export function impact(changeDir: string, phase: string): Impact | null {
  const before = readApprovals(changeDir)[phase]?.ids;
  if (!before) return null;
  const graph = buildChangeGraph(changeDir);
  const c = changedIds(changeDir, phase, before, graph);
  const changed = new Set([...c.added, ...c.removed, ...c.modified]);
  const downstream = new Set<string>();
  for (const e of graph.edges) if (e.context === "text" && changed.has(e.to) && !changed.has(e.from)) downstream.add(e.from);
  return { ...c, downstream: sorted(downstream) };
}

/** The impact as the lines appended to the gate summary. */
export function impactLines(i: Impact): string[] {
  const part = (label: string, ids: string[]) => (ids.length > 0 ? [`${label} ${ids.join(", ")}`] : []);
  const changes = [...part("modified", i.modified), ...part("added", i.added), ...part("removed", i.removed)];
  return [`Impact since last approval: ${changes.join(" · ") || "no ID changed"}`, `Downstream: ${i.downstream.join(", ") || "none"}`];
}
