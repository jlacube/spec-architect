// Starts one reviewer process for a review packet and stores its record (C007-ADR-006 items 3 and 7; Q-reviewmech-01): a
// headless Claude Code process without tools, MCP servers, plugins or settings, in a new empty folder outside the repository,
// with the bytes of the packet file as its whole standard input, on P-01's subscription. No session of the eval runner.
//   node evals/chg007/review/ask.mjs <packet.md> <folder of the record>
//   node evals/chg007/review/ask.mjs --probe                          (a one-line input; prints the start record, stores nothing)
// Answers are stored only when the start record lists no tool, no MCP server and no plugin but the accepted built-in ones, its key source is that of the
// subscription, the process ended without an error and every case has an answer. Nothing else of the stream is kept.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { checkKeySource, childEnv, claudeExecutable } from "../../harness/env.mjs";

const AGENT = join(import.meta.dirname, "..", "..", "..", "plugins", "architect", "agents", "sdd-critic.md");
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/** The model of the critic's agent file. */
export const criticModel = () => /^model: (\S+)$/m.exec(readFileSync(AGENT, "utf8"))[1];

/** Arguments of the process; none holds a path. */
export const reviewerArgs = (model) => ["--print", "--tools", "", "--strict-mcp-config", "--setting-sources", "", "--no-session-persistence", "--output-format", "stream-json", "--verbose", "--model", model];

/** The case numbers of a packet. */
export const casesOf = (text) => [...text.matchAll(/^# CASE (\d+)$/gm)].map((m) => Number(m[1]));

/** Runs the process on `bytes`; resolves with its stream lines, exit code, and the hash of the bytes that were written. */
export function runProcess(bytes, { executable = claudeExecutable(), prefix = [], args = reviewerArgs(criticModel()), env } = {}) {
  const cwd = mkdtempSync(join(tmpdir(), "sdd-review-cwd-"));
  const config = mkdtempSync(join(tmpdir(), "sdd-review-config-"));
  const hash = createHash("sha256");
  return new Promise((done, fail) => {
    const child = spawn(executable, [...prefix, ...args], { cwd, env: env ? env(config) : childEnv({ CLAUDE_CONFIG_DIR: config }, "subscription"), stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
    let out = "";
    let err = "";
    child.stdout.setEncoding("utf8").on("data", (d) => (out += d));
    child.stderr.setEncoding("utf8").on("data", (d) => (err += d));
    child.on("error", fail);
    child.on("close", (code) => done({ code, out, err, sha256: hash.copy().digest("hex") }));
    hash.update(bytes);
    child.stdin.on("error", () => {});
    child.stdin.end(bytes);
  }).finally(() => {
    for (const d of [cwd, config]) rmSync(d, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  });
}

/**
 * Plugins built into the Claude Code binary that its start record lists in every mode (2.1.330, also with --safe-mode); P-01 accepted
 * exactly these, by name, path and source (2026-11-25, docs/chg007-evidence.md). The process still has no tool and no MCP server.
 */
const ACCEPTED_PLUGINS = ["cc-plugin-agents-md", "cc-plugin-telemetry", "cc-plugin-privacy", "cc-plugin-plugin-authoring"].map((name) => ({ name, path: "builtin", source: `${name}@builtin` }));
const acceptedPlugin = (p) => p !== null && typeof p === "object" && Object.keys(p).length === 3 && ACCEPTED_PLUGINS.some((a) => a.name === p.name && a.path === p.path && a.source === p.source);

/** The start record and the result of a stream; why its answers do not count, when they do not. */
export function readStream({ code, out }, cases) {
  const events = out.split(/\r?\n/).flatMap((l) => {
    try {
      return [JSON.parse(l)];
    } catch {
      return [];
    }
  });
  const init = events.find((e) => e.type === "system" && e.subtype === "init");
  const result = events.findLast((e) => e.type === "result");
  const start = init ? { model: init.model ?? null, version: init.claude_code_version ?? null, tools: init.tools ?? null, mcp_servers: init.mcp_servers ?? null, plugins: init.plugins ?? null, api_key_source: init.apiKeySource ?? null } : null;
  const problems = [];
  if (!start) problems.push("no start record");
  else {
    for (const list of ["tools", "mcp_servers", "plugins"]) if (!Array.isArray(start[list]) || start[list].some((x) => list !== "plugins" || !acceptedPlugin(x))) problems.push(`the start record lists ${list}: ${JSON.stringify(start[list])}`);
    try {
      checkKeySource("subscription", start.api_key_source);
    } catch (e) {
      problems.push(e.message);
    }
  }
  if (code !== 0) problems.push(`the process ended with exit code ${code}`);
  const answers = typeof result?.result === "string" ? result.result : null;
  if (!result || result.is_error || answers === null) problems.push("the process gave no result");
  else {
    const given = new Set([...answers.matchAll(/CASE\s+(\d+)/gi)].map((m) => Number(m[1])));
    const missing = cases.filter((n) => !given.has(n));
    if (missing.length > 0) problems.push(`no answer for case ${missing.join(", ")}`);
  }
  return { start, answers, problems };
}

/** Asks the reviewer and stores the record, or the attempt with its reason. Returns the problems (none: answers stored). */
export async function ask(packetFile, folder, options = {}) {
  const bytes = readFileSync(packetFile);
  const args = options.args ?? reviewerArgs(criticModel());
  const run = await runProcess(bytes, { ...options, args });
  const { start, answers, problems } = readStream(run, casesOf(bytes.toString("utf8")));
  mkdirSync(folder, { recursive: true });
  const record = { date: new Date().toISOString(), command: ["claude", ...args], input_sha256: run.sha256, ...start };
  if (problems.length > 0) {
    writeFileSync(join(folder, `attempt-${record.date.replace(/[:.]/g, "-")}.json`), JSON.stringify({ ...record, problems }, null, 1) + "\n");
    return problems;
  }
  writeFileSync(join(folder, "input.md"), bytes);
  writeFileSync(join(folder, "answers.md"), answers.endsWith("\n") ? answers : `${answers}\n`);
  writeFileSync(join(folder, "record.json"), JSON.stringify(record, null, 1) + "\n");
  return [];
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [first, folder] = process.argv.slice(2);
  if (first === "--probe") {
    const run = await runProcess(Buffer.from("Answer with the one word ready.\n", "utf8"));
    const { start, answers, problems } = readStream(run, []);
    console.log(JSON.stringify({ input_sha256: run.sha256, ...start, answer: answers, problems }, null, 1));
    process.exitCode = problems.length > 0 ? 1 : 0;
  } else if (!first || !folder) {
    console.error("usage: node evals/chg007/review/ask.mjs <packet.md> <folder of the record> | --probe");
    process.exitCode = 2;
  } else {
    const problems = await ask(resolve(first), resolve(folder));
    console.log(problems.length === 0 ? `answers stored; input ${sha256(readFileSync(resolve(first)))}` : `no answers stored: ${problems.join("; ")}`);
    process.exitCode = problems.length > 0 ? 1 : 0;
  }
}
