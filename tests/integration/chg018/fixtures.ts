// The fixtures of the scenarios of the gate commit and the archive of CHG-018 (plan, "Test mapping", "Test data"):
//   G2    "A change ready for G2": the fixture of C001-TS-819 (gitWorkspace() of tests/integration/cap08/git-fixture.ts) with change 001
//         in .sdd/001-x, a folder {outside} beside it and a pre-commit hook that writes "ran" to {outside}/hook.txt;
//   L019  an active lite change 019 (folder 019-x, or the folder given), built on tests/integration/cap09/archive-fixture.ts.
// Both are made in temporary folders outside the repository and removed after the test.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { phaseHash, recordApproval } from "../../../src/gate/hash.ts";
import { splitFrontmatter } from "../../../src/model/frontmatter.ts";
import { plan } from "../cap06/plan-fixture.ts";
import { git } from "../cap08/git-fixture.ts";
import { inventoryStub } from "../cap09/archive-fixture.ts";
import { makeWorkspace, minimalChange, REBUILD } from "../cli/helpers.ts";
import { changeMd, SDD_MD } from "../workspace-fixtures.ts";

export interface G2 {
  root: string;
  /** The change folder `.sdd/001-x`. */
  dir: string;
  /** `{outside}`: a folder beside the repository, not inside it. */
  outside: string;
  cleanup: () => void;
}

/** The files of the fixture of C001-TS-819 with change 004 renamed to change 001 (folder, IDs and change.md). */
function renamed(files: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(files).map(([k, v]) => [k.replace(".sdd/004-x/", ".sdd/001-x/"), v === REBUILD ? v : v.replaceAll("CHG-004", "CHG-001").replaceAll("C004-", "C001-")]),
  );
}

/** "A change ready for G2" with change 001, everything committed once, with the pre-commit hook of C018-TS-130 and C018-TS-132. */
export function g2(): G2 {
  const top = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-c018-g2-")));
  const outside = join(top, "outside");
  mkdirSync(outside);
  const ws = makeWorkspace(
    renamed({
      ...minimalChange(),
      ...plan(),
      ".sdd/004-x/00-ideation/ideation.md": "---\nid: C004-IDEA\nartifact: ideation\nstatus: approved\n---\n# Ideation\n\nThe idea.\n",
    }),
  );
  const dir = join(ws.root, ".sdd", "001-x");
  const line = (p: string) => (p === "00-ideation" ? `  ${p}: { status: approved, approved_hash: "${phaseHash(dir, p).hash}", approved_at: 2026-10-11, approved_by: p01 }` : `  ${p}: { status: draft }`);
  writeFileSync(join(dir, "change.md"), ["---", "id: CHG-001", "title: x", "profile: full", "status: active", "phases:", ...["00-ideation", "10-spec", "20-plan"].map(line), "---", "# CHG-001", ""].join("\n"));
  recordApproval(dir, "00-ideation", "2026-10-11");
  writeFileSync(join(ws.root, "src-app.ts"), "export const a = 1;\n");
  git(ws.root, "init", "-q");
  git(ws.root, "config", "user.name", "Test");
  git(ws.root, "config", "user.email", "test@example.invalid");
  git(ws.root, "add", "-A");
  git(ws.root, "commit", "-q", "-m", "fixture");
  // The hook runs on the passing commit only; its file shows whether git committed (C018-AC-107.2).
  writeFileSync(join(ws.root, ".git", "hooks", "pre-commit"), `#!/bin/sh\necho ran > "${join(outside, "hook.txt").split("\\").join("/")}"\n`, { mode: 0o755 });
  return {
    root: ws.root,
    dir,
    outside,
    cleanup: () => {
      ws.cleanup();
      rmSync(top, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    },
  };
}

/** sha256 of every entry under `.sdd/` (path, kind and file content), links read as links and never followed. */
export function sddHash(root: string): string {
  const h = createHash("sha256");
  const walk = (d: string) => {
    for (const n of readdirSync(d).sort()) {
      const p = join(d, n);
      const s = lstatSync(p);
      h.update(relative(root, p) + "\0");
      if (s.isSymbolicLink()) h.update("link\0");
      else if (s.isDirectory()) walk(p);
      else h.update(readFileSync(p)).update("\0");
    }
  };
  walk(join(root, ".sdd"));
  return h.digest("hex");
}

/** What a refused run must leave as it was: the files under `.sdd/`, `git status` and the number of commits. */
export function state(root: string): { sdd: string; status: string; commits: string } {
  return { sdd: sddHash(root), status: git(root, "status", "--porcelain", "--ignored"), commits: git(root, "rev-list", "--count", "HEAD") };
}

/** The status of a phase in change.md. */
export function phaseStatus(dir: string, phase: string): string {
  const phases = splitFrontmatter(readFileSync(join(dir, "change.md"), "utf8")).data?.["phases"] as Record<string, { status: string }>;
  return phases[phase]!.status;
}

/** Runs `icacls` (Windows) and fails on a non-zero exit. */
export function icacls(...args: string[]): void {
  const r = spawnSync("icacls", args, { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`icacls ${args.join(" ")}: ${r.stdout}${r.stderr}`);
}

const H = "sha256:" + "a".repeat(64);
const approved = { status: "approved", approved_hash: H, approved_at: "2026-10-01", approved_by: "p01" };

/** A YAML scalar in single quotes: the value as written, backslashes included. */
const quoted = (v: string) => `'${v.replaceAll("'", "''")}'`;

/**
 * L019: active lite change 019 in `.sdd/<folder>` with one ADDED requirement in `10-spec/spec.md`, `capability` set to `capability` (no key
 * when undefined), one task `done` (or `taskStatus`), G3 approved (or `planStatus`) and the defects given.
 */
export function l019(o: { capability?: string; folder?: string; planStatus?: string; defects?: { id: string; status: "open" | "closed" }[] } = {}): { root: string; dir: string; cleanup: () => void } {
  const folder = o.folder ?? "019-x";
  const d = `.sdd/${folder}`;
  const files: Record<string, string> = {
    ".sdd/SDD.md": SDD_MD,
    ".sdd/registry.json": REBUILD,
    [`${d}/change.md`]: changeMd({
      nnn: "019",
      profile: "lite",
      phase: "20-plan",
      phases: { "00-ideation": approved, "10-spec": approved, "20-plan": o.planStatus ? { status: o.planStatus } : approved },
      defects: (o.defects ?? []).map((x) => ({ id: x.id, ref: "C019-REQ-001", summary: "s", reporter: "p01", date: "2026-10-05", status: x.status })),
    }),
    [`${d}/10-spec/spec.md`]: [
      "---",
      "id: C019-SPEC",
      "artifact: spec/lite",
      ...(o.capability === undefined ? [] : [`capability: ${quoted(o.capability)}`]),
      "---",
      "# Spec",
      "",
      "### C019-REQ-001 — Export",
      "- **Delta:** ADDED",
      "- **Statement:** THE app SHALL export CSV.",
      "- **Acceptance:** C019-AC-001.1",
      "",
      "#### C019-AC-001.1 — Export",
      "```gherkin",
      "Scenario: C019-TS-001 — export",
      "  Given data",
      "  When exported",
      "  Then CSV",
      "```",
      "",
    ].join("\n"),
    [`${d}/20-plan/plan.md`]: [
      "---", 'id: "C019-PLAN"', "artifact: plan/lite", 'change: "CHG-019"', "phase: 20-plan", "status: draft", "---", "# CHG-019 — Plan (lite)", "", "## Tasks", "",
      "### C019-T-001 — Export", "- **Status:** done", "- **Implements:** C019-REQ-001", "- **Estimate:** S", "",
    ].join("\n"),
    ".sdd/_living/CAP-billing.md": inventoryStub("billing"),
  };
  const ws = makeWorkspace(files);
  return { root: ws.root, dir: join(ws.root, ...d.split("/")), cleanup: ws.cleanup };
}

/** Every path under the root (files and folders, relative, with `/`) and a hash of each file, to show nothing was written or created. */
export function listing(root: string): string[] {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const n of readdirSync(d).sort()) {
      const p = join(d, n);
      const rel = relative(root, p).split("\\").join("/");
      if (lstatSync(p).isDirectory()) {
        out.push(rel + "/");
        walk(p);
      } else out.push(`${rel} ${createHash("sha256").update(readFileSync(p)).digest("hex")}`);
    }
  };
  walk(root);
  return out;
}
