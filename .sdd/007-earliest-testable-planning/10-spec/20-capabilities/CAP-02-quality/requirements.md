---
id: "C007-CAP-02"
artifact: spec/requirements
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Plan critique for early results"
---
# C007-CAP-02 — Requirements

Terms: `../../40-domain/glossary-delta.md`. The critic applies every item of the plan rubric and reports a result for
each (C001-REQ-711, unchanged); the requirements below add items. The plan rubric is self-contained (glossary delta): each
meaning that a statement below names belongs to its question and stands in that item or in another item of the section. The
meanings are those of the glossary delta; the reason: C007-REQ-203.

### C007-REQ-201 — Rubric item on the first milestone or checkpoint row
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask whether the first milestone, or in a lite plan the first checkpoint row, shows the thinnest end-to-end path of the change, stand-ins included, or states a demo exception.
- **Rationale:** ideation §8 (Rubric and lint); C007-DEC-001. Counterpart of C007-REQ-104. Today the only item on milestones asks whether they are coherent (E-12). A full plan without a milestone has no first one that shows the path or states an exception: the answer is no, a finding and not n/a, and the item says so. This is where such a plan is reported, since it raises no finding of C007-REQ-122. One milestone or row that takes the whole work although a thinner path exists is reported here too. That stand-ins are allowed is the part of "thinnest end-to-end path" (glossary delta) that the words alone do not say; what a demo exception is, the rubric says by its listed reasons (C007-REQ-204).
- **Stories:** C007-US-201
- **Priority:** Must
- **Acceptance:** C007-AC-201.1

### C007-REQ-202 — Rubric item on the later milestones and checkpoint rows
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask whether each milestone or checkpoint row after the first shows a result that a user can see, call or run and that no earlier one shows, or states a demo exception.
- **Rationale:** ideation §4.1 G-2 and §8 (Rubric and lint). Counterpart of C007-REQ-105, in its words. The item names the vertical slice as the form that the planner prefers (C007-REQ-106) and says what follows: work on one layer shows no such result and is a finding, while a release or close milestone shows a command output (Q-reasons-01) and passes without being a slice. What such a milestone is, and what a user can see, call or run per project type, the rubric states with C007-REQ-203. The item judges what the covered tasks deliver, C007-REQ-203 the demo as it is written. It judges the milestones and rows that a plan has and not their number: C007-DEC-001 sets no numeric limit (C007-NG-02), and one complete row is enough in a lite plan (Q-lite-01; C007-REQ-123). A single row that takes the whole work is reported by C007-REQ-201; a lite plan whose later work has no row is accepted, and P-01 sees its table at G3.
- **Stories:** C007-US-201
- **Priority:** Must
- **Acceptance:** C007-AC-202.1

### C007-REQ-203 — Rubric item on the substance of a demo
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask, with the tangible check of each of the five project types of C007-REQ-111 and the meaning of "token demo" and of "release or close milestone" stated in words, whether each demo shows a result that no earlier demo of the plan shows, is no token demo and names in its `Scenarios` only defined IDs (a global DoD item: defined in the constitution), each of a scenario that it shows or of a DoD item that it proves, with a scenario of the change among them outside a release or close milestone.
- **Rationale:** ideation §8 (is each demo visibly different from the last) and §9, risk 1 (token demos satisfy the lint). Judged against the five tangible checks, which the rubric gives in one line per project type and without their cost. Counterpart of the part `Scenarios` of C007-REQ-102: C007-DEC-001 keeps the lint at presence (C007-REQ-122), so the critic asks whether the IDs are the right ones. TR-12 reports an undefined ID of the workspace model (E-107), and no lint rule looks a global DoD item up in the constitution (C007-IF-01 §2.5); without the question a release row would pass with any global item, while the option that P-01 chose in Q-reldemo-01 rests on a real link to the item that the output proves. By that answer a feature milestone whose `Scenarios` holds DoD IDs only is a finding, those of global DoD items included; DoD IDs beside its scenarios are none. A release or close milestone is asked for no scenario: a DoD ID alone is enough there, that of a global DoD item included (C007-REQ-102, with its assumption). A release or close demo that shows a version which its covered tasks changed is no token demo (glossary delta). **Why the rubric is self-contained** (CR-25, CR-30; also for C007-REQ-201, C007-REQ-202, C007-REQ-204 and C007-REQ-205): an adopter's critic is led to no other text on what its items mean. The archive merges the glossary into this repository only (E-197). The critic's agent file, which stays unchanged because ideation §5 does not name it, gives it the skills `critique-rubrics`, `ears-requirements` and `sdd-conventions` and no Skill tool (`plugins/architect/agents/sdd-critic.md:7-8`; critic report, CR-30), and no text of CHG-007 tells the critic to load the planning skill. An item whose terms the critic cannot read is not applied as asked, so each meaning belongs to its question. The rubric thus says again, in short, what the planning skill says to the planner (C007-REQ-109 to C007-REQ-113, C007-REQ-126, C007-REQ-127): a stated exception to "one fact in one artifact" (constitution, Language & conventions), in which both texts have the meaning of the glossary delta and the cited requirements. Size: C007-CON-03.
- **Stories:** C007-US-202
- **Priority:** Must
- **Acceptance:** C007-AC-203.1

### C007-REQ-204 — Rubric item on demo exceptions
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask, with the meaning of the three listed reasons of C007-REQ-109, of which cost is none, and of "smallest check" stated in words, whether each demo exception is justified by the work of its milestone or checkpoint row and, with the reason `foundation`, states a smallest check that runs.
- **Rationale:** ideation §8 and §9, risk 2 (the exception list becomes the easy path); C007-DEC-003. A listed reason that fits the work passes: the demo stays a strong preference (C007-REQ-104). The lint checks neither the fit nor the smallest check (C007-REQ-110, C007-REQ-122). Without the meaning of a reason the critic cannot judge its fit, and without the words on cost a demo that needs a paid run could pass as `external-dependency`. The smallest check is described by its parts (C007-REQ-110). Why the rubric states them: C007-REQ-203.
- **Stories:** C007-US-202
- **Priority:** Must
- **Acceptance:** C007-AC-204.1

### C007-REQ-205 — Rubric item on the demo run in the hand-off order
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask, with the meaning of "covered tasks" (of a milestone and of a checkpoint row), "last covered task", "demo run" (with the form that it has in a task) and "archive demo" stated in words, whether the Ordered task list section of `handoff.md` gives the covered tasks in the order of the milestones or checkpoint rows (C007-REQ-108), each demo run is written into its last covered task in that list (C007-REQ-112, C007-REQ-113), and each archive demo belongs to a milestone or checkpoint row whose only covered task is the archive task (C007-REQ-127).
- **Rationale:** Q-demorun-01, Q-archive-01; ideation §9, last risk (the demo never reaches the implementer). The check of this link goes beyond the presence that C007-DEC-001 leaves to the lint (C007-CON-02), so the critic makes it, also after a revision that moved tasks (C007-REQ-114). The order belongs to the item because a demo in its last covered task still comes late when the list mixes milestones without need, and no planner run observes the order by checkpoint rows (C007-REQ-108); a list that mixes them because `depends_on` requires it passes, and so does any order within one milestone or row. A list that mixes them without need is a finding that names the milestone or row whose covered tasks stand too late in it. In a plan without a demo run the order delays none, so the item is n/a there. A demo run in the archive task is a finding where the milestone or row covers another task too, whatever the demo shows, and where the demo is no archive demo. An archive demo of a milestone or row that covers another task too is a finding wherever its demo run is written: before the archive it cannot give its `Expected result`, and in the archive task it could be skipped. The form of a demo run that the rubric states is the one by which it is recognised in a task (C007-IF-01 §5.3, rule 1); a lite plan states the covered tasks of a row nowhere (C007-REQ-108), so the critic needs their meaning to find them. Why the rubric states the meanings: C007-REQ-203.
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-205.1
