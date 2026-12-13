// `sdd gate approve --commit` (C001-REQ-816, C001-REQ-817): the approval is committed together with the
// change folder and the workspace status files — never anything else. The preconditions are checked
// before the approval is recorded, so a refusal leaves the workspace unchanged.
import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, readdirSync, type Stats } from "node:fs";
import { join, relative } from "node:path";
import { CliError } from "../cli/errors.ts";
import { coded, GIT, HEAD, sameName } from "../io/agent-folder.ts";
import { nativeExecutable } from "../io/paths.ts";

/**
 * Runs `git` in `root`: the first native match on PATH, started by its absolute path without a shell
 * (C002-IF-007 §Executable lookup, C002-CON-17). No native match fails as a missing git does, so the first
 * precondition gives ERR-CLI-018 `not a git repository`.
 */
function git(root: string, args: string[]): { ok: boolean; out: string } {
  const exe = nativeExecutable("git");
  if ("error" in exe) return { ok: false, out: exe.error };
  const r = spawnSync(exe.file, args, { cwd: root, encoding: "utf8", windowsHide: true });
  return { ok: !r.error && r.status === 0, out: `${r.stdout ?? ""}${r.stderr ?? ""}`.trim() };
}

const refuse = (reason: string) => new CliError("ERR-CLI-018", { reason });

/**
 * The walk of C018-ADR-002 (C018-REQ-107, C018-IF-003): from the change folder down, depth first, names in code-point order (the
 * comparator of `src/gate/hash.ts`), kinds by `lstatSync()`, no link entered. An entry whose name counts as `.git` (any kind), or as
 * `HEAD` when it is a file or a link, ends the walk with row 19; a folder that cannot be read ends it with row 20 (fail closed).
 */
function walkChange(root: string, changeDir: string): void {
  // <entry>: relative to the workspace root, with `/`, and with what does not show coded (spec, "Refusal texts", placeholders).
  const shown = (p: string) => coded(relative(root, p).split("\\").join("/"));
  const walk = (dir: string): void => {
    let names: string[];
    try {
      names = readdirSync(dir);
    } catch {
      throw refuse(`cannot read ${shown(dir)} in the change folder`);
    }
    names.sort((a, b) => Buffer.compare(Buffer.from(a, "utf8"), Buffer.from(b, "utf8")));
    for (const name of names) {
      const p = join(dir, name);
      let s: Stats;
      try {
        s = lstatSync(p);
      } catch {
        throw refuse(`cannot read ${shown(p)} in the change folder`);
      }
      if (sameName(name, GIT) || (sameName(name, HEAD) && !s.isDirectory()))
        throw refuse(`the change folder holds ${shown(p)}, with which git takes a folder for a repository; move it out of the change folder`);
      if (s.isDirectory()) walk(p);
    }
  };
  walk(changeDir);
}

/**
 * Throws ERR-CLI-018 while the change folder holds a repository entry (checked first, before any git call), or unless `root` is a git
 * work tree with a committer identity and nothing staged.
 */
export function commitPreconditions(root: string, changeDir: string): void {
  walkChange(root, changeDir);
  if (!git(root, ["rev-parse", "--is-inside-work-tree"]).ok) throw refuse("not a git repository");
  if (!git(root, ["var", "GIT_COMMITTER_IDENT"]).ok) throw refuse("git has no committer identity (set user.name and user.email)");
  const staged = git(root, ["diff", "--cached", "--name-only"]);
  if (!staged.ok) throw refuse("cannot read the git index");
  if (staged.out !== "") throw refuse(`other changes are staged: ${staged.out.split("\n").slice(0, 5).join(", ")}`);
}

/** Commits the change folder, `.sdd/SDD.md` and `.sdd/registry.json` with `message`; returns the short sha. */
export function commitApproval(root: string, changeDir: string, message: string): string {
  const paths = [relative(root, changeDir), ".sdd/SDD.md", ".sdd/registry.json"].filter((p) => existsSync(join(root, p))).map((p) => p.split("\\").join("/"));
  const add = git(root, ["add", "--", ...paths]);
  if (!add.ok) throw refuse(`approval recorded, but git add failed: ${add.out}`);
  const commit = git(root, ["commit", "-q", "-m", message, "--", ...paths]);
  if (!commit.ok) throw refuse(`approval recorded, but git commit failed: ${commit.out}`);
  return git(root, ["rev-parse", "--short", "HEAD"]).out;
}
