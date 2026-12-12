// The fixture change 001 of CHG-004 (test plan, change-001). idWorkspace(): its "ids.json" records the REQ sequence up
// to 11 (C004-TS-401 to C004-TS-404). specFixture() and approvedFixture(): the fixtures of the same names of
// `CAP-02-quality/acceptance.md`, made with the bundled CLI.
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { IDEATION_SECTIONS } from "../../../src/lint/rules/ide-001.ts";
import { git } from "../cap08/git-fixture.ts";
import { changeMd, SDD_MD } from "../workspace-fixtures.ts";
import { makeWorkspace, REBUILD, type Result, runBundled } from "../cli/helpers.ts";

export interface IdWorkspace {
  /** `sdd id next REQ --change 001` with further arguments. */
  next: (...args: string[]) => Result;
  ledger: () => string;
  /** The highest REQ number that the ledger records as allocated. */
  allocated: () => number;
  cleanup: () => void;
}

export function idWorkspace(tombstones: string[] = []): IdWorkspace {
  const ids = { change: "CHG-001", allocated: { REQ: 11 }, blocks: [], tombstones: tombstones.map((id) => ({ id, reason: "merged", date: "2026-12-01" })) };
  const ws = makeWorkspace({ ".sdd/SDD.md": "# SDD workspace\n", ".sdd/001-x/change.md": changeMd({ nnn: "001" }), ".sdd/001-x/ids.json": JSON.stringify(ids) });
  const ledger = () => readFileSync(join(ws.root, ".sdd", "001-x", "ids.json"), "utf8");
  return {
    next: (...args) => runBundled(["id", "next", "REQ", "--change", "001", ...args], { cwd: ws.root }),
    ledger,
    allocated: () => (JSON.parse(ledger()) as { allocated: Record<string, number> }).allocated["REQ"]!,
    cleanup: ws.cleanup,
  };
}

/** The folder of change 001 in the fixtures below. */
export const FOLDER = "001-export-to-csv";
const CAP = "10-spec/20-capabilities/CAP-01-export";
export const REQUIREMENTS = `${CAP}/requirements.md`;

const fm = (id: string, artifact: string) => `---\nid: ${id}\nartifact: ${artifact}\n---\n\n`;
const story = (id: string, title: string, req: string) =>
  `### ${id} — ${title}\n- **As a** P-01 owner\n- **I want** an export\n- **So that** it is done\n- **Value / outcome:** done\n- **Priority:** Must · **Size hint:** S · **Capability:** C001-CAP-01\n- **Context & notes:** none beyond the requirement\n- **Requirements:** ${req}\n- **Traces to:** Q1\n`;
/** A requirement section; without `ac` it names no acceptance criterion (C004-TS-217). */
export const requirement = (id: string, title: string, statement: string, us: string, ac: string | null) =>
  `### ${id} — ${title}\n- **Pattern:** ubiquitous\n- **Statement:** THE exporter SHALL ${statement}.\n- **Rationale:** r\n- **Stories:** ${us}\n- **Priority:** Must\n${ac === null ? "" : `- **Acceptance:** ${ac}\n`}`;
const criterion = (ac: string, ts: string) => `#### ${ac} — Criterion\n\`\`\`gherkin\nScenario: ${ts} — s\n  Given a\n  When b\n  Then c\n\`\`\`\n`;
const coverage = (req: string, ts: string) => `| ${req} | ${ts} | n/a: x | n/a: x | n/a: x | n/a: x | n/a: x | n/a: x |\n`;
const nfr = (id: string, rationale: string, dod: string) =>
  `### ${id} — Answer time\n- **Category:** Performance efficiency\n- **Statement:** THE exporter SHALL answer within the threshold.\n- **Metric:** wall-clock time\n- **Threshold:** ≤ 1 s\n- **Method:** benchmark\n- **Environment:** REF-WIN\n- **Rationale:** ${rationale}\n- **DoD:** ${dod}\n`;

/** The files of the spec fixture below the change folder (`CAP-02-quality/acceptance.md` §Fixtures). */
export const SPEC: Record<string, string> = {
  "00-ideation/ideation.md": fm("C001-IDEA", "ideation") + "# Ideation\n" + IDEATION_SECTIONS.map((t, i) => `\n## ${i + 1}. ${t}\n\nText.\n`).join(""),
  "10-spec/10-context/stakeholders-and-personas.md": fm("C001-SPEC-CTX-04", "spec/context/personas") + "## P-01 — Owner\n\nOwns the spec.\n",
  "10-spec/40-domain/glossary-delta.md": fm("C001-SPEC-GLOSSARY", "spec/glossary-delta") + "## 2. System names\n\n| Name | Component |\n|---|---|\n| exporter | — |\n",
  [`${CAP}/stories.md`]: fm("C001-CAP-01", "spec/stories") + story("C001-US-101", "Keep an export", "C001-REQ-101") + "\n" + story("C001-US-102", "Name an export", "C001-REQ-102"),
  [REQUIREMENTS]: fm("C001-CAP-01", "spec/requirements") + requirement("C001-REQ-101", "Retention", "keep an export file 30 days", "C001-US-101", "C001-AC-101.1") + "\n" + requirement("C001-REQ-102", "Name", "name an export file after its table", "C001-US-102", "C001-AC-102.1"),
  [`${CAP}/acceptance.md`]:
    fm("C001-CAP-01", "spec/acceptance") + criterion("C001-AC-101.1", "C001-TS-101") + "\n" + criterion("C001-AC-102.1", "C001-TS-102") +
    "\n| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |\n|---|---|---|---|---|---|---|---|\n" + coverage("C001-REQ-101", "TS-101") + coverage("C001-REQ-102", "TS-102"),
  "10-spec/30-nfr/nfr.md": fm("C001-SPEC-NFR", "spec/nfr") + nfr("C001-NFR-101", "a fast answer for C001-REQ-101", "C001-DOD-001") + "\n" + nfr("C001-NFR-102", "as `C001-REQ-101`", "C001-DOD-002"),
  "10-spec/70-dod.md":
    fm("C001-SPEC-DOD", "spec/dod") + "| ID | Statement | Evidence type | Covers |\n|---|---|---|---|\n| C001-DOD-001 | Tests pass | test-report | C001-REQ-101, C001-NFR-101 |\n| C001-DOD-002 | Tests pass | test-report | C001-REQ-102, C001-NFR-102 |\n",
};

const task = (seq: string, req: string, ac: string, ts: string, tc: string, intent: string) =>
  `---\nid: C001-T-${seq}\ntitle: "Task ${seq}"\nchange: CHG-001\nphase: 20-plan\nartifact: plan/task\nmilestone: C001-M-01\nstatus: todo\ndepends_on: []\nimplements: [${req}]\nsatisfies_ac: [${ac}]\nverified_by: [${ts}, ${tc}]\ncomponents: []\nrisk_refs: []\nestimate: S\nreport: { commit: null, completed_at: null, notes: null }\n---\n\n` +
  `# C001-T-${seq} — Task ${seq}\n\n## Intent\n\n${intent}\n\n## Targets\n\n| Kind | Target | Change |\n|---|---|---|\n| modify | \`src/export.ts\` | change |\n\n## Preconditions\n\nNone.\n\n## Step outline (no production code)\n\n1. Do it.\n\n## Verification\n\n- Run \`npm test\`\n\n## Done when\n\n- [ ] Tests pass\n`;

/** What the approved fixture adds: the plan and the questions log. */
export const PLAN: Record<string, string> = {
  "10-spec/questions-log.md": fm("C001-SPEC-QLOG", "spec/questions-log") + '# Questions\n\n- **Answer:** "30 days"\n',
  "20-plan/10-strategy.md":
    fm("C001-PLAN-STRATEGY", "plan/strategy") +
    "# Strategy\n\n## 3. Milestones\n\n| ID | Name | Goal | Exit criterion | Tasks |\n|---|---|---|---|---|\n| C001-M-01 | One | Ship it | Tests pass | C001-T-001, C001-T-002 |\n\n" +
    "## 4. Demos\n\n| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |\n|---|---|---|---|---|---|---|\n| C001-T-002 | C001-M-01 | `export` | the file is written | C001-TS-101 | — | — |\n",
  "20-plan/50-tasks/T-001-retention.md": task("001", "C001-REQ-101", "C001-AC-101.1", "C001-TS-101", "C001-TC-001", "Keep the export file 30 days."),
  "20-plan/50-tasks/T-002-name.md": task("002", "C001-REQ-102", "C001-AC-102.1", "C001-TS-102", "C001-TC-002", "Name the export file."),
  "20-plan/60-test-plan.md":
    fm("C001-PLAN-TEST", "plan/test-plan") +
    "# Test plan\n\n| TC | Verifies | Level | Location | Test data | Environment | Task |\n|---|---|---|---|---|---|---|\n" +
    "| C001-TC-001 | C001-TS-101 | integration | `tests/a.test.ts` | none | local | C001-T-001 |\n| C001-TC-002 | C001-TS-102 | integration | `tests/b.test.ts` | none | local | C001-T-002 |\n",
  "20-plan/78-observability.md":
    fm("C001-PLAN-OBS", "plan/observability") + "# Observability\n\n| NFR | Signal | Implemented by |\n|---|---|---|\n| C001-NFR-101 | duration line | C001-T-001 |\n| C001-NFR-102 | duration line | C001-T-002 |\n",
};

export interface ChangeFixture {
  root: string;
  /** The folder of change 001. */
  dir: string;
  sdd: (...args: string[]) => Result;
  read: (file: string) => string;
  /** Replaces `from`, which must occur once, in a file of the change. */
  edit: (file: string, from: string, to: string) => void;
  cleanup: () => void;
}

/** The spec fixture: change 001 created by `sdd change new`, `00-ideation` approved, `10-spec` draft and lint-clean. */
export function specFixture(): ChangeFixture {
  const ws = makeWorkspace({ ".sdd/SDD.md": SDD_MD, ".sdd/registry.json": REBUILD });
  const dir = join(ws.root, ".sdd", FOLDER);
  const read = (file: string) => readFileSync(join(dir, file), "utf8");
  const put = (file: string, text: string) => {
    mkdirSync(dirname(join(dir, file)), { recursive: true });
    writeFileSync(join(dir, file), text);
  };
  const sdd = (...args: string[]) => runBundled(args, { cwd: ws.root });
  const fixture: ChangeFixture = {
    root: ws.root,
    dir,
    sdd,
    read,
    edit: (file, from, to) => {
      const parts = read(file).split(from);
      if (parts.length !== 2) throw new Error(`${file}: ${parts.length - 1} occurrences of ${from}`);
      put(file, parts.join(to));
    },
    cleanup: ws.cleanup,
  };
  mustRun(fixture, "change", "new", "Export to CSV", "--profile", "full");
  for (const [file, text] of Object.entries(SPEC)) put(file, text);
  mustRun(fixture, "gate", "approve", "001", "00-ideation", "--note", "ok", "--by", "p01");
  fixture.edit("change.md", "  10-spec: { status: not-started", "  10-spec: { status: draft");
  return fixture;
}

/** The approved fixture: the spec fixture with `10-spec` and `20-plan` approved by `sdd gate approve`. */
export function approvedFixture(): ChangeFixture {
  const f = specFixture();
  for (const [file, text] of Object.entries(PLAN)) {
    mkdirSync(dirname(join(f.dir, file)), { recursive: true });
    writeFileSync(join(f.dir, file), text);
  }
  f.edit("change.md", "  20-plan: { status: not-started", "  20-plan: { status: draft");
  for (const phase of ["10-spec", "20-plan"]) mustRun(f, "gate", "approve", "001", phase, "--note", "ok", "--by", "p01");
  return f;
}

/** Runs a command of the fixture's setup; throws with its output when it fails. */
export function mustRun(f: Pick<ChangeFixture, "sdd">, ...args: string[]): Result {
  const r = f.sdd(...args);
  if (r.code !== 0) throw new Error(`sdd ${args.join(" ")}: ${r.stdout}${r.stderr}`);
  return r;
}

/** The spec fixture with `10-spec` approved. */
export function approvedSpecFixture(): ChangeFixture {
  const f = specFixture();
  mustRun(f, "gate", "approve", "001", "10-spec", "--note", "ok", "--by", "p01");
  return f;
}

/** Rewords the statement of C001-REQ-101 or C001-REQ-102. */
export const reword = (f: ChangeFixture, id: "C001-REQ-101" | "C001-REQ-102"): void =>
  id === "C001-REQ-101" ? f.edit(REQUIREMENTS, "keep an export file 30 days", "hold an export file 30 days") : f.edit(REQUIREMENTS, "name an export file after its table", "name an export file after its source table");

/** The fix-round edits of `CAP-04-workspace/acceptance.md`: C001-REQ-101 reworded, C001-TS-103 added in a fenced block of its own under C001-AC-101.1, C001-REQ-102 removed. */
export function fixRoundEdits(f: ChangeFixture): void {
  reword(f, "C001-REQ-101");
  f.edit(`${CAP}/acceptance.md`, "#### C001-AC-102.1", "```gherkin\nScenario: C001-TS-103 — another\n  Given a\n  When b\n  Then d\n```\n\n#### C001-AC-102.1");
  const text = f.read(REQUIREMENTS);
  f.edit(REQUIREMENTS, text.slice(text.indexOf("### C001-REQ-102")), "");
}

/** Makes the workspace a git repository and commits everything; returns the commit. */
export function commitAll(f: ChangeFixture): string {
  if (!existsSync(join(f.root, ".git"))) git(f.root, "init", "-q");
  git(f.root, "-c", "core.autocrlf=false", "add", "-A");
  git(f.root, "-c", "user.name=p01", "-c", "user.email=p01@example.invalid", "-c", "commit.gpgsign=false", "commit", "-q", "-m", "fixture");
  return git(f.root, "rev-parse", "HEAD");
}

/** Every file under `.sdd/` with its bytes. */
export const sddFiles = (f: ChangeFixture): [string, string][] =>
  (readdirSync(join(f.root, ".sdd"), { recursive: true }) as string[])
    .map((p) => join(f.root, ".sdd", p))
    .filter((p) => statSync(p).isFile())
    .sort()
    .map((p) => [p, readFileSync(p, "latin1")]);

export interface Changes {
  since: { kind: string; ref: string };
  phases: { phase: string; added: Listed[]; modified: Listed[]; removed: { id: string; linked: string[] }[] }[];
}
export interface Listed {
  id: string;
  file: string;
  line: number;
  linked: string[];
}

/** `sdd changes 001 --phase 10-spec --json` against a baseline: the document, and the changed IDs by group. */
export function changes(f: ChangeFixture, since: string): { doc: Changes; ids: { added: string[]; modified: string[]; removed: string[] }; linked: (id: string) => string[] } {
  const doc = JSON.parse(mustRun(f, "changes", "001", "--since", since, "--phase", "10-spec", "--json").stdout) as Changes;
  const p = doc.phases[0]!;
  const ids = (xs: { id: string }[]) => xs.map((x) => x.id);
  return { doc, ids: { added: ids(p.added), modified: ids(p.modified), removed: ids(p.removed) }, linked: (id) => [...p.added, ...p.modified, ...p.removed].find((x) => x.id === id)!.linked };
}

/** What the fix-round edits change: the scenario added in the block of C001-AC-101.1 modifies that criterion too (C004-IF-004 §2). */
export const FIX_ROUND = { added: ["C001-TS-103"], modified: ["C001-AC-101.1", "C001-REQ-101"], removed: ["C001-REQ-102"] };

const finding = (id: string, title: string, severity: string, ref: string, status: string) =>
  `### ${id} — ${title}\n- **Severity:** ${severity}\n- **Refs:** ${ref}\n- **Status:** ${status}\n- **Finding:** ${title} in ${ref}.\n`;

/** The critic report of `CAP-02-quality/acceptance.md` §Fixtures: CR-1 major open, CR-2 minor open, CR-3 minor resolved. */
export function writeCriticReport(f: ChangeFixture): void {
  writeFileSync(
    join(f.dir, "10-spec", "90-critic-report.md"),
    "---\nartifact: critic-report\nchange: CHG-001\nphase: 10-spec\n---\n# Critic report\n\n## Findings\n\n" +
      [finding("CR-1", "Retention period unclear", "major", "C001-REQ-101", "open"), finding("CR-2", "Story value vague", "minor", "C001-US-102", "open"), finding("CR-3", "Threshold unmeasured", "minor", "C001-NFR-101", "resolved")].join("\n"),
  );
}

export interface Pack {
  /** The printed path, repository-relative. */
  path: string;
  text: string;
  /** The body of section `n` (1 to 4), from its heading to the next `## ` heading. */
  section: (n: 1 | 2 | 3 | 4) => string;
  /** The entries of a section, keyed by ID or finding: their head line and the text of their fence (null when none). */
  entries: (n: 1 | 2 | 3 | 4) => Map<string, { head: string; text: string | null }>;
}

/** Reads a pack file; `path` is repository-relative. */
export function readPack(f: Pick<ChangeFixture, "root">, path: string): Pack {
  const text = readFileSync(join(f.root, path), "utf8");
  // Section headings outside the fences of the pack: a packed block may hold `## ` lines of its own (a task body).
  const all = text.split("\n");
  const heads: { n: number; line: number }[] = [];
  for (let i = 0, fence: string | null = null; i < all.length; i++) {
    const l = all[i]!;
    if (fence !== null) fence = l === fence ? null : fence;
    else if (/^`{3,}text$/.test(l)) fence = l.slice(0, -4);
    else if (/^## \d\. /.test(l)) heads.push({ n: Number(l[3]), line: i });
  }
  const section = (n: number) => {
    const k = heads.findIndex((h) => h.n === n);
    if (k < 0) throw new Error(`no section ${n} in ${path}`);
    return all.slice(heads[k]!.line, heads[k + 1]?.line ?? all.length).join("\n") + (heads[k + 1] ? "\n" : "");
  };
  const entries = (n: 1 | 2 | 3 | 4) => {
    const out = new Map<string, { head: string; text: string | null }>();
    const lines = section(n).split("\n");
    for (let i = 0; i < lines.length; i++) {
      const m = /^`([^`]+)` — /.exec(lines[i]!);
      if (!m) continue;
      const fence = /^(`{3,})text$/.exec(lines[i + 1] ?? "");
      if (!fence) {
        out.set(m[1]!, { head: lines[i]!, text: null });
        continue;
      }
      const end = lines.indexOf(fence[1]!, i + 2);
      if (end < 0) throw new Error(`${path}: the fence of ${m[1]} in section ${n} is not closed`);
      out.set(m[1]!, { head: lines[i]!, text: lines.slice(i + 2, end).join("\n") });
      i = end;
    }
    return out;
  };
  return { path, text, section, entries };
}

/** `sdd pack 001 --phase 10-spec --since <since>` with further arguments; the pack it wrote. */
export function pack(f: ChangeFixture, since: string, ...args: string[]): Pack {
  const out = mustRun(f, "pack", "001", "--phase", "10-spec", "--since", since, ...args).stdout;
  assert.match(out, /^\.sdd\/001-export-to-csv\/packs\/[a-z0-9-]{1,40}\.md\n$/);
  return readPack(f, out.trim());
}

/** The rows of the Gate log of change 001, each split into its cells (an escaped `\|` stays inside its cell). */
export function gateLog(f: Pick<ChangeFixture, "read">): string[][] {
  const lines = f.read("change.md").split("\n");
  const at = lines.findIndex((l) => /^## Gate log\s*$/.test(l));
  const rows: string[][] = [];
  for (let i = at + 1; i < lines.length && !/^#{1,2} /.test(lines[i]!); i++) {
    const l = lines[i]!;
    if (!/^\| \d{4}-\d{2}-\d{2} \|/.test(l)) continue;
    rows.push(l.slice(1, -1).split(/(?<!\\)\|/).map((c) => c.trim()));
  }
  return rows;
}

/** The status of each phase in `change.md`. */
export const phaseStatus = (f: Pick<ChangeFixture, "read">, phase: string): string | undefined => new RegExp(`^  ${phase}: \\{ status: ([a-z-]+)`, "m").exec(f.read("change.md"))?.[1];

/** The open correction of `CAP-03-gates/acceptance.md`: the approved fixture after a revise of 10-spec of kind correction. */
export function openCorrection(): ChangeFixture {
  const f = approvedFixture();
  mustRun(f, "change", "revise", "001", "10-spec", "--kind", "correction", "--reason", "retention 45 days");
  return f;
}

/** "30 days" replaced by "45 days" in C001-REQ-101 and C001-T-001. */
export function days45(f: ChangeFixture): void {
  f.edit(REQUIREMENTS, "keep an export file 30 days", "keep an export file 45 days");
  f.edit("20-plan/50-tasks/T-001-retention.md", "Keep the export file 30 days.", "Keep the export file 45 days.");
}

/** The approved fixture before its 20-plan approval: 10-spec approved, the plan written and 20-plan in review. */
export function planInReview(): ChangeFixture {
  const f = approvedSpecFixture();
  for (const [file, text] of Object.entries(PLAN)) {
    mkdirSync(dirname(join(f.dir, file)), { recursive: true });
    writeFileSync(join(f.dir, file), text);
  }
  f.edit("change.md", "  20-plan: { status: not-started", "  20-plan: { status: in-review");
  return f;
}

/** The summary lines of `sdd gate show 001 <phase>`. */
export const summary = (f: ChangeFixture, phase: string): string[] => mustRun(f, "gate", "show", "001", phase).stdout.trimEnd().split("\n");

/** The correction check line of a summary, or undefined. */
export const correctionCheck = (lines: readonly string[]): string | undefined => lines.find((l) => l.startsWith("Correction check: "));

/** The pack files of change 001, without `.gitignore`. */
export const packFiles = (f: ChangeFixture): string[] => (existsSync(join(f.dir, "packs")) ? readdirSync(join(f.dir, "packs")).filter((n) => n !== ".gitignore").sort() : []);
