// C018-TC-063, count (c) of C018-NFR-001 (C018-DOD-002): each check that the metric names has a refused case in the shell corpus, found
// by the requirement that its note names and by its command. The test prints the corpus IDs per check (C018-T-013 records them) and
// fails on a check without a case. The allowed node form beside the checks of C018-REQ-102 is printed and checked as well.
import { test } from "node:test";
import assert from "node:assert/strict";
import { type BashCase, loadBashCorpus } from "../../guards/fixture.ts";

const corpus = loadBashCorpus().filter((c) => typeof c.command === "string" && c.stdin === undefined);

interface Check {
  name: string;
  /** The requirement that the note of a case names first. */
  req: string;
  expect: "deny" | "allow";
  /** Further conditions on the case. */
  fits: (c: BashCase, command: string) => boolean;
}

const cwdIn = (folder: RegExp) => (_c: BashCase, command: string) => {
  const m = /--cwd[ =](\S+)/.exec(command);
  return m !== null && folder.test(m[1]!);
};
const writing = (command: string) => /^sdd (trace \S+ --write|status --write)|^sdd (init|archive|change |task set|defect |id next|gate approve)/.test(command);
const session = (c: BashCase) => typeof c.cwd === "string" && c.cwd !== "{repo}" && /\.sdd\/\d{3}-/.test(c.cwd);
const win = (c: BashCase) => c.platforms !== undefined && c.platforms.length === 1 && c.platforms[0] === "win32";

const CHECKS: Check[] = [
  ...(["writing", "reading"] as const).flatMap((kind) => {
    const of = (fits: Check["fits"]): Check["fits"] => (c, command) => (kind === "writing") === writing(command) && fits(c, command);
    return [
      { name: `C018-REQ-101, ${kind} subcommand, --cwd naming .sdd`, req: "C018-REQ-101", expect: "deny" as const, fits: of(cwdIn(/^\.sdd$/)) },
      { name: `C018-REQ-101, ${kind} subcommand, --cwd naming a folder below .sdd`, req: "C018-REQ-101", expect: "deny" as const, fits: of(cwdIn(/^\.sdd\/\d{3}-/)) },
      { name: `C018-REQ-101, ${kind} subcommand, --cwd naming a folder below .claude/agent-memory`, req: "C018-REQ-101", expect: "deny" as const, fits: of(cwdIn(/^\.claude\/agent-memory\/./)) },
      { name: `C018-REQ-101, ${kind} subcommand, --cwd naming a folder with its own .sdd/ below .sdd`, req: "C018-REQ-101", expect: "deny" as const, fits: of(cwdIn(/^\.sdd\/copy$/)) },
    ];
  }),
  { name: "C018-REQ-102, session folder in a change folder, bare sdd", req: "C018-REQ-102", expect: "deny", fits: (c, command) => session(c) && /^sdd /.test(command) },
  { name: "C018-REQ-102, session folder in a change folder, git", req: "C018-REQ-102", expect: "deny", fits: (c, command) => session(c) && /^git (?!--version)/.test(command) },
  { name: "C018-REQ-102, session folder in a change folder, ripwire without a path word", req: "C018-REQ-102", expect: "deny", fits: (c, command) => session(c) && /^ripwire( -\S+)+$/.test(command) },
  { name: "C018-REQ-102, session folder in a change folder, ast-grep", req: "C018-REQ-102", expect: "deny", fits: (c, command) => session(c) && /^ast-grep /.test(command) },
  { name: "C018-REQ-102, session folder in a change folder, a version probe", req: "C018-REQ-102", expect: "deny", fits: (c, command) => session(c) && / (-v|--version)$/.test(command) },
  { name: "C018-REQ-102, session folder in a change folder, the node form allowed", req: "C018-REQ-102", expect: "allow", fits: (c, command) => session(c) && /^node \S+sdd\.mjs /.test(command) },
  { name: "C018-REQ-103, ripwire path word in an agent folder", req: "C018-REQ-103", expect: "deny", fits: (_c, command) => /^ripwire (\.sdd|\.claude\/agent-memory)\S* /.test(command) },
  { name: "C018-REQ-103, ripwire path word outside the repository", req: "C018-REQ-103", expect: "deny", fits: (c, command) => /^ripwire \.\.\/\S+ /.test(command) && /outside the repository/.test(c.note ?? "") },
  { name: "C018-REQ-103, ripwire path word that does not exist", req: "C018-REQ-103", expect: "deny", fits: (c) => /names nothing/.test(c.note ?? "") },
  { name: "C018-REQ-103, ripwire path word that is a web address", req: "C018-REQ-103", expect: "deny", fits: (_c, command) => /^ripwire [a-z][a-z0-9+.-]+:\/\//.test(command) },
  { name: "C018-REQ-103, ast-grep path word in an agent folder", req: "C018-REQ-103", expect: "deny", fits: (_c, command) => /^ast-grep run .* (\.sdd|\.claude\/agent-memory)\S*$/.test(command) },
  { name: "C018-REQ-101, on Windows, --cwd of a reading subcommand the guard cannot resolve", req: "C018-REQ-101", expect: "deny", fits: (c, command) => win(c) && !writing(command) && /cannot resolve/.test(c.note ?? "") },
  { name: "C018-REQ-103, on Windows, ripwire path word the guard cannot resolve", req: "C018-REQ-103", expect: "deny", fits: (c, command) => win(c) && /^ripwire /.test(command) && /cannot resolve/.test(c.note ?? "") },
  { name: "C018-REQ-103, on Windows, ast-grep path word the guard cannot resolve", req: "C018-REQ-103", expect: "deny", fits: (c, command) => win(c) && /^ast-grep /.test(command) && /cannot resolve/.test(c.note ?? "") },
  { name: "C018-REQ-104, place added: --cwd of a reading subcommand", req: "C018-REQ-104", expect: "deny", fits: (c, command) => win(c) && /--cwd/.test(command) && !writing(command) },
  { name: "C018-REQ-104, place added: the ripwire path word", req: "C018-REQ-104", expect: "deny", fits: (c, command) => win(c) && /^ripwire /.test(command) },
  { name: "C018-REQ-104, place added: the ast-grep path words", req: "C018-REQ-104", expect: "deny", fits: (c, command) => win(c) && /^ast-grep /.test(command) },
];

test("C018-NFR-001 (c): each check that the metric names has its case in the shell corpus", (t) => {
  const missing: string[] = [];
  for (const check of CHECKS) {
    const ids = corpus
      .filter((c) => (c.note ?? "").startsWith(check.req) && c.expect === check.expect && (check.expect === "allow" || c.rule !== undefined) && check.fits(c, c.command as string))
      .map((c) => c.id);
    t.diagnostic(`${check.name}: ${ids.join(", ") || "MISSING"}`);
    if (ids.length === 0) missing.push(check.name);
  }
  t.diagnostic(`checks: ${CHECKS.length}, without a case: ${missing.length}`);
  assert.deepEqual(missing, []);
});
