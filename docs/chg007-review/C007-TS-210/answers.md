CASE 1 | finding | C001-M-03 | The archive demo, whose Expected result shows the archive folder, belongs to a milestone that also covers C001-T-005, so the archive task is not its only covered task.
CASE 2 | finding | C001-M-01 | The demo of C001-M-01 names C001-T-002 in After, but C001-T-002 has neither a Demo run Verification item nor a Demo run Done-when checkbox.
CASE 3 | pass | The tasks follow the milestone order, each demo run sits in its milestone's last covered task named by After, and the archive demo belongs to a milestone whose only task is the archive task.
CASE 4 | pass | The handoff order follows the milestones, and the C001-M-03 demo runs in C001-T-005, its last covered task once the archive task is left out, as After names.
CASE 5 | pass | Both later rows' Steps use C001-T-006 last, which holds their demo run and is named by After, and C001-T-004 stands before C001-T-005 only because depends_on requires it.
CASE 6 | finding | third row | The third row's archive demo also uses the result of C001-T-005 in its Steps, so the archive task is not the row's only covered task.
CASE 7 | finding | C001-M-02 | C001-T-004 has the Demo run checkbox under Done when but no Demo run item under Verification.
CASE 8 | n/a | No demo row has Steps, because all three are no-visible-effect exceptions, so the plan has no demo run.
CASE 9 | finding | C001-M-03 | A non-archive demo runs in archive task C001-T-006, while the milestone's last covered task with the archive task left out is C001-T-005.
CASE 10 | finding | C001-M-03 | The archive demo belongs to a milestone that also covers C001-T-005, so the archive task is not its only covered task.
CASE 11 | pass | C001-T-001 is the last task of C001-M-01 in the handoff list and holds that milestone's demo run, as After names, and the other milestones keep their order.
CASE 12 | pass | With C001-T-002 dropped, C001-T-001 is the only covered task of C001-M-01 and holds its demo run, and the rest follows the milestone order.
CASE 13 | finding | first row | C001-T-005 of the third row stands first in the list although no depends_on requires that, ahead of the first row's tasks, which wait for its demo.
CASE 14 | pass | The list follows the milestone order, and each demo run stands twice in the last covered task of its milestone, which After names.
CASE 15 | finding | C001-M-03 | Archive task C001-T-006 holds a demo run whose Expected result shows the monthly total, not the archive, so it is not an archive demo.
CASE 16 | pass | C001-T-003 stands before C001-T-002 because depends_on requires it, and C001-T-002 then holds the C001-M-01 demo run as its last covered task.
CASE 17 | finding | C001-M-01 | The demo's After names the dropped C001-T-002, which holds the demo run, instead of C001-T-001, the milestone's only covered task.
CASE 18 | finding | second row | The second row's Steps use the `--customer` option from C001-T-004, but its demo run and After are on C001-T-003.
CASE 19 | finding | C001-M-03 | After the revision C001-T-007 is the last covered task of C001-M-03, but the demo run and After stay on C001-T-006.
CASE 20 | finding | C001-M-01 | C001-T-002 of C001-M-01 stands last in the list without any depends_on reason, so the C001-M-01 demo waits behind later milestones.
CASE 21 | pass | Each row's demo run stands twice in the last task whose result its Steps use, as After names, in row order.
CASE 22 | finding | C001-M-02 | C001-T-004 has the Demo run Verification item but no Demo run checkbox under Done when.
CASE 23 | finding | C001-M-01 | In the list C001-T-001 comes after C001-T-002 and is the last covered task of C001-M-01, but the demo run and After are on C001-T-002.
CASE 24 | pass | The foundation smallest check runs in C001-T-002, the last covered task of C001-M-01 as After names, and the other demo runs follow the milestone order.
