// CHG-013: the reason of a refusal names the form and the spelling that passes (C013-REQ-105, C013-IF-001 "Reasons").
//   C013-T-003   the Bash rows of C013-TC-014, C013-TC-018 and C013-TC-028; C013-TC-017 and C013-TC-019
//   C013-T-004   the PowerShell rows of these, and C013-TC-015, C013-TC-016, C013-TC-029 and C013-TC-030
//
// Each scenario holds its rows here and is compared with the Examples of the spec, cell by cell. Only the text between
// "denied —" and "Allowed:" is looked at: the command before it can hold the words that a row excludes, and the list
// behind it names `node <path>/sdd.mjs`.
import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { repoRoot } from "../helpers.ts";
import { differences } from "../integration/chg007/outline.ts";
import { examples, guardFixture, reasonOf, ruleOf, typed, WIN } from "./forms.ts";
import { openRow } from "./open-rows.ts";

const { decide } = guardFixture();

/** One test per row of a scenario, and one that compares the rows with the spec. A row of an open form is passed over. */
function scenario(ts: string, own: readonly (readonly string[])[], run: (cell: (name: string) => string, t: TestContext) => void, windowsOnly = false): void {
  const { header, rows } = examples(ts);
  const open = (r: readonly string[]) => openRow(ts, r[header.indexOf("command")]!);
  test(`${ts} — its rows equal the Examples of the spec`, () => {
    assert.deepEqual(differences(rows.filter((r) => open(r) === undefined), own.filter((r) => open(r) === undefined)), []);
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
  ["1", "PowerShell", "sdd lint \"$x\" | head -5", "002", "pipe in PowerShell", "single quotes"],
  ["1", "PowerShell", "sdd lint {a,b}", "002", "script block or subexpression", "single quotes"],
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
  ["3", "PowerShell", "git log \"$x\"", "001", "git … is not on the allowlist", "single quotes"],
  ["3", "PowerShell", "node \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\" lint 001", "001", "node … is not on the allowlist", "single quotes"],
  ["3", "PowerShell", "node.exe \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\" lint 001", "001", "node.exe … is not on the allowlist", "single quotes"],
  ],
  (cell) => {
    const d = decide(cell("shell"), typed(cell("command")));
    assert.equal(ruleOf(d), `GUARD-BASH-${cell("rule")}`);
    assertNames(reasonOf(d), [cell("names")], [cell("not")]);
  },
  true,
);

// Row 4: PowerShell has no spelling; the Claude Code hook names the Bash tool. Each row goes through the bundled
// `sdd guard-bash`, because only there it shows that the hook gives its name.
function bundled(tool: string, command: string): { status: number | null; message: string } {
  const dir = mkdtempSync(join(tmpdir(), "sdd-reasons-"));
  try {
    mkdirSync(join(dir, ".sdd"));
    const call = { session_id: "s", hook_event_name: "PreToolUse", cwd: dir, agent_type: "architect:sdd-cartographer", tool_name: tool, tool_input: { command } };
    const r = spawnSync(process.execPath, [join(repoRoot(), "plugins", "architect", "scripts", "sdd.mjs"), "guard-bash"], { cwd: dir, input: JSON.stringify(call), encoding: "utf8" });
    return { status: r.status, message: r.stderr.trimEnd() };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
scenario(
  "C013-TS-115",
  [
  ["8", "sdd lint 'say \"hi\"'", "\""],
  ["9", "sdd lint ''", "''"],
  ["10", "sdd lint 001 --cwd 'C:\\my repo\\'", "\\"],
  ["17", "sdd lint '--%'", "--%"],
  ["17, also 4", "sdd lint 001 --% x", "--%"],
  ["17, behind 16", "sdd lint '~/x' '--%'", "--%"],
  ["9, behind 11", "sdd lint \"R&D\" ''", "''"],
  ["9, before 11", "sdd lint '' \"R&D\"", "''"],
  ["1, in a word with 7a", "sdd lint \"it’s $5\"", "’"],
  ["7a, in a word with 7b", "sdd lint 'say “it’s”'", "’"],
  ["7a, in a word with \"$(\"", "sdd lint 'it’s $(x)'", "’"],
  ],
  (cell) => {
    const r = bundled("PowerShell", typed(cell("command")));
    assert.equal(r.status, 2, r.message);
    const d = { allow: false as const, message: r.message };
    assert.equal(ruleOf(d), "GUARD-BASH-001");
    const said = `PowerShell has no spelling that passes \`${cell("form")}\` on unchanged in this command; write the text without it`;
    assertNames(reasonOf(d), [said, "give it as it stands to the Bash tool, where this session has it"], ["single quotes", "double quotes"]);
    // A caller that gives no name gets no advice on a tool.
    const unnamed = decide("PowerShell", typed(cell("command")), undefined, { caller: undefined });
    assert.equal(reasonOf(unnamed), said);
  },
);

// Row 6: the start file of `sdd`.
scenario(
  "C013-TS-129",
  [
  ["11", "sdd lint \"R&D\"", "&"],
  ["11", "sdd lint a^b", "^"],
  ["12", "sdd lint \"from 50% to 80%\"", "% to 80%"],
  ["13", "sdd lint \"a{LF}b\"", "U+000A"],
  ["11, behind 1", "sdd lint \"$x\" \"R&D\"", "&"],
  ["16", "sdd lint '~/x'", "~"],
  ["16, also 3", "sdd lint 001 --cwd ~/repo", "~"],
  ["16, with a 7a mark", "sdd lint \"~/it’s\"", "~"],
  ],
  (cell) => {
    const d = decide("PowerShell", typed(cell("command")));
    assert.equal(ruleOf(d), "GUARD-BASH-001");
    assertNames(reasonOf(d), [`\`${cell("form")}\``, "type `node <path>/sdd.mjs …` in place of `sdd …`, or write the text without it"], ["single quotes", "Bash tool"]);
  },
);

// Row 7: double quotes.
scenario(
  "C013-TS-130",
  [
  ["7a", "sdd lint 'it’s'", "’"],
  ["7a", "sdd lint it’s", "’"],
  ["7a, before 1", "sdd lint 'it’s' \"$x\"", "’"],
  ["2, in a word with 7a", "sdd lint a,it’s", ","],
  ],
  (cell) => {
    const d = decide("PowerShell", typed(cell("command")));
    assert.equal(ruleOf(d), "GUARD-BASH-001");
    assertNames(reasonOf(d), [`\`${cell("form")}\``, "put the whole word in double quotes"], ["single quotes", "Bash tool"]);
  },
);

// Row 8: single quotes.
scenario(
  "C013-TS-116",
  [
  ["1", "sdd lint \"$x\"", "$x"],
  ["1", "sdd lint \"${x}\"", "${x}"],
  ["2", "sdd lint 001,002", ","],
  ["3", "sdd lint 001 #x", "#"],
  ["4", "sdd lint 001 -- x", "--"],
  ["5", "sdd lint -x:y", "-x:y"],
  ["6", "sdd lint 'a'b", "'b"],
  ["7b", "sdd lint \"“x”\"", "“"],
  ["2, before 1", "sdd lint 00* \"$x\"", "*"],
  ],
  (cell) => {
    const d = decide("PowerShell", typed(cell("command")));
    assert.equal(ruleOf(d), "GUARD-BASH-001");
    assertNames(reasonOf(d), [`\`${cell("form")}\``, "put the whole word in single quotes, with each ' in it doubled"], ["Bash tool"]);
  },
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
  ["15", "PowerShell", "sdd lint 001{FEFF}", "U+FEFF"],
  ["14", "PowerShell", "sdd lint 'a{NUL}b'", "U+0000"],
  ["14", "PowerShell", "node C:/p/scripts/sdd.mjs lint 'a{NUL}b'", "U+0000"],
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
  ["6", "PowerShell", "sdd lint \"R&D\"", "node C:/p/scripts/sdd.mjs lint \"R&D\""],
  ["6", "PowerShell", "sdd lint '~/x'", "node C:/p/scripts/sdd.mjs lint '~/x'"],
  ["6", "PowerShell", "sdd lint \"~/it’s\"", "node C:/p/scripts/sdd.mjs lint \"~/it’s\""],
  ["7", "PowerShell", "sdd lint 'it’s'", "sdd lint \"it’s\""],
  ["8", "PowerShell", "node C:/p/scripts/sdd.mjs lint ~/x", "node C:/p/scripts/sdd.mjs lint '~/x'"],
  ["8", "PowerShell", "sdd lint \"“x”\"", "sdd lint '“x”'"],
  ["8", "PowerShell", "sdd lint \"$x\"", "sdd lint '$x'"],
  ["8", "PowerShell", "sdd lint \"it's $5\"", "sdd lint 'it''s $5'"],
  ["8", "PowerShell", "sdd lint 001,002", "sdd lint '001,002'"],
  ["8", "PowerShell", "sdd lint 001 #x", "sdd lint 001 '#x'"],
  ["8", "PowerShell", "sdd lint 001 -- x", "sdd lint 001 '--' x"],
  ["8", "PowerShell", "sdd lint -x:y", "sdd lint '-x:y'"],
  ["8", "PowerShell", "sdd lint 'a'b", "sdd lint 'ab'"],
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
  // Bash reads on behind a } that no , or .. precedes.
  assert.equal(reason("git log {a},b}c"), "{a},b}");
  assert.equal(reason("git log {{}},}"), "{{}},}");
});

// A form of the record, docs/spikes/S-09-shell-words.md, list C: it gets the advice that the record shows to work.
test("C013-TS-111 — the reason for a full stop directly before the quote at the start of a word advises quotes that keep the word", () => {
  const first = decide("PowerShell", "sdd lint .'q'");
  assertNames(reasonOf(first), ["`.'`", "put the whole word in single quotes, with each ' in it doubled"], ["Bash tool"]);
  assert.deepEqual(decide("PowerShell", "sdd lint '.q'"), { allow: true });
  const marked = decide("PowerShell", 'sdd lint ."it’s"');
  assertNames(reasonOf(marked), ['`."`', "put the whole word in double quotes"], ["single quotes"]);
  assert.deepEqual(decide("PowerShell", 'sdd lint ".it’s"'), { allow: true });
  for (const c of ["sdd lint ./a", "sdd lint ..", "sdd lint .sdd/a"]) assert.deepEqual(decide("PowerShell", c), { allow: true }, c);
});
