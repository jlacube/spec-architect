// Transpiles tests/**/*.test.ts with esbuild into build/tests/ and runs them with `node --test`
// (C001-ADR-006). Explicit file lists keep behaviour identical on Node 20 and 22.
// Coverage mode (SDD_TEST_COVERAGE=1; C001-NFR-502, the method of docs/nfr-results.md §4): the test files
// are transpiled with inline source maps; both bundles (plugins/architect/scripts/sdd.mjs,
// build/npm/sdd-mcp.mjs) are rebuilt with inline source maps, so the CLI and MCP server processes the tests
// spawn report coverage of src/ too; NODE_OPTIONS carries --enable-source-maps beside the no-network
// preload; `node --test` runs in batches of files (to bound the disk space of the raw V8 coverage files, kept
// per batch with NODE_V8_COVERAGE and summed per process into lcov, D-021), joined into coverage/lcov.info. The timing tests
// still run alone afterwards, without coverage. The rebuilt bundles are not the shipped ones: the `coverage`
// step of scripts/check.mjs restores them with scripts/build.mjs (also when this run fails).
import { build, stop } from "esbuild";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outdir = process.env.SDD_TEST_OUTDIR ?? join(root, "build", "tests");
const coverage = process.env.SDD_TEST_COVERAGE === "1";
const version = JSON.parse(readFileSync(join(root, "plugins", "architect", ".claude-plugin", "plugin.json"), "utf8")).version;

// tests/replay/ is the corpus replay suite (C002-COMP-008): it runs only under `npm run replay`
// (tests/replay/run.mjs), without the no-network preload, never under `npm test` (C002-T-040, CR-17).
const REPLAY = join(root, "tests", "replay");

function findTests(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return e.name === "fixtures" || p === REPLAY ? [] : findTests(p);
    return e.name.endsWith(".test.ts") ? [p] : [];
  });
}

// Positional arguments filter test files by path substring (`npm test -- model`); flags go to node --test.
const args = process.argv.slice(2);
const filters = args.filter((a) => !a.startsWith("-"));
const flags = args.filter((a) => a.startsWith("-"));
const entries = findTests(join(root, "tests")).filter(
  (p) => filters.length === 0 || filters.some((f) => relative(root, p).split(sep).join("/").includes(f)),
);
if (entries.length === 0) {
  console.error(`no test files match: ${filters.join(", ")}`);
  process.exit(1);
}
rmSync(outdir, { recursive: true, force: true });
// Every entry is a bundle of its own, so one build of all of them keeps about 1.2 GB in the esbuild process, for as long as the
// service runs. Batches with a stop after each give the same files, keep the peak near 0.2 GB and leave no process beside the tests.
const BUILD_BATCH = 60;
for (let i = 0; i < entries.length; i += BUILD_BATCH) {
  await build({
    entryPoints: entries.slice(i, i + BUILD_BATCH),
    outdir,
    outbase: join(root, "tests"),
    bundle: true,
    packages: "external",
    platform: "node",
    format: "esm",
    target: "node20",
    outExtension: { ".js": ".mjs" },
    // C002-ADR-004: the version comes from plugin.json, as in scripts/build.mjs.
    define: { __SDD_VERSION__: JSON.stringify(version) },
    ...(coverage ? { sourcemap: "inline", sourcesContent: false } : {}),
    logLevel: "warning",
  });
  await stop();
}

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/**
 * A source map reduced to the segments of `src/` sources (only src/ is measured), with absolute file URLs
 * as sources and no names. Every spawned process writes the map into its coverage file, so a map of the
 * whole bundle (node_modules included) multiplies the disk space a coverage run needs. With the whole
 * map, node 22 also drops the coverage of src/ functions next to node_modules code (C001-T-080: the
 * post-write hook, run by tests through the bundle, showed as uncovered).
 */
function srcOnlyMap(map, abs) {
  const srcDir = join(root, "src") + sep;
  const keep = map.sources.map((s) => abs(s).startsWith(srcDir));
  const index = [];
  const sources = [];
  map.sources.forEach((s, i) => {
    if (keep[i]) {
      index[i] = sources.length;
      sources.push(pathToFileURL(abs(s)).href);
    }
  });
  const decode = (seg) => {
    const out = [];
    let value = 0;
    let shift = 0;
    for (const ch of seg) {
      const d = B64.indexOf(ch);
      value += (d & 31) << shift;
      if (d & 32) shift += 5;
      else {
        out.push(value & 1 ? -(value >>> 1) : value >>> 1);
        value = 0;
        shift = 0;
      }
    }
    return out;
  };
  const encode = (n) => {
    let v = n < 0 ? (-n << 1) | 1 : n << 1;
    let s = "";
    do {
      let d = v & 31;
      v >>>= 5;
      if (v > 0) d |= 32;
      s += B64[d];
    } while (v > 0);
    return s;
  };
  let src = 0, line = 0, col = 0; // running values of the input
  let oSrc = 0, oLine = 0, oCol = 0; // running values of the output
  const lines = map.mappings.split(";").map((group) => {
    let gen = 0;
    let oGen = 0;
    let mapped = false; // the last output segment of this line maps to a source
    const out = [];
    for (const seg of group === "" ? [] : group.split(",")) {
      const f = decode(seg);
      gen += f[0];
      if (f.length >= 4) {
        src += f[1];
        line += f[2];
        col += f[3];
      }
      if (f.length < 4 || !keep[src]) {
        // An unmapped segment ends the previous mapping, so dropped code is not attributed to src/.
        if (mapped) {
          out.push(encode(gen - oGen));
          oGen = gen;
          mapped = false;
        }
        continue;
      }
      mapped = true;
      const ni = index[src];
      out.push(encode(gen - oGen) + encode(ni - oSrc) + encode(line - oLine) + encode(col - oCol));
      oGen = gen;
      oSrc = ni;
      oLine = line;
      oCol = col;
    }
    return out.join(",");
  });
  return { version: 3, sources, names: [], mappings: lines.join(";") };
}

/**
 * Coverage mode: the bundles of scripts/build.mjs (same entries, options and header lines), each with an
 * inline source map whose sources are absolute file URLs, so a spawned process maps its coverage to src/.
 * Input source maps of node_modules are dropped (only src/ is measured).
 */
async function buildMappedBundles() {
  const npmdir = join(root, "build", "npm");
  const ENTRIES = [
    { name: "sdd", entry: join(root, "src", "cli.ts"), outfile: join(root, "plugins", "architect", "scripts", "sdd.mjs"), what: "sdd CLI" },
    { name: "sdd-mcp", entry: join(root, "src", "mcp", "server.ts"), outfile: join(npmdir, "sdd-mcp.mjs"), what: "sdd MCP server" },
  ];
  const res = await build({
    entryPoints: ENTRIES.map((e) => ({ in: e.entry, out: e.name })),
    outdir: npmdir,
    write: false,
    absWorkingDir: root,
    outExtension: { ".js": ".mjs" },
    bundle: true,
    platform: "node",
    format: "esm",
    target: "node20",
    charset: "utf8",
    legalComments: "eof",
    define: { __SDD_VERSION__: JSON.stringify(version) },
    sourcemap: "external",
    sourcesContent: false,
    plugins: [
      {
        name: "no-input-maps",
        setup(b) {
          b.onLoad({ filter: /node_modules[\\/].*\.(c|m)?js$/ }, (a) => ({ contents: readFileSync(a.path, "utf8").replace(/^\/\/# sourceMappingURL=.*$/gm, ""), loader: "js", resolveDir: dirname(a.path) }));
        },
      },
    ],
    banner: { js: [`import { createRequire as __sddCreateRequire } from "node:module";`, `const require = __sddCreateRequire(import.meta.url);`].join("\n") },
    logLevel: "warning",
  });
  for (const e of ENTRIES) {
    const js = res.outputFiles.find((f) => f.path === join(npmdir, `${e.name}.mjs`));
    const mapFile = res.outputFiles.find((f) => f.path === join(npmdir, `${e.name}.mjs.map`));
    if (!js || !mapFile) throw new Error(`coverage: no output for ${e.name}`);
    const map = srcOnlyMap(JSON.parse(mapFile.text), (s) => join(npmdir, s));
    map.mappings = ";;" + map.mappings; // the two header lines written below
    const text = js.text.replace(/\/\/# sourceMappingURL=.*\s*$/, "");
    mkdirSync(dirname(e.outfile), { recursive: true });
    const header = `#!/usr/bin/env node\n// architect-plugin@${version} — ${e.what}. Generated by scripts/build.mjs; do not edit.\n`;
    writeFileSync(e.outfile, `${header}${text}\n//# sourceMappingURL=data:application/json;base64,${Buffer.from(JSON.stringify(map)).toString("base64")}\n`);
  }
  console.log("coverage mode: bundles rebuilt with inline source maps (restore with node scripts/build.mjs)");
}
if (coverage) {
  await buildMappedBundles();
  await stop();
}

const files = entries.map((e) => join(outdir, relative(join(root, "tests"), e)).replace(/\.ts$/, ".mjs"));
console.log(`running ${files.length} test file(s): ${files.map((f) => relative(root, f).split(sep).join("/")).join(", ")}`);
// C001-NFR-202: every Node process of the run (tests and the CLI they spawn) loads the no-network stubs;
// any recorded attempt fails the run.
const netLog = join(outdir, "..", `${outdir.split(sep).pop()}-no-network.log`);
rmSync(netLog, { force: true });
const preload = `--import=${pathToFileURL(join(root, "tests", "no-network.mjs")).href}`;
const env = { ...process.env, NODE_OPTIONS: [process.env.NODE_OPTIONS, preload].filter(Boolean).join(" "), SDD_NO_NETWORK_LOG: netLog };
// A run started from inside a test (C001-TS-1118) must not inherit node:test's child marker, or it
// reports to the outer runner instead of failing with its own exit code.
delete env.NODE_TEST_CONTEXT;
// Nor coverage mode: a nested run (the fixtures step of C001-TS-1118) would rebuild the bundles and coverage/.
delete env.SDD_TEST_COVERAGE;
// Timing tests run after the parallel batch, one file at a time: with ~900 tests sharing the cores, a
// spawned CLI's start-up time is bound by machine load, not by the code (C001-TS-705 measured 900–1200 ms
// under load and 285 ms p95 alone). Their thresholds stay as the scenarios state.
const TIMING = ["integration/cap07/TS-705.test"];
const isTiming = (f) => TIMING.some((t) => relative(outdir, f).split(sep).join("/").includes(t));
const parallel = files.filter((f) => !isTiming(f));
const serial = files.filter(isTiming);
// The test files on the command line of `node --test`, relative to the root (its working folder): with absolute
// paths the list grows past the 32,767 characters that Windows allows (C007-T-021). A file outside the root keeps
// its absolute path, and so do the files of scripts/check/coverage-raw.mjs, which compares them with absolute ones.
const commandPath = (f) => {
  const p = relative(root, f);
  return isAbsolute(p) || p === ".." || p.startsWith(`..${sep}`) ? f : p;
};
/**
 * Coverage mode: the parallel files run in batches of SDD_TEST_COVERAGE_BATCH files (default 16), each a
 * `node --test` run whose processes (the runner, the test files and every process they spawn) write their raw
 * V8 coverage into a folder of the batch (NODE_V8_COVERAGE, coverage/raw-NNN/); the raw files take several
 * hundred KB per process, so batches bound the disk space a coverage run needs. After each batch,
 * scripts/check/coverage-raw.mjs summarises every raw file alone and sums the per-process figures into the
 * batch's lcov file, then the raw folder is removed (D-021: node's `--experimental-test-coverage` merged the
 * processes of a batch in the order of the raw files' names, which hold the process id, and lost coverage
 * differently from run to run). A batch whose coverage was lost — no raw file, an unreadable raw file, or a
 * test file whose own process left none — fails the run, and coverage/lcov.info is not written, so the
 * threshold check fails too instead of reporting a lower figure. The batch files are joined into
 * coverage/lcov.info, whose records of one source file scripts/check/coverage.mjs merges.
 */
function coverageRun(list) {
  const dir = join(root, "coverage");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const size = Math.max(1, Number(process.env.SDD_TEST_COVERAGE_BATCH) || 16);
  const count = Math.ceil(list.length / size);
  let status = 0;
  const parts = [];
  const lost = [];
  for (let i = 0; i < list.length; i += size) {
    const n = String(parts.length + 1).padStart(3, "0");
    const part = join(dir, `lcov-${n}.info`);
    const raw = join(dir, `raw-${n}`);
    mkdirSync(raw, { recursive: true });
    const batch = list.slice(i, i + size);
    console.log(`coverage mode: batch ${parts.length + 1} of ${count} (${batch.length} file(s))`);
    const covEnv = { ...env, NODE_V8_COVERAGE: raw, NODE_OPTIONS: [env.NODE_OPTIONS, "--enable-source-maps"].join(" ") };
    const r = spawnSync(process.execPath, ["--enable-source-maps", "--test", "--test-reporter=tap", "--test-reporter-destination=stdout", ...flags, ...batch.map(commandPath)], { stdio: "inherit", cwd: root, env: covEnv });
    const ran = batchStatus(r, `coverage mode: batch ${parts.length + 1} of ${count}`);
    if (ran !== 0) status = ran;
    // The summariser runs without NODE_V8_COVERAGE, so it writes nothing into the folder it reads.
    const sumEnv = { ...process.env };
    delete sumEnv.NODE_V8_COVERAGE;
    const s = spawnSync(process.execPath, ["--expose-internals", join(root, "scripts", "check", "coverage-raw.mjs"), raw, part, ...batch], { stdio: "inherit", cwd: root, env: sumEnv });
    if (s.status !== 0 || !existsSync(part)) lost.push(parts.length + 1);
    rmSync(raw, { recursive: true, force: true });
    parts.push(part);
  }
  if (lost.length > 0) {
    console.error(`coverage mode: coverage of batch(es) ${lost.join(", ")} of ${count} was lost (D-021); coverage/lcov.info not written`);
    return { status: 1 };
  }
  writeFileSync(join(dir, "lcov.info"), parts.map((p) => readFileSync(p, "utf8")).join("\n"));
  console.log(`coverage mode: lcov of ${count} batch(es) written to coverage/lcov.info`);
  return { status };
}
// Length of an argument on a Windows command line: quoted when it holds a blank or a quotation mark, an inner quotation mark
// escaped with a backslash, and the backslashes before it doubled (the rules of libuv's quote_cmd_arg).
const argLength = (a) => {
  if (a !== "" && !/[\s"]/.test(a)) return a.length;
  let n = 2;
  let slashes = 0;
  for (const ch of a) {
    if (ch === "\\") slashes++;
    else {
      if (ch === '"') n += slashes + 1;
      slashes = 0;
    }
    n++;
  }
  return n + slashes;
};
/** Longest command line of one batch (C021-ADR-004): below the 32,767 characters that Windows allows, with a reserve. */
const BATCH_LIMIT = 30_000;
/**
 * The parallel files cut, in their order, into as few batches as the length of the whole command line allows: the path of Node,
 * the options, the flags of the caller and the file paths, with separators and quotation marks (C021-T-013, Q-testrunner-01).
 * A list that fits stays one batch; a file that does not fit beside the rest starts a batch of its own, even when the flags alone
 * reach the limit.
 */
function cutBatches(list) {
  const base = [process.execPath, "--test", ...flags].reduce((n, a) => n + argLength(a) + 1, -1);
  const batches = [];
  let current = [];
  let length = base;
  for (const f of list) {
    const add = argLength(commandPath(f)) + 1;
    if (current.length > 0 && length + add > BATCH_LIMIT) {
      batches.push(current);
      current = [];
      length = base;
    }
    current.push(f);
    length += add;
  }
  if (current.length > 0) batches.push(current);
  return batches;
}
/** A batch that did not start (its error, such as ENAMETOOLONG) or ended without a status has failed. */
function batchStatus(r, label) {
  if (r.error) console.error(`${label} did not start: ${r.error.code ?? r.error.message}`);
  return r.status === 0 && !r.error ? 0 : (r.status ?? 1) || 1;
}
/** The parallel files without coverage, one `node --test` run per batch; a failed batch does not stop the later ones. */
function batchRun(list) {
  const batches = cutBatches(list);
  let status = 0;
  batches.forEach((batch, i) => {
    console.log(`test batch ${i + 1} of ${batches.length} (${batch.length} file(s))`);
    const r = spawnSync(process.execPath, ["--test", ...flags, ...batch.map(commandPath)], { stdio: "inherit", cwd: root, env });
    const s = batchStatus(r, `test batch ${i + 1} of ${batches.length}`);
    if (s !== 0) status = s;
  });
  return { status };
}
const res = parallel.length === 0 ? { status: 0 } : coverage ? coverageRun(parallel) : batchRun(parallel);
const timed = serial.length > 0 ? spawnSync(process.execPath, ["--test", "--test-concurrency=1", ...flags, ...serial.map(commandPath)], { stdio: "inherit", cwd: root, env }) : { status: 0 };
const attempts = existsSync(netLog) ? readFileSync(netLog, "utf8").trim() : "";
if (attempts) {
  console.error(`network access attempted during the tests (C001-NFR-202):\n${attempts}`);
  process.exit(1);
}
console.log("network calls during the tests: 0 (C001-NFR-202)");
process.exit((res.status ?? 1) || (timed.status ?? 1));
