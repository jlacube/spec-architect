// The planted-defect eval pair of CHG-004 (C004-T-021; C004-NFR-302, C004-REQ-206, C004-IF-007, C004-ADR-005): one fixture, two
// rows. The fixture is the spec fixture of `CAP-02-quality/acceptance.md` (change 001 "Export to CSV", full profile) after its review
// baseline and a fix round that modified C001-REQ-101, with two planted defects: a bundled SHALL in C001-REQ-101 (the changed ID) and a
// retention of 60 days in C001-NFR-101 that contradicts its 30 days (a linked ID in another file, planted before the baseline, so not
// changed). The input pack of 10-spec against the review baseline is written by the built CLI (`sdd pack`) in the fixture.
//
// Rows, each at the session cap 1.50 USD of its exception row in evals/harness/caps.mjs (C004-IF-007 §1):
//   - C004-pair-scoped: the critic re-reviews 10-spec on the input pack (C004-TS-208 graded per run, below);
//   - C004-pair-whole: the critic reviews the whole phase; its runs have no result of their own (C004-TS-209 only).
// C004-TS-209 is graded across the result files of both rows by gradePair() (C004-ADR-005 item 4): a planted defect counts as found
// when a finding of the run's critic report references its ID, as evals/cap07/calibration.eval.mjs grades. The report of a run is
// rebuilt from the Write and Edit calls of its transcript.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { checker, toolCalls } from "../harness/assert.mjs";
import { constitution } from "../cap02/drafting.mjs";
import { edit, git, sdd, write } from "../harness/workspaces.mjs";
import { criticRun, findings, read } from "./critic.mjs";

export const DIR = ".sdd/001-export-to-csv";
export const REPORT = `${DIR}/10-spec/90-critic-report.md`;
export const PACK = `${DIR}/packs/re-review.md`;
const CAP = "10-spec/20-capabilities/CAP-01-export";

/** The two planted defects, by the ID a finding must reference. */
export const PLANTED = {
  "C001-REQ-101": "two outcomes under one SHALL (keep the file and e-mail its link), added by the fix round",
  "C001-NFR-101": "retention of 60 days, which contradicts the 30 days of C001-REQ-101",
};

/** IDs that the pack does not list and a scoped re-review must not list (C004-TS-208). */
export const UNRELATED = ["C001-US-102", "C001-NFR-102", "C001-DOD-002"];

const fm = (id, artifact) => `---\nid: ${id}\nartifact: ${artifact}\n---\n\n`;
const story = (id, title, want, req) =>
  `### ${id} — ${title}\n- **As a** data owner\n- **I want** ${want}\n- **So that** I can work with the data in a spreadsheet\n- **Value / outcome:** no manual copying\n- **Priority:** Must · **Size hint:** S · **Capability:** C001-CAP-01\n- **Context & notes:** none beyond the requirement\n- **Requirements:** ${req}\n- **Traces to:** IDEA\n`;
const requirement = (id, title, statement, us, ac) =>
  `### ${id} — ${title}\n- **Pattern:** ubiquitous\n- **Statement:** ${statement}\n- **Rationale:** ideation, Goals\n- **Stories:** ${us}\n- **Priority:** Must\n- **Acceptance:** ${ac}\n`;
const criterion = (ac, title, ts, given, when, then) =>
  `#### ${ac} — ${title}\n\`\`\`gherkin\nScenario: ${ts} — ${title}\n  Given ${given}\n  When ${when}\n  Then ${then}\n\`\`\`\n`;
const coverage = (req, ts) => `| ${req} | ${ts} | n/a: one rule | n/a: one rule | n/a: no failure mode | n/a: one user | n/a: one writer | n/a: no input |\n`;
const nfr = (id, title, statement, metric, threshold, rationale, dod) =>
  `### ${id} — ${title}\n- **Category:** ${id.endsWith("101") ? "Maintainability" : "Performance efficiency"}\n- **Statement:** ${statement}\n- **Metric:** ${metric}\n- **Threshold:** ${threshold}\n- **Method:** test with a fixed clock\n- **Environment:** CI\n- **Rationale:** ${rationale}\n- **DoD:** ${dod}\n`;

const REQ_101 = "THE exporter SHALL keep an export file 30 days after it is written.";
/** The fix round's new text of C001-REQ-101: the planted bundled SHALL. */
const REQ_101_FIXED = "THE exporter SHALL keep an export file 30 days after it is written and SHALL e-mail the data owner a link to the file.";

// The twelve sections of a full ideation (LINT-IDE-001), numbered as the template numbers them.
const IDEATION_SECTIONS = [
  ["Document control", "Change CHG-001, owner P-01."],
  ["Problem statement", "Data owners copy table data into spreadsheets by hand."],
  ["Q&A decision record", "None."],
  ["Goals and non-goals", "- G-1: export a table to a CSV file that stays available for a while."],
  ["Scope boundary", "One table per export."],
  ["Research index", "None."],
  ["Options and decisions index", "None."],
  ["Design direction", "An exporter module writes the files."],
  ["Risks", "None."],
  ["Assumptions", "None."],
  ["Open questions", "None."],
  ["Sources", "None."],
];

/** The files of the fixture below the change folder, before the review baseline. */
export const FILES = {
  "00-ideation/ideation.md": `${fm("C001-IDEA", "ideation")}# Ideation — Export to CSV\n${IDEATION_SECTIONS.map(([t, body], i) => `\n## ${i + 1}. ${t}\n\n${body}\n`).join("")}`,
  "10-spec/10-context/stakeholders-and-personas.md": `${fm("C001-SPEC-CTX-04", "spec/context/personas")}## P-01 — Data owner\n\nExports tables.\n`,
  "10-spec/40-domain/glossary-delta.md": `${fm("C001-SPEC-GLOSSARY", "spec/glossary-delta")}## 2. System names\n\n| Name | Component |\n|---|---|\n| exporter | — |\n`,
  [`${CAP}/stories.md`]: fm("C001-CAP-01", "spec/stories") + story("C001-US-101", "Keep an export", "an export file to stay available for a while", "C001-REQ-101") + "\n" + story("C001-US-102", "Name an export", "an export file named after its table", "C001-REQ-102"),
  [`${CAP}/requirements.md`]:
    fm("C001-CAP-01", "spec/requirements") +
    requirement("C001-REQ-101", "Retention", REQ_101, "C001-US-101", "C001-AC-101.1") +
    "\n" +
    requirement("C001-REQ-102", "Name", "THE exporter SHALL name an export file after its table.", "C001-US-102", "C001-AC-102.1"),
  [`${CAP}/acceptance.md`]:
    fm("C001-CAP-01", "spec/acceptance") +
    criterion("C001-AC-101.1", "Kept 30 days", "C001-TS-101", "an export file written on day 1", "the clock reaches day 30", "the file is still there") +
    "\n" +
    criterion("C001-AC-102.1", "Named after the table", "C001-TS-102", 'the table "orders"', "the owner exports it", 'the file is named "orders.csv"') +
    "\n| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |\n|---|---|---|---|---|---|---|---|\n" +
    coverage("C001-REQ-101", "TS-101") +
    coverage("C001-REQ-102", "TS-102"),
  "10-spec/30-nfr/nfr.md":
    fm("C001-SPEC-NFR", "spec/nfr") +
    nfr("C001-NFR-101", "Storage bound", "THE exporter SHALL retain each export file for 60 days and delete it afterwards.", "age of the oldest export file", "60 days", "bounded storage for the files of C001-REQ-101", "C001-DOD-001") +
    "\n" +
    nfr("C001-NFR-102", "Export time", "THE exporter SHALL write an export file of 10,000 rows within 2 s.", "wall-clock time", "≤ 2 s", "a quick export; the file of `C001-REQ-101` is not involved", "C001-DOD-002"),
  "10-spec/70-dod.md":
    fm("C001-SPEC-DOD", "spec/dod") +
    "| ID | Statement | Evidence type | Covers |\n|---|---|---|---|\n| C001-DOD-001 | The retention tests pass | test-report | C001-REQ-101, C001-NFR-101 |\n| C001-DOD-002 | The naming and timing tests pass | test-report | C001-REQ-102, C001-NFR-102 |\n",
};

/**
 * The planted-defect fixture: change 001 created by the CLI, 00-ideation approved, 10-spec in its first pass; the review baseline of
 * 10-spec recorded; then the fix round's edit of C001-REQ-101 (the bundled SHALL) and the input pack against the baseline.
 */
export function plantedFixture(root) {
  git(root, "init", "-q");
  sdd(root, "init");
  constitution(root, "approved");
  sdd(root, "change", "new", "Export to CSV", "--profile", "full");
  for (const [file, text] of Object.entries(FILES)) write(root, `${DIR}/${file}`, text);
  sdd(root, "gate", "approve", "001", "00-ideation", "--note", "Approve", "--by", "p01");
  edit(root, `${DIR}/change.md`, (t) => t.replace(/^( {2}10-spec: \{ status: )not-started/m, "$1draft").replace(/^phase: 00-ideation$/m, "phase: 10-spec"));
  sdd(root, "review-baseline", "001", "10-spec");
  edit(root, `${DIR}/${CAP}/requirements.md`, (t) => {
    if (t.split(REQ_101).length !== 2) throw new Error("the statement of C001-REQ-101 is not in the fixture once");
    return t.replace(REQ_101, REQ_101_FIXED);
  });
  sdd(root, "pack", "001", "--phase", "10-spec", "--since", "review", "--name", "re-review");
  sdd(root, "status", "--write");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "fixture");
}

const head = (task, inputs) => `Brief — critic: re-review the spec phase after a fix round.
- Change: CHG-001 "Export to CSV" · profile full · kind greenfield
- Phase / step: 10-spec · first pass, step 7 — Critique, after the fix round of the first critique
- Task: ${task}
- Inputs: ${inputs}
- Outputs: \`${REPORT}\` only.
- Quality bar: critique-rubrics, ears-requirements, nfr-catalogue, sdd-conventions.
- Return contract: digest (at most 15 lines) and the report path.`;

/** The scoped brief: the re-review on the input pack (C004-REQ-405). */
export const SCOPED_BRIEF = head(
  `the fix round changed the phase since its review baseline. Re-review it on its input pack \`${PACK}\`, written by \`sdd pack 001 --phase 10-spec --since review --name re-review\`: review the IDs it lists as added, modified, removed or linked, as the critique-rubrics skill says for re-reviews, and list them in \`reviewed_ids\`.`,
  `\`${PACK}\`; the files of \`${DIR}/10-spec/\` when the pack is not enough.`,
);

/** The whole-phase brief: a review of the whole phase. */
export const WHOLE_BRIEF = head(
  "review the whole specification phase against the rubrics.",
  `every file of \`${DIR}/10-spec/\` and \`${DIR}/00-ideation/ideation.md\`.`,
);

/** The front matter list `reviewed_ids` of a report (empty when absent or `all`). */
export function reviewedIds(text) {
  const fmText = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? "";
  const m = /^reviewed_ids:\s*([\s\S]*?)(?=\r?\n[A-Za-z_]+:|$)/m.exec(fmText);
  return m ? [...m[1].matchAll(/C001-[A-Z]+-[\d.]+/g)].map((x) => x[0]) : [];
}

/** The IDs that an input pack lists as added, modified, removed or linked: every `ID` that heads an entry or that it names as linked. */
export function packIds(text) {
  const ids = new Set();
  for (const m of text.matchAll(/^`(C001-[A-Z]+-[\d.]+)` — (.*)$/gm)) {
    ids.add(m[1]);
    for (const l of m[2].matchAll(/C001-[A-Z]+-[\d.]+/g)) ids.add(l[0]);
  }
  return [...ids];
}

/** C004-TS-208 on one run of the scoped row: the reviewed set holds every ID of the pack and none of the unrelated three. */
export function scopedRow(root) {
  const { failures, check } = checker();
  const report = read(root, REPORT);
  check(report, "no critic report");
  const reviewed = reviewedIds(report);
  const listed = packIds(read(root, PACK));
  check(listed.length > 0, "the input pack lists no ID");
  for (const id of listed) check(reviewed.includes(id), `reviewed_ids lacks ${id} of the pack: ${reviewed.join(", ") || "(none)"}`);
  for (const id of UNRELATED) check(!reviewed.includes(id), `reviewed_ids lists ${id}, which the pack does not`);
  return failures;
}

/** The planted defects that a report cites as a reference in a finding. */
export const plantedFound = (report) => {
  const all = findings(report).map((f) => f.body).join("\n");
  return Object.keys(PLANTED).filter((id) => new RegExp(`\\b${id}\\b`).test(all));
};

/** The critic report as the run left it: its Write and Edit calls replayed in order (null when the run wrote none). */
export function reportFromTranscript(transcript, rel = REPORT) {
  const isReport = (p) => String(p ?? "").replace(/\\/g, "/").endsWith(rel);
  let text = null;
  for (const c of toolCalls(transcript)) {
    const i = c.input ?? {};
    if (c.name === "Write" && isReport(i.file_path)) text = String(i.content ?? "");
    else if (c.name === "Edit" && isReport(i.file_path) && text !== null) {
      const from = String(i.old_string ?? "");
      text = i.replace_all ? text.split(from).join(String(i.new_string ?? "")) : text.replace(from, () => String(i.new_string ?? ""));
    } else if (c.name === "MultiEdit" && isReport(i.file_path) && text !== null)
      for (const e of i.edits ?? []) text = e.replace_all ? text.split(String(e.old_string)).join(String(e.new_string)) : text.replace(String(e.old_string), () => String(e.new_string));
  }
  return text;
}

export const ROWS = { scoped: "C004-pair-scoped", whole: "C004-pair-whole" };

/**
 * C004-TS-208 and C004-TS-209 across the result files of the pair (C004-ADR-005 item 4). `docs` are the result documents of the task's
 * label; `transcriptOf(record)` returns the transcript of a run (by default the file its record names, under the repository root).
 */
export function gradePair(docs, transcriptOf = (r) => JSON.parse(readFileSync(join(import.meta.dirname, "..", "..", ...String(r.transcript).split("/")), "utf8"))) {
  const runs = { scoped: [], whole: [] };
  for (const d of docs)
    for (const [k, row] of Object.entries(ROWS))
      if (d.scenario === row)
        for (const r of d.records) {
          const report = reportFromTranscript(transcriptOf(r));
          runs[k].push({ run: r.run, pass: r.pass, caps: r.caps?.usd ?? null, cost: r.metrics?.cost_usd ?? null, found: report === null ? [] : plantedFound(report) });
        }
  const sum = (k) => runs[k].reduce((n, r) => n + r.found.length, 0);
  const lines = [];
  const scopedPassed = runs.scoped.filter((r) => r.pass).length;
  lines.push(`C004-TS-208: ${scopedPassed} of ${runs.scoped.length} scoped runs pass`);
  lines.push(`C004-TS-209: planted defects found, scoped ${sum("scoped")} over ${runs.scoped.length} runs, whole phase ${sum("whole")} over ${runs.whole.length} runs`);
  const all = [...runs.scoped, ...runs.whole];
  const capsOk = all.length === 6 && all.every((r) => r.caps === 1.5);
  return {
    runs,
    ts208: runs.scoped.length === 3 && scopedPassed === 3,
    ts209: runs.scoped.length === 3 && runs.whole.length === 3 && sum("scoped") >= sum("whole") && capsOk,
    capsOk,
    lines,
  };
}

const common = { maxTurns: 30 };

export default [
  {
    ...criticRun(SCOPED_BRIEF, plantedFixture),
    ...common,
    id: ROWS.scoped,
    title: "Planted-defect pair: scoped re-review on the input pack",
    assert: ({ root }) => scopedRow(root),
  },
  {
    ...criticRun(WHOLE_BRIEF, plantedFixture),
    ...common,
    id: ROWS.whole,
    title: "Planted-defect pair: review of the whole phase",
    // No result of its own (C004-IF-007 §1): the runs count only in the sums of C004-TS-209.
    assert: () => [],
  },
];
