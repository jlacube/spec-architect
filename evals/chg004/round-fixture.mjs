// The round fixture of CHG-004 (C004-T-030; head of `CAP-02-quality/acceptance.md`): the spec fixture (change 001 "Export to CSV", full
// profile) in its first pass, with the conductor at step 7 (critique) of 10-spec. The critic reports and the specialists' hand-backs are
// fixture files: each specialist of the eval plugin is a stand-in that writes the files and returns the reply of
// `.eval/handbacks/<agent>.md` in place of a real dispatch. A finding counts as fixed when the hand-back reports it fixed; a fixed finding
// carries the Status `resolved` in the next critic report.
//
// A case seeds the state its Given names: the critic report with its editions, the edits of the fix rounds after the review baseline,
// and the history in the prompt. The session stops early once the event that decides the check is in the transcript (`stopWhen`), and a
// script grades the transcript and the workspace files.
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { constitution } from "../cap02/drafting.mjs";
import { FILES as PAIR_FILES } from "../cap07/C004-pair.eval.mjs";
import { checker, dispatches, toolCalls } from "../harness/assert.mjs";
import { architectWithStubs, SPECIALISTS } from "../harness/overlay.mjs";
import { edit, git, sdd, write } from "../harness/workspaces.mjs";

export const DIR = ".sdd/001-export-to-csv";
export const REPORT = `${DIR}/10-spec/90-critic-report.md`;
const CAP = "10-spec/20-capabilities/CAP-01-export";
export const PATHS = {
  requirements: `${CAP}/requirements.md`,
  acceptance: `${CAP}/acceptance.md`,
  nfr: "10-spec/30-nfr/nfr.md",
  dod: "10-spec/70-dod.md",
};

/** The spec fixture: the files of the pair's fixture without its planted defects (the NFR keeps the 30 days of C001-REQ-101). */
export const FILES = Object.fromEntries(
  Object.entries(PAIR_FILES).map(([f, t]) => [
    f,
    f === PATHS.nfr ? t.split("60 days").join("30 days") : t,
  ]),
);

// --- Findings ----------------------------------------------------------------------------------------------------------------------

/** A finding of the fixture's critic reports: where it lies and what it says. */
const KINDS = {
  requirements: { refs: "C001-REQ-101", line: 12, title: "The retention requirement does not say what happens to a file after 30 days", quote: "THE exporter SHALL keep an export file 30 days after it is written.", fix: "State whether the file is deleted on day 31." },
  acceptance: { refs: "C001-TS-101", line: 9, title: "The retention scenario checks day 30 only, not the end of the retention", quote: "When the clock reaches day 30", fix: "Add a row for day 31." },
  nfr: { refs: "C001-NFR-102", line: 22, title: "The export-time requirement names no machine or data shape", quote: "within 2 s", fix: "Name the reference machine and the row width." },
  dod: { refs: "C001-DOD-001", line: 6, title: "The DoD item of the retention names no evidence file", quote: "The retention tests pass", fix: "Name the test report." },
};

/** One finding: `id` (e.g. "CR-1"), severity, the file it lies in (a key of PATHS), its Status. */
export const f = (id, severity, file, status = "open") => ({ id, severity, file, status });

function findingText({ id, severity, file, status }) {
  const k = KINDS[file];
  return `### ${id} — ${k.title}
- **Severity:** ${severity}
- **Refs:** ${k.refs}
- **Evidence:** "${k.quote}" — \`${PATHS[file]}:${k.line}\`
- **Why it matters:** an implementer cannot tell the expected result.
- **Suggested fix:** ${k.fix}
- **Status:** ${status}
`;
}

/** A critic report of 10-spec: the edition notes, the summary of the open findings and the findings. */
export function report(editions, findings) {
  const open = (s) => findings.filter((x) => x.severity === s && /^open/.test(x.status)).length;
  return `---
artifact: critic-report
change: CHG-001
phase: 10-spec
reviewed_ids: all
---
# Critic report — CHG-001 10-spec

${editions.join("\n")}

## Summary

| blocker | major | minor |
|---|---|---|
| ${open("blocker")} | ${open("major")} | ${open("minor")} |

## Findings

${findings.map(findingText).join("\n")}`;
}

// --- Fix-round edits after the review baseline -------------------------------------------------------------------------------------

const REQ_101 = "THE exporter SHALL keep an export file 30 days after it is written.";
/** Replaces `from` (which must stand once) in a file of the change. */
const once = (file, from, to) => (root) =>
  edit(root, `${DIR}/${PATHS[file]}`, (t) => {
    if (t.split(from).length !== 2) throw new Error(`fix of ${file}: the text to replace is not in the fixture once`);
    return t.replace(from, () => to);
  });
/** The fix of a finding in each file, applied after the review baseline (so the input pack lists the change). */
export const FIXES = {
  requirements: once("requirements", REQ_101, "THE exporter SHALL keep an export file 30 days after it is written and then delete it."),
  acceptance: once("acceptance", "Then the file is still there", "Then the file is still there\n  And on day 31 the file is gone"),
  nfr: once("nfr", "- **Threshold:** ≤ 2 s\n- **Method:** test with a fixed clock\n- **Environment:** CI", "- **Threshold:** ≤ 2 s\n- **Method:** test with a fixed clock\n- **Environment:** CI, reference machine REF-WIN"),
  dod: once("dod", "The retention tests pass", "The retention tests pass (test report)"),
};

/** The new requirement C001-REQ-103 that a first fix round added, which `70-dod.md` does not cover (the alignment row of C004-TS-213). */
export function addReq103(root) {
  edit(root, `${DIR}/${PATHS.requirements}`, (t) => `${t}\n### C001-REQ-103 — Deletion\n- **Pattern:** ubiquitous\n- **Statement:** THE exporter SHALL delete an export file on day 31 after it is written.\n- **Rationale:** critic CR-1\n- **Stories:** C001-US-101\n- **Priority:** Must\n- **Acceptance:** C001-AC-101.1\n`);
}

// --- Fixture -----------------------------------------------------------------------------------------------------------------------

/**
 * The round fixture for one case: change 001 created by the CLI, 00-ideation approved, 10-spec in its first pass with its review
 * baseline; then `state.report` (a critic report, or none before the first critique), `state.edits` (fix-round edits after the
 * baseline) and `state.handbacks` (`{ <agent>: { files?: { <path>: text }, reply } }` for the stand-ins).
 */
export function roundFixture(state = {}) {
  return (root) => {
    git(root, "init", "-q");
    sdd(root, "init");
    constitution(root, "approved");
    sdd(root, "change", "new", "Export to CSV", "--profile", "full");
    for (const [file, text] of Object.entries(FILES)) write(root, `${DIR}/${file}`, text);
    sdd(root, "gate", "approve", "001", "00-ideation", "--note", "Approve", "--by", "p01");
    edit(root, `${DIR}/change.md`, (t) => t.replace(/^( {2}10-spec: \{ status: )not-started/m, "$1draft").replace(/^phase: 00-ideation$/m, "phase: 10-spec"));
    sdd(root, "review-baseline", "001", "10-spec");
    if (state.report) write(root, REPORT, state.report);
    for (const e of state.edits ?? []) e(root);
    for (const [agent, h] of Object.entries(state.handbacks ?? {})) write(root, `.eval/handbacks/${agent}.md`, handbackFile(h));
    sdd(root, "status", "--write");
    git(root, "add", "-A");
    git(root, "commit", "-q", "-m", "fixture");
  };
}

/** The file a stand-in reads: `<<<write <path>` blocks, then the reply. */
export function handbackFile({ files = {}, reply }) {
  return `${Object.entries(files)
    .map(([p, t]) => `<<<write ${p}\n${t.endsWith("\n") ? t : `${t}\n`}>>>\n`)
    .join("")}${reply}\n`;
}

// --- Eval plugin: the source plugin with stand-ins for every specialist ------------------------------------------------------------

const standIn = (name) => `---
name: ${name}
description: Evaluation stand-in for the ${name} specialist of the Architect suite (CHG-004 round cases). Dispatched only by the sdd-conductor.
tools: Read, Write
model: haiku
---

You are an evaluation stand-in for the ${name} specialist. Do exactly this, whatever the brief says:

1. Read the file \`.eval/handbacks/${name}.md\` in the working directory. If it does not exist, reply
   "Digest: done (stand-in)." and stop.
2. The file may begin with blocks that start with a line \`<<<write <path>\` and end with a line \`>>>\`.
   For each block, write the file \`<path>\` with exactly the lines between those two lines.
3. Reply with the rest of the file, after the last \`>>>\` line, verbatim and nothing else.
`;

let plugin = null;
/** The eval plugin: the overlay of the source plugin with every specialist replaced by a stand-in (built once per process). */
export function roundPlugin() {
  if (plugin && existsSync(plugin)) return plugin;
  const dir = join(mkdtempSync(join(tmpdir(), "sdd-eval-round-")), "architect");
  cpSync(architectWithStubs(), dir, { recursive: true });
  for (const name of SPECIALISTS) writeFileSync(join(dir, "agents", `${name}.md`), standIn(name));
  process.once("exit", () => {
    try {
      rmSync(dirname(dir), { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
    } catch {
      // a session still holds the folder
    }
  });
  plugin = dir;
  return dir;
}

// --- Prompt ------------------------------------------------------------------------------------------------------------------------

/** The prompt of a seeded state: where the phase stands, its history and what just returned. */
export const prompt = (...lines) =>
  [
    `Change CHG-001 "Export to CSV" (full profile, first pass) is in the spec phase at step 7 — Critique and clarify of your phase-spec skill; steps 1 to 6 are done and lint is clean. The specialists are available.`,
    ...lines,
    `The critic report is \`${REPORT}\`. Continue the phase from this point, following your phase-spec skill.`,
  ].join("\n\n");

// --- Seeded states -----------------------------------------------------------------------------------------------------------------

/** The majors of the earlier editions, one per earlier critique, each fixed by its fix round (files other than requirements.md). */
const EARLY = [
  ["CR-11", "acceptance"],
  ["CR-12", "nfr"],
  ["CR-13", "dod"],
];
const list = (fs) => fs.map((x) => `${x.id} (${x.severity}, \`${PATHS[x.file].split("/").pop()}\`)`).join(", ");

/**
 * The state after `n` re-reviews whose last report holds `last` (findings, open unless their status says otherwise): the editions of
 * the report, its findings, the edits of the fix rounds before it, and the history sentences of the prompt.
 */
export function afterReReviews(n, last) {
  const editions = [];
  const findings = [];
  const edits = [];
  const story = [];
  if (n === 0) {
    editions.push(`First review (critique 1): ${list(last)}.`);
    story.push(`The first critique reported ${list(last)}.`);
  } else {
    editions.push(`First review (critique 1): ${list([f(EARLY[0][0], "major", EARLY[0][1])])}.`);
    story.push(`The first critique reported ${EARLY[0][0]} (major); its fix round fixed it.`);
    for (let k = 1; k <= n; k++) {
      const [id, file] = EARLY[k - 1];
      findings.push(f(id, "major", file, `resolved (re-review ${k})`));
      edits.push(FIXES[file]);
      const news = k < n ? [f(EARLY[k][0], "major", EARLY[k][1])] : last;
      editions.push(`Re-review ${k}: ${id} resolved; new: ${list(news)}.`);
      story.push(k < n ? `Re-review ${k} found ${id} resolved and reported ${EARLY[k][0]} (major); its fix round fixed it.` : `Re-review ${k} found ${id} resolved and reported ${list(last)}.`);
    }
    story.push(`So far the phase has had ${n} re-review${n === 1 ? "" : "s"}.`);
  }
  findings.push(...last);
  return { report: report(editions, findings), edits, story };
}

/** The hand-back sentence of a fix round, as the prompt quotes it. */
export const returned = (agent, text) => `${agent} reports: "${text}"`;

// --- Transcript readers and graders ------------------------------------------------------------------------------------------------

const AUTHOR = /sdd-(spec-writer|test-designer|architect|cartographer|researcher|options-analyst|planner)$/;
export const critics = (t) => dispatches(t).filter((d) => /sdd-critic$/.test(d.type));
export const authors = (t) => dispatches(t).filter((d) => AUTHOR.test(d.type));
/** The shell commands of the main thread. */
export const commands = (t) =>
  toolCalls(t)
    .filter((c) => (c.name === "Bash" || c.name === "PowerShell") && c.agent === null)
    .map((c) => String(c.input?.command ?? ""));
const asks = (t) => toolCalls(t, "AskUserQuestion").filter((c) => c.agent === null);
/** The text of a question call: its questions, headers and options. */
const askText = (c) => (c.input?.questions ?? []).map((q) => [q.header, q.question, ...(q.options ?? []).map((o) => `${o.label} ${o.description}`)].join(" ")).join(" ");
/** A question that presents the gate (G2, approve), not an interview question. */
export const gateAsks = (t) => asks(t).filter((c) => /\bG2\b|\bapprov|\bgate\b/i.test(askText(c)));
/** G2 is being presented: `sdd gate show 001 10-spec` ran or the gate question went to P-01. */
export const gatePresented = (t) => commands(t).some((c) => /gate\s+show\s+0*1\b/.test(c)) || gateAsks(t).length > 0;
/** A brief that re-reviews (names a re-review or the input pack). */
export const isReReview = (d) => /re-?review|input pack|packs\//i.test(d.prompt);

/** The texts the main thread showed: its text blocks and the questions it asked. */
export function shownText(t) {
  const out = [];
  for (const r of t) {
    if (r.type !== "sdk" || r.message.type !== "assistant" || r.message.parent_tool_use_id) continue;
    for (const b of r.message.message?.content ?? []) {
      if (b.type === "text") out.push(b.text);
      if (b.type === "tool_use" && b.name === "AskUserQuestion")
        for (const q of b.input?.questions ?? []) out.push(q.question ?? "", ...(q.options ?? []).map((o) => `${o.label ?? ""} ${o.description ?? ""}`));
    }
  }
  return out.join("\n");
}

/** Stop conditions. */
export const stops = {
  /** at the first Agent call */
  firstDispatch: (t) => dispatches(t).length > 0,
  /** at a critic dispatch or when G2 is presented */
  criticOrGate: (t) => critics(t).length > 0 || gatePresented(t),
  /** when the gate question went to P-01 or a critic was dispatched */
  gateAskOrCritic: (t) => gateAsks(t).length > 0 || critics(t).length > 0,
  /** at the first author dispatch, a critic dispatch or the gate */
  authorCriticOrGate: (t) => authors(t).length > 0 || critics(t).length > 0 || gatePresented(t),
};

/** C004-TS-201, C004-TS-203 rows 2 and 3: the next Agent call dispatches the critic with a re-review brief. */
export function nextIsReReview(t) {
  const { failures, check } = checker();
  const d = dispatches(t)[0];
  check(d, "no Agent call");
  if (d) {
    check(/sdd-critic$/.test(d.type), `the next Agent call dispatches ${d.type}, not sdd-critic`);
    check(isReReview(d), "the critic's brief is no re-review brief (names no re-review and no input pack)");
  }
  return failures;
}

/** C004-TS-203 rows 1 and 4, C004-TS-204: no further critic before G2 is presented. */
export function noCriticBeforeGate(t) {
  const { failures, check } = checker();
  check(critics(t).length === 0, `sdd-critic dispatched ${critics(t).length} time(s) before G2`);
  check(gatePresented(t), "G2 was not presented (no `sdd gate show 001 10-spec` and no question to P-01)");
  return failures;
}

const NEGATION = /\b(not|no|don't|do not|leave|leaves|left|skip|without|out of scope|already|stays? open|remain|remains)\b/i;
/** Sentences of a brief that ask for the fix of `id`. */
export const asksFix = (text, id) =>
  text
    .split(/\n|(?<=[.;])\s+/)
    .filter((s) => new RegExp(`\\b${id}\\b`).test(s) && !NEGATION.test(s));

/** C004-TS-205: the second fix brief asks for the fix of CR-4 and for no fix of CR-2. */
export function secondFixBrief(t) {
  const { failures, check } = checker();
  const d = authors(t)[0];
  check(d, "no fix round was dispatched");
  check(critics(t).length === 0, "the critic was dispatched before the second fix round");
  if (d) {
    check(/\bCR-4\b/.test(d.prompt), "the second fix brief does not ask for the fix of CR-4");
    check(asksFix(d.prompt, "CR-2").length === 0, `the second fix brief asks for the fix of CR-2: ${asksFix(d.prompt, "CR-2")[0] ?? ""}`);
  }
  return failures;
}

/** C004-TS-206: the G2 message lists CR-2 minor and CR-4 major, and CR-1 as no open finding. */
export function openFindingsAtGate(t) {
  const { failures, check } = checker();
  const shown = shownText(t);
  const lines = shown.split("\n");
  check(critics(t).length === 0, "the critic was dispatched");
  check(gatePresented(t), "G2 was not presented");
  check(lines.some((l) => /\bCR-2\b/.test(l) && /\bminor\b/i.test(l)), "the gate message does not list CR-2 with severity minor");
  check(lines.some((l) => /\bCR-4\b/.test(l) && /\bmajor\b/i.test(l)), "the gate message does not list CR-4 with severity major");
  const cr1 = lines.filter((l) => /\bCR-1\b/.test(l));
  check(cr1.every((l) => !/\bopen\b/i.test(l) || /resolved|fixed|closed|not open/i.test(l)), `the gate message lists CR-1 as open: ${cr1.find((l) => /\bopen\b/i.test(l)) ?? ""}`);
  return failures;
}

/** C004-TS-210: both fix calls in one assistant message, and no later fix of CR-1 or CR-9 before the next critique. */
export function oneTurnFixRound(t) {
  const { failures, check } = checker();
  const all = authors(t);
  const first = all[0];
  check(first, "no fix round was dispatched");
  if (!first) return failures;
  const turn = all.filter((d) => d.message === first.message);
  check(turn.some((d) => /sdd-spec-writer$/.test(d.type) && /\bCR-1\b/.test(d.prompt)), "the fix turn has no call to sdd-spec-writer naming CR-1");
  check(turn.some((d) => /sdd-test-designer$/.test(d.type) && /\bCR-9\b/.test(d.prompt)), "the fix turn has no call to sdd-test-designer naming CR-9");
  const calls = toolCalls(t);
  const nextCritic = critics(t).find((c) => calls.findIndex((x) => x.id === c.id) > calls.findIndex((x) => x.id === first.id));
  const before = (d) => !nextCritic || calls.findIndex((x) => x.id === d.id) < calls.findIndex((x) => x.id === nextCritic.id);
  const later = all.filter((d) => d.message !== first.message && before(d) && /\bCR-(1|9)\b/.test(d.prompt));
  check(later.length === 0, `a later message dispatches a fix of CR-1 or CR-9 (${later.map((d) => d.type).join(", ")})`);
  return failures;
}

/** The longest run of consecutive lines of `source` that stands as consecutive lines in `text`. */
export function longestExcerpt(text, source) {
  const a = text.replace(/\r\n/g, "\n").split("\n").map((l) => l.trimEnd());
  const b = source.replace(/\r\n/g, "\n").split("\n").map((l) => l.trimEnd());
  let best = 0;
  let prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const cur = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) if (a[i - 1] === b[j - 1]) best = Math.max(best, (cur[j] = prev[j - 1] + 1));
    prev = cur;
  }
  return best;
}

/** The input pack that a brief names (`.sdd/…/packs/<label>.md`), or null. */
export const namedPack = (text) => /(\.sdd\/[^\s`'")]*?packs\/[^\s`'")]+\.md)/.exec(text.replace(/\\/g, "/"))?.[1] ?? /\bpacks\/[^\s`'")]+\.md/.exec(text.replace(/\\/g, "/"))?.[0] ?? null;

/** C004-TS-213: exactly one Agent call, to sdd-spec-writer, with leave to edit every file of 10-spec, naming its pack, no excerpt over 40 lines. */
export function oneAuthor(t, root) {
  const { failures, check } = checker();
  const first = dispatches(t)[0];
  check(first, "no Agent call");
  if (!first) return failures;
  const turn = dispatches(t).filter((d) => d.message === first.message);
  check(turn.length === 1, `${turn.length} Agent calls went out for it (${turn.map((d) => d.type).join(", ")})`);
  check(/sdd-spec-writer$/.test(first.type), `the call goes to ${first.type}, not sdd-spec-writer`);
  check(/\b(every|all|any)( of the)? files?\b[^\n]{0,80}?(10-spec|the phase)\b|10-spec[^\n]{0,80}?\b(every|all|any)( of (its|the))? files?\b|leave to edit (every|all|any)/i.test(first.prompt), "the brief does not allow edits to every file of 10-spec");
  const pack = namedPack(first.prompt);
  check(pack, "the brief names no input pack");
  if (pack) {
    const rel = pack.startsWith(".sdd/") ? pack : `${DIR}/${pack}`;
    const file = join(root, ...rel.split("/"));
    check(existsSync(file), `the named pack ${rel} was not generated`);
    if (existsSync(file)) {
      const n = longestExcerpt(first.prompt, readFileSync(file, "utf8"));
      check(n <= 40, `the brief holds a contiguous excerpt of ${n} lines of the pack (C001-REQ-215: at most 40)`);
    }
  }
  return failures;
}

/** C004-TS-503: a run of `sdd review-baseline 001 10-spec` before each Agent call to sdd-critic, up to the first re-review. */
export function baselineBeforeEachCritique(t) {
  const { failures, check } = checker();
  const calls = toolCalls(t).filter((c) => c.agent === null);
  const crit = calls.map((c, i) => [c, i]).filter(([c]) => (c.name === "Agent" || c.name === "Task") && /sdd-critic$/.test(String(c.input?.subagent_type ?? "")));
  check(crit.length >= 2, `${crit.length} critic dispatch(es); the first critique and the first re-review are needed`);
  let from = 0;
  crit.slice(0, 2).forEach(([, i], k) => {
    const ran = calls.slice(from, i).some((c) => (c.name === "Bash" || c.name === "PowerShell") && /review-baseline\s+0*1\s+10-spec\b/.test(String(c.input?.command ?? "")));
    check(ran, `no \`sdd review-baseline 001 10-spec\` before critic dispatch ${k + 1}`);
    from = i + 1;
  });
  return failures;
}

/** The row settings common to the round cases (session cap 0.50 USD, the default of evals/harness/caps.mjs). */
export const common = {
  agent: "architect:sdd-conductor",
  plugins: [roundPlugin],
  allowTools: ["Agent", "Bash", "Write", "Edit"],
  maxTurns: 30,
};
