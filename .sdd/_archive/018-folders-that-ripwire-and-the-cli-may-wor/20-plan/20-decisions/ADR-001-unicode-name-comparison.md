---
id: C018-ADR-001
artifact: plan/adr
change: CHG-018
phase: 20-plan
status: proposed
---
# C018-ADR-001 — The comparison of names uses the built-in Unicode data of Node

## Context and problem

C018-COMP-001 holds the one comparison of the six names of `10-spec/spec.md`, Requirements, "Names" (C018-CON-01). The bash
guard core uses it for every place of C018-IF-001, the path guard core for C018-IF-002, and the walk of the gate commit for
C018-IF-003 (C018-ADR-002). The spec fixes what it gives: each character counts as its Unicode simple uppercase, a default-ignorable
character counts as absent, and the result is the same whatever platform the process reports (C018-TS-148, C018-TS-149,
C018-DOD-013). It does not say where the Unicode data comes from. `String.prototype.toUpperCase()` applies the full mapping
(`ß` gives `SS`), which C018-COMP-001 rules out, and the constitution's dependency rules bind any package. Without a decision an
implementer chooses alone, and C018-DOD-013's reviewer has no stated rule to check the code against.

Settled by the spec and not decided here: the comparison takes no platform. An injectable `platform` parameter would be a
platform input, which C018-DOD-013 excludes (`process.platform`, `IS_WINDOWS` or the option `windows`). The module lies in
`src/io/` beside `src/io/paths.ts`, and the plan names its file (Architecture notes; C018-COMP-001).

## Considered options

`OA-001-unicode-name-comparison.md` (C018-OA-001) scores five candidates and presents three:

- **A — Built-in mapping** (recommended, 4.55): `toUpperCase()` per code point, kept where it expands; default-ignorables dropped
  by the property escape `\p{Default_Ignorable_Code_Point}`.
- **D — Fold to the letters of the names** (4.25): ASCII letters, U+0131 and U+017F by a fixed list; the same property escape.
- **B — Generated tables** (3.65): simple uppercase and default-ignorable ranges generated from a pinned Unicode version.

## Decision outcome

**A.** The comparison states the definition with the built-ins that the bundle already relies on
(`src/hooks/guard-bash.ts:352-353`), adds no dependency and reads no platform. A leads D by 0.30, so no near tie.

1. **Fold.** `fold(s)` takes the code points of `s` in order, by code point and not by UTF-16 unit. It leaves out each one that
   `/\p{Default_Ignorable_Code_Point}/u` matches. It maps each other one by `toUpperCase()` when the result is one code point, and
   keeps it as it is when the result is longer. Never `toLocaleUpperCase()`, whose result depends on the locale (Turkish `i`).
   No Unicode normalisation: "Names" names none.
2. **Comparison.** A segment counts as a name when `fold(segment) === fold(name)`. The six names are constants of the module
   (C018-COMP-001, Owned data). The function takes no platform and no option, and calls nothing that reads one.
3. **Sweep test.** A unit test beside C018-TS-148 and C018-TS-149 runs `fold()` over every code point. It asserts that only the
   ASCII letters, U+0131 and U+017F fold to an ASCII letter, and only `.` and `-` fold to `.` or `-`. That pins, on the Node that
   runs the tests, the argument that item 1 equals the simple mapping for the six names (C018-OA-001, Problem).

## Consequences

- Good: no runtime dependency and no licence question (constitution, Forbidden technologies). About five lines that C018-DOD-013's
  reviewer can hold against the definition.
- Good: the result does not depend on the platform by construction. C018-TS-148 and C018-TS-149 can load the module in child
  processes whose `process.platform` is redefined before the import, and the three results can differ only if the comparison
  read the platform.
- Bad: for a code point that can match no name, the result depends on the Unicode version of the running Node. The rule of item 1
  keeps 27 Greek letters with a subscript iota as they are, where the simple mapping gives another Greek letter; neither affects
  the six names, and the sweep test of item 3 would show a change that did.
- Risk: a Node built without Unicode property support cannot load the bundle. It cannot today either
  (`src/hooks/guard-bash.ts:352`), so this adds no requirement.
- Components: C018-COMP-001, and through it C018-COMP-002, C018-COMP-004 and C018-COMP-005. Constraints: C018-CON-01,
  C018-CON-05.
- Follow-up for the plan: the sweep test of item 3 as a test case of the task that builds C018-COMP-001.
