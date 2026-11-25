CASE 1 | pass | The no-visible-effect exception of C001-M-02 is justified because its tasks only add a new schema and move rows, and nothing a user can see changes.
CASE 2 | finding | C001-M-01 | The foundation exception is not justified because C001-T-002 adds the program `orders`, which prints a usage line a user can run and see.
CASE 3 | finding | first row | The foundation exception is not justified because C001-T-002 adds the program `orders`, which prints a usage line a user can run and see.
CASE 4 | n/a | The plan has no demo exception.
CASE 5 | finding | C001-M-03 | The external-dependency exception gives the cost of a paid model run as its reason, and cost is no reason.
CASE 6 | finding | C001-M-02 | The foundation exception is not justified because the milestone adds the command `orders report --customer`, which a user can call.
CASE 7 | finding | C001-M-01 | The foundation exception states no smallest check, and C001-T-002 adds a program that prints a usage line, so foundation is not justified.
CASE 8 | finding | C001-M-03 | The no-visible-effect exception rests on "the change is small", which is no reason, and the milestone adds a printed total a user can see.
CASE 9 | pass | The external-dependency exception is justified because the shop's mail account, which the demo needs, is unavailable until 2027-01-11.
CASE 10 | finding | C001-M-01 | The foundation exception's smallest check only reads a document, which is no check, and C001-T-002 adds a program that prints a usage line.
