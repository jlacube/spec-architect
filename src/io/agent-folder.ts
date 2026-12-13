// Name and agent-folder test (C018-COMP-001; C018-ADR-001; C018-IF-001, "The test for an agent folder" and "Starts").
// Every rule of CHG-018 that refuses calls this module (C018-CON-01):
//
// - the comparison of a path segment with one of six names, the same on every system by construction (spec, "Names"):
//   per code point its Unicode uppercase where that is one code point, default-ignorable code points left out;
// - the walk of the physical reading of a word, each link resolved before the `..` that follows it, with its first
//   missing name and its first entry that it cannot resolve (step 3; D-001);
// - the readings of a word from one start or from two, the session folder as given and that folder after links;
// - whether a reading lies in an agent folder, the folder itself included;
// - whether a real path lies in a folder that a linked `.sdd` or `.claude/agent-memory` of a workspace leads to, by whole
//   real paths compared with pathKey(), which compares no name (step 4).
//
// It reads no platform of its own: it takes the lexical and real readings from src/io/paths.ts, unchanged, and the
// path syntax of the system from node:path. It only reads the file system; it starts nothing and writes nothing.
import { lstatSync, realpathSync } from "node:fs";
import { isAbsolute, parse, sep } from "node:path";
import { normalisePath, pathKey, realPath } from "./paths.ts";

/** The six names of Requirements, "Names". */
export const SDD = ".sdd";
export const CLAUDE = ".claude";
export const AGENT_MEMORY = "agent-memory";
export const GIT = ".git";
export const HEAD = "HEAD";
export const GITATTRIBUTES = ".gitattributes";
export const NAMES: readonly string[] = [SDD, CLAUDE, AGENT_MEMORY, GIT, HEAD, GITATTRIBUTES];

const IGNORABLE = /\p{Default_Ignorable_Code_Point}/u;

/**
 * The fold of C018-ADR-001, item 1: the code points of `s` in order; a default-ignorable one left out; each other one
 * mapped by toUpperCase() when that gives one code point, else kept. Never toLocaleUpperCase(); no normalisation.
 */
export function fold(s: string): string {
  let out = "";
  for (const c of s) {
    if (IGNORABLE.test(c)) continue;
    const u = c.toUpperCase();
    out += [...u].length === 1 ? u : c;
  }
  return out;
}

/**
 * A name or path for a reason (spec, "Refusal texts", placeholders): each control character and each white space other than a space
 * shown by its code, as `U+FEFF`, so that a message stays one line and shows what does not show. One function for the three writers.
 */
export function coded(text: string): string {
  return [...text].map((c) => (c !== " " && /[\s\u0085\u0000-\u001f\u007f-\u009f]/.test(c) ? "U+" + c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0") : c)).join("");
}

/** True when the segment counts as the name (C018-ADR-001, item 2). */
export const sameName = (segment: string, name: string): boolean => fold(segment) === fold(name);

/** The segments of a normalised path (forward slashes), without the empty ones. */
const segments = (path: string): string[] => path.split("/").filter((s) => s !== "");

/**
 * True when the path has a segment `.sdd`, or a segment `agent-memory` directly after a segment `.claude`, compared as
 * "Names" says; a path that ends in such a segment counts (the agent folder itself).
 */
export function inAgentFolder(path: string): boolean {
  const s = segments(path);
  return s.some((seg, i) => sameName(seg, SDD) || (i > 0 && sameName(seg, AGENT_MEMORY) && sameName(s[i - 1]!, CLAUDE)));
}

/** The segment of the path that is one of `names`, as the path spells it, or null. */
export function segmentNamed(path: string, names: readonly string[]): string | null {
  return segments(path).find((seg) => names.some((n) => sameName(seg, n))) ?? null;
}

export interface Walk {
  /** The physical reading: the reading of physicalPath() (src/io/paths.ts). */
  path: string;
  /** The first path at which the walk met a name with no entry, not even a link; null when none. */
  missing: string | null;
  /** The first path at which the walk met an entry that exists but whose real path cannot be read; null when none. */
  unresolved: string | null;
  /** The first of the two along the walk, the `<folder>` of row 10 of "Refusal texts"; null when the walk met neither. */
  first: string | null;
}

/** The real path of an entry, normalised, or why it has none. */
function realOf(path: string): { real: string } | { missing: true } | { unresolved: true } {
  const native = sep === "\\" ? path.replace(/\//g, "\\") : path;
  try {
    return { real: normalisePath(realpathSync.native(native)) };
  } catch {
    try {
      lstatSync(native);
      return { unresolved: true };
    } catch {
      return { missing: true };
    }
  }
}

/**
 * The walk of the physical reading (step 3): from the real path of `cwd`, or of the root of an absolute word, the segments
 * of the word in turn; `.` and empty segments skipped; `..` goes to the parent of the path reached, which is real by then;
 * a name is appended and the path reached replaced by its real path. A missing name or an entry that cannot be resolved
 * is kept as it stands, and the walk goes on; the first of each is reported.
 */
export function walk(word: string, cwd: string): Walk {
  let s = sep === "\\" ? word.replace(/\//g, "\\") : word;
  if (sep === "\\" && s.startsWith("\\\\?\\UNC\\")) s = "\\\\" + s.slice(8);
  else if (sep === "\\" && s.startsWith("\\\\?\\")) s = s.slice(4);
  const root = isAbsolute(s) ? parse(s).root : "";
  const start = root ? normalisePath(root, { cwd }) : normalisePath(cwd);
  const first = realOf(start);
  let cur = "real" in first ? first.real : start;
  let missing: string | null = null;
  let unresolved: string | null = null;
  let firstGone: string | null = null;
  for (const seg of s.slice(root.length).split(sep)) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") {
      cur = normalisePath(cur + "/..");
      continue;
    }
    const next = cur.endsWith("/") ? cur + seg : cur + "/" + seg;
    const r = realOf(next);
    if ("real" in r) cur = r.real;
    else {
      cur = next;
      firstGone ??= next;
      if ("missing" in r) missing ??= next;
      else unresolved ??= next;
    }
  }
  return { path: cur, missing, unresolved, first: firstGone };
}

export interface Readings {
  /** The lexical reading from each start, the session folder as given first. */
  lexical: string[];
  /** The real reading from each start, in the same order. */
  real: string[];
  /** The physical reading, from the session folder after links. */
  physical: Walk;
}

/**
 * The readings of a word (C018-IF-001, "Starts"): the lexical and the real reading from the session folder as given and,
 * with `twoStarts`, from that folder after links where it differs; the physical reading once, from the folder after links.
 */
export function readings(word: string, session: string, twoStarts: boolean): Readings {
  const lexical = starts(session, twoStarts).map((start) => normalisePath(word, { cwd: start }));
  return { lexical, real: lexical.map((p) => realPath(p)), physical: walk(word, realPath(normalisePath(session))) };
}

/**
 * The starts of a word (C018-IF-001, "Starts"): the session folder as given, normalised, and with `twoStarts` that folder after links
 * where it differs (whole paths compared with pathKey()).
 */
export function starts(session: string, twoStarts: boolean): string[] {
  const given = normalisePath(session);
  const after = realPath(given);
  return twoStarts && pathKey(after) !== pathKey(given) ? [given, after] : [given];
}

/**
 * The first reading that lies in an agent folder, in the order of the placeholder `<folder>`: lexical, then real, from the
 * first start, then from the second; physical last. Null when none does.
 */
export function firstInAgentFolder(r: Readings): string | null {
  const order = r.lexical.flatMap((lex, i) => [lex, r.real[i]!]);
  return [...order, r.physical.path].find(inAgentFolder) ?? null;
}

/**
 * True when the real path `real` lies in, or is, the folder that `.sdd` or `.claude/agent-memory` of the workspace `root`
 * leads to where that is a link (step 4): whole real paths compared with pathKey(), no name compared.
 */
export function inLinkedAgentFolder(real: string, root: string): boolean {
  const key = pathKey(real);
  return [SDD, `${CLAUDE}/${AGENT_MEMORY}`].some((folder) => {
    const target = pathKey(realPath(normalisePath(folder, { cwd: root })));
    return key === target || key.startsWith(target + "/");
  });
}
