// CHG-013: the reason of a refusal names the form and the spelling that passes (C013-REQ-105, C013-IF-001 "Reasons").
//   C013-T-003   the Bash rows of C013-TC-014, C013-TC-018 and C013-TC-028; C013-TC-017 and C013-TC-019
//   C013-T-004   the PowerShell rows of these, and C013-TC-015, C013-TC-016, C013-TC-029 and C013-TC-030
//
// Each scenario holds its rows here and is compared with the Examples of the spec, cell by cell. Only the text between
// "denied —" and "Allowed:" is looked at: the command before it can hold the words that a row excludes, and the list
// behind it names `node <path>/sdd.mjs`.
import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { differences } from "../integration/chg007/outline.ts";
import { examples, guardFixture, reasonOf, ruleOf, typed, WIN } from "./forms.ts";
import { openRow } from "./open-rows.ts";

const { decide } = guardFixture();

/** The shells whose rows are built. */
const BUILT = ["Bash"];

/** One test per row of a scenario, and one that compares the rows with the spec. A row of an open form is passed over. */
function scenario(ts: string, own: readonly (readonly string[])[], run: (cell: (name: string) => string, t: TestContext) => void, windowsOnly = false): void {
  const { header, rows } = examples(ts);
  const shell = header.indexOf("shell");
  const open = (r: readonly string[]) => openRow(ts, r[header.indexOf("command")]!);
  test(`${ts} — its rows equal the Examples of the spec`, () => {
    const built = rows.filter((r) => shell < 0 || BUILT.includes(r[shell]!));
    assert.deepEqual(differences(built.filter((r) => open(r) === undefined), own.filter((r) => open(r) === undefined)), []);
  });
  own.forEach((row, i) =>
    test(`${ts} row ${i + 1} — ${row.join(" | ")}`, { skip: windowsOnly && !WIN && "a case of Git Bash on Windows" }, (t) => {
      const o = open(row);
      if (o !== undefined) t.skip(`open: ${o.decides}`);
      else run((name) => row[header.indexOf(name)]!, t);
    }),
  );
}

function assertNames(reason: string, names: readonly string[], not: readonly string[]): void {
  for (const n of names) assert.ok(reason.includes(n), `the reason names ${JSON.stringify(n)}: ${reason}`);
  for (const n of not) assert.ok(!reason.includes(n), `the reason does not name ${JSON.stringify(n)}: ${reason}`);
  assert.ok(!/[\u0000-\u001f\u007f-\u00A0\u2028\u2029\uFEFF]/.test(reason), "one line, and every character shows");
}

// Rows 1 to 3: the other refusal goes first, with its own number and reason, and without advice on quoting.
scenario(
  "C013-TS-114",
  [
  ["1", "Bash", "git log $REF; git status", "002", "chained command (;)", "single quotes"],
  ["1", "Bash", "git log \"$(whoami)\" *.ts", "002", "command substitution", "single quotes"],
  ["1", "Bash", "git log $REF | tee x", "002", "piped segment \"tee x\"", "single quotes"],
  ["1", "Bash", "node /c/p/scripts/sdd.mjs lint 001 > x.txt", "002", "output redirection (>)", "drive letter"],
  ["2", "Bash", "node /c/p/scripts/sdd.mjs lint $REF", "001", "/c/p/scripts/sdd.mjs", "single quotes"],
  ["2", "Bash", "node /c/p/scripts/sdd.mjs install copilot", "001", "C:/…", "outside .sdd/"],
  ["2", "Bash", "sdd trace 001 --write --cwd /c/repo", "001", "/c/repo", "outside the repository"],
  ["2", "Bash", "sdd serena-config /c/fx-data -- x", "001", "C:/…", "single quotes"],
  ["3", "Bash", "rm *.log", "001", "rm … is not on the allowlist", "single quotes"],
  ["3", "Bash", "git diff --output=$X", "001", "git … is not on the allowlist", "single quotes"],
  ["3", "Bash", "git diff --output=$X | head -5", "002", "git … is not on the allowlist", "single quotes"],
  ["3", "Bash", "sdd install $TARGET", "001", "sdd install writes outside .sdd/", "single quotes"],
  ["3", "Bash", "sdd serena-config ~/data", "001", "an argument the guard cannot resolve (~/data)", "single quotes"],
  ["3", "Bash", "sdd trace 001 --write --cwd ~/repo", "001", "a --cwd the guard cannot resolve (~/repo)", "single quotes"],
  ],
  (cell) => {
    const d = decide(cell("shell"), typed(cell("command")));
    assert.equal(ruleOf(d), `GUARD-BASH-${cell("rule")}`);
    assertNames(reasonOf(d), [cell("names")], [cell("not")]);
  },
  true,
);

// Row 9: single quotes, or a backslash. The list of allowed commands stays the one that
// tests/integration/cli/guard-message.test.ts holds byte for byte.
const allowedList = (d: ReturnType<typeof decide>) => (d.allow ? "" : d.message.slice(d.message.lastIndexOf(". Allowed: ")));
scenario(
  "C013-TS-117",
  [
  ["1", "git log --grep=\"costs $5\"", "$5"],
  ["1", "git log \"$HOME\"", "$HOME"],
  ["2", "git log $'x'", "$'"],
  ["3", "git log --grep=\"a\\{LF}b\"", "\\U+000A"],
  ["4", "git grep x -- *.ts", "*"],
  ["5", "git log --grep={a,b}", "{a,b}"],
  ["6", "git diff ~/a.ts", "~"],
  ["6", "git log =ls", "="],
  ["7", "git log #12", "#"],
  ["4, before 1", "git log -- *.ts \"$A\"", "*"],
  ],
  (cell) => {
    const d = decide("Bash", typed(cell("command")));
    assert.equal(ruleOf(d), "GUARD-BASH-001");
    assertNames(reasonOf(d), [`\`${cell("form")}\``, "put the whole word in single quotes or, if it holds a ', a backslash before the character"], ["Bash tool", "PowerShell"]);
    assert.equal(allowedList(d), allowedList(decide("Bash", "npm install")));
  },
);

// Row 5: the command is to be written without the form.
scenario(
  "C013-TS-128",
  [
  ["8", "Bash", "sdd lint 001{NBSP}", "U+00A0"],
  ["9", "Bash", "git log --grep='a{ESC}b'", "U+001B"],
  ["8, behind 1", "Bash", "git log \"$A\"{NBSP}", "U+00A0"],
  ],
  (cell) => {
    const d = decide(cell("shell"), typed(cell("command")));
    assert.equal(ruleOf(d), "GUARD-BASH-001");
    assertNames(reasonOf(d), [`\`${cell("form")}\``, "write the command without it"], ["single quotes", "Bash tool"]);
  },
);

// The command typed again as the reason says passes.
scenario(
  "C013-TS-118",
  [
  ["2", "Bash", "node /c/p/scripts/sdd.mjs lint 001", "node C:/p/scripts/sdd.mjs lint 001"],
  ["5", "Bash", "sdd lint 001{NBSP}", "sdd lint 001"],
  ["5", "Bash", "git log --grep='a{ESC}b'", "git log --grep='ab'"],
  ["9", "Bash", "git log --grep=\"costs $5\"", "git log '--grep=costs $5'"],
  ["9", "Bash", "git log --grep=\"it's $5\"", "git log --grep=\"it's \\$5\""],
  ["9", "Bash", "git log $'x'", "git log 'x'"],
  ["9", "Bash", "git log --grep=\"a\\{LF}b\"", "git log '--grep=a\\{LF}b'"],
  ["9", "Bash", "git grep x -- *.ts", "git grep x -- '*.ts'"],
  ["9", "Bash", "git log --grep={a,b}", "git log '--grep={a,b}'"],
  ["9", "Bash", "git diff ~/a.ts", "git diff '~/a.ts'"],
  ["9", "Bash", "git log #12", "git log '#12'"],
  ],
  (cell) => {
    assert.equal(ruleOf(decide(cell("shell"), typed(cell("command")))), "GUARD-BASH-001", "the first command is denied");
    assert.deepEqual(decide(cell("shell"), typed(cell("again"))), { allow: true });
  },
  true,
);

test("C013-TS-119 — a further form is refused with its own reason", () => {
  const first = decide("Bash", 'git log -- "$A" *.ts');
  assert.equal(ruleOf(first), "GUARD-BASH-001");
  assertNames(reasonOf(first), ["`$A`"], ["`*`"]);
  const again = decide("Bash", "git log -- '$A' *.ts");
  assert.equal(ruleOf(again), "GUARD-BASH-001");
  assertNames(reasonOf(again), ["`*`"], ["$A"]);
});

// C013-IF-001, "Reasons": the form as typed, its characters that do not show as codes, cut after 40 characters.
test("the reason shows a form as typed, in one line of at most 40 characters of it", () => {
  const reason = (command: string) => /`(.*)`/s.exec(reasonOf(decide("Bash", command)))?.[1];
  assert.equal(reason(`git log ${"$" + "a".repeat(60)}`), "$" + "a".repeat(39) + "…");
  assert.equal(reason(`git log $${"a".repeat(39)}`), "$" + "a".repeat(39));
  assert.equal(reason('git log "${x y}"'), "${x y}");
  assert.equal(reason("git log {a,'b c'}"), "{a,'b c'}");
  assert.equal(reason("git log $[1+1]"), "$[1+1]");
  assert.equal(reason("git log a{b{c,d}e}f"), "{b{c,d}e}");
  assert.equal(reason("git log $5x"), "$5");
});
