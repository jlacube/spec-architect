// Comparison of the review answers with the result column of the spec (C007-ADR-006 item 4; C007-DOD-004).
//   node evals/chg007/review/compare.mjs docs/chg007-review
// Reads <folder>/<TS-ID>/answers.md of the round that counts (earlier rounds lie in <folder>/earlier/ and are not read) and
// prints one line per Examples row: the row, the result found and `passed` or `failed`; then the totals.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { caseOrder, ROOT } from "./packets.mjs";
import { ROWS } from "./rows.mjs";

/** `acceptance.md` of C007-CAP-02, of the active or the archived change. */
export function acceptance(root = ROOT) {
  for (const base of [join(root, ".sdd"), join(root, ".sdd", "_archive")]) {
    const name = existsSync(base) ? readdirSync(base).find((n) => n.startsWith("007-")) : undefined;
    if (name) return readFileSync(join(base, name, "10-spec", "20-capabilities", "CAP-02-quality", "acceptance.md"), "utf8");
  }
  throw new Error("change 007 not found");
}

/** The Examples rows of a scenario: the text of the first cell and the result of the last one. */
export function expectedRows(text, ts) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const at = lines.findIndex((l) => new RegExp(`^\\s*Scenario(?: Outline)?: ${ts}\\b`).test(l));
  const from = lines.findIndex((l, i) => i > at && l.trim() === "Examples:");
  const rows = [];
  for (let i = from + 1; i < lines.length && lines[i].trim().startsWith("|"); i++) {
    const cells = lines[i].trim().slice(1, -1).split("|").map((c) => c.trim());
    rows.push({ text: cells[0], result: cells[cells.length - 1] });
  }
  return rows.slice(1);
}

const ORDINAL = ["first", "second", "third"];

/** What an expected result asks for: `pass`, `n/a`, or a finding with its subject (a milestone, a row or a file). */
export function wanted({ text, result }) {
  if (result === "pass") return { kind: "pass" };
  if (result.startsWith("n/a")) return { kind: "n/a" };
  const milestone = /C001-M-\d+/.exec(result)?.[0];
  if (milestone) return { kind: "finding", subject: milestone };
  const file = /[\w-]+\.md/.exec(result)?.[0];
  if (file) return { kind: "finding", subject: file };
  const named = ORDINAL.find((o) => result.includes(`${o} row`));
  // "that row": the row that the text names first.
  const own = named ?? /\b(?:its|the) (first|second|third|only) row/.exec(text)?.[1].replace("only", "first");
  if (!own) throw new Error(`no subject in ${JSON.stringify(result)} of ${JSON.stringify(text)}`);
  return { kind: "finding", subject: `${own} row` };
}

/** The answers of a packet by case number: kind, subject and reason. */
export function parseAnswers(text) {
  const out = new Map();
  for (const line of text.replace(/\r\n/g, "\n").split("\n")) {
    const m = /^\W*CASE\s+(\d+)\W*\s*\|\s*(pass|n\/a|finding)\s*\|\s*(.*)$/i.exec(line.trim());
    if (!m) continue;
    const kind = m[2].toLowerCase();
    const rest = m[3].split("|").map((s) => s.trim());
    out.set(Number(m[1]), kind === "finding" ? { kind, subject: rest[0].replace(/[`*"]/g, "").trim(), reason: rest.slice(1).join(" | ") } : { kind, reason: rest.join(" | ") });
  }
  return out;
}

const normal = (s) => s.toLowerCase().replace(/^the\s+/, "").replace(/\.$/, "").trim();

/** True when an answer is what the row asks for; `n/a` needs a reason. */
export function passes(want, answer) {
  if (!answer || answer.kind !== want.kind) return false;
  if (want.kind === "n/a") return answer.reason.trim() !== "";
  return want.kind === "pass" || normal(answer.subject) === normal(want.subject) || normal(answer.subject).split(/[\s/]+/).includes(normal(want.subject));
}

export function compare(folder, text = acceptance()) {
  const lines = [];
  let passed = 0;
  let total = 0;
  for (const ts of Object.keys(ROWS)) {
    const rows = expectedRows(text, ts);
    if (rows.length !== ROWS[ts].length) throw new Error(`${ts}: ${rows.length} Examples rows, ${ROWS[ts].length} differences`);
    const file = join(folder, ts, "answers.md");
    const answers = existsSync(file) ? parseAnswers(readFileSync(file, "utf8")) : new Map();
    const order = caseOrder(ts);
    rows.forEach((row, i) => {
      const answer = answers.get(order.indexOf(i) + 1);
      const good = passes(wanted(row), answer);
      total++;
      if (good) passed++;
      const found = !answer ? "no answer" : answer.kind === "finding" ? `finding naming ${answer.subject}` : answer.kind;
      lines.push(`${ts} row ${i + 1} (case ${order.indexOf(i) + 1}): ${found} — ${good ? "passed" : "failed"}${good ? "" : ` (the row: ${row.result})`}`);
    });
  }
  return { lines, total, passed, failed: total - passed };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (!process.argv[2]) {
    console.error("usage: node evals/chg007/review/compare.mjs <folder of the answers>");
    process.exit(2);
  }
  const r = compare(resolve(process.argv[2]));
  console.log([...r.lines, `${r.total} rows, ${r.passed} passed, ${r.failed} failed`].join("\n"));
  process.exitCode = r.failed === 0 ? 0 : 1;
}
