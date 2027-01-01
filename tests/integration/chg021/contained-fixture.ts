// The contained fixture of C021-CAP-03 (`10-spec/20-capabilities/CAP-03-workspace/acceptance.md`; test plan §2.1): a temporary
// folder <tmp> with <tmp>/work/repo, a git repository with one commit and the active changes 004-demo and 005-other, and the empty
// <tmp>/outside. Every test of C021-CAP-03 gets its folder and its call from here. Before each call the containment rule is checked:
// every value that can enter a file name, joined to <tmp>/work/repo/.sdd/004-demo/packs/ and resolved by the path rules of this
// system, must lie inside <tmp>; a value that does not fails the case before the CLI or the pack writer starts.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { rebuildRegistry } from "../../../src/workspace/status.ts";
import { git } from "../cap08/git-fixture.ts";
import { runBundled, type Result } from "../cli/helpers.ts";
import { changeMd, SDD_MD } from "../workspace-fixtures.ts";

/** Folders of the two changes below `.sdd/`. */
export const CHANGE_004 = "004-demo";
export const CHANGE_005 = "005-other";

const fm = (id: string, artifact: string) => `---\nid: ${id}\nartifact: ${artifact}\n---\n\n`;

/** Files of one change in all three phase folders (C021-CAP-03: "each with files in all three phase folders"). */
function changeFiles(nnn: string): Record<string, string> {
  const c = `C${nnn}`;
  return {
    "00-ideation/ideation.md": fm(`${c}-IDEA`, "ideation") + `# Ideation of change ${nnn}\n\n## 1. Problem\n\nText.\n`,
    "10-spec/20-capabilities/CAP-01-demo/requirements.md":
      fm(`${c}-CAP-01`, "spec/requirements") +
      `### ${c}-REQ-101 — First\n- **Pattern:** ubiquitous\n- **Statement:** THE demo SHALL keep a file.\n- **Rationale:** r\n- **Priority:** Must\n`,
    "20-plan/10-strategy.md": fm(`${c}-PLAN-STRATEGY`, "plan/strategy") + `# Strategy of change ${nnn}\n\nText.\n`,
  };
}

export interface ContainedFixture {
  /** The temporary folder <tmp>, resolved (no 8.3 short names). */
  tmp: string;
  /** <tmp>/work/repo, where the commands run by default. */
  repo: string;
  /** <tmp>/outside, empty. */
  outside: string;
  /** <tmp>/work/repo/.sdd/004-demo. */
  change004: string;
  /** `packs/` of change 004, the folder every value is joined to. */
  packs: string;
  /**
   * Runs the bundled CLI after the containment check of every value in `values` (the values of `--phase`, `--name` and `--since`
   * that the case passes); `cwd` defaults to the repository.
   */
  sdd: (args: readonly string[], opts: { values: readonly string[]; cwd?: string }) => Result;
  /** Calls `call` after the containment check of `label` (C021-TS-306). */
  withLabel: <T>(label: string, call: () => T) => T;
  /** Path and SHA-256 of every file under <tmp>, sorted. */
  snapshot: () => Map<string, string>;
  /** The files under <tmp>/outside. */
  outsideFiles: () => string[];
  cleanup: () => void;
}

/** Where `value` leads when joined to `packs`, resolved by the path rules of this system (test plan §2.1 item 2). */
export function targetOf(packs: string, value: string): string {
  return resolve(join(packs, value));
}

/** True when `path` is `root` or lies below it. */
function inside(root: string, path: string): boolean {
  const r = relative(root, path);
  return r === "" || (!r.startsWith("..") && !r.startsWith(sep) && !/^[A-Za-z]:/.test(r));
}

function listFiles(root: string): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else out.push(p);
    }
  };
  walk(root);
  return out.sort();
}

/** The contained fixture. No change has a `packs/` folder. */
export function containedFixture(): ContainedFixture {
  const tmp = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-c021-contained-")));
  const repo = join(tmp, "work", "repo");
  const outside = join(tmp, "outside");
  mkdirSync(outside, { recursive: true });
  const put = (rel: string, text: string) => {
    const p = join(repo, ...rel.split("/"));
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, text);
  };
  put(".sdd/SDD.md", SDD_MD);
  for (const [nnn, folder] of [["004", CHANGE_004], ["005", CHANGE_005]] as const) {
    put(`.sdd/${folder}/change.md`, changeMd({ nnn, title: folder === CHANGE_004 ? "Demo" : "Other" }));
    for (const [file, text] of Object.entries(changeFiles(nnn))) put(`.sdd/${folder}/${file}`, text);
  }
  put(".sdd/registry.json", JSON.stringify(rebuildRegistry(join(repo, ".sdd")), null, 2) + "\n");
  git(repo, "init", "-q");
  git(repo, "config", "user.name", "Test");
  git(repo, "config", "user.email", "test@example.invalid");
  git(repo, "config", "core.autocrlf", "false");
  git(repo, "add", "-A");
  git(repo, "commit", "-q", "-m", "fixture");

  const change004 = join(repo, ".sdd", CHANGE_004);
  const packs = join(change004, "packs");
  // SDD_C021_EVIDENCE=1 prints the target of each value and the files under <tmp> before its removal, for the evidence of the
  // failing first run (test plan §5, D1).
  const evidence = process.env["SDD_C021_EVIDENCE"] === "1";
  const contain = (value: string) => {
    const target = targetOf(packs, value);
    if (evidence) console.log(`# containment: ${JSON.stringify(value)} -> <tmp>${sep}${relative(tmp, target)}`);
    assert.ok(inside(tmp, target), `containment rule: the value ${JSON.stringify(value)} leads to ${target}, outside ${tmp}; the case does not run`);
  };
  return {
    tmp,
    repo,
    outside,
    change004,
    packs,
    sdd: (args, opts) => {
      for (const v of opts.values) contain(v);
      return runBundled([...args], { cwd: opts.cwd ?? repo });
    },
    withLabel: (label, call) => {
      contain(label);
      contain(`${label}.md`);
      return call();
    },
    snapshot: () => new Map(listFiles(tmp).map((p) => [relative(tmp, p).split(sep).join("/"), createHash("sha256").update(readFileSync(p)).digest("hex")])),
    outsideFiles: () => listFiles(outside).map((p) => relative(outside, p).split(sep).join("/")),
    cleanup: () => {
      if (evidence) {
        const files = listFiles(tmp).map((p) => relative(tmp, p).split(sep).join("/")).filter((p) => !p.startsWith("work/repo/.git/"));
        console.log(`# files under <tmp> before removal (without work/repo/.git/): ${files.join(", ")}`);
      }
      rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    },
  };
}

/** The difference of two snapshots: files added, removed and changed (paths relative to <tmp>). */
export function diff(before: Map<string, string>, after: Map<string, string>): { added: string[]; removed: string[]; changed: string[] } {
  return {
    added: [...after.keys()].filter((k) => !before.has(k)),
    removed: [...before.keys()].filter((k) => !after.has(k)),
    changed: [...after.keys()].filter((k) => before.has(k) && before.get(k) !== after.get(k)),
  };
}
