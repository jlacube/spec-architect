// Grades a saved plan of a planner run of CHG-007 again, without a session (C007-ADR-002 item 7):
//   node evals/chg007/regrade.mjs <evals/results/C007-run-<X>-<time>-plan.json>
// Prints one line per scenario of the run, then the demo table of the plan with the characters of the plan file, then for
// F the data of C007-DOD-008. A plan that fails is printed in the same way. Exit code 1 when a scenario fails. The result
// replaces no recorded one; it is material for P-01's answer.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { checks } from "./run-case.mjs";

/** The printed lines of a saved plan, and whether every scenario passes. */
export function regrade(doc) {
  const input = { run: doc.run, files: doc.files, findings: doc.findings, spec: doc.spec, ...(doc.before ? { before: doc.before } : {}) };
  const results = Object.entries(checks.checkRun(input));
  const table = checks.demoTableLines(input);
  const lines = results.flatMap(([ts, texts]) => [`${ts}  ${texts.length === 0 ? "pass" : "FAIL"}`, ...texts.map((t) => `  ${t}`)]);
  lines.push("", table.length === 0 ? "The plan holds no demo table." : "Demo table:", ...table);
  if (doc.run === "F") {
    const m = checks.measure(input);
    lines.push("", `Entries of the Ordered task list: ${m.entries}`, `First entry-point demo: ${m.milestone ?? "none"}`, `Its carrier task: ${m.carrier ?? "none"}`, `Entries before it: ${m.before}`, `Percentage: ${m.percentage} % (${m.result})`, `Row of the first milestone: ${m.firstRow ?? "none"}`);
  }
  return { lines, pass: results.every(([, texts]) => texts.length === 0) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const file = process.argv[2];
  if (!file) {
    console.error("usage: node evals/chg007/regrade.mjs <saved plan>");
    process.exit(2);
  }
  const { lines, pass } = regrade(JSON.parse(readFileSync(file, "utf8")));
  console.log(lines.join("\n"));
  process.exitCode = pass ? 0 : 1;
}
