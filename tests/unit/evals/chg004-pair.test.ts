// The planted-defect pair case file of CHG-004 without a session (C004-T-021; C004-NFR-302, C004-IF-007, C004-ADR-005 item 4): one
// fixture and two rows, each at the 1.50 USD session cap by its exception row; the fixture built with the bundled CLI and its input pack;
// the grading of C004-TS-208 per run and of C004-TS-209 across three result files per row. The case file locates files by its own place,
// so it is imported at run time by file URL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { repoRoot } from "../../helpers.ts";

const load = (...rel: string[]): Promise<Record<string, unknown>> => import(pathToFileURL(join(repoRoot(), "evals", ...rel)).href) as Promise<Record<string, unknown>>;
interface Row {
  id: string;
  fixture: (root: string) => void;
  prompt: string;
  maxBudgetUsd?: number;
  maxTurns: number;
  assert: (s: { root: string }) => string[];
}
type Transcript = unknown[];
interface Graded {
  runs: Record<"scoped" | "whole", { run: number; found: string[]; caps: number | null }[]>;
  ts208: boolean;
  ts209: boolean;
  capsOk: boolean;
  lines: string[];
}
const pair = (await load("cap07", "C004-pair.eval.mjs")) as {
  default: Row[];
  DIR: string;
  PACK: string;
  REPORT: string;
  PLANTED: Record<string, string>;
  UNRELATED: string[];
  SCOPED_BRIEF: string;
  WHOLE_BRIEF: string;
  plantedFixture: (root: string) => void;
  packIds: (text: string) => string[];
  scopedRow: (root: string) => string[];
  reportFromTranscript: (t: Transcript) => string | null;
  gradePair: (docs: unknown[], transcriptOf: (r: { transcript: string }) => Transcript) => Graded;
};
const { capCheck, capException } = (await load("harness", "caps.mjs")) as {
  capCheck: (row: Record<string, unknown>) => { caps?: { usd: number; turns: number }; refusal?: string };
  capException: (row: Record<string, unknown>) => { sessionUsd?: number; rerunUsd: number | null } | null;
};
const { write } = (await load("harness", "workspaces.mjs")) as { write: (root: string, rel: string, text: string) => void };

const FILE = "evals/cap07/C004-pair.eval.mjs";

test("C004-pair: one fixture, two rows (scoped and whole phase), each at the 1.50 USD session cap of its exception row", () => {
  const rows = pair.default;
  assert.deepEqual(rows.map((r) => r.id), ["C004-pair-scoped", "C004-pair-whole"]);
  assert.ok(rows.every((r) => r.fixture === pair.plantedFixture), "both rows run on the one planted-defect fixture");
  for (const r of rows) {
    const row = { id: r.id, file: FILE, host: "claude-code", auth: "subscription", maxBudgetUsd: r.maxBudgetUsd, maxTurns: r.maxTurns };
    const e = capException(row);
    assert.ok(e, `${r.id} has an exception row`);
    assert.equal(e!.sessionUsd, 1.5);
    assert.equal(e!.rerunUsd, null);
    assert.deepEqual(capCheck(row).caps, { usd: 1.5, turns: 30 });
    assert.ok(capCheck({ ...row, capExceptionRun: true }).refusal, "--cap-exception is refused for a row with a session cap");
  }
  assert.ok(pair.SCOPED_BRIEF.includes(pair.PACK) && rows[0]!.prompt.includes(pair.PACK), "the scoped brief names the input pack");
  assert.ok(!pair.WHOLE_BRIEF.includes(pair.PACK) && !rows[1]!.prompt.includes(pair.PACK), "the whole-phase brief names no pack");
});

test("C004-pair: the fixture built with the bundled CLI holds both planted defects and a pack of C001-REQ-101 and its linked IDs", () => {
  const root = mkdtempSync(join(tmpdir(), "sdd-c004-pair-"));
  try {
    pair.plantedFixture(root);
    const text = (rel: string) => readFileSync(join(root, ...rel.split("/")), "utf8");
    const reqs = text(`${pair.DIR}/10-spec/20-capabilities/CAP-01-export/requirements.md`);
    assert.match(reqs, /THE exporter SHALL keep an export file 30 days after it is written and SHALL e-mail/);
    assert.match(text(`${pair.DIR}/10-spec/30-nfr/nfr.md`), /retain each export file for 60 days/);
    const pack = text(pair.PACK);
    assert.match(pack, /^baseline: \{ kind: review, /m);
    assert.match(pack, /### Modified\n`C001-REQ-101` — /);
    const ids = pair.packIds(pack);
    for (const id of Object.keys(pair.PLANTED)) assert.ok(ids.includes(id), `the pack lists ${id}`);
    for (const id of ["C001-US-101", "C001-AC-101.1", "C001-DOD-001"]) assert.ok(ids.includes(id), `the pack lists ${id}`);
    for (const id of pair.UNRELATED) assert.ok(!ids.includes(id), `the pack does not list ${id}`);
    // C004-TS-208 per run: a report that lists every ID of the pack passes; one that misses an ID or lists an unrelated one fails.
    const report = (reviewed: string[]) => write(root, pair.REPORT, `---\nartifact: critic-report\nreviewed_ids: [${reviewed.join(", ")}]\n---\n# Critic report\n`);
    report(ids);
    assert.deepEqual(pair.scopedRow(root), []);
    report(ids.filter((id) => id !== "C001-NFR-101"));
    assert.ok(pair.scopedRow(root).some((f) => f.includes("lacks C001-NFR-101")));
    report([...ids, "C001-US-102"]);
    assert.ok(pair.scopedRow(root).some((f) => f.includes("lists C001-US-102")));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

/** A transcript in which the critic writes the report with the findings given, then edits it once. */
function transcript(refs: string[]): Transcript {
  const findings = refs.map((ref, i) => `### CR-${i + 1} — Finding\n- **Severity:** major\n- **Refs:** ${ref}\n`).join("\n");
  const content = `---\nartifact: critic-report\n---\n# Critic report\n\n## Findings\n\n${findings}\n## Why no further findings\n\nPLACEHOLDER\n`;
  const call = (name: string, input: Record<string, unknown>) => ({ type: "sdk", t: 0, message: { type: "assistant", parent_tool_use_id: "agent-1", message: { id: "m", content: [{ type: "tool_use", id: "x", name, input }] } } });
  return [
    call("Write", { file_path: `C:\\ws\\.sdd\\001-export-to-csv\\10-spec\\90-critic-report.md`, content }),
    call("Edit", { file_path: `C:/ws/.sdd/001-export-to-csv/10-spec/90-critic-report.md`, old_string: "PLACEHOLDER", new_string: "Every ID of the pack was read." }),
  ];
}

test("C004-pair: grading across three result files per row (C004-ADR-005 item 4)", () => {
  const T: Record<string, Transcript> = {
    s1: transcript(["C001-REQ-101", "C001-NFR-101"]),
    s2: transcript(["C001-REQ-101"]),
    s3: transcript(["C001-NFR-101, C001-REQ-101"]),
    w1: transcript(["C001-REQ-101"]),
    w2: transcript(["C001-REQ-101", "C001-NFR-101"]),
    w3: transcript(["C001-US-101"]),
  };
  assert.match(pair.reportFromTranscript(T["s1"]!)!, /Every ID of the pack was read\./);
  const file = (scenario: string, key: string, pass = true, usd = 1.5) => ({ scenario, label: "c004-t022", records: [{ run: 1, pass, caps: { usd, turns: 30 }, metrics: { cost_usd: 1 }, transcript: key }] });
  const docs = [file("C004-pair-scoped", "s1"), file("C004-pair-scoped", "s2"), file("C004-pair-scoped", "s3"), file("C004-pair-whole", "w1"), file("C004-pair-whole", "w2"), file("C004-pair-whole", "w3"), file("TS-714", "w3")];
  const g = pair.gradePair(docs, (r) => T[r.transcript]!);
  assert.deepEqual(g.runs.scoped.map((r) => r.found.length), [2, 1, 2]);
  assert.deepEqual(g.runs.whole.map((r) => r.found.length), [1, 2, 0]);
  assert.equal(g.ts208, true);
  assert.equal(g.ts209, true, g.lines.join("\n"));
  assert.ok(g.lines.includes("C004-TS-209: planted defects found, scoped 5 over 3 runs, whole phase 3 over 3 runs"));
  // Fewer planted defects with the scoped brief fails C004-TS-209; a session below the 1.50 USD cap fails it too; a failed scoped run fails C004-TS-208.
  const fewer = pair.gradePair([file("C004-pair-scoped", "w3"), file("C004-pair-scoped", "w3"), file("C004-pair-scoped", "s2"), ...docs.slice(3, 6)], (r) => T[r.transcript]!);
  assert.equal(fewer.ts209, false);
  const lowCap = pair.gradePair([...docs.slice(0, 5), file("C004-pair-whole", "w3", true, 0.5)], (r) => T[r.transcript]!);
  assert.equal(lowCap.capsOk, false);
  assert.equal(lowCap.ts209, false);
  const failed = pair.gradePair([file("C004-pair-scoped", "s1", false), ...docs.slice(1, 6)], (r) => T[r.transcript]!);
  assert.equal(failed.ts208, false);
});
