// Workspaces, template overrides and readers of C006-TS-120 to C006-TS-129: an initialised repository with the lite
// change 001 "Export to CSV", built and upgraded through the bundle.
import assert from "node:assert/strict";
import { existsSync, lstatSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { snapshot } from "../chg005/archived-fixture.ts";
import { createdChange } from "../chg005/handoff-section.ts";
import { makeWorkspace, runBundled, type Result } from "../cli/helpers.ts";

export interface UpgradeWs {
  root: string;
  /** The change folder `.sdd/001-export-to-csv`. */
  dir: string;
  cleanup: () => void;
}

/** The lite change; its folder is removed when a step throws. */
export function liteUpgrade(): UpgradeWs {
  const ws = makeWorkspace({ "README.md": "x\n" });
  try {
    for (const args of [["init"], ["change", "new", "Export to CSV", "--profile", "lite", "--kind", "brownfield"]]) {
      const r = runBundled(args, { cwd: ws.root });
      assert.equal(r.code, 0, r.stderr);
    }
    const dir = createdChange(ws.root);
    assert.equal(basename(dir), "001-export-to-csv");
    return { root: ws.root, dir, cleanup: ws.cleanup };
  } catch (e) {
    ws.cleanup();
    throw e;
  }
}

export const upgrade = (ws: UpgradeWs): Result => runBundled(["change", "profile", "001", "full"], { cwd: ws.root });

/** Writes `text` as given at `rel` (`/` separated) below `root`. */
export function put(root: string, rel: string, text: string): void {
  const p = join(root, ...rel.split("/"));
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text);
}

// --- Line edits of a file: lite files and copies of shipped templates ---

export type Edit = (lines: string[]) => string[];

/** Index of the closing `---` of the frontmatter. */
function closing(lines: string[]): number {
  const i = lines[0] === "---" ? lines.indexOf("---", 1) : -1;
  assert.ok(i > 0, "the file has a frontmatter");
  return i;
}

const replaceAt = (lines: string[], i: number, by: string[]) => [...lines.slice(0, i), ...by, ...lines.slice(i + 1)];

/** The first line after the frontmatter that begins with `# `, replaced. */
export const titleLine = (title: string): Edit => (lines) => {
  const i = lines.findIndex((l, k) => k > closing(lines) && l.startsWith("# "));
  assert.ok(i > 0, "the file has a title line");
  return replaceAt(lines, i, [title]);
};

/** A line added before the closing `---` of the frontmatter. */
export const frontmatterLine = (line: string): Edit => (lines) => replaceAt(lines, closing(lines), [line, "---"]);

function frontmatterEdit(lines: string[], found: (l: string) => boolean, by: string[]): string[] {
  const end = closing(lines);
  const at = lines.flatMap((l, i) => (i < end && found(l) ? [i] : []));
  assert.equal(at.length, 1, "one frontmatter line to replace");
  return replaceAt(lines, at[0]!, by);
}

/** The frontmatter line `status: draft`, replaced by `by`; by no line when `by` is empty. */
export const statusLine = (...by: string[]): Edit => (lines) => frontmatterEdit(lines, (l) => l === "status: draft", by);

/** The frontmatter line that begins with `id:`, replaced. */
export const idLine = (line: string): Edit => (lines) => frontmatterEdit(lines, (l) => l.startsWith("id:"), [line]);

/** Lines added at the end of the file. */
export const appended = (...added: string[]): Edit => (lines) => {
  assert.equal(lines.at(-1), "", "the file ends with a line terminator");
  return [...lines.slice(0, -1), ...added, ""];
};

/** The Context section of the lite spec: exactly `by` between its heading line and the next one. */
export const contextLines = (...by: string[]): Edit => (lines) => {
  const from = lines.indexOf("## Context");
  const to = lines.indexOf("## Stories");
  assert.ok(from > 0 && to > from, "the lite spec has the sections Context and Stories");
  return [...lines.slice(0, from + 1), ...by, ...lines.slice(to)];
};

/** The line `by` between the title line of the lite plan and `## Strategy`. */
export const planLine = (by: string): Edit => (lines) => {
  const i = lines.indexOf("## Strategy");
  assert.ok(i > closing(lines), "the lite plan has the section Strategy");
  return [...lines.slice(0, i), by, "", ...lines.slice(i)];
};

const applyAll = (text: string, edits: Edit[]) => edits.reduce((lines, e) => e(lines), text.split(/\r?\n/));

/** Edits the lite file `rel` of the change; `eol` is the line ending that the whole file gets. */
export function editLite(ws: UpgradeWs, rel: string, edits: Edit[], eol: "\n" | "\r\n" = "\n"): void {
  const p = join(ws.dir, ...rel.split("/"));
  writeFileSync(p, applyAll(readFileSync(p, "utf8"), edits).join(eol));
}

/** The lite change of C006-TS-120: the plan has the line "CSV export plan." before `## Strategy`. */
export function addPlanLine(ws: UpgradeWs): void {
  editLite(ws, "20-plan/plan.md", [planLine("CSV export plan.")]);
}

// --- Template overrides; `path` keeps the folder name `CAP-{{NN}}-{{SLUG}}` ---

export const FULL = ".sdd/_templates/full";

/** A copy of the shipped full template `path` with `edits`. */
export function shippedCopy(path: string, ...edits: Edit[]): string {
  const text = readFileSync(join(repoRoot(), "plugins", "architect", "templates", "full", ...path.split("/")), "utf8");
  return applyAll(text, edits).join("\n");
}

/** The override of `path`: a copy of the shipped full template with `edits`. */
export function overrideCopy(ws: UpgradeWs, path: string, ...edits: Edit[]): void {
  put(ws.root, `${FULL}/${path}`, shippedCopy(path, ...edits));
}

/** The edits of the override of C006-TS-120. */
export const HOUSE_EDITS: Edit[] = [frontmatterLine("house_style: csv"), titleLine("# House title")];

/** The override of `path` of exactly `lines`; with no line the file is empty. */
export function overrideLines(ws: UpgradeWs, path: string, lines: string[], form: "LF" | "CRLF" | "BOM" = "LF"): void {
  const eol = form === "CRLF" ? "\r\n" : "\n";
  const rel = `${FULL}/${path}`;
  put(ws.root, rel, (form === "BOM" ? "\uFEFF" : "") + lines.map((l) => l + eol).join(""));
  if (form === "BOM") assert.deepEqual([...readFileSync(join(ws.root, ...rel.split("/"))).subarray(0, 3)], [0xef, 0xbb, 0xbf]);
}

/** Makes `link` a link to the existing folder `target`, both `/` separated below the root. */
export function linkFolder(ws: UpgradeWs, link: string, target: string): void {
  const from = join(ws.root, ...link.split("/"));
  const to = join(ws.root, ...target.split("/"));
  assert.ok(lstatSync(to).isDirectory());
  mkdirSync(dirname(from), { recursive: true });
  assert.ok(!existsSync(from));
  // A junction needs no privilege on Windows; elsewhere the type is ignored.
  symlinkSync(to, from, "junction");
  assert.ok(lstatSync(from).isSymbolicLink());
}

// --- Written files ---

export interface Written {
  text: string;
  lines: string[];
  /** Lines between the two `---` lines. */
  frontmatter: string[];
  /** First line after the frontmatter that begins with `# `. */
  title: string | undefined;
}

/** The file `rel` of the change after the upgrade. */
export function written(ws: UpgradeWs, rel: string): Written {
  const text = readFileSync(join(ws.dir, ...rel.split("/")), "utf8");
  const lines = text.split("\n");
  const end = lines[0] === "---" ? lines.indexOf("---", 1) : -1;
  return { text, lines, frontmatter: end > 0 ? lines.slice(1, end) : [], title: lines.slice(end + 1).find((l) => l.startsWith("# ")) };
}

// --- Refusal (C006-TS-127, C006-TS-129) ---

/** The lite change of C006-TS-127, without the override. */
export function refusalUpgrade(): UpgradeWs {
  const ws = liteUpgrade();
  try {
    editLite(ws, "10-spec/spec.md", [
      contextLines('Export notes: `C001-REQ-777`, "C001-REQ-778".', "```text", "C001-REQ-779", "```", "See C001-REQ-781."),
    ]);
    put(ws.dir, "10-spec/80-traceability.md", "---\ngenerated: true\n---\nC001-REQ-780\n");
    put(ws.dir, "10-spec/30-nfr/nfr.md", "House NFR notes.\n");
    return ws;
  } catch (e) {
    ws.cleanup();
    throw e;
  }
}

/** Every file of the change folder with its text; folders are not listed. */
export function changeFiles(ws: UpgradeWs): Map<string, string> {
  const prefix = `${basename(ws.dir)}/`;
  return new Map([...snapshot(ws.root)].filter(([rel]) => rel.startsWith(prefix)));
}
