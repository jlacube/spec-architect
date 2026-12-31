// C007-TC-138 (C007-T-021, C007-RISK-025, Q-testrunner-01): the test command of scripts/test.mjs stays below the Windows
// limit of a command line, because the runner passes the test files relative to the repository root.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, realpathSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import { repoRoot } from "../../helpers.ts";

/** Longest command line that Windows accepts, and longest path of a file without the long path prefix. */
const COMMAND_LIMIT = 32_767;
const PATH_LIMIT = 259;

const TEST_FILE = `import { test } from "node:test";\ntest("passes", () => {});\n`;
const SERIAL = join("integration", "cap07", "TS-705.test");

interface Copy {
  root: string;
  /** The transpiled files of the copy's run, absolute, and their number. */
  files: string[];
}

const put = (file: string, text: string): void => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};

/** Every file and folder below `dir`; links are listed and not followed. */
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() && !e.isSymbolicLink() ? [p, ...walk(p)] : [p];
  });
}

/** What the runner needs under a long path, with one test file per entry: enough to exceed the limit in absolute form. */
function makeCopy(root: string): Copy {
  const real = repoRoot();
  for (const f of [join("scripts", "test.mjs"), join("plugins", "architect", ".claude-plugin", "plugin.json"), join("tests", "no-network.mjs")]) {
    mkdirSync(dirname(join(root, f)), { recursive: true });
    cpSync(join(real, f), join(root, f));
  }
  mkdirSync(join(root, "node_modules"));
  for (const e of readdirSync(join(real, "node_modules"), { withFileTypes: true })) {
    if (!e.isDirectory() || e.name.startsWith(".")) continue;
    symlinkSync(join(real, "node_modules", e.name), join(root, "node_modules", e.name), process.platform === "win32" ? "junction" : "dir");
  }
  const outdir = join(root, "build", "tests");
  const out = (stem: string): string => join(outdir, `${stem}.mjs`);
  const stems = [SERIAL];
  for (let sum = 0, n = 1; sum <= COMMAND_LIMIT; n++) {
    const stem = join("unit", `t${String(n).padStart(3, "0")}.test`);
    stems.push(stem);
    sum += out(stem).length;
  }
  for (const stem of stems) put(join(root, "tests", `${stem}.ts`), TEST_FILE);
  return { root, files: stems.map(out) };
}

function run(copy: Copy, args: string[], more: Record<string, string> = {}): { status: number | null; out: string; passed: number } {
  const env: Record<string, string | undefined> = { ...process.env };
  for (const name of ["NODE_TEST_CONTEXT", "SDD_TEST_OUTDIR", "SDD_TEST_COVERAGE", "NODE_V8_COVERAGE"]) delete env[name];
  const r = spawnSync(process.execPath, [join(copy.root, "scripts", "test.mjs"), ...args], { cwd: copy.root, env: { ...env, ...more }, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const out = `${r.stdout}${r.stderr}`;
  const passed = [...out.matchAll(/^\S+ pass (\d+)$/gm)].reduce((n, m) => n + Number(m[1]), 0);
  return { status: r.status, out, passed };
}

const sum = (list: string[]): number => list.reduce((n, p) => n + p.length, 0);

test("C007-TC-138 — the runner starts a test list whose absolute paths exceed the Windows limit", { timeout: 600000 }, () => {
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-test-runner-")));
  const root = join(base, "r".repeat(Math.max(1, 190 - base.length - 1)));
  try {
    const copy = makeCopy(root);

    const batch = copy.files.filter((f) => !f.includes(SERIAL));
    const short = batch.map((f) => relative(copy.root, f));
    assert.ok(sum(batch) > COMMAND_LIMIT, `absolute: ${sum(batch)}`);
    assert.ok(sum(short) + short.length < COMMAND_LIMIT, `relative: ${sum(short)}`);
    if (process.platform === "win32") {
      const r = spawnSync(process.execPath, ["--test", ...batch], { cwd: copy.root });
      assert.equal((r.error as NodeJS.ErrnoException | undefined)?.code, "ENAMETOOLONG");
    }

    const all = run(copy, []);
    assert.equal(all.status, 0, all.out.slice(-4000));
    assert.equal(all.passed, copy.files.length, all.out.slice(-4000));

    const outside = join(base, "out");
    const few = run(copy, ["unit/t00", SERIAL.split(sep).join("/")], { SDD_TEST_OUTDIR: outside });
    assert.equal(few.status, 0, few.out.slice(-4000));
    assert.equal(few.passed, 10, few.out.slice(-4000));
    assert.ok(readdirSync(join(outside, "unit")).includes("t001.test.mjs"));

    if (process.platform === "win32") assert.deepEqual(walk(base).filter((p) => p.length > PATH_LIMIT), []);
  } finally {
    const modules = join(root, "node_modules");
    if (existsSync(modules)) for (const e of readdirSync(modules)) unlinkSync(join(modules, e));
    rmSync(base, { recursive: true, force: true });
  }
});

// C021-TC-077 and C021-TC-078 (C021-T-013, C021-ADR-004, test plan §3.2): the runner cuts the parallel files into batches by the length
// of the whole command line, at most 30,000 characters, and a failed batch fails the run without stopping the later ones.

/** Longest command line of one batch (C021-ADR-004). */
const BATCH_LIMIT = 30_000;
const FAILING_FILE = `import { test } from "node:test";\ntest("fails", () => { throw new Error("planted failure"); });\n`;

/** Length of an argument on a Windows command line, as `node --test` gets it: quoted when it holds a blank or a quotation mark. */
const argLength = (a: string): number => (a !== "" && !/[\s"]/.test(a) ? a.length : a.length + 2 + (a.match(/"/g)?.length ?? 0));
/** Length of a whole command line: its arguments with one separator between two. */
const lineLength = (args: string[]): number => args.reduce((n, a) => n + argLength(a), 0) + args.length - 1;

interface BatchCopy extends Copy {
  /** The parallel files as the command line names them, relative to the root, in the order of the run. */
  relative: string[];
}

/**
 * The runner-copy of the test plan (§2) with a root as short as the temporary folder allows: test files whose relative paths on the
 * command line have `pathLength` characters, until their lengths with one separator each reach `total`; the first one fails when
 * `failFirst` is set. The timing file comes too.
 */
function makeBatchCopy(root: string, pathLength: number, total: number, failFirst = false): BatchCopy {
  const real = repoRoot();
  for (const f of [join("scripts", "test.mjs"), join("plugins", "architect", ".claude-plugin", "plugin.json"), join("tests", "no-network.mjs")]) {
    mkdirSync(dirname(join(root, f)), { recursive: true });
    cpSync(join(real, f), join(root, f));
  }
  mkdirSync(join(root, "node_modules"));
  for (const e of readdirSync(join(real, "node_modules"), { withFileTypes: true })) {
    if (!e.isDirectory() || e.name.startsWith(".")) continue;
    symlinkSync(join(real, "node_modules", e.name), join(root, "node_modules", e.name), process.platform === "win32" ? "junction" : "dir");
  }
  const outdir = join(root, "build", "tests");
  const out = (stem: string): string => join(outdir, `${stem}.mjs`);
  const fixed = relative(root, out(join("unit", "t001-.test"))).length;
  const filler = "a".repeat(pathLength - fixed);
  const stems: string[] = [];
  for (let sum = 0, n = 1; sum < total; n++) {
    const stem = join("unit", `t${String(n).padStart(3, "0")}-${filler}.test`);
    stems.push(stem);
    sum += relative(root, out(stem)).length + 1;
  }
  stems.forEach((stem, i) => put(join(root, "tests", `${stem}.ts`), failFirst && i === 0 ? FAILING_FILE : TEST_FILE));
  put(join(root, "tests", `${SERIAL}.ts`), TEST_FILE);
  return { root, files: [SERIAL, ...stems].map(out), relative: stems.map((s) => relative(root, out(s))) };
}

/** The summaries of a run (one per `node --test` run) and the sum of a counter over them. */
const summaries = (out: string): number => [...out.matchAll(/^\S+ tests (\d+)$/gm)].length;
const counted = (out: string, name: string): number => [...out.matchAll(new RegExp(`^\\S+ ${name} (\\d+)$`, "gm"))].reduce((n, m) => n + Number(m[1]), 0);

/** Removes the links to node_modules first, so that removing the copy leaves the packages of the repository alone. */
function removeCopy(base: string, root: string): void {
  const modules = join(root, "node_modules");
  if (existsSync(modules)) for (const e of readdirSync(modules)) unlinkSync(join(modules, e));
  rmSync(base, { recursive: true, force: true });
}

test("C021-TC-077 — the runner cuts the parallel files into batches of at most 30,000 characters", { timeout: 900000 }, () => {
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-tr-")));
  try {
    const copy = makeBatchCopy(base, 171, 62_000);
    const total = sum(copy.relative) + copy.relative.length;
    assert.ok(total >= 61_000 && total <= 64_000, `relative paths with separators: ${total}`);
    // Three batches at 30,000 characters; two would do at the Windows limit, so the run shows the cut of C021-ADR-004.
    const head = lineLength([process.execPath, "--test"]) + 1;
    assert.ok(total + 2 * head > 2 * BATCH_LIMIT && total + 2 * (head + 171) < 2 * COMMAND_LIMIT, `head ${head}, total ${total}`);

    const all = run(copy, []);
    assert.equal(all.status, 0, all.out.slice(-4000));
    assert.equal(summaries(all.out), 4, all.out.slice(-4000));
    assert.equal(counted(all.out, "pass"), copy.files.length, all.out.slice(-4000));
    assert.equal([...all.out.matchAll(/^test batch (\d+) of 3 \((\d+) file\(s\)\)$/gm)].length, 3, all.out.slice(-4000));
  } finally {
    removeCopy(base, base);
  }
});

test("C021-TC-078 — a failed batch fails the run and does not stop the later ones", { timeout: 900000 }, () => {
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-tr-")));
  try {
    const copy = makeBatchCopy(base, 171, 45_000, true);
    const r = run(copy, []);
    assert.notEqual(r.status, 0, r.out.slice(-4000));
    assert.equal(summaries(r.out), 3, r.out.slice(-4000));
    assert.equal(counted(r.out, "fail"), 1, r.out.slice(-4000));
    assert.equal(counted(r.out, "pass"), copy.files.length - 1, r.out.slice(-4000));
  } finally {
    removeCopy(base, base);
  }
});

test("C021-TC-078 — a batch that does not start has failed, and the code of its error is printed (Windows)", { timeout: 600000, skip: process.platform !== "win32" }, () => {
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-tr-")));
  try {
    const copy = makeBatchCopy(base, 200, 1);
    const filter = "unit/t001-";
    const script = join(copy.root, "scripts", "test.mjs");
    const file = copy.relative[0] ?? "";
    // One flag, so long that the command line of the batch exceeds the Windows limit while that of the runner stays below it.
    const flagLength = COMMAND_LIMIT + 20 - lineLength([process.execPath, "--test", "", file]);
    const flag = `--test-name-pattern=${"x".repeat(flagLength - "--test-name-pattern=".length)}`;
    assert.ok(lineLength([process.execPath, "--test", flag, file]) > COMMAND_LIMIT);
    assert.ok(lineLength([process.execPath, script, filter, flag]) < COMMAND_LIMIT, `runner: ${lineLength([process.execPath, script, filter, flag])}`);

    const r = run(copy, [filter, flag]);
    assert.match(r.out, /^running 1 test file\(s\)/m, r.out.slice(-4000));
    assert.match(r.out, /ENAMETOOLONG/, r.out.slice(-4000));
    assert.equal(summaries(r.out), 0, r.out.slice(-4000));
    assert.notEqual(r.status, 0, r.out.slice(-4000));
  } finally {
    removeCopy(base, base);
  }
});
