// Benchmark of C021-NFR-001 (C021-TC-058; test plan §6): `sdd estimate` and `sdd gate show` of 20-plan while its window is suspended by a
// correction, with the CLI of the working tree, against the CLI 0.2.0 on the same window while it is active. Started by itself
// (`node bench/suspended-window.mjs`): it compares with one fixed older version, so it is no part of `bench/run.mjs`.
//
// 1. The 0.2.0 CLI: `plugins/architect/` as it stands at the tag v0.2.0, written into a new temporary folder; its `--version` must print
//    0.2.0. 2. Two workspaces with the same transcripts, which reach back to before the opening of the 20-plan window (sessions at
//    07:31, 09:01 and 11:31 in both): in "suspended" a Revise of 10-spec of kind revision suspends that window; "active" has no Revise.
//    The Revise itself is the only difference: its entry in usage.jsonl and the phase states in change.md. 3. Before timing, each CLI
//    must print a `Measured` line in its workspace, for both commands; otherwise the run ends with an error. 4. Per command one warm-up
//    run of each CLI, then 10 timed runs of each, the two CLIs in turn (this change, 0.2.0, this change, …); pass when the median of
//    this change is at or under the p95 of 0.2.0. 5. A diagnostic series after the counted ones, not part of the verdict: `estimate`
//    with both CLIs on the active workspace, 10 runs each in turn. 6. One result file under bench/results/; the temporary folders are
//    removed. Exit code 0 only when both commands pass.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { p95, record, ROOT, SDD, timeCli } from "./lib.mjs";

const RUNS = 10;
const TAG = "v0.2.0";
const temps = [];
const temp = (prefix) => {
  const dir = realpathSync.native(mkdtempSync(join(tmpdir(), prefix)));
  temps.push(dir);
  return dir;
};

/** Runs a CLI and returns its result; throws on an exit code other than 0. */
function run(cli, args, cwd, env = {}) {
  const r = spawnSync(process.execPath, [cli, ...args], { cwd, encoding: "utf8", env: { ...process.env, SDD_DEBUG: undefined, ...env } });
  if (r.status !== 0) throw new Error(`sdd ${args.join(" ")} exited ${r.status}: ${r.stdout}${r.stderr}`);
  return r;
}

/** `plugins/architect/` of the tag in a new temporary folder; the path of its sdd.mjs. */
function oldCli() {
  const dir = temp("sdd-bench-v020-");
  const archive = join(dir, "plugin.tar");
  const a = spawnSync("git", ["archive", "--format=tar", `--output=${archive}`, TAG, "plugins/architect"], { cwd: ROOT, encoding: "utf8" });
  if (a.status !== 0) throw new Error(`git archive ${TAG}: ${a.stderr}`);
  const x = spawnSync("tar", ["-xf", "plugin.tar"], { cwd: dir, encoding: "utf8" });
  if (x.status !== 0) throw new Error(`tar: ${x.stderr}`);
  rmSync(archive);
  const cli = join(dir, "plugins", "architect", "scripts", "sdd.mjs");
  const v = run(cli, ["--version"], dir).stdout.trim();
  if (!/\b0\.2\.0\b/.test(v)) throw new Error(`the CLI of ${TAG} prints ${v}, not 0.2.0`);
  return { cli, version: v };
}

const CONSTITUTION = [
  "---", "id: CONSTITUTION", "artifact: constitution", "status: approved", "---", "# Constitution", "",
  "## Version control", "", "| Setting | Value |", "|---|---|", "| Commit `.sdd/` at each gate approval | no |", "",
  "## Usage", "", "| Setting | Value |", "|---|---|", "| Read session usage | yes |", "",
  "## Language & conventions", "", "English.", "",
].join("\n");

const day = (h, m = 0) => new Date(2026, 11, 1, h, m).getTime();
const iso = (t) => new Date(t).toISOString();
/** Local time with offset, as the usage record has it. */
const local = (t) => {
  const d = new Date(t);
  const off = -d.getTimezoneOffset();
  const p = (n) => String(Math.abs(n)).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${off >= 0 ? "+" : "-"}${p(Math.floor(Math.abs(off) / 60))}:${p(Math.abs(off) % 60)}`;
};
const entry = (phase, event, t, opens = null) => ({ schema: 1, change: "CHG-001", phase, event, time: local(t), kind: null, opens, baseline: false, host: "claude-code", window_opened: null, totals: null, by_role: null, unassigned: null, unreadable: { files: 0, lines: 0 } });

/** A main session: a prompt naming change 001, then one request every 10 minutes. */
function sessionLines(id, prompt, first, count, tokens) {
  const lines = [{ type: "user", timestamp: iso(prompt.time), sessionId: id, message: { role: "user", content: prompt.text } }];
  for (let k = 0; k < count; k++) {
    lines.push({ type: "assistant", timestamp: iso(first + k * 600_000), sessionId: id, message: { id: `msg_${id}_${k}`, role: "assistant", content: [{ type: "text", text: "ok" }], usage: { input_tokens: tokens, cache_creation_input_tokens: 0, cache_read_input_tokens: 700_000, output_tokens: 6_000 } } });
  }
  return lines.map((l) => JSON.stringify(l)).join("\n") + "\n";
}

/**
 * A workspace made by the CLI of the working tree (`init`, `change new`), its change 001 with 10-spec approved at 09:00 and 20-plan in
 * review, usage reading on, and the same transcripts in both: sessions at 07:31 (the 10-spec window), 09:01 and 11:31 (the 20-plan window,
 * up to 12:01). `suspended` alone: a Revise of 10-spec, kind revision, at 11:30 — its usage entry and the phase states it leaves.
 */
function workspace(name, suspended) {
  const root = temp(`sdd-bench-${name}-`);
  const config = temp(`sdd-bench-config-${name}-`);
  run(SDD, ["init"], root);
  run(SDD, ["change", "new", "Bench change", "--profile", "full"], root);
  // `init` writes no constitution: a minimal approved one with session usage reading on, as the tests of CHG-004 write it.
  mkdirSync(join(root, ".sdd", "_constitution"), { recursive: true });
  writeFileSync(join(root, ".sdd", "_constitution", "constitution.md"), CONSTITUTION);
  const changeMd = join(root, ".sdd", "001-bench-change", "change.md");
  let text = readFileSync(changeMd, "utf8")
    .replace(/^ {2}00-ideation: \{ status: [\w-]+/m, "  00-ideation: { status: approved")
    .replace(/^ {2}10-spec: \{ status: [\w-]+/m, `  10-spec: { status: ${suspended ? "in-revision" : "approved"}`)
    .replace(/^ {2}20-plan: \{ status: [\w-]+/m, "  20-plan: { status: in-review")
    .replace(/^phase: .*$/m, `phase: ${suspended ? "10-spec" : "20-plan"}`);
  writeFileSync(changeMd, text);
  const entries = [entry("00-ideation", "approval", day(7, 30)), entry("10-spec", "approval", day(9)), ...(suspended ? [entry("10-spec", "revise", day(11, 30), "revision")] : [])];
  writeFileSync(join(root, ".sdd", "usage.jsonl"), entries.map((e) => JSON.stringify(e) + "\n").join(""));
  // The transcript folder of the workspace, as the CLI names it in WARN-CLI-002 while it does not exist.
  const probe = spawnSync(process.execPath, [SDD, "usage", "001"], { cwd: root, encoding: "utf8", env: { ...process.env, CLAUDE_CONFIG_DIR: config } });
  const folder = /no session transcripts at (.+?); usage not measured/.exec(probe.stdout + probe.stderr)?.[1];
  if (!folder) throw new Error(`no transcript folder named: ${probe.stdout}${probe.stderr}`);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "s0.jsonl"), sessionLines("s0", { time: day(7, 31), text: "/architect:specify 001" }, day(7, 41), 8, 90_000));
  writeFileSync(join(folder, "s1.jsonl"), sessionLines("s1", { time: day(9, 1), text: "/architect:plan 001" }, day(9, 11), 13, 85_000));
  writeFileSync(join(folder, "s2.jsonl"), sessionLines("s2", { time: day(11, 31), text: "/architect:revise 001" }, day(11, 41), 3, 100_000));
  return { root, env: { CLAUDE_CONFIG_DIR: config } };
}

const COMMANDS = { estimate: ["estimate", "001", "20-plan"], "gate show": ["gate", "show", "001", "20-plan"] };
const median = (values) => {
  const s = [...values].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

/**
 * Times one command with two CLIs in turn: one warm-up run of each (when `warm`), then RUNS timed runs of each, a, b, a, b, …
 * Each side is [cli, workspace]; returns the two series in ms, rounded.
 */
function alternate(args, [cliA, wsA], [cliB, wsB], warm = true) {
  if (warm) {
    timeCli(args, wsA.root, wsA.env, cliA);
    timeCli(args, wsB.root, wsB.env, cliB);
  }
  const a = [], b = [];
  for (let k = 0; k < RUNS; k++) {
    a.push(Math.round(timeCli(args, wsA.root, wsA.env, cliA)));
    b.push(Math.round(timeCli(args, wsB.root, wsB.env, cliB)));
  }
  return [a, b];
}

let failed = true;
try {
  const old = oldCli();
  // The version number moves to 0.2.1 only at the release commit: name the working tree by its commit as well.
  const head = spawnSync("git", ["rev-parse", "--short", "HEAD"], { cwd: ROOT, encoding: "utf8" }).stdout.trim();
  const current = `${run(SDD, ["--version"], ROOT).stdout.trim()} (working tree at ${head})`;
  const suspended = workspace("suspended", true);
  const active = workspace("active", false);
  // Before timing: each CLI prints a Measured line in its workspace, for both commands.
  for (const [name, args] of Object.entries(COMMANDS)) {
    for (const [label, cli, ws] of [["this change", SDD, suspended], [TAG, old.cli, active]]) {
      const out = run(cli, args, ws.root, ws.env).stdout;
      if (!out.split("\n").some((l) => l.startsWith("Measured (open window since "))) throw new Error(`${label}: sdd ${name} prints no Measured line:\n${out}`);
    }
  }
  const results = {};
  for (const [name, args] of Object.entries(COMMANDS)) {
    const [now, before] = alternate(args, [SDD, suspended], [old.cli, active]);
    const m = median(now);
    results[name] = {
      current: { version: current, window: "suspended", times_ms: now, median_ms: m },
      v020: { version: old.version, window: "active", times_ms: before, median_ms: median(before), p95_ms: p95(before) },
      pass: m <= p95(before),
    };
  }
  const pass = Object.values(results).every((r) => r.pass);
  // Diagnostic, not part of the verdict: both CLIs on the active workspace.
  const [dNow, dBefore] = alternate(COMMANDS.estimate, [SDD, active], [old.cli, active], false);
  const diagnostic = {
    note: "for information only, not part of the verdict: estimate, both CLIs on the active workspace, after the counted series, no warm-up of its own",
    current: { version: current, window: "active", times_ms: dNow, median_ms: median(dNow), p95_ms: p95(dNow) },
    v020: { version: old.version, window: "active", times_ms: dBefore, median_ms: median(dBefore), p95_ms: p95(dBefore) },
  };
  record("suspended-window", { nfr: "C021-NFR-001", runs: RUNS, warm_up: 1, order: "alternate: this change, 0.2.0, this change, …", threshold: "median of this change <= p95 of 0.2.0, per command", commands: results, pass, diagnostic });
  for (const [name, r] of Object.entries(results)) console.log(`  ${name}: median ${r.current.median_ms} ms (suspended, ${r.current.version}) / p95 ${r.v020.p95_ms} ms, median ${r.v020.median_ms} ms (active, ${r.v020.version}) → ${r.pass ? "pass" : "FAIL"}`);
  console.log(`  diagnostic, estimate on the active workspace: this change median ${diagnostic.current.median_ms} ms, p95 ${diagnostic.current.p95_ms} ms / 0.2.0 median ${diagnostic.v020.median_ms} ms, p95 ${diagnostic.v020.p95_ms} ms`);
  failed = !pass;
} catch (e) {
  console.error(`suspended-window: ${e instanceof Error ? e.message : String(e)}`);
} finally {
  for (const dir of temps) rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
process.exitCode = failed ? 1 : 0;
