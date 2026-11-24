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
