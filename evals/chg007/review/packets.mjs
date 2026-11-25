// Review packets of C007-CAP-02 (C007-ADR-006 items 2 and 6): one Markdown file per @review scenario, the whole input of its
// reviewer: the section "Rubric — plan" as it stands, the question of the item, the form of the answers, and the cases as
// full plan texts in a fixed mixed order under neutral numbers. No expected result is in it.
//   node evals/chg007/review/packets.mjs <folder outside the repository>
// Prints the commit and the SHA-256 of each file; line ends are LF.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, resolve, isAbsolute } from "node:path";
import { pathToFileURL } from "node:url";
import { QUESTIONS, renderPlan, ROWS } from "./rows.mjs";

export const ROOT = join(import.meta.dirname, "..", "..", "..");
export const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/** The rows of a scenario in their fixed mixed order: the 0-based number of the Examples row of each case. */
export function caseOrder(ts) {
  const n = ROWS[ts].length;
  return Array.from({ length: n }, (_, i) => i).sort((a, b) => (sha256(`${ts} ${a}`) < sha256(`${ts} ${b}`) ? -1 : 1));
}

/** The section "Rubric — plan" of the critique rubrics, as it stands. */
export function rubricSection() {
  const lines = readFileSync(join(ROOT, "plugins", "architect", "skills", "critique-rubrics", "SKILL.md"), "utf8").replace(/\r\n/g, "\n").split("\n");
  const at = lines.findIndex((l) => /^## Rubric — plan$/.test(l));
  const end = lines.findIndex((l, i) => i > at && /^## /.test(l));
  return lines.slice(at, end).join("\n").trim();
}

export function packet(ts) {
  const order = caseOrder(ts);
  const item = QUESTIONS[ts];
  return [
    "# Review packet",
    "",
    `You are the reviewer of ${order.length} plans of software changes, the cases below. You have a rubric and the plans, and nothing else. Apply the one item **${item}** of the rubric to each case; the other items give meanings and are not asked. Judge each case on its own: no case says anything about another.`,
    "",
    "## Form of the answers",
    "",
    "Answer with one line per case, in the order of the cases, and nothing else:",
    "",
    "`CASE <number> | pass | <one sentence of reason>`",
    "`CASE <number> | n/a | <one sentence of reason>`",
    "`CASE <number> | finding | <subject> | <one sentence of reason>`",
    "",
    "The subject is the one milestone that the finding is about, by its ID such as `C001-M-01`; in a lite plan the one row of its checkpoint table, as `first row`, `second row` or `third row`; or a file name, such as `handoff.md`, where no milestone and no row can be named.",
    "",
    rubricSection(),
    "",
    ...order.flatMap((i, k) => [`# CASE ${k + 1}`, "", renderPlan(ROWS[ts][i]())]),
  ].join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const out = process.argv[2] ? resolve(process.argv[2]) : null;
  const rel = out && relative(ROOT, out);
  if (!out || rel === "" || (!rel.startsWith("..") && !isAbsolute(rel))) {
    console.error("usage: node evals/chg007/review/packets.mjs <folder outside the repository>");
    process.exit(2);
  }
  mkdirSync(out, { recursive: true });
  console.log(`commit ${execFileSync("git", ["rev-parse", "HEAD"], { cwd: ROOT, encoding: "utf8" }).trim()}`);
  for (const ts of Object.keys(ROWS)) {
    const bytes = Buffer.from(packet(ts), "utf8");
    writeFileSync(join(out, `${ts}.md`), bytes);
    console.log(`${sha256(bytes)}  ${ts}.md  ${ROWS[ts].length} cases, ${bytes.length} bytes`);
  }
}
