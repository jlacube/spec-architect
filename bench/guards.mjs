// C001-NFR-103: path and bash guard decision time, p95 over 50 recorded hook inputs (spike S-04 shape),
// threshold 300 ms. A guard that is not implemented yet (the bash guard before C001-T-051) is left out
// of the run and named in the result. The CronCreate hook `guard-schedule` (C020-DOD-013) has its own runs and p95, below.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { p95, record, ROOT, SDD } from "./lib.mjs";

const at = (rel) => `${ROOT.split("\\").join("/")}/${rel}`;
const hook = (tool_name, agent_type, tool_input) => ({ session_id: "bench", cwd: ROOT, hook_event_name: "PreToolUse", agent_type, tool_name, tool_input });
const INPUTS = [
  ["guard-path", hook("Write", "architect:sdd-spec-writer", { file_path: at(".sdd/004-x/10-spec/scope.md"), content: "x" })],
  ["guard-path", hook("Write", "architect:sdd-spec-writer", { file_path: at("src/index.ts"), content: "x" })],
  ["guard-path", hook("Edit", "architect:sdd-architect", { file_path: at(".sdd/../README.md"), old_string: "a", new_string: "b" })],
  ["guard-bash", hook("Bash", "architect:sdd-cartographer", { command: "git log --oneline -5" })],
  ["guard-bash", hook("Bash", "architect:sdd-cartographer", { command: "rm -rf src" })],
  ["guard-bash", hook("Bash", "architect:sdd-planner", { command: "sdd lint 002 --json" })],
  // Serena commands (C002-REQ-517, C002-T-010): repository root and real-path work on a data folder.
  ["guard-bash", hook("Bash", "architect:sdd-conductor", { command: `sdd serena-config "${at("../serena-data")}"` })],
  ["guard-bash", hook("Bash", "architect:sdd-conductor", { command: `sdd serena-launch ${at(".sdd/serena")} -- start-mcp-server` })],
];

// The CronCreate hook (C020-DOD-013): the prompts of the Examples of C020-TS-118, timed apart from the 50 runs above so that their
// p95 keeps its meaning across changes; at least 100 runs, the p95 recorded beside the overall value.
const SCHEDULE_PROMPTS = [
  "[sdd-scheduled] Resume CHG-020 after the usage pause.",
  "[sdd-scheduled] x",
  "Resume CHG-020 after the usage pause",
  "",
  "[sdd-scheduled]",
  "[sdd-scheduled]Resume",
  "[SDD-SCHEDULED] Resume",
  "  [sdd-scheduled] Resume",
  "Resume CHG-020. [sdd-scheduled] ",
  "[Scheduled prompt #1] Approve",
  "a".repeat(250),
];
const SCHEDULE_INPUTS = SCHEDULE_PROMPTS.map((prompt) => ["guard-schedule", hook("CronCreate", "architect:sdd-conductor", { cron: "0 9 * * *", prompt, recurring: false })]);
const SCHEDULE_RUNS = 110;

const run = (cmd, input) => {
  const t0 = process.hrtime.bigint();
  const r = spawnSync(process.execPath, [SDD, cmd], { cwd: ROOT, input: JSON.stringify(input), encoding: "utf8" });
  return { ms: Number(process.hrtime.bigint() - t0) / 1e6, status: r.status, stderr: r.stderr };
};

export function benchGuards() {
  const missing = [...new Set(INPUTS.map(([cmd]) => cmd))].filter((cmd) => /not implemented yet/.test(run(cmd, {}).stderr));
  const inputs = INPUTS.filter(([cmd]) => !missing.includes(cmd));
  if (inputs.length === 0) return record("guards", { nfr: "C001-NFR-103", skipped: "guard commands arrive with C001-T-050/T-051" });
  run(...inputs[0]); // warm-up
  const times = Array.from({ length: 50 }, (_, i) => run(...inputs[i % inputs.length]).ms);
  const value = p95(times);
  run(...SCHEDULE_INPUTS[0]); // warm-up
  const scheduleTimes = Array.from({ length: SCHEDULE_RUNS }, (_, i) => run(...SCHEDULE_INPUTS[i % SCHEDULE_INPUTS.length]).ms);
  const schedule = p95(scheduleTimes);
  console.log(`guard-schedule: p95 ${schedule.toFixed(0)} ms over ${SCHEDULE_RUNS} runs`);
  return record("guards", {
    nfr: "C001-NFR-103",
    threshold_ms: 300,
    runs: 50,
    guards: [...new Set(inputs.map(([cmd]) => cmd))],
    not_measured: missing,
    times_ms: times.map(Math.round),
    p95_ms: value,
    guard_schedule: { runs: SCHEDULE_RUNS, inputs: SCHEDULE_INPUTS.length, times_ms: scheduleTimes.map(Math.round), p95_ms: schedule, pass: schedule <= 300 },
    pass: value <= 300 && schedule <= 300,
  });
}

if (fileURLToPath(import.meta.url) === process.argv[1]) benchGuards();
