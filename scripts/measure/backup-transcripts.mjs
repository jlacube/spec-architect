// Backup of this repository's Claude Code session transcripts into a dated zip outside the repository (C004-ADR-006).
//   node scripts/measure/backup-transcripts.mjs --out <folder> [--projects <folder of the transcripts>]
// Source: <config>/projects/<slug>, with <config> = CLAUDE_CONFIG_DIR when absolute, else <home>/.claude, and <slug> = the
// repository root with every character other than an ASCII letter or digit replaced by "-" (the rule of C004-IF-003 §2,
// written again here: scripts do not import the CLI source). The source is only read. The zip keeps the entries under
// "projects/<slug>/", so the archive extracted into a folder X serves CLAUDE_CONFIG_DIR=X.
// Prints the archive path, the file count and the size in bytes; never a transcript name, a path inside the folder or content.
// Node built-ins only; no network. Not shipped: it lies outside plugins/architect/.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, realpathSync, rmSync, statSync, statfsSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Free space that must remain on the destination drive beyond the source size (C004-RISK-029). */
export const MARGIN_BYTES = 2 * 1024 ** 3;

/** The slug of C004-IF-003 §2: every character other than an ASCII letter or digit becomes "-". */
export const slugOf = (root) => root.replace(/[^A-Za-z0-9]/g, "-");

/** The transcript folder of `root` by the rule of C004-IF-003 §2. */
export function transcriptFolder(root, env = process.env, home = homedir()) {
  const config = env.CLAUDE_CONFIG_DIR && isAbsolute(env.CLAUDE_CONFIG_DIR) ? env.CLAUDE_CONFIG_DIR : join(home, ".claude");
  return join(config, "projects", slugOf(root));
}

/** The git top-level folder that holds `dir`, or null. */
export function repoRoot(dir) {
  const r = spawnSync("git", ["rev-parse", "--show-toplevel"], { cwd: dir, encoding: "utf8" });
  return r.status === 0 ? resolve(r.stdout.trim()) : null;
}

const within = (parent, child) => {
  const rel = relative(parent, child);
  return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
};
const same = (p) => (process.platform === "win32" ? p.toLowerCase() : p);

/** Real path of `p`, resolved through its nearest existing ancestor (the destination may not exist yet). */
function realish(p) {
  let head = resolve(p);
  const tail = [];
  while (!existsSync(head)) {
    const up = dirname(head);
    if (up === head) break;
    tail.unshift(basename(head));
    head = up;
  }
  return join(existsSync(head) ? realpathSync.native(head) : head, ...tail);
}

/** True when `out` lies inside one of `roots`, as written or after link resolution. */
export function insideAny(out, roots) {
  const written = same(resolve(out));
  const real = same(realish(out));
  return roots.some((r) => {
    const rw = same(resolve(r));
    const rr = same(realish(r));
    return within(rw, written) || within(rr, real) || within(rw, real) || within(rr, written);
  });
}

/** Number and total size of the files under `dir` (links are not followed). */
export function countFiles(dir) {
  let files = 0;
  let bytes = 0;
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile()) {
        files++;
        bytes += statSync(p).size;
      }
    }
  };
  walk(dir);
  return { files, bytes };
}

const stamp = (d) => {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
};

/** Writes the zip of `parent/<name>` (entries prefixed "<name>/") to `archive`. */
function writeZip(parent, name, archive) {
  const [cmd, args, cwd] =
    process.platform === "win32"
      ? [join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe"), ["-a", "-c", "-f", archive, "-C", parent, name], undefined]
      : ["zip", ["-qr", archive, name], parent];
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "ignore", "pipe"] });
  if (r.error) throw new Error(`${basename(cmd)} could not be started: ${r.error.message}`);
  if (r.status !== 0 || !existsSync(archive)) throw new Error(`${basename(cmd)} exited ${r.status}`);
}

/** Number of file entries in the zip (directory entries left out). */
export function listCount(archive) {
  const [cmd, args] =
    process.platform === "win32"
      ? [join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe"), ["-tf", archive]]
      : ["unzip", ["-Z1", archive]];
  const r = spawnSync(cmd, args, { encoding: "utf8", maxBuffer: 256 * 1024 ** 2 });
  if (r.error || r.status !== 0) throw new Error(`the archive could not be listed (${basename(cmd)} exited ${r.status})`);
  return r.stdout.split(/\r?\n/).filter((l) => l !== "" && !l.endsWith("/")).length;
}

/**
 * Runs the backup. `freeBytes` and `list` replace the free-space reading and the listing (tests only).
 * Returns { archive, files, bytes }; throws on any failure after removing the partial archive.
 * @param {{ out: string, projects?: string, root?: string, now?: Date, env?: NodeJS.ProcessEnv,
 *           freeBytes?: (dir: string) => number, list?: (archive: string) => number }} o
 */
export function backup(o) {
  if (!o.out) throw new Error("--out <folder> is required");
  const here = dirname(fileURLToPath(import.meta.url));
  const scriptRepo = repoRoot(here) ?? resolve(here, "..", "..");
  const root = o.root ?? repoRoot(process.cwd()) ?? scriptRepo;
  const roots = [...new Set([root, scriptRepo, repoRoot(process.cwd())].filter(Boolean))];
  if (insideAny(o.out, roots)) throw new Error("the destination lies inside the repository; name a folder outside it");
  const source = resolve(o.projects ?? transcriptFolder(root, o.env));
  if (!existsSync(source) || !statSync(source).isDirectory()) throw new Error("the transcript folder does not exist");
  const { files, bytes } = countFiles(source);
  if (files === 0) throw new Error("the transcript folder holds no file");

  const out = resolve(o.out);
  mkdirSync(out, { recursive: true });
  const free = o.freeBytes ? o.freeBytes(out) : (() => { const s = statfsSync(out); return s.bavail * s.bsize; })();
  if (free < bytes + MARGIN_BYTES) {
    throw new Error(`not enough free space at the destination: ${free} bytes free, ${bytes + MARGIN_BYTES} needed (source + 2 GiB)`);
  }
  const archive = join(out, `claude-transcripts-${basename(source)}-${stamp(o.now ?? new Date())}.zip`);
  if (existsSync(archive)) throw new Error("an archive of the same name exists; nothing is overwritten");

  try {
    // "/" separator: bsdtar would store a "\" literally in the entry names.
    writeZip(dirname(dirname(source)), `${basename(dirname(source))}/${basename(source)}`, archive);
    const listed = (o.list ?? listCount)(archive);
    if (listed !== files) throw new Error(`the archive lists ${listed} files, the source holds ${files}`);
    return { archive, files, bytes: statSync(archive).size };
  } catch (e) {
    rmSync(archive, { force: true });
    throw e;
  }
}

function main(argv) {
  const arg = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : undefined);
  try {
    const r = backup({ out: arg("--out"), projects: arg("--projects") });
    console.log(`archive: ${r.archive}`);
    console.log(`files: ${r.files}`);
    console.log(`size: ${r.bytes} bytes`);
    return 0;
  } catch (e) {
    console.error(`backup-transcripts: ${e.message}`);
    return 1;
  }
}

// By file name, not import.meta.url: the test build bundles this module into the test file.
if (process.argv[1] && basename(process.argv[1]) === "backup-transcripts.mjs") process.exitCode = main(process.argv.slice(2));
