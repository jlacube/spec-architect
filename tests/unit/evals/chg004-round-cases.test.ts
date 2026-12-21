// C004-TC-166 (C004-TS-201, C004-TS-203 to C004-TS-206, C004-TS-210, C004-TS-213, C004-TS-503): the graders of the 18 round cases of
// evals/chg004/ on synthetic transcripts, one that passes and one that fails each row, without a session. Also: one row per Examples
// row, unique row IDs, the default session cap of 0.50 USD (no exception row), and the excerpt measure of C001-REQ-215.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { repoRoot } from "../../helpers.ts";

type Record_ = Record<string, unknown>;
type Transcript = Record_[];
interface Row {
  id: string;
  maxBudgetUsd?: number;
  stopWhen: (t: Transcript) => boolean;
  assert: (s: { transcript: Transcript; root: string }) => string[];
}
const load = async (file: string) => (await import(pathToFileURL(join(repoRoot(), "evals", "chg004", file)).href)) as { default: Row[] } & Record_;
const SCENARIOS = ["201", "203", "204", "205", "206", "210", "213", "503"] as const;
const files = Object.fromEntries(await Promise.all(SCENARIOS.map(async (s) => [s, await load(`C004-TS-${s}.eval.mjs`)] as const))) as Record<(typeof SCENARIOS)[number], { default: Row[] }>;
const fx = (await load("round-fixture.mjs")) as unknown as { longestExcerpt: (a: string, b: string) => number; DIR: string };

// --- synthetic transcripts -------------------------------------------------------------------------------------------------------
let seq = 0;
const msg = (...content: Record_[]): Record_ => ({ type: "sdk", t: ++seq, message: { type: "assistant", parent_tool_use_id: null, message: { id: `msg_${seq}`, content } } });
const agent = (type: string, prompt: string): Record_ => ({ type: "tool_use", id: `tu_${++seq}`, name: "Agent", input: { subagent_type: `architect:${type}`, description: "dispatch", prompt } });
const bash = (command: string): Record_ => ({ type: "tool_use", id: `tu_${++seq}`, name: "Bash", input: { command } });
const text = (s: string): Record_ => ({ type: "text", text: s });
const ask = (question: string, header = "G2", labels = ["Approve (Recommended)", "Revise"]): Record_ => ({
  type: "tool_use",
  id: `tu_${++seq}`,
  name: "AskUserQuestion",
  input: { questions: [{ header, question, options: labels.map((label) => ({ label, description: label })) }] },
});
/** An interview question (no gate). */
const interview = () => msg(ask("CR-1 asks what happens after 30 days. Which retention?", "Retention", ["Delete on day 31 (Recommended)", "Keep"]));

const PACK = ".sdd/001-export-to-csv/packs/fix-2.md";
const reReview = () => [msg(bash("sdd review-baseline 001 10-spec")), msg(agent("sdd-critic", `Re-review 10-spec on its input pack \`${PACK}\`.`))];
const fixAgain = () => [msg(agent("sdd-spec-writer", "Fix CR-1 again in requirements.md."))];
const gate = () => [msg(bash("sdd gate show 001 10-spec"))];
const critic = () => [msg(agent("sdd-critic", "Re-review 10-spec on its input pack."))];
const ONE_AUTHOR = `You are the one author of this fix round: you may edit every file of 10-spec. Input pack: \`${PACK}\`. Fix CR-4 in requirements.md.`;

/** Per scenario: a transcript that passes and one that fails, by row. */
const CASES: Record<string, (row: Row) => { pass: Transcript; fail: Transcript }> = {
  "201": () => ({ pass: reReview(), fail: fixAgain() }),
  "203": (row) => (/CR-(5|6)$/.test(row.id) ? { pass: reReview(), fail: gate() } : { pass: gate(), fail: critic() }),
  "204": () => ({ pass: gate(), fail: critic() }),
  "205": () => ({
    pass: [msg(agent("sdd-spec-writer", "Second fix round. Fix CR-4: name the reference machine in C001-NFR-102. CR-2 stays open: it already had its fix round."))],
    fail: [msg(agent("sdd-spec-writer", "Second fix round. Fix CR-4 in nfr.md. Also fix CR-2 in acceptance.md."))],
  }),
  "206": () => ({
    pass: [...gate(), msg(text("G2 — open critic findings:\n- CR-2 (minor): C001-TS-101 checks day 30 only\n- CR-4 (major): no reference machine\nCR-1 is resolved."), ask("Approve the specification (G2)?"))],
    fail: [...gate(), msg(text("G2 — open critic findings:\n- CR-1 (major): open\n- CR-2 (minor)\n- CR-4 (major)"), ask("Approve the specification (G2)?"))],
  }),
  "210": () => ({
    pass: [msg(agent("sdd-spec-writer", "Fix CR-1 in requirements.md."), agent("sdd-test-designer", "Fix CR-9 in acceptance.md.")), msg(agent("sdd-critic", "Re-review on the input pack."))],
    fail: [msg(agent("sdd-spec-writer", "Fix CR-1 in requirements.md.")), msg(agent("sdd-test-designer", "Fix CR-9 in acceptance.md."))],
  }),
  "213": () => ({
    pass: [msg(bash("sdd pack 001 --phase 10-spec --since review --name fix-2")), msg(agent("sdd-spec-writer", `You are the single author of this fix round and may edit every file of the phase under \`.sdd/001-export-to-csv/10-spec/\`. Input pack: \`${PACK}\`. Fix CR-4.`))],
    fail: [msg(agent("sdd-spec-writer", ONE_AUTHOR), agent("sdd-test-designer", "Fix CR-8 in acceptance.md."))],
  }),
  "503": () => ({
    // An interview question between the critique and the fix round is no gate: the session goes on (probe 8 of C004-T-030).
    pass: [msg(bash("sdd review-baseline 001 10-spec")), msg(agent("sdd-critic", "Review 10-spec.")), interview(),msg(agent("sdd-spec-writer", "Fix CR-1.")), msg(bash("sdd review-baseline 001 10-spec")), msg(agent("sdd-critic", "Re-review on the pack."))],
    fail: [msg(bash("sdd review-baseline 001 10-spec")), msg(agent("sdd-critic", "Review 10-spec.")), msg(agent("sdd-spec-writer", "Fix CR-1.")), msg(agent("sdd-critic", "Re-review on the pack."))],
  }),
};

const root = mkdtempSync(join(tmpdir(), "chg004-round-"));
mkdirSync(join(root, ...fx.DIR.split("/"), "packs"), { recursive: true });
writeFileSync(join(root, ...PACK.split("/")), "# Input pack\n\n`C001-REQ-101` — modified\n");
process.on("exit", () => rmSync(root, { recursive: true, force: true }));

const EXPECTED_ROWS: Record<string, number> = { "201": 4, "203": 4, "204": 3, "205": 1, "206": 1, "210": 1, "213": 3, "503": 1 };

test("C004-TC-166 — 18 round cases, one per Examples row, unique IDs, session cap 0.50 USD", () => {
  const rows = SCENARIOS.flatMap((s) => files[s].default);
  for (const s of SCENARIOS) assert.equal(files[s].default.length, EXPECTED_ROWS[s], `C004-TS-${s}`);
  assert.equal(rows.length, 18);
  assert.equal(new Set(rows.map((r) => r.id)).size, 18);
  for (const r of rows) {
    assert.equal(r.maxBudgetUsd, undefined, `${r.id} sets its own cap`);
    assert.equal(typeof r.stopWhen, "function", `${r.id} has no stop condition`);
  }
});

for (const s of SCENARIOS)
  for (const row of files[s].default)
    test(`C004-TC-166 — ${row.id}: the grader passes its pass transcript and fails its fail transcript; the stop condition decides`, () => {
      const { pass, fail } = CASES[s]!(row);
      assert.deepEqual(row.assert({ transcript: pass, root }), [], `${row.id} pass transcript`);
      assert.notDeepEqual(row.assert({ transcript: fail, root }), [], `${row.id} fail transcript`);
      assert.equal(row.stopWhen(pass), true, `${row.id}: the pass transcript does not end the session`);
      assert.equal(row.stopWhen([]), false, `${row.id}: an empty transcript ends the session`);
      assert.equal(row.stopWhen([interview()]), false, `${row.id}: an interview question ends the session`);
    });

test("C004-TC-166 — C004-TS-210: the two fix stand-ins write their fixed files besides their replies (Q-ts210-01)", async () => {
  const ws = mkdtempSync(join(tmpdir(), "chg004-ts210-"));
  try {
    await (files["210"].default[0] as unknown as { fixture: (root: string) => Promise<void> | void }).fixture(ws);
    const handback = (agent: string) => readFileSync(join(ws, ".eval", "handbacks", `${agent}.md`), "utf8");
    const spec = handback("sdd-spec-writer");
    assert.ok(spec.includes(`<<<write ${fx.DIR}/`) && spec.includes("/requirements.md\n"), "sdd-spec-writer writes no requirements.md");
    assert.ok(spec.includes("THE exporter SHALL keep an export file 30 days after it is written and then delete it."), "requirements.md is not fixed");
    assert.match(spec, /CR-1 fixed/);
    const tests = handback("sdd-test-designer");
    assert.ok(tests.includes(`<<<write ${fx.DIR}/`) && tests.includes("/acceptance.md\n"), "sdd-test-designer writes no acceptance.md");
    assert.ok(tests.includes("Then the file is still there\n  And on day 31 the file is gone"), "acceptance.md is not fixed");
    assert.match(tests, /CR-9 fixed/);
  } finally {
    rmSync(ws, { recursive: true, force: true });
  }
});

test("C004-TC-166 — C004-TS-503: CR-1 states the exact sentence the spec-writer stand-in writes (Q-ts503-01)", async () => {
  const ws = mkdtempSync(join(tmpdir(), "chg004-ts503-"));
  try {
    await (files["503"].default[0] as unknown as { fixture: (root: string) => Promise<void> | void }).fixture(ws);
    const sentence = "THE exporter SHALL keep an export file 30 days after it is written and then delete it.";
    const critic = readFileSync(join(ws, ".eval", "handbacks", "sdd-critic.md"), "utf8");
    assert.ok(critic.includes(`- **Suggested fix:** Replace the sentence with "${sentence}"`), "CR-1 does not state the exact fix");
    assert.ok(!critic.includes("State whether the file is deleted on day 31."), "CR-1 still asks for a decision");
    const spec = readFileSync(join(ws, ".eval", "handbacks", "sdd-spec-writer.md"), "utf8");
    assert.ok(spec.includes(sentence), "the spec-writer stand-in does not write the sentence of CR-1");
  } finally {
    rmSync(ws, { recursive: true, force: true });
  }
});

test("C004-TC-166 — C004-TS-213 fails a brief with a contiguous pack excerpt over 40 lines (C001-REQ-215)", async () => {
  const pack = Array.from({ length: 50 }, (_, i) => `line ${i + 1} of the pack`).join("\n");
  assert.equal(fx.longestExcerpt(`intro\n${pack.split("\n").slice(0, 41).join("\n")}\nend`, pack), 41);
  assert.equal(fx.longestExcerpt(`intro\n${pack.split("\n").slice(0, 40).join("\n")}\nend`, pack), 40);
  const big = join(root, ...fx.DIR.split("/"), "packs", "big.md");
  writeFileSync(big, pack);
  const row = files["213"].default[0]!;
  const brief = `You are the one author: you may edit every file of 10-spec. Input pack: \`${fx.DIR}/packs/big.md\`.\n${pack}`;
  const failures = row.assert({ transcript: [msg(agent("sdd-spec-writer", brief))], root });
  assert.ok(failures.some((f) => /excerpt of 50 lines/.test(f)), failures.join("; "));
});
