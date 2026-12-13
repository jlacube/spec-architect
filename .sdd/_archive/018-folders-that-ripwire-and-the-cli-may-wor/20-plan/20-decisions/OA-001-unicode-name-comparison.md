---
id: C018-OA-001
artifact: plan/option-analysis
change: CHG-018
phase: 20-plan
status: draft
title: "Unicode data for the comparison of names"
---

# C018-OA-001 — Unicode data for the comparison of names

## Problem

C018-COMP-001 compares a path segment with one of six names (`.sdd`, `.claude`, `agent-memory`, `.git`, `HEAD`, `.gitattributes`)
as `10-spec/spec.md`, Requirements, "Names" defines it: each character counts as its Unicode simple uppercase, and a character
that Unicode marks as default-ignorable counts as absent. The spec fixes the results (C018-TS-148, C018-TS-149), that the
comparison reads no platform (C018-DOD-013) and that it exists once (C018-CON-01). It leaves open where the code gets its Unicode
data. Open: the mechanism for the uppercase and for the default-ignorable characters.

What binds the choice (read at commit `256cc5c`):

- **Simple, not full.** `String.prototype.toUpperCase()` applies the full mapping, so `ß` gives `SS`; C018-COMP-001
  (Responsibility) says the simple mapping is meant where the two differ.
- **Dependencies.** The constitution (Forbidden technologies) forbids runtime npm packages that are not bundled into
  `scripts/sdd.mjs`, and bundled packages outside the licence allowlist (MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0, 0BSD).
  The project has no runtime dependency today (`package.json:24-32`, devDependencies only).
- **Determinism.** Principle 2 asks for exact results. The supported runtimes are Node 20 and later (`package.json:8-10`), which carry
  different Unicode versions.
- **Unicode in the bundle.** The guards already use Unicode property escapes (`src/hooks/guard-bash.ts:352-353`, `\p{L}`, `\p{Nd}`),
  so the bundle already needs a Node whose regular expressions know Unicode properties.
- **What can match.** The six names hold only ASCII letters, `.` and `-`. A segment matches only if each of its characters
  that stays maps to one of these. Besides the ASCII letters, two code points have an ASCII letter as their simple uppercase:
  U+0131 `ı` (to `I`) and U+017F `ſ` (to `S`). Both stand in the rows of C018-TS-148 and C018-TS-149. This list is read from the
  Unicode case tables, not run here; confidence medium.

Out of scope: the module's file name, which the plan names (C018-COMP-001, Name); the three readings of a path (C018-IF-001, "The
test for an agent folder"); which spellings NTFS opens as one name (fact 4 of C018-NFR-002).

## Criteria

| Criterion | Weight |
|---|---|
| Faithful to "Names" | 30% |
| Same result on every system | 25% |
| No new dependency or licence | 15% |
| Reviewable for C018-DOD-013 | 20% |
| Low upkeep across Unicode versions | 10% |

- **Faithful to "Names":** the result equals the definition for every segment and each of the six names, the rows of C018-TS-148
  and C018-TS-149 included.
- **Same result on every system:** the result depends on no platform and on no Node version from 20 on.
- **No new dependency or licence:** nothing added to the bundle that the constitution's dependency rules must clear.
- **Reviewable for C018-DOD-013:** a reviewer who did not write it can check the comparison against the definition in minutes.
- **Low upkeep across Unicode versions:** nothing to regenerate or update when Unicode or Node changes.

## Candidates

- **A — Built-in mapping:** per code point `toUpperCase()`, the code point kept as it is where the result has more than one code
  point; default-ignorable code points dropped by the property escape `\p{Default_Ignorable_Code_Point}`.
- **D — Fold to the letters of the names:** ASCII letters by the ASCII rule, U+0131 to `I` and U+017F to `S`, every other code point
  as it is; default-ignorable code points dropped by the same property escape as A.
- **B — Generated tables:** the simple uppercase mapping and the default-ignorable ranges generated from the Unicode Character
  Database of a pinned version into a data module, with the generator script in the repository.
- **E — Compatibility normalisation:** NFKC, then `toUpperCase()`, default-ignorable code points dropped.
- **C — Bundled package:** an npm package for Unicode case mapping and properties, bundled by esbuild.

## Scores

| Candidate | Faithful to "Names" | Same result on every system | No new dependency or licence | Reviewable for C018-DOD-013 | Low upkeep across Unicode versions | Weighted |
|---|---|---|---|---|---|---|
| A — Built-in mapping | 5 | 4 | 5 | 4 | 5 | 4.55 |
| D — Fold to the letters of the names | 5 | 4 | 5 | 3 | 4 | 4.25 |
| B — Generated tables | 5 | 5 | 2 | 2 | 2 | 3.65 |
| E — Compatibility normalisation | 1 | 4 | 5 | 4 | 5 | 3.35 |
| C — Bundled package | 3 | 5 | 1 | 2 | 3 | 3.00 |

- **A:** *Faithful 5*: where the full mapping expands, the simple mapping of every code point that could reach a letter of the
  names is the code point itself (`ß`, `ﬆ`, `ŉ`). The rule departs from the simple mapping only for 27 Greek letters with a
  subscript iota, whose simple uppercase is another Greek letter, which matches no name. *Same 4*: no platform is read; the
  Unicode data is that of the running Node. The code points that can make a segment match, ASCII letters, U+0131, U+017F and the
  default-ignorable set, are the same in the Unicode versions of Node 20 and later; that is an argument, not a construction.
  *Dependency 5*: built-ins only, of the kind the bundle already uses. *Review 4*: about five lines that read like the definition.
  The reviewer must accept the rule for an expanding result. *Upkeep 5*: Node carries the data.
- **D:** *Faithful 5*: equal results for the six names, if the two non-ASCII code points are all there are. *Review 3*: the code does
  not read like the definition; the reviewer checks an equivalence argument and needs a test that sweeps every code point to trust
  it. *Upkeep 4*: a hand list, stable in practice, checked by that sweep.
- **B:** *Same 5*: pinned by construction. *Dependency 2*: Unicode Character Database files are under the Unicode licence, which the
  allowlist does not name, so derived data in the bundle needs a decision of P-01. *Review 2*: thousands of table rows; the reviewer
  checks the generator, not the data. *Upkeep 2*: regenerated for each Unicode version.
- **E:** *Faithful 1*: wider than the definition. Fullwidth letters (`．ｓｄｄ`) and ligatures would match, which "Names" does not
  say, so its scenarios would no longer state the rule.
- **C:** *Faithful 3*: no package was searched; a package that offers case folding or the full mapping, rather than the simple
  uppercase mapping, differs from the definition (U+212A KELVIN SIGN folds to `k`), so equality with it again rests on an argument. *Dependency 1*: a first runtime dependency of the
  bundle, with its licence and size, for what the built-ins do.

## Sensitivity

A leads D by 0.30: 0.20 from "Reviewable" and 0.10 from "Low upkeep". If D also replaced the property escape by a fixed list of
default-ignorable ranges, its "Same result" would rise to 5 (+0.25, to 4.50), within 0.05 of A. The tie-breaker would then be
reviewability: A reads as the definition, D as an optimisation of it. With the present scores the ranking flips only with a new
criterion, "independent of the runtime's case tables", on which D scores 5 and A 4, weighted above about 23%. That weight is
implausible, since the code points that matter have the same mapping in every Unicode version that Node 20 and later carry. B rises above A only if "Same result" counts for more than about 60%.

## Presented

1. A — Built-in mapping (Recommended)
2. D — Fold to the letters of the names
3. B — Generated tables

## Recommendation

**A.** It states the definition in the built-ins that the bundle already relies on, adds no dependency and reads no platform. A
leads D by 0.30, more than 0.10, so no near tie.

## Rejected

- E — Compatibility normalisation: matches spellings that Requirements, "Names" does not define; it would need a revision of the
  approved spec.
- C — Bundled package: adds the first runtime dependency of the bundle, and a licence and size review, for what the built-ins do;
  a package that folds case, rather than mapping to the simple uppercase, differs from the definition.
