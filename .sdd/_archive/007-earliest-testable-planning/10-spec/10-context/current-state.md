---
id: "C007-SPEC-CTX-04"
artifact: spec/context/current-state
change: "CHG-007"
phase: 10-spec
status: draft
---
# Current state

## Repository baseline (2026-11-23)

Evidence entries E-01 … E-42: [baseline survey](../../00-ideation/evidence/baseline-survey.md), commit `b897028`; they hold
at HEAD with the qualifications of `../evidence/spec-evidence.md` §1. Entries from E-43: that file (cartographer, this
phase), commit `7bae733`. The behaviour itself is described there and in the living requirements; this table only points
to it.

| Area | Evidence | Living requirements | Capability |
|---|---|---|---|
| Planner rules for strategy, milestones and task order; planner agent | E-01, E-02, E-03, E-04, E-07, E-172 | C001-REQ-601, C001-REQ-608 | C007-CAP-01 |
| Phase procedure: test plan after the work breakdown | E-06 | C001-REQ-609 (test plan content) | C007-CAP-01 |
| Strategy and task templates; milestone IDs | E-08, E-09, E-74, E-142, E-158 to E-168 | C001-REQ-601, C001-REQ-602, C001-REQ-603 | C007-CAP-01 |
| Hand-off templates; how an implementer walks the list; who runs the archive task | E-10, E-15, E-16, E-22, E-27, E-127 to E-138, E-157, E-202 to E-205, E-246 | C001-REQ-616, C001-REQ-617 | C007-CAP-01 |
| Lite plan template and how the lint reads it | E-11, E-99 to E-111, E-125, E-252 | C001-REQ-618 | C007-CAP-01 |
| Plan lint rules; plan state a rule can read; IDs that the lint reads, also in comments | E-14, E-17 to E-23, E-26, E-55 to E-72, E-79 to E-83, E-92, E-123, E-139 to E-141, E-222, E-248 to E-250 | C001-REQ-601, C001-REQ-603, C001-REQ-605, C001-REQ-606, C001-REQ-607, C005-REQ-108 | C007-CAP-01 |
| Places for evidence; the approval hash | E-143 to E-156 | C005-REQ-117, C005-REQ-121 | C007-CAP-01 |
| DoD items of a change and of the constitution as IDs | E-241 to E-245, E-247 | — | C007-CAP-01, C007-CAP-02 |
| Plan rubric | E-12 | C001-REQ-711 | C007-CAP-02 |
| Lite-to-full upgrade | E-25, E-46, E-47, E-112 to E-121, E-126 | C001-REQ-119, C006-REQ-108, C006-REQ-109, C006-REQ-110 | C007-CAP-03 |
| Tests, fixtures and pins that the change touches | E-37, E-38, E-39, E-40, E-41, E-51, E-84 to E-91, E-137, E-206 to E-221, E-223 to E-231, E-245, E-251 | — | all three |
| Planner evals, their cost and their cap exceptions | E-42, E-169 to E-184, E-199 to E-201, E-232 to E-237 | — | proof (DEC-005) |
| Host mappings | E-28, E-238 to E-240 | C001-REQ-1118 | all three |
| Archive merge | E-185 to E-198 | — | all three |

## Implications for the spec

1. **Folder slugs.** At the archive, an ADDED requirement goes to `_living/CAP-<folder slug>.md`, and a MODIFIED one
   replaces the cited entry, with its acceptance criteria, in the living file that holds it (E-185, E-186, E-191, E-193).
   The folders `CAP-01-planning`, `CAP-02-quality` and `CAP-03-workspace` therefore merge into `CAP-planning.md`,
   `CAP-quality.md` and `CAP-workspace.md`.
2. **The lint stories are in C007-CAP-01.** The living requirements on the plan lint codes of CHG-001 are in
   `CAP-planning.md`, next to the plan artifact each code checks; `CAP-quality.md` holds no requirement on a plan lint
   code.
3. **Deltas.** MODIFIED: C001-REQ-601 (milestone content; C007-REQ-101) and C001-REQ-618 (lite plan content;
   C007-REQ-119), because each lists the parts of an artifact that gets a new part (E-74, E-108, E-196). All others are
   ADDED. C001-REQ-119, a candidate of step 2, is not modified: its statement names no checkpoint and stays true, and the
   carried table is an outcome of its own (C007-REQ-301). C001-REQ-602, C001-REQ-616, C001-REQ-617, C001-REQ-711 and
   C006-REQ-109 stay as stated.
4. **Earlier plans.** C005-REQ-108 limits LINT-HAND-003 to plans that are `draft`, `in-review` or `in-revision` (E-60,
   E-96), so approved and archived plans raise no finding; a named archived change is linted (E-56; C005-REQ-116), and
   tests lint a copy of the archived CHG-001 plan (E-39, E-84). An approval does not read the status of its own phase, so a
   stale plan is approved as it is (E-222; a test does so, E-223), while the gate procedure lints first and sets
   `in-review` after it (critic report, CR-2). So Q-legacy-01 takes the three statuses for the new rule and Q-stale-01 adds
   `stale` (C007-REQ-124). The same code refuses every approval in a stopped change (E-222).
5. **Evidence is recorded after G3.** The approval hash of `20-plan` covers every file of the folder except the generated
   ones, frontmatter and the report fields of lite task sections (E-151 to E-153; C005-REQ-121). A demo record written
   elsewhere in `20-plan/` would make the approved plan stale (E-154). Hence C007-REQ-115 and the place of C007-IF-01 §6.
6. **Upgrade of a lite checkpoint.** The upgrade refuses a result that gains or loses an ID (E-121), while a full
   milestone row has an `M` ID and a lite plan has none (E-110, E-159). It keeps unmapped text: a lite section outside the
   map is moved to `20-plan/00-index.md` (E-115), and a lite task section, extra fields included, stays in the body of the
   task file (E-119). The survey's "dropped" (E-25) holds for frontmatter keys only. Moved lines stay unchanged
   (C006-REQ-109), which binds the form of C007-IF-01 (C007-REQ-301). The section Strategy is in the map (E-112, E-113), so
   a table inside it is carried without a code change (C007-IF-01 §9).
7. **Tests that the lint rule hits.** Two tests run the whole rule set on an open full plan with one milestone and assert
   no finding (C001-TS-603 and C001-TS-618; E-86 to E-88); the toy chain asserts no error at its end (E-98). They need a
   demo in their fixture or plan; the archived-plan tests do not (E-84, E-85). C001-TS-814 approves a stale plan without a
   demo, so Q-stale-01 reaches it (E-223). All places: `../60-architecture/architecture.md` §9.3.
8. **Cost of the proof.** Before CHG-007, a planner run was measured at 0.22 to 0.71 USD, a run that writes a whole plan at
   0.51 USD or more, above the 0.50 USD per run of DEC-005 (cases and sources: C007-NFR-101, Rationale). P-01 set the limits
   for the three planner cases in Q-early-02 and changed them in the answers of 2026-11-25 (C007-NFR-101).
9. **Archive task.** It is outside the task loop of `sdd-implement`: it runs on P-01's go-ahead, and `/architect:archive`
   archives the change without its steps or its Verification (E-202 to E-205). Hence Q-archive-01 (C007-REQ-112,
   C007-REQ-113, C007-REQ-127).
10. **Critic.** The critic's agent file preloads the skills `critique-rubrics`, `ears-requirements` and `sdd-conventions`, not
    the planning skill, and has no Skill tool (E-253; critic report, CR-30). Ideation
    §5 does not name the file. Hence the self-contained plan rubric (C007-REQ-203).
