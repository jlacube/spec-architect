CASE 1 | finding | C001-M-03 | The archive demo of C001-M-03 belongs to a milestone that also covers C001-T-005, so the archive task is not its only covered task.
CASE 2 | finding | C001-M-01 | The demo of C001-M-01 names C001-T-002 in After, but C001-T-002 has no Demo run item in Verification or in Done when.
CASE 3 | pass | The list follows the milestone order, each demo run is in its last covered task as named by After, and the archive demo belongs to C001-M-03, whose only covered task is the archive task.
CASE 4 | pass | The list follows the milestone order, and the demo of C001-M-03 is run in C001-T-005, its last covered task once the archive task is left out, which its After names.
CASE 5 | pass | C001-T-004 stands before C001-T-005 as depends_on requires, and both later rows end on the shared task C001-T-006, which holds the demo run in both places and is named by their After.
CASE 6 | finding | third row | The third row's archive demo also uses the result of C001-T-005, so the archive task is not the row's only covered task.
CASE 7 | finding | C001-M-02 | C001-T-004 has the Demo run checkbox in Done when but no Demo run item in Verification.
CASE 8 | n/a | No row has Steps, so the plan has no demo run.
CASE 9 | finding | C001-M-03 | The demo of C001-M-03 is not an archive demo, yet it is run in the archive task C001-T-006 instead of C001-T-005, its last covered task.
CASE 10 | finding | C001-M-03 | The archive demo of C001-M-03 belongs to a milestone that also covers C001-T-005, so the archive task is not its only covered task.
CASE 11 | pass | C001-T-001 comes last of C001-M-01's tasks in the list, and it holds the demo run that its After names; the other milestones are in order too.
CASE 12 | pass | With C001-T-002 dropped, C001-T-001 is the only covered task of C001-M-01 and holds its demo run as After names; the rest is in order.
CASE 13 | finding | first row | C001-T-005, a task of the third row that no depends_on puts first, stands at the head of the list, before the tasks of the first row, which waits for its demo.
CASE 14 | pass | The list follows the milestone order, and each demo run stands twice in the last covered task of its milestone, which its After names.
CASE 15 | finding | C001-M-03 | The demo of C001-M-03 shows a monthly total, not the archive, yet it is run in the archive task C001-T-006.
CASE 16 | pass | C001-T-003 stands before C001-T-002 because C001-T-002 depends on it, and each demo run is in the last covered task of its milestone, as After names.
CASE 17 | finding | C001-M-01 | The demo of C001-M-01 is written into, and its After names, the dropped task C001-T-002, while the only covered task, C001-T-001, has no demo run.
CASE 18 | finding | second row | The second row's demo run is in C001-T-003, which its After names, but its last covered task is C001-T-004, which the --customer step uses.
CASE 19 | finding | C001-M-03 | After C001-T-007 was added, the demo run of C001-M-03 stayed in C001-T-006 and its After still names that task, instead of C001-T-007, the last covered task.
CASE 20 | finding | C001-M-01 | C001-T-002 of C001-M-01 stands last in the list without any depends_on reason, so the tasks of the later milestones come before the demo of C001-M-01.
CASE 21 | pass | The list follows the row order, and each demo run stands twice in the last covered task of its row, which its After names.
CASE 22 | finding | C001-M-02 | C001-T-004 has the Demo run item in Verification but no Demo run checkbox in Done when.
CASE 23 | finding | C001-M-01 | C001-T-001 comes last of C001-M-01's tasks in the list, but the demo run and the After name C001-T-002.
CASE 24 | pass | The list follows the milestone order, and the smallest check and the demos are each run in the last covered task of their milestone, as After names.
