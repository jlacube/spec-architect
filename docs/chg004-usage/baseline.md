# CHG-004 — Usage baseline of the planning windows of CHG-005, CHG-006 and CHG-007

1. Total (input + cache creation + output) of the 12 windows: 43,210,284 tokens in 4,416 requests; subagents 89.8 % (38,782,747, 165 dispatches), main sessions 10.2 %.
2. Cache reads, apart: 666,952,998 tokens, 15.4 times the total; subagents 83.3 %, main sessions 16.7 %.
3. By type, of the total: cache creation 81.7 %, output 18.3 %, uncached input 0.0 %; thinking is 48.9 % of the output.
4. Largest windows: CHG-007 spec 11,757,372 (27.2 %), CHG-007 plan 7,080,498 (16.4 %), CHG-006 revision 6,245,292 (14.5 %), CHG-005 G2 3,851,892 (8.9 %).
5. Agent types, of the subagent total: sdd-critic 29.6 % (30), sdd-spec-writer 15.8 % (26), sdd-architect 15.7 % (25), sdd-test-designer 14.5 % (27), sdd-cartographer 11.7 % (21).
6. Context of a dispatch: first request median 17,696 tokens, largest request median 160,003, highest 612,797.
7. Tool results in the contexts of subagents: 43,693,017 characters; Read 81.7 %, Grep 12.6 %, Bash 3.1 %, Glob 0.9 %.
8. Read results: own change 10-spec 47.1 %, own change 20-plan 17.2 %, src 8.0 %, own change 00-ideation 7.9 %, other changes and archive 5.2 %; files read by three or more dispatches of one window: 345, read 2,836 times, 84.7 % of the Read characters.
9. Dispatches that wrote: first for their files 36 (32.1 % of the subagent total), later 106 (57.4 %), mixed 9 (9.9 %), without a written path 14 (0.7 %).
10. Elapsed 76.13 h: only subagents 22.1 %, waiting for P-01 75.4 %, main model 1.8 %, main tools 0.7 %, limit 0.0 %, unexplained 0.0 %; 427 of 534 main requests (76.8 % of the main total) ran in turns that a notification or hand-back opened; 0 of 231 recorded hook runs ended with an exit code other than 0.

Made by `scripts/measure/session-usage.mjs` on 2026-11-25 from the session transcripts of this repository on this PC (read only); the same numbers, per dispatch and window, stand in `baseline.json`. Task, rules and tables: `.sdd/004-cost-and-token-efficiency/00-ideation/evidence/measurement-brief.md`. "Total" is input + cache creation + output; cache reads stand apart.

## Table 1 — Per window

| Window | Part | Requests | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | Models (requests) | Dispatches | Elapsed | Agent time (first to last record) | Agent time without silences > 15 min |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CHG-005 G1 (S6) | main session | 39 | 91 | 0 | 129,197 | 36,817 | 7,183 | 166,105 | 3,458,912 | claude-opus-5-5 39 |  |  |  |  |
|  | subagents | 132 | 266 | 471,323 | 0 | 156,950 | 66,334 | 628,539 | 12,715,451 | claude-sonnet-5-5 97, claude-opus-5-5 30, claude-haiku-5-5 5 | 4 |  | 27.9 min | 27.9 min |
|  | **both** | 171 | 357 | 471,323 | 129,197 | 193,767 | 73,517 | 794,644 | 16,174,363 | claude-opus-5-5 69, claude-sonnet-5-5 97, claude-haiku-5-5 5 |  | 46.7 min |  |  |
| CHG-005 G2 (S6) | main session | 52 | 144 | 0 | 256,841 | 50,582 | 5,181 | 307,567 | 9,541,415 | claude-opus-5-5 52 |  |  |  |  |
|  | subagents | 719 | 1,443 | 2,680,410 | 0 | 862,472 | 511,852 | 3,544,325 | 95,876,078 | claude-opus-5-5 631, claude-sonnet-5-5 88 | 18 |  | 3.10 h | 3.10 h |
|  | **both** | 771 | 1,587 | 2,680,410 | 256,841 | 913,054 | 517,033 | 3,851,892 | 105,417,493 | claude-opus-5-5 683, claude-sonnet-5-5 88 |  | 6.23 h |  |  |
| CHG-005 G3 (S6) | main session | 32 | 88 | 0 | 358,378 | 34,201 | 3,200 | 392,667 | 8,646,920 | claude-opus-5-5 32 |  |  |  |  |
|  | subagents | 494 | 989 | 2,199,604 | 0 | 655,277 | 366,075 | 2,855,870 | 76,042,864 | claude-opus-5-5 421, claude-sonnet-5-5 73 | 11 |  | 2.40 h | 2.40 h |
|  | **both** | 526 | 1,077 | 2,199,604 | 358,378 | 689,478 | 369,275 | 3,248,537 | 84,689,784 | claude-opus-5-5 453, claude-sonnet-5-5 73 |  | 5.63 h |  |  |
| CHG-005 later gates * (S6) | main session | 46 | 116 | 0 | 286,032 | 33,266 | 5,203 | 319,414 | 5,074,069 | claude-opus-5-5 46 |  |  |  |  |
|  | subagents | 251 | 501 | 1,708,592 | 0 | 459,098 | 234,287 | 2,168,191 | 23,101,721 | claude-opus-5-5 251 | 11 |  | 1.49 h | 1.49 h |
|  | **both** | 297 | 617 | 1,708,592 | 286,032 | 492,364 | 239,490 | 2,487,605 | 28,175,790 | claude-opus-5-5 297 |  | 16.09 h |  |  |
| CHG-006 ideation (S10) | main session | 38 | 91 | 0 | 141,751 | 33,278 | 4,929 | 175,120 | 3,382,163 | claude-opus-5-5 38 |  |  |  |  |
|  | subagents | 120 | 242 | 502,846 | 0 | 183,098 | 94,154 | 686,186 | 11,687,991 | claude-sonnet-5-5 62, claude-opus-5-5 54, claude-haiku-5-5 4 | 4 |  | 31.7 min | 31.7 min |
|  | **both** | 158 | 333 | 502,846 | 141,751 | 216,376 | 99,083 | 861,306 | 15,070,154 | claude-opus-5-5 92, claude-sonnet-5-5 62, claude-haiku-5-5 4 |  | 1.49 h |  |  |
| CHG-006 spec (S10) | main session | 47 | 130 | 0 | 293,366 | 36,692 | 4,373 | 330,188 | 4,807,476 | claude-opus-5-5 47 |  |  |  |  |
|  | subagents | 386 | 776 | 1,882,927 | 0 | 548,193 | 345,942 | 2,431,896 | 35,898,877 | claude-opus-5-5 337, claude-sonnet-5-5 45, claude-haiku-5-5 4 | 19 |  | 1.69 h | 1.69 h |
|  | **both** | 433 | 906 | 1,882,927 | 293,366 | 584,885 | 350,315 | 2,762,084 | 40,706,353 | claude-opus-5-5 384, claude-sonnet-5-5 45, claude-haiku-5-5 4 |  | 3.67 h |  |  |
| CHG-006 plan (S10) | main session | 28 | 80 | 0 | 240,261 | 21,783 | 1,852 | 262,124 | 4,757,409 | claude-opus-5-5 28 |  |  |  |  |
|  | subagents | 239 | 480 | 1,373,696 | 0 | 391,540 | 212,601 | 1,765,716 | 32,266,525 | claude-sonnet-5-5 70, claude-opus-5-5 166, claude-haiku-5-5 3 | 10 |  | 1.25 h | 1.25 h |
|  | **both** | 267 | 560 | 1,373,696 | 240,261 | 413,323 | 214,453 | 2,027,840 | 37,023,934 | claude-opus-5-5 194, claude-sonnet-5-5 70, claude-haiku-5-5 3 |  | 2.87 h |  |  |
| CHG-006 revision (S12) | main session | 79 | 213 | 0 | 905,468 | 74,777 | 10,043 | 980,458 | 20,500,589 | claude-opus-5-5 79 |  |  |  |  |
|  | subagents | 336 | 672 | 4,305,563 | 0 | 958,599 | 501,951 | 5,264,834 | 45,354,619 | claude-sonnet-5-5 105, claude-opus-5-5 226, claude-haiku-5-5 5 | 24 |  | 2.74 h | 2.74 h |
|  | **both** | 415 | 885 | 4,305,563 | 905,468 | 1,033,376 | 511,994 | 6,245,292 | 65,855,208 | claude-opus-5-5 305, claude-sonnet-5-5 105, claude-haiku-5-5 5 |  | 13.78 h |  |  |
| CHG-007 ideation (S10) | main session | 37 | 88 | 0 | 243,701 | 42,150 | 3,975 | 285,939 | 6,361,377 | claude-opus-5-5 37 |  |  |  |  |
|  | subagents | 133 | 270 | 655,747 | 0 | 210,084 | 97,955 | 866,101 | 14,123,459 | claude-sonnet-5-5 88, claude-opus-5-5 40, claude-haiku-5-5 5 | 6 |  | 36.6 min | 36.6 min |
|  | **both** | 170 | 358 | 655,747 | 243,701 | 252,234 | 101,930 | 1,152,040 | 20,484,836 | claude-opus-5-5 77, claude-sonnet-5-5 88, claude-haiku-5-5 5 |  | 2.26 h |  |  |
| CHG-007 spec (S12) | main session | 74 | 209 | 0 | 888,423 | 84,861 | 10,764 | 973,493 | 16,075,580 | claude-opus-5-5 74 |  |  |  |  |
|  | subagents | 640 | 1,285 | 8,878,699 | 0 | 1,903,895 | 909,430 | 10,783,879 | 120,740,057 | claude-opus-5-5 432, claude-sonnet-5-5 194, claude-haiku-5-5 14 | 33 |  | 5.21 h | 5.21 h |
|  | **both** | 714 | 1,494 | 8,878,699 | 888,423 | 1,988,756 | 920,194 | 11,757,372 | 136,815,637 | claude-opus-5-5 506, claude-sonnet-5-5 194, claude-haiku-5-5 14 |  | 20.40 h |  |  |
| CHG-007 plan (S12) | main session | 45 | 132 | 0 | 136,637 | 39,421 | 4,058 | 176,190 | 18,951,384 | claude-opus-5-5 45 |  |  |  |  |
|  | subagents | 398 | 800 | 5,946,385 | 0 | 957,123 | 417,168 | 6,904,308 | 85,363,325 | claude-opus-5-5 256, claude-sonnet-5-5 133, claude-haiku-5-5 9 | 20 |  | 3.62 h | 3.62 h |
|  | **both** | 443 | 932 | 5,946,385 | 136,637 | 996,544 | 421,226 | 7,080,498 | 104,314,709 | claude-opus-5-5 301, claude-sonnet-5-5 133, claude-haiku-5-5 9 |  | 2.59 h |  |  |
| CHG-007 revision (S12) | main session | 17 | 46 | 0 | 42,418 | 15,808 | 1,715 | 58,272 | 9,845,872 | claude-opus-5-5 17 |  |  |  |  |
|  | subagents | 34 | 68 | 769,365 | 0 | 113,469 | 47,629 | 882,902 | 2,378,865 | claude-opus-5-5 31, claude-haiku-5-5 3 | 5 |  | 20.3 min | 20.3 min |
|  | **both** | 51 | 114 | 769,365 | 42,418 | 129,277 | 49,344 | 941,174 | 12,224,737 | claude-opus-5-5 48, claude-haiku-5-5 3 |  | 20.7 min |  |  |
| All windows | main session | 534 | 1,428 | 0 | 3,922,473 | 503,636 | 62,476 | 4,427,537 | 111,403,166 | claude-opus-5-5 534 |  |  |  |  |
|  | subagents | 3,882 | 7,792 | 31,375,157 | 0 | 7,399,798 | 3,805,378 | 38,782,747 | 555,549,832 | claude-sonnet-5-5 955, claude-opus-5-5 2,875, claude-haiku-5-5 52 | 165 |  | 23.44 h | 23.44 h |
|  | **both** | 4,416 | 9,220 | 31,375,157 | 3,922,473 | 7,903,434 | 3,867,854 | 43,210,284 | 666,952,998 | claude-opus-5-5 3,409, claude-sonnet-5-5 955, claude-haiku-5-5 52 |  | 76.13 h |  |  |

\* An extra window: the gates of CHG-005 after its first G3 (`66fad5b`, `93a04bf`, `0ab4f7c`), which the brief does not name. It starts at the commit of the first G3 and covers the conductor's session only.

| Window | Start (UTC) | End (UTC) | Gate commit |
|---|---:|---:|---:|
| CHG-005 G1 | 2026-11-16T22:56 | 2026-11-16T23:43 | `fef82eb` |
| CHG-005 G2 | 2026-11-16T23:47 | 2026-11-17T06:01 | `b51cc34` |
| CHG-005 G3 | 2026-11-17T06:02 | 2026-11-17T11:40 | `2de6fef` |
| CHG-005 later gates | 2026-11-17T11:40 | 2026-11-18T03:45 | `0ab4f7c` |
| CHG-006 ideation | 2026-11-22T11:38 | 2026-11-22T13:07 | `b897028` |
| CHG-006 spec | 2026-11-22T22:38 | 2026-11-23T02:18 | `0be4891` |
| CHG-006 plan | 2026-11-23T02:49 | 2026-11-23T05:42 | `a6674d9` |
| CHG-006 revision | 2026-11-23T06:30 | 2026-11-23T20:17 | `d14f82e` |
| CHG-007 ideation | 2026-11-22T13:09 | 2026-11-22T15:25 | `96e3621` |
| CHG-007 spec | 2026-11-23T21:57 | 2026-11-24T18:21 | `6ae804b` |
| CHG-007 plan | 2026-11-24T19:05 | 2026-11-24T21:41 | `52d68a9` |
| CHG-007 revision | 2026-11-25T20:43 | 2026-11-25T21:04 | `83571ee` |

**Implementation sessions**, one total per change:

| Change | Part | Requests | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | Models (requests) | Dispatches | Elapsed |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CHG-005 implementation (S2) | main session | 865 | 1,796 | 0 | 4,218,219 | 533,982 | 94,998 | 4,753,997 | 362,868,667 | claude-opus-5-5 865 |  |  |
|  | subagents | 163 | 326 | 740,104 | 0 | 214,782 | 115,487 | 955,212 | 21,379,905 | claude-opus-5-5 163 | 4 |  |
|  | **both** | 1,028 | 2,122 | 740,104 | 4,218,219 | 748,764 | 210,485 | 5,709,209 | 384,248,572 | claude-opus-5-5 1,028 |  | 119.15 h |
| CHG-006 implementation (S11) | main session | 67 | 135 | 0 | 469,004 | 105,855 | 11,999 | 574,994 | 13,086,989 | claude-opus-5-5 67 |  |  |
|  | subagents | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 0 |  |
|  | **both** | 67 | 135 | 0 | 469,004 | 105,855 | 11,999 | 574,994 | 13,086,989 | claude-opus-5-5 67 |  | 15.70 h |
| CHG-007 implementation (S11) | main session | 411 | 987 | 0 | 1,231,518 | 486,848 | 77,677 | 1,719,353 | 146,682,281 | claude-opus-5-5 411 |  |  |
|  | subagents | 8 | 18 | 63,708 | 0 | 5,194 | 932 | 68,920 | 353,796 | claude-haiku-5-5 8 | 1 |  |
|  | **both** | 419 | 1,005 | 63,708 | 1,231,518 | 492,042 | 78,609 | 1,788,273 | 147,036,077 | claude-opus-5-5 411, claude-haiku-5-5 8 |  | 23.33 h |

**Conductor sessions outside every window** (between a gate and the next command, other commands, work on other changes):

| Session | Main requests | Main total | Dispatches | Subagent total |
|---|---:|---:|---:|---:|
| S3 | 6 | 57,631 | 0 | 0 |
| S4 | 8 | 67,263 | 0 | 0 |
| S6 | 6 | 6,536 | 0 | 0 |
| S10 | 10 | 9,937 | 0 | 0 |
| S12 | 34 | 690,087 | 2 | 407,908 |

## Table 2 — Per dispatch

Order = by start inside the window. Files = written files (Write, Edit) and how many of them an earlier dispatch of the same agent type had written in the same change; `first` = none, `later` = all, `mixed` = some. Contexts = input + cache creation + cache read of one request.

### CHG-005 G1 — 4 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D1 | 1 | sdd-cartographer | CHG-005 baseline and blast radius | claude-sonnet-5-5 | high | 81 | Grep 63, Read 49, Bash 21, Edit 14, Glob 9, mcp__plugin_architect_serena__find_symbol 7, mcp__plugin_architect_serena__find_referencing_symbols 4, ToolSearch 1, Write 1, SubagentHandback 1 | 164 | 215,134 | 0 | 64,662 | 19,516 | 279,960 | 8,922,300 | 21,276 | 215,136 | 12.3 min | 1 (0) | first |
| D2 | 2 | sdd-researcher | CHG-005 npm CLI research | claude-sonnet-5-5 | high | 16 | WebFetch 14, Edit 12, Read 8, Glob 5, WebSearch 4, ToolSearch 1, Grep 1, Write 1, SubagentHandback 1 | 32 | 88,256 | 0 | 20,721 | 3,953 | 109,009 | 797,153 | 16,780 | 88,258 | 3.4 min | 1 (0) | first |
| D3 | 3 | sdd-critic | CHG-005 ideation readiness review | claude-opus-5-5 | xhigh | 30 | Read 25, Grep 15, Glob 4, Bash 3, Write 2, SubagentHandback 1 | 60 | 151,688 | 0 | 68,093 | 42,576 | 219,841 | 2,937,870 | 17,054 | 151,690 | 11.1 min | 1 (0) | first |
| D4 | 4 | sdd-auditor | CHG-005 ideation lint and trace | claude-haiku-5-5 | low | 5 | Bash 4, SubagentHandback 1 | 10 | 16,245 | 0 | 3,474 | 289 | 19,729 | 58,128 | 10,570 | 16,247 | 1.1 min | 0 (0) | no written path |

### CHG-005 G2 — 18 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D5 | 1 | sdd-spec-writer | CHG-005 spec context and stories | claude-opus-5-5 | xhigh | 25 | Read 16, Bash 10, Grep 8, Glob 4, Edit 2, SubagentHandback 1 | 50 | 110,999 | 0 | 32,652 | 20,418 | 143,701 | 1,792,936 | 18,240 | 111,001 | 7.3 min | 1 (0) | first |
| D6 | 2 | sdd-cartographer | CHG-005 spec evidence addendum | claude-sonnet-5-5 | high | 74 | Grep 82, Read 53, Bash 12, mcp__plugin_architect_serena__find_symbol 6, Edit 6, Glob 3, ToolSearch 1, mcp__plugin_architect_serena__get_symbols_overview 1, Write 1, SubagentHandback 1 | 150 | 253,934 | 0 | 66,657 | 26,416 | 320,741 | 11,457,720 | 21,181 | 253,936 | 10.6 min | 1 (0) | first |
| D7 | 3 | sdd-spec-writer | CHG-005 spec requirements and NFRs | claude-opus-5-5 | xhigh | 54 | Bash 26, Read 24, Edit 11, Grep 10, Glob 4, SubagentHandback 1 | 108 | 238,471 | 0 | 105,361 | 79,697 | 343,940 | 8,420,057 | 19,645 | 238,473 | 22.1 min | 1 (1) | later |
| D8 | 4 | sdd-test-designer | CHG-005 acceptance and DoD | claude-opus-5-5 | high | 92 | Bash 74, Read 13, Grep 11, Edit 9, Glob 2, Write 1, SubagentHandback 1 | 184 | 142,586 | 0 | 63,656 | 32,256 | 206,426 | 9,270,236 | 14,913 | 142,588 | 26.5 min | 2 (0) | first |
| D9 | 5 | sdd-architect | CHG-005 interfaces and architecture | claude-opus-5-5 | xhigh | 68 | Read 54, Bash 28, Grep 25, Glob 7, Edit 2, SubagentHandback 1 | 137 | 351,655 | 0 | 130,912 | 89,807 | 482,704 | 14,263,791 | 18,528 | 351,659 | 26.5 min | 1 (0) | first |
| D10 | 6 | sdd-critic | CHG-005 spec critique | claude-opus-5-5 | xhigh | 67 | Grep 41, Read 39, Bash 9, Glob 3, Write 1, SubagentHandback 1 | 136 | 283,544 | 0 | 105,416 | 78,369 | 389,096 | 11,788,305 | 17,607 | 283,546 | 18.9 min | 1 (0) | first |
| D11 | 7 | sdd-spec-writer | CHG-005 spec-writer critic fixes | claude-opus-5-5 | xhigh | 54 | Read 28, Grep 19, Edit 19, Bash 8, Write 1, SubagentHandback 1 | 107 | 218,724 | 0 | 73,734 | 48,437 | 292,565 | 8,018,572 | 19,171 | 218,726 | 14.3 min | 2 (1) | mixed |
| D12 | 8 | sdd-spec-writer | CHG-005 resolve REQ-122 marker | claude-opus-5-5 | high | 5 | Read 2, Edit 2, Grep 1, Bash 1, SubagentHandback 1 | 10 | 25,772 | 0 | 2,814 | 754 | 28,596 | 106,597 | 18,104 | 31,638 | 46.7 s | 1 (1) | later |
| D13 | 9 | sdd-test-designer | CHG-005 test-designer critic fixes | claude-opus-5-5 | high | 51 | Bash 24, Read 17, Grep 15, Edit 13, Glob 1, Write 1, SubagentHandback 1 | 102 | 155,240 | 0 | 52,132 | 24,281 | 207,474 | 5,834,433 | 15,551 | 160,003 | 13.8 min | 2 (2) | later |
| D14 | 10 | sdd-architect | CHG-005 architect critic fixes | claude-opus-5-5 | xhigh | 74 | Edit 45, Read 37, Grep 25, Bash 4, Glob 2, SubagentHandback 1 | 147 | 244,982 | 0 | 69,898 | 32,950 | 315,027 | 12,238,905 | 18,534 | 244,984 | 13.6 min | 1 (1) | later |
| D15 | 11 | sdd-cartographer | CHG-005 hash evidence entries | claude-sonnet-5-5 | medium | 14 | Read 14, Grep 7, Bash 4, Edit 4, ToolSearch 1, SubagentHandback 1 | 30 | 59,769 | 0 | 10,441 | 1,903 | 70,240 | 571,112 | 20,845 | 59,771 | 2.0 min | 1 (1) | later |
| D16 | 12 | sdd-spec-writer | CHG-005 REQ-120/121 final fixes | claude-opus-5-5 | high | 10 | Read 6, Edit 6, Grep 4, Bash 2, SubagentHandback 1 | 20 | 39,913 | 0 | 7,042 | 1,719 | 46,975 | 319,415 | 18,440 | 44,676 | 1.8 min | 1 (1) | later |
| D17 | 13 | sdd-test-designer | CHG-005 AC-125.1 and DoD | claude-opus-5-5 | medium | 5 | Edit 5, Read 4, Grep 1, Bash 1, SubagentHandback 1 | 10 | 28,088 | 0 | 3,154 | 215 | 31,252 | 111,488 | 14,676 | 33,758 | 47.6 s | 2 (2) | later |
| D18 | 14 | sdd-critic | CHG-005 spec focused re-review | claude-opus-5-5 | xhigh | 43 | Read 28, Grep 20, Bash 6, Write 1, SubagentHandback 1 | 86 | 237,349 | 0 | 83,248 | 52,194 | 320,683 | 6,192,756 | 17,591 | 237,351 | 14.4 min | 1 (1) | later |
| D19 | 15 | sdd-spec-writer | CHG-005 spec-writer re-review fixes | claude-opus-5-5 | xhigh | 32 | Edit 15, Read 12, Grep 7, Bash 3, SubagentHandback 1 | 64 | 112,070 | 0 | 26,454 | 14,808 | 138,588 | 2,751,164 | 18,550 | 112,072 | 5.6 min | 2 (2) | later |
| D20 | 16 | sdd-architect | CHG-005 architect re-review fixes | claude-opus-5-5 | high | 19 | Grep 9, Edit 8, Read 6, Bash 1, SubagentHandback 1 | 38 | 55,601 | 0 | 7,179 | 1,531 | 62,818 | 816,653 | 18,230 | 55,603 | 1.8 min | 1 (1) | later |
| D21 | 17 | sdd-test-designer | CHG-005 test-designer final fixes | claude-opus-5-5 | high | 23 | Edit 16, Grep 10, Read 8, Bash 5, SubagentHandback 1 | 46 | 89,682 | 0 | 15,793 | 5,396 | 105,521 | 1,672,597 | 15,084 | 94,445 | 3.9 min | 2 (2) | later |
| D22 | 18 | sdd-architect | CHG-005 architect REQ-126 links | claude-opus-5-5 | high | 9 | Edit 11, Read 6, Grep 3, Bash 1, SubagentHandback 1 | 18 | 32,031 | 0 | 5,929 | 701 | 37,978 | 249,341 | 18,032 | 38,248 | 1.3 min | 1 (1) | later |

### CHG-005 G3 — 11 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D23 | 1 | sdd-architect | CHG-005 plan ADR new-change skill | claude-opus-5-5 | xhigh | 71 | Read 41, Grep 37, Bash 12, Glob 4, Write 1, SubagentHandback 1 | 141 | 245,560 | 0 | 74,832 | 53,865 | 320,533 | 10,728,904 | 18,129 | 245,562 | 16.0 min | 1 (0) | first |
| D24 | 2 | sdd-cartographer | CHG-005 plan impact survey | claude-sonnet-5-5 | high | 73 | Grep 63, Read 47, Bash 25, mcp__plugin_architect_serena__find_referencing_symbols 10, Edit 7, Write 3, ToolSearch 1, Glob 1, SubagentHandback 1 | 148 | 308,538 | 0 | 77,326 | 33,609 | 386,012 | 14,347,438 | 20,632 | 308,540 | 14.3 min | 3 (0) | first |
| D25 | 3 | sdd-planner | CHG-005 lite plan and hand-off | claude-opus-5-5 | high | 60 | Bash 112, Read 26, Grep 23, Glob 4, Edit 3, Write 2, SubagentHandback 1 | 120 | 282,292 | 0 | 118,443 | 53,937 | 400,855 | 10,199,241 | 16,052 | 282,294 | 40.8 min | 2 (0) | first |
| D26 | 4 | sdd-test-designer | CHG-005 test mapping | claude-opus-5-5 | high | 22 | Read 12, Grep 10, Bash 3, Edit 3, Glob 1, SubagentHandback 1 | 44 | 130,713 | 0 | 28,371 | 13,646 | 159,128 | 2,023,287 | 14,888 | 135,476 | 5.5 min | 1 (0) | first |
| D27 | 5 | sdd-architect | CHG-005 release ADR-002 | claude-opus-5-5 | xhigh | 43 | Grep 24, Read 22, Glob 7, Bash 4, Edit 2, Write 1, SubagentHandback 1 | 86 | 220,524 | 0 | 75,546 | 55,572 | 296,156 | 6,086,930 | 18,489 | 220,526 | 13.8 min | 2 (1) | mixed |
| D28 | 6 | sdd-planner | CHG-005 planner follow-ups | claude-opus-5-5 | medium | 11 | Edit 16, Read 5, Grep 2, Bash 2, SubagentHandback 1 | 22 | 83,488 | 0 | 9,677 | 1,770 | 93,187 | 688,070 | 15,076 | 83,490 | 2.3 min | 1 (1) | later |
| D29 | 7 | sdd-critic | CHG-005 plan critique | claude-opus-5-5 | xhigh | 63 | Read 38, Grep 30, Bash 10, Glob 2, Write 1, SubagentHandback 1 | 126 | 337,439 | 0 | 90,096 | 65,251 | 427,661 | 13,679,300 | 17,696 | 337,441 | 18.5 min | 1 (0) | first |
| D30 | 8 | sdd-planner | CHG-005 planner critic fixes | claude-opus-5-5 | high | 54 | Edit 45, Read 26, Grep 21, Bash 4, Glob 2, SubagentHandback 1 | 108 | 195,099 | 0 | 64,699 | 24,773 | 259,906 | 7,434,767 | 15,493 | 195,101 | 11.9 min | 2 (2) | later |
| D31 | 9 | sdd-architect | CHG-005 ADR-002 accept and fix | claude-opus-5-5 | high | 21 | Edit 16, Grep 10, Read 10, Glob 1, Bash 1, SubagentHandback 1 | 42 | 68,572 | 0 | 15,271 | 5,785 | 83,885 | 966,188 | 18,015 | 68,574 | 3.1 min | 1 (1) | later |
| D32 | 10 | sdd-critic | CHG-005 plan focused re-review | claude-opus-5-5 | xhigh | 58 | Grep 39, Read 28, Bash 6, Glob 3, Write 1, SubagentHandback 1 | 116 | 258,427 | 0 | 90,088 | 56,042 | 348,631 | 8,970,739 | 17,513 | 258,429 | 15.6 min | 1 (1) | later |
| D33 | 11 | sdd-planner | CHG-005 planner minor fixes | claude-opus-5-5 | medium | 18 | Edit 18, Grep 7, Read 5, Bash 2, SubagentHandback 1 | 36 | 68,952 | 0 | 10,928 | 1,825 | 79,916 | 918,000 | 15,029 | 68,954 | 2.6 min | 2 (2) | later |

### CHG-005 later gates — 11 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D34 | 1 | sdd-critic | Critic: D-001 spec revision | claude-opus-5-5 | xhigh | 39 | Read 19, Bash 16, Grep 15, Glob 2, Write 1, SubagentHandback 1 | 78 | 198,372 | 0 | 87,899 | 48,109 | 286,349 | 4,250,530 | 18,242 | 198,374 | 18.8 min | 1 (1) | later |
| D35 | 2 | sdd-critic | Critic: D-001 plan revision | claude-opus-5-5 | xhigh | 26 | Grep 19, Bash 10, Read 10, Glob 3, Write 1, SubagentHandback 1 | 52 | 379,442 | 0 | 80,405 | 43,750 | 459,899 | 3,004,393 | 18,154 | 217,354 | 16.0 min | 1 (1) | later |
| D36 | 3 | sdd-spec-writer | Fix spec findings CR-42/44/45/46 | claude-opus-5-5 | xhigh | 27 | Grep 13, Read 13, Edit 6, Bash 1, SubagentHandback 1 | 53 | 108,704 | 0 | 30,529 | 20,508 | 139,286 | 2,076,207 | 19,371 | 108,706 | 5.7 min | 2 (2) | later |
| D37 | 4 | sdd-architect | Fix spec architecture CR-45 items | claude-opus-5-5 | xhigh | 14 | Read 11, Edit 5, Grep 4, Bash 1, SubagentHandback 1 | 28 | 57,882 | 0 | 9,021 | 4,214 | 66,931 | 578,509 | 18,695 | 57,884 | 2.0 min | 1 (1) | later |
| D38 | 5 | sdd-planner | Fix plan findings CR-60..63 | claude-opus-5-5 | high | 16 | Edit 12, Read 8, Grep 6, Bash 3, SubagentHandback 1 | 32 | 84,306 | 0 | 13,976 | 5,082 | 98,314 | 980,698 | 15,632 | 84,308 | 2.9 min | 2 (2) | later |
| D39 | 6 | sdd-test-designer | Acceptance + test mapping for REQ-127 | claude-opus-5-5 | high | 25 | Read 11, Bash 10, Edit 8, Grep 4, SubagentHandback 1 | 50 | 99,417 | 0 | 28,071 | 17,393 | 127,538 | 1,910,779 | 16,196 | 104,180 | 7.4 min | 3 (3) | later |
| D40 | 7 | sdd-planner | Align T-025 and T-017 with new TS | claude-opus-5-5 | high | 16 | Read 11, Edit 9, Grep 4, Bash 2, Glob 1, SubagentHandback 1 | 32 | 44,854 | 0 | 8,280 | 953 | 53,166 | 591,436 | 16,056 | 49,617 | 2.1 min | 1 (1) | later |
| D41 | 8 | sdd-critic | Critic: verify D-001 fixes | claude-opus-5-5 | xhigh | 55 | Bash 26, Read 23, Grep 21, Write 2, SubagentHandback 1 | 110 | 616,426 | 0 | 183,136 | 89,650 | 799,672 | 8,727,649 | 18,749 | 363,849 | 29.6 min | 2 (2) | later |
| D42 | 9 | sdd-spec-writer | Cite Q-placement-01 in spec | claude-opus-5-5 | xhigh | 14 | Read 9, Grep 5, Edit 4, Bash 1, SubagentHandback 1 | 28 | 43,147 | 0 | 5,884 | 1,683 | 49,059 | 464,793 | 18,924 | 43,149 | 1.5 min | 1 (1) | later |
| D43 | 10 | sdd-test-designer | Fix CR-49 in TS-176 | claude-opus-5-5 | high | 9 | Grep 6, Read 4, Edit 4, Bash 2, SubagentHandback 1 | 18 | 34,680 | 0 | 4,859 | 854 | 39,557 | 226,006 | 15,519 | 34,682 | 1.5 min | 2 (2) | later |
| D44 | 11 | sdd-planner | Fix CR-64 and CR-65 in plan | claude-opus-5-5 | high | 10 | Grep 6, Edit 6, Read 4, Bash 2, SubagentHandback 1 | 20 | 41,362 | 0 | 7,038 | 2,091 | 48,420 | 290,721 | 15,670 | 41,364 | 1.7 min | 2 (2) | later |

### CHG-006 ideation — 4 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D45 | 1 | sdd-cartographer | CHG-006 baseline and impact | claude-sonnet-5-5 | high | 62 | Grep 56, Read 49, Edit 23, Bash 17, Glob 7, mcp__plugin_architect_serena__find_referencing_symbols 6, ToolSearch 1, Write 1, SubagentHandback 1 | 126 | 236,918 | 0 | 61,645 | 19,000 | 298,689 | 7,531,280 | 21,837 | 236,920 | 11.1 min | 2 (0) | first |
| D46 | 2 | sdd-critic | CHG-006 ideation readiness review | claude-opus-5-5 | xhigh | 29 | Grep 17, Read 14, Bash 3, Glob 1, Write 1, SubagentHandback 1 | 58 | 121,784 | 0 | 53,033 | 38,673 | 174,875 | 2,171,315 | 17,442 | 121,786 | 9.0 min | 1 (0) | first |
| D47 | 3 | sdd-auditor | CHG-006 ideation lint and trace | claude-haiku-5-5 | low | 4 | Bash 5, SubagentHandback 1 | 8 | 17,313 | 0 | 3,669 | 435 | 20,990 | 44,077 | 10,841 | 17,315 | 1.2 min | 0 (0) | no written path |
| D48 | 4 | sdd-critic | CHG-006 focused re-review CR-1..9 | claude-opus-5-5 | xhigh | 25 | Read 15, Grep 8, Bash 7, Write 2, Glob 1, SubagentHandback 1 | 50 | 126,831 | 0 | 64,751 | 36,046 | 191,632 | 1,941,319 | 17,392 | 132,203 | 10.5 min | 1 (1) | later |

### CHG-006 spec — 19 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D49 | 1 | sdd-spec-writer | CHG-006 spec context and stories | claude-opus-5-5 | xhigh | 25 | Read 20, Grep 8, Bash 4, Edit 4, Glob 3, SubagentHandback 1 | 51 | 200,909 | 0 | 59,234 | 42,248 | 260,194 | 3,127,173 | 18,989 | 200,913 | 10.1 min | 1 (0) | first |
| D50 | 2 | sdd-cartographer | CHG-006 current-state evidence | claude-sonnet-5-5 | high | 32 | Grep 34, Read 22, Bash 11, Edit 4, Glob 2, ToolSearch 1, mcp__plugin_architect_serena__find_referencing_symbols 1, Write 1, SubagentHandback 1 | 66 | 138,176 | 0 | 32,643 | 12,272 | 170,885 | 2,942,962 | 21,085 | 138,178 | 6.0 min | 2 (1) | mixed |
| D51 | 3 | sdd-spec-writer | CHG-006 requirements and NFRs | claude-opus-5-5 | xhigh | 47 | Read 27, Grep 16, Edit 13, Bash 12, Glob 2, SubagentHandback 1 | 94 | 223,512 | 0 | 76,052 | 56,782 | 299,658 | 6,730,221 | 19,559 | 229,436 | 14.7 min | 1 (1) | later |
| D52 | 4 | sdd-test-designer | CHG-006 acceptance and DoD | claude-opus-5-5 | high | 31 | Bash 24, Read 13, Grep 6, Glob 1, Edit 1, Write 1, SubagentHandback 1 | 62 | 112,436 | 0 | 44,542 | 27,825 | 157,040 | 2,448,053 | 15,546 | 117,257 | 11.6 min | 2 (0) | first |
| D53 | 5 | sdd-architect | CHG-006 domain, interfaces, architecture | claude-opus-5-5 | xhigh | 42 | Read 28, Grep 24, Bash 3, Edit 3, Glob 2, SubagentHandback 1 | 86 | 204,972 | 0 | 59,049 | 38,224 | 264,107 | 5,466,197 | 19,106 | 204,976 | 9.9 min | 1 (0) | first |
| D54 | 6 | sdd-spec-writer | CHG-006 glossary delta and fixes | claude-opus-5-5 | xhigh | 22 | Grep 13, Read 10, Glob 3, Bash 3, Edit 3, Write 1, SubagentHandback 1 | 44 | 83,677 | 0 | 17,946 | 10,584 | 101,667 | 1,503,095 | 18,796 | 88,498 | 3.5 min | 2 (1) | mixed |
| D55 | 7 | sdd-architect | CHG-006 F1 TS IDs | claude-opus-5-5 | xhigh | 11 | Grep 5, Edit 4, Read 3, Bash 1, SubagentHandback 1 | 22 | 29,363 | 0 | 4,756 | 1,707 | 34,141 | 293,467 | 18,116 | 35,638 | 1.1 min | 1 (1) | later |
| D56 | 8 | sdd-test-designer | CHG-006 DoD glossary line fix | claude-opus-5-5 | high | 3 | Read 2, Grep 1, Edit 1, Bash 1, SubagentHandback 1 | 6 | 16,358 | 0 | 1,277 | 56 | 17,641 | 41,897 | 14,762 | 22,086 | 26.0 s | 1 (1) | later |
| D57 | 9 | sdd-cartographer | CHG-006 reword E-51 | claude-sonnet-5-5 | high | 7 | Read 4, Grep 3, Bash 3, Edit 1, SubagentHandback 1 | 14 | 36,381 | 0 | 3,140 | 340 | 39,535 | 194,668 | 20,994 | 36,383 | 58.1 s | 1 (1) | later |
| D58 | 10 | sdd-auditor | CHG-006 spec trace and lint | claude-haiku-5-5 | low | 4 | Bash 4, SubagentHandback 1 | 8 | 15,438 | 0 | 1,649 | 334 | 17,095 | 40,336 | 11,110 | 15,440 | 49.8 s | 0 (0) | no written path |
| D59 | 11 | sdd-critic | CHG-006 spec critic review | claude-opus-5-5 | xhigh | 31 | Read 33, Grep 14, Bash 4, Glob 3, Write 1, SubagentHandback 1 | 62 | 237,935 | 0 | 84,318 | 68,192 | 322,315 | 4,526,121 | 17,864 | 237,937 | 13.9 min | 1 (0) | first |
| D60 | 12 | sdd-spec-writer | CHG-006 fix CR-12 CR-16 requirements | claude-opus-5-5 | xhigh | 36 | Grep 22, Read 17, Edit 6, Bash 2, Glob 1, SubagentHandback 1 | 71 | 114,181 | 0 | 35,707 | 25,609 | 149,959 | 2,858,148 | 18,684 | 114,183 | 6.5 min | 1 (1) | later |
| D61 | 13 | sdd-cartographer | CHG-006 fix CR-14 evidence lines | claude-sonnet-5-5 | high | 6 | Grep 4, Edit 4, Bash 3, Read 2, SubagentHandback 1 | 12 | 41,390 | 0 | 4,275 | 609 | 45,677 | 176,876 | 21,201 | 41,392 | 1.2 min | 1 (1) | later |
| D62 | 14 | sdd-architect | CHG-006 fix CR-14 architecture lines | claude-opus-5-5 | xhigh | 16 | Grep 13, Read 12, Edit 2, Glob 1, Bash 1, SubagentHandback 1 | 32 | 56,286 | 0 | 7,802 | 2,911 | 64,120 | 621,011 | 18,278 | 56,288 | 1.6 min | 1 (1) | later |
| D63 | 15 | sdd-test-designer | CHG-006 acceptance fixes CR-12/13/15/16/17 | claude-opus-5-5 | high | 20 | Edit 15, Read 8, Grep 7, Bash 3, SubagentHandback 1 | 40 | 78,993 | 0 | 19,843 | 6,966 | 98,876 | 1,227,152 | 15,588 | 83,814 | 3.7 min | 2 (2) | later |
| D64 | 16 | sdd-spec-writer | CHG-006 fix REQ-101 line reference | claude-opus-5-5 | xhigh | 9 | Grep 5, Read 4, Edit 1, Bash 1, SubagentHandback 1 | 18 | 34,390 | 0 | 3,173 | 913 | 37,581 | 267,450 | 18,349 | 40,314 | 47.3 s | 1 (1) | later |
| D65 | 17 | sdd-architect | CHG-006 add TS-119 to F1 | claude-opus-5-5 | xhigh | 5 | Edit 3, Grep 2, Read 2, Bash 1, SubagentHandback 1 | 10 | 30,813 | 0 | 2,017 | 323 | 32,840 | 98,358 | 18,155 | 30,815 | 34.7 s | 1 (1) | later |
| D66 | 18 | sdd-critic | CHG-006 critic re-review | claude-opus-5-5 | xhigh | 29 | Read 21, Grep 20, Bash 4, Write 2, SubagentHandback 1 | 58 | 179,620 | 0 | 78,862 | 41,478 | 258,540 | 3,027,987 | 17,620 | 179,622 | 12.0 min | 1 (1) | later |
| D67 | 19 | sdd-spec-writer | CHG-006 fix CR-18 | claude-opus-5-5 | xhigh | 10 | Read 9, Grep 3, Edit 2, Bash 1, SubagentHandback 1 | 20 | 48,097 | 0 | 11,908 | 8,569 | 60,025 | 307,705 | 18,365 | 48,099 | 2.1 min | 1 (1) | later |

### CHG-006 plan — 10 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D68 | 1 | sdd-cartographer | CHG-006 plan impact analysis | claude-sonnet-5-5 | high | 40 | Grep 55, Read 35, Bash 11, Glob 6, mcp__plugin_architect_serena__find_referencing_symbols 4, ToolSearch 1, Write 1, Edit 1, SubagentHandback 1 | 82 | 224,595 | 0 | 54,110 | 21,718 | 278,787 | 6,125,748 | 21,220 | 224,597 | 8.3 min | 1 (0) | first |
| D69 | 2 | sdd-planner | CHG-006 lite plan and hand-off | claude-opus-5-5 | high | 45 | Bash 44, Read 37, Grep 14, Edit 10, Glob 4, Write 2, SubagentHandback 1 | 90 | 216,670 | 0 | 72,465 | 34,147 | 289,225 | 7,041,579 | 16,119 | 216,672 | 19.5 min | 2 (0) | first |
| D70 | 3 | sdd-test-designer | CHG-006 test mapping review | claude-opus-5-5 | high | 12 | Read 8, Grep 5, Bash 3, Edit 2, SubagentHandback 1 | 24 | 104,114 | 0 | 16,247 | 6,335 | 120,385 | 927,895 | 14,881 | 108,935 | 3.0 min | 1 (0) | first |
| D71 | 4 | sdd-auditor | CHG-006 plan trace and lint | claude-haiku-5-5 | low | 3 | Bash 4, SubagentHandback 1 | 6 | 15,515 | 0 | 1,988 | 698 | 17,509 | 25,732 | 10,897 | 15,517 | 45.9 s | 0 (0) | no written path |
| D72 | 5 | sdd-critic | CHG-006 plan critic review | claude-opus-5-5 | xhigh | 63 | Read 47, Grep 40, Bash 10, Glob 8, Write 2, SubagentHandback 1 | 126 | 312,966 | 0 | 99,839 | 63,519 | 412,931 | 12,669,921 | 17,611 | 312,968 | 17.7 min | 1 (0) | first |
| D73 | 6 | sdd-planner | CHG-006 plan fixes CR-19..24 | claude-opus-5-5 | high | 16 | Edit 32, Grep 7, Read 6, Bash 3, SubagentHandback 1 | 32 | 88,467 | 0 | 24,354 | 6,891 | 112,853 | 1,024,151 | 15,605 | 88,469 | 4.6 min | 2 (2) | later |
| D74 | 7 | sdd-cartographer | CHG-006 impact fix CR-23 | claude-sonnet-5-5 | high | 10 | Grep 8, Edit 6, Read 3, Bash 2, SubagentHandback 1 | 20 | 57,651 | 0 | 6,692 | 2,043 | 64,363 | 427,298 | 20,990 | 57,653 | 1.3 min | 1 (1) | later |
| D75 | 8 | sdd-critic | CHG-006 plan critic re-review | claude-opus-5-5 | xhigh | 18 | Grep 12, Read 11, Bash 8, Glob 1, Write 1, SubagentHandback 1 | 36 | 181,792 | 0 | 81,947 | 59,768 | 263,775 | 1,942,448 | 17,644 | 181,794 | 13.7 min | 1 (1) | later |
| D76 | 9 | sdd-planner | CHG-006 plan fixes CR-26..31 | claude-opus-5-5 | high | 12 | Edit 7, Read 5, Grep 4, Bash 2, SubagentHandback 1 | 24 | 90,528 | 0 | 21,781 | 12,129 | 112,333 | 810,184 | 15,699 | 90,530 | 3.8 min | 2 (2) | later |
| D77 | 10 | sdd-cartographer | CHG-006 impact fix CR-29 | claude-sonnet-5-5 | high | 20 | Read 12, Grep 11, Bash 4, Edit 2, SubagentHandback 1 | 40 | 81,398 | 0 | 12,117 | 5,353 | 93,555 | 1,271,569 | 21,035 | 81,400 | 2.3 min | 1 (1) | later |

### CHG-006 revision — 24 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D78 | 1 | sdd-cartographer | Survey D-001 override code path | claude-sonnet-5-5 | high | 52 | Grep 56, Read 29, Bash 10, Edit 5, mcp__plugin_architect_serena__find_referencing_symbols 4, Glob 2, ToolSearch 1, SubagentHandback 1 | 105 | 204,175 | 0 | 65,139 | 30,596 | 269,419 | 6,682,416 | 21,473 | 204,177 | 10.3 min | 2 (2) | later |
| D79 | 2 | sdd-critic | Focused re-review of CHG-006 ideation | claude-opus-5-5 | xhigh | 19 | Grep 48, Read 31, Bash 25, Glob 2, Write 2, SubagentHandback 1 | 38 | 291,443 | 0 | 96,964 | 43,472 | 388,445 | 3,325,165 | 17,468 | 291,445 | 16.3 min | 1 (1) | later |
| D80 | 3 | sdd-auditor | Lint and trace CHG-006 ideation | claude-haiku-5-5 | low | 5 | Bash 4, SubagentHandback 1 | 10 | 15,278 | 0 | 1,548 | 220 | 16,836 | 54,409 | 10,909 | 15,280 | 52.0 s | 0 (0) | no written path |
| D81 | 4 | sdd-critic | Verify CR-12 to CR-18 fixes | claude-opus-5-5 | xhigh | 7 | Read 10, Bash 9, Grep 5, Write 1, SubagentHandback 1 | 14 | 119,861 | 0 | 41,525 | 15,226 | 161,400 | 424,711 | 17,359 | 125,232 | 6.3 min | 1 (1) | later |
| D82 | 5 | sdd-spec-writer | Specify G-6 in CHG-006 spec | claude-opus-5-5 | xhigh | 21 | Read 33, Edit 33, Grep 26, Bash 9, Glob 3, SubagentHandback 1 | 41 | 323,465 | 0 | 66,404 | 38,449 | 389,910 | 4,610,352 | 18,862 | 323,467 | 10.9 min | 1 (1) | later |
| D83 | 6 | sdd-test-designer | Acceptance for C006-REQ-106, 108-110 | claude-opus-5-5 | high | 12 | Read 21, Grep 20, Bash 14, Edit 12, Glob 1, SubagentHandback 1 | 24 | 213,668 | 0 | 39,271 | 18,987 | 252,963 | 1,724,505 | 15,174 | 218,488 | 7.8 min | 2 (2) | later |
| D84 | 7 | sdd-architect | Interfaces and architecture for G-6 | claude-opus-5-5 | xhigh | 21 | Edit 30, Grep 28, Read 19, Bash 8, Glob 1, SubagentHandback 1 | 42 | 218,704 | 0 | 47,542 | 23,612 | 266,288 | 3,119,243 | 18,617 | 218,706 | 7.8 min | 1 (1) | later |
| D85 | 8 | sdd-spec-writer | Settle two wording points of REQ-110 | claude-opus-5-5 | xhigh | 11 | Grep 24, Read 15, Edit 3, Bash 2, SubagentHandback 1 | 21 | 142,073 | 0 | 31,024 | 22,185 | 173,118 | 929,662 | 18,359 | 146,893 | 4.9 min | 1 (1) | later |
| D86 | 9 | sdd-critic | Focused re-review of CHG-006 spec | claude-opus-5-5 | xhigh | 17 | Grep 45, Read 39, Bash 25, Glob 1, Write 1, SubagentHandback 1 | 34 | 391,148 | 0 | 96,977 | 63,868 | 488,159 | 3,733,712 | 17,822 | 391,150 | 16.1 min | 1 (1) | later |
| D87 | 10 | sdd-spec-writer | Fix critic CR-32 to CR-38 in spec | claude-opus-5-5 | xhigh | 17 | Read 35, Grep 32, Edit 11, Bash 4, Glob 4, SubagentHandback 1 | 33 | 284,981 | 0 | 61,714 | 43,546 | 346,728 | 2,992,192 | 18,532 | 284,983 | 9.4 min | 1 (1) | later |
| D88 | 11 | sdd-test-designer | CR-34 rows and REQ-110 scenarios | claude-opus-5-5 | high | 8 | Read 26, Edit 15, Grep 13, Bash 3, Glob 1, SubagentHandback 1 | 16 | 201,566 | 0 | 33,321 | 15,342 | 234,903 | 855,328 | 15,214 | 206,386 | 5.0 min | 1 (1) | later |
| D89 | 12 | sdd-architect | Align architecture with reworded REQ-110 | claude-opus-5-5 | xhigh | 7 | Grep 9, Edit 9, Read 4, Bash 2, SubagentHandback 1 | 14 | 102,735 | 0 | 14,621 | 9,130 | 117,370 | 418,790 | 18,249 | 102,737 | 2.4 min | 1 (1) | later |
| D90 | 13 | sdd-critic | Verify CR-32 to CR-38 fixes | claude-opus-5-5 | xhigh | 9 | Read 24, Bash 15, Grep 9, Glob 1, Write 1, SubagentHandback 1 | 18 | 232,289 | 0 | 59,594 | 32,040 | 291,901 | 996,675 | 17,475 | 232,291 | 9.2 min | 1 (1) | later |
| D91 | 14 | sdd-spec-writer | Apply CR-39 and CR-40 wording | claude-opus-5-5 | xhigh | 4 | Edit 3, Grep 2, Read 1, Bash 1, SubagentHandback 1 | 8 | 41,976 | 0 | 2,194 | 484 | 44,178 | 97,466 | 18,175 | 41,978 | 32.4 s | 1 (1) | later |
| D92 | 15 | sdd-cartographer | Impact of the G-6 change | claude-sonnet-5-5 | high | 37 | Read 26, Grep 25, Bash 13, Edit 5, Glob 2, mcp__plugin_architect_serena__find_referencing_symbols 2, ToolSearch 1, SubagentHandback 1 | 76 | 224,468 | 0 | 65,600 | 36,977 | 290,144 | 5,083,925 | 21,355 | 224,470 | 10.0 min | 2 (2) | later |
| D93 | 16 | sdd-planner | Plan G-6 tasks, risks, hand-off | claude-opus-5-5 | high | 12 | Edit 39, Read 18, Bash 18, Grep 8, Glob 2, SubagentHandback 1 | 24 | 299,167 | 0 | 54,401 | 19,708 | 353,592 | 2,335,604 | 15,917 | 299,169 | 10.5 min | 2 (2) | later |
| D94 | 17 | sdd-test-designer | Test mapping for TC-020 to TC-029 | claude-opus-5-5 | high | 8 | Read 15, Bash 12, Grep 9, Edit 5, Glob 1, SubagentHandback 1 | 16 | 168,017 | 0 | 18,281 | 7,407 | 186,314 | 827,844 | 14,958 | 172,837 | 4.7 min | 1 (1) | later |
| D95 | 18 | sdd-critic | Focused re-review of CHG-006 plan | claude-opus-5-5 | xhigh | 18 | Read 41, Bash 23, Grep 21, Glob 3, Write 2, SubagentHandback 1 | 36 | 408,400 | 0 | 78,104 | 43,588 | 486,540 | 4,408,443 | 17,768 | 408,402 | 13.8 min | 1 (1) | later |
| D96 | 19 | sdd-planner | Fix CR-41, 42, 43, 45, 46 | claude-opus-5-5 | high | 11 | Edit 19, Bash 12, Read 11, Grep 8, SubagentHandback 1 | 22 | 132,779 | 0 | 23,934 | 11,143 | 156,735 | 930,846 | 15,341 | 132,781 | 4.9 min | 2 (2) | later |
| D97 | 20 | sdd-cartographer | Fix CR-44 raw BOM in impact.md | claude-sonnet-5-5 | high | 10 | Grep 10, Edit 3, Bash 2, Read 1, SubagentHandback 1 | 20 | 31,107 | 0 | 4,632 | 1,188 | 35,759 | 244,084 | 20,870 | 31,109 | 51.0 s | 1 (1) | later |
| D98 | 21 | sdd-planner | CR-44 escape in C006-T-009 | claude-opus-5-5 | high | 8 | Grep 13, Bash 8, Edit 3, Read 2, SubagentHandback 1 | 16 | 29,816 | 0 | 6,418 | 1,154 | 36,250 | 202,213 | 15,145 | 35,498 | 2.2 min | 1 (1) | later |
| D99 | 22 | sdd-cartographer | CR-43 wording in impact.md | claude-sonnet-5-5 | high | 6 | Grep 4, Read 2, Edit 1, Bash 1, SubagentHandback 1 | 12 | 20,397 | 0 | 2,498 | 728 | 22,907 | 146,885 | 20,939 | 30,708 | 35.4 s | 1 (1) | later |
| D100 | 23 | sdd-critic | Verify CR-41 to CR-46 fixes | claude-opus-5-5 | xhigh | 11 | Read 17, Bash 15, Grep 12, Glob 1, Write 1, SubagentHandback 1 | 22 | 167,585 | 0 | 43,005 | 22,417 | 210,612 | 1,090,133 | 17,411 | 167,587 | 7.9 min | 1 (1) | later |
| D101 | 24 | sdd-planner | CR-47 and CR-48 clauses | claude-opus-5-5 | high | 5 | Read 7, Grep 5, Edit 3, Bash 3, SubagentHandback 1 | 10 | 40,465 | 0 | 3,888 | 484 | 44,363 | 120,016 | 15,179 | 40,467 | 56.7 s | 2 (2) | later |

### CHG-007 ideation — 6 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D102 | 1 | sdd-researcher | CHG-007 prior art research | claude-sonnet-5-5 | high | 22 | WebFetch 36, WebSearch 15, Read 10, Edit 5, mcp__plugin_architect_deepwiki__ask_wiki_question 2, ToolSearch 1, Write 1, SubagentHandback 1 | 44 | 95,277 | 0 | 22,137 | 2,315 | 117,458 | 1,199,414 | 17,135 | 95,279 | 5.5 min | 1 (0) | first |
| D103 | 2 | sdd-cartographer | CHG-007 baseline and plan survey | claude-sonnet-5-5 | high | 66 | Grep 69, Read 48, Bash 17, Glob 13, Edit 7, ToolSearch 1, mcp__plugin_architect_serena__find_referencing_symbols 1, Write 1, SubagentHandback 1 | 134 | 258,774 | 0 | 67,220 | 25,296 | 326,128 | 10,749,662 | 21,488 | 258,776 | 11.0 min | 2 (0) | first |
| D104 | 3 | sdd-options-analyst | CHG-007 initial option space | claude-opus-5-5 | high | 13 | Read 10, Grep 6, Write 6, Glob 3, SubagentHandback 1 | 26 | 68,694 | 0 | 34,407 | 12,059 | 103,127 | 476,951 | 14,022 | 68,696 | 5.3 min | 3 (0) | first |
| D105 | 4 | sdd-critic | CHG-007 ideation readiness review | claude-opus-5-5 | xhigh | 12 | Read 14, Grep 4, Bash 3, Glob 1, Write 1, SubagentHandback 1 | 24 | 126,449 | 0 | 47,867 | 36,936 | 174,340 | 808,017 | 17,407 | 126,451 | 7.8 min | 1 (0) | first |
| D106 | 5 | sdd-auditor | CHG-007 ideation lint and trace | claude-haiku-5-5 | low | 5 | Bash 4, SubagentHandback 1 | 12 | 15,648 | 0 | 2,299 | 429 | 17,959 | 54,025 | 10,781 | 15,652 | 58.2 s | 0 (0) | no written path |
| D107 | 6 | sdd-critic | CHG-007 focused re-review CR-1..6 | claude-opus-5-5 | xhigh | 15 | Read 9, Grep 5, Bash 3, Write 1, SubagentHandback 1 | 30 | 90,905 | 0 | 36,154 | 20,920 | 127,089 | 835,390 | 17,255 | 96,277 | 5.9 min | 1 (1) | later |

### CHG-007 spec — 33 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D108 | 1 | sdd-spec-writer | CHG-007 context and stories | claude-opus-5-5 | xhigh | 23 | Read 60, Bash 37, Grep 28, Glob 13, Write 8, Edit 4, SubagentHandback 1 | 45 | 340,219 | 0 | 72,391 | 38,586 | 412,655 | 4,814,208 | 19,015 | 340,221 | 16.7 min | 8 (0) | first |
| D109 | 2 | sdd-cartographer | CHG-007 spec evidence | claude-sonnet-5-5 | high | 85 | Read 69, Grep 69, Glob 20, Bash 14, Edit 4, mcp__plugin_architect_serena__find_referencing_symbols 2, ToolSearch 1, Write 1, SubagentHandback 1 | 172 | 342,578 | 0 | 110,329 | 48,096 | 453,079 | 16,665,567 | 21,738 | 342,580 | 15.3 min | 2 (1) | mixed |
| D110 | 3 | sdd-spec-writer | CHG-007 requirements and NFRs | claude-opus-5-5 | xhigh | 18 | Read 57, Edit 37, Bash 21, Grep 18, Write 6, Glob 5, SubagentHandback 1 | 35 | 687,441 | 0 | 113,457 | 67,629 | 800,933 | 4,048,111 | 19,628 | 411,559 | 19.5 min | 13 (8) | mixed |
| D111 | 4 | sdd-test-designer | CHG-007 CAP-01 acceptance | claude-opus-5-5 | high | 10 | Read 23, Grep 13, Edit 8, Bash 5, Glob 4, Write 1, SubagentHandback 1 | 20 | 194,133 | 0 | 48,146 | 20,800 | 242,299 | 1,187,955 | 15,371 | 198,953 | 7.8 min | 1 (0) | first |
| D112 | 5 | sdd-test-designer | CHG-007 CAP-02/03, DoD, threshold | claude-opus-5-5 | high | 13 | Read 46, Grep 24, Glob 16, Bash 4, Write 3, Edit 3, SubagentHandback 1 | 25 | 319,601 | 0 | 54,122 | 26,624 | 373,748 | 2,468,359 | 15,897 | 324,421 | 8.5 min | 3 (0) | first |
| D113 | 6 | sdd-architect | CHG-007 interfaces and architecture | claude-opus-5-5 | xhigh | 26 | Read 92, Bash 34, Grep 34, Glob 8, Write 5, Edit 1, SubagentHandback 1 | 51 | 498,402 | 0 | 118,876 | 74,289 | 617,329 | 7,656,643 | 19,381 | 498,404 | 21.5 min | 5 (0) | first |
| D114 | 7 | sdd-spec-writer | CHG-007 apply round 2 answers | claude-opus-5-5 | xhigh | 17 | Read 51, Edit 38, Grep 27, Bash 6, Glob 2, Write 1, SubagentHandback 1 | 34 | 366,529 | 0 | 73,434 | 41,127 | 439,997 | 3,760,391 | 19,506 | 366,531 | 11.6 min | 11 (11) | later |
| D115 | 8 | sdd-test-designer | CHG-007 align acceptance and DoD | claude-opus-5-5 | high | 16 | Edit 87, Read 49, Grep 32, Bash 4, Glob 2, SubagentHandback 1 | 32 | 349,592 | 0 | 79,325 | 25,147 | 428,949 | 3,607,680 | 15,809 | 349,594 | 12.6 min | 4 (4) | later |
| D116 | 9 | sdd-architect | CHG-007 architecture alignment | claude-opus-5-5 | xhigh | 10 | Edit 44, Read 16, Grep 15, Bash 2, Glob 1, SubagentHandback 1 | 20 | 181,121 | 0 | 45,949 | 23,314 | 227,090 | 1,106,540 | 18,692 | 181,123 | 7.0 min | 3 (3) | later |
| D117 | 10 | sdd-test-designer | CHG-007 last scenario rows | claude-opus-5-5 | high | 6 | Edit 12, Read 9, Grep 4, Bash 3, Glob 1, SubagentHandback 1 | 12 | 97,630 | 0 | 13,601 | 6,697 | 111,243 | 354,089 | 15,176 | 103,357 | 2.6 min | 3 (3) | later |
| D118 | 11 | sdd-auditor | CHG-007 trace and lint | claude-haiku-5-5 | low | 4 | Bash 4, Read 1, SubagentHandback 1 | 8 | 16,144 | 0 | 2,949 | 741 | 19,101 | 42,186 | 11,259 | 16,146 | 56.5 s | 0 (0) | no written path |
| D119 | 12 | sdd-critic | CHG-007 spec critique | claude-opus-5-5 | xhigh | 20 | Grep 71, Read 69, Bash 9, Glob 3, Write 2, SubagentHandback 1 | 40 | 530,464 | 0 | 121,873 | 73,155 | 652,377 | 6,280,448 | 17,731 | 530,466 | 18.2 min | 1 (0) | first |
| D120 | 13 | sdd-spec-writer | CHG-007 fix critic findings | claude-opus-5-5 | xhigh | 20 | Edit 72, Read 44, Grep 26, Bash 4, Glob 1, SubagentHandback 1 | 40 | 333,945 | 0 | 77,352 | 37,883 | 411,337 | 4,093,963 | 19,450 | 333,947 | 12.1 min | 13 (13) | later |
| D121 | 14 | sdd-architect | CHG-007 fix interface findings | claude-opus-5-5 | xhigh | 34 | Edit 90, Read 65, Grep 63, Bash 5, Glob 2, Write 1, SubagentHandback 1 | 68 | 447,910 | 0 | 86,841 | 30,116 | 534,819 | 9,381,469 | 19,170 | 447,912 | 13.7 min | 4 (4) | later |
| D122 | 15 | sdd-cartographer | CHG-007 evidence corrections | claude-sonnet-5-5 | high | 76 | Read 60, Grep 60, Bash 5, Glob 4, Edit 4, mcp__plugin_architect_serena__find_referencing_symbols 2, ToolSearch 1, SubagentHandback 1 | 154 | 262,329 | 0 | 58,559 | 27,744 | 321,042 | 13,175,216 | 21,625 | 262,331 | 9.2 min | 1 (1) | later |
| D123 | 16 | sdd-test-designer | CHG-007 fix acceptance findings | claude-opus-5-5 | high | 20 | Edit 97, Read 51, Grep 29, Bash 5, Glob 4, SubagentHandback 1 | 40 | 333,625 | 0 | 87,140 | 25,509 | 420,805 | 4,148,995 | 15,977 | 333,627 | 13.7 min | 4 (4) | later |
| D124 | 17 | sdd-architect | CHG-007 DoD IDs in contract | claude-opus-5-5 | xhigh | 18 | Read 37, Edit 28, Grep 27, Bash 6, Glob 1, ToolSearch 1, mcp__plugin_architect_serena__find_referencing_symbols 1, SubagentHandback 1 | 37 | 259,967 | 0 | 40,377 | 18,818 | 300,381 | 3,084,887 | 18,754 | 266,241 | 7.1 min | 5 (5) | later |
| D125 | 18 | sdd-spec-writer | CHG-007 spec leftovers | claude-opus-5-5 | xhigh | 11 | Read 32, Grep 26, Edit 26, Bash 5, Glob 1, SubagentHandback 1 | 22 | 247,549 | 0 | 34,611 | 17,329 | 282,182 | 1,697,463 | 18,744 | 253,472 | 6.1 min | 5 (5) | later |
| D126 | 19 | sdd-test-designer | CHG-007 acceptance leftovers | claude-opus-5-5 | high | 15 | Edit 45, Read 26, Grep 23, Bash 6, Glob 1, SubagentHandback 1 | 30 | 222,558 | 0 | 33,961 | 11,182 | 256,549 | 2,272,894 | 15,437 | 228,285 | 6.6 min | 4 (4) | later |
| D127 | 20 | sdd-cartographer | CHG-007 last evidence entries | claude-sonnet-5-5 | high | 17 | Read 12, Grep 11, Bash 4, Glob 2, Edit 2, ToolSearch 1, mcp__plugin_architect_serena__get_symbols_overview 1, SubagentHandback 1 | 36 | 65,179 | 0 | 13,387 | 4,617 | 78,602 | 765,649 | 21,217 | 65,181 | 2.6 min | 1 (1) | later |
| D128 | 21 | sdd-auditor | CHG-007 repeat trace and lint | claude-haiku-5-5 | low | 3 | Bash 4, SubagentHandback 1 | 6 | 15,841 | 0 | 1,800 | 508 | 17,647 | 26,463 | 11,286 | 15,843 | 55.0 s | 0 (0) | no written path |
| D129 | 22 | sdd-critic | CHG-007 focused re-review | claude-opus-5-5 | xhigh | 29 | Read 69, Grep 54, Bash 14, Glob 2, Write 2, SubagentHandback 1 | 58 | 512,639 | 0 | 141,321 | 72,988 | 654,018 | 8,172,725 | 17,859 | 512,641 | 21.1 min | 1 (1) | later |
| D130 | 23 | sdd-spec-writer | CHG-007 fix re-review findings | claude-opus-5-5 | xhigh | 16 | Read 32, Edit 30, Grep 20, Bash 5, Glob 1, SubagentHandback 1 | 32 | 267,715 | 0 | 53,626 | 30,666 | 321,373 | 2,718,850 | 19,038 | 267,717 | 8.5 min | 11 (11) | later |
| D131 | 24 | sdd-architect | CHG-007 fix CR-20 and contract | claude-opus-5-5 | xhigh | 14 | Read 30, Edit 28, Grep 16, Bash 2, Glob 1, SubagentHandback 1 | 28 | 255,411 | 0 | 37,537 | 17,602 | 292,976 | 2,193,466 | 18,828 | 255,413 | 5.8 min | 4 (4) | later |
| D132 | 25 | sdd-test-designer | CHG-007 fix re-review acceptance | claude-opus-5-5 | high | 21 | Edit 56, Grep 31, Read 29, Bash 6, Glob 2, SubagentHandback 1 | 42 | 220,550 | 0 | 42,112 | 13,762 | 262,704 | 3,055,468 | 15,690 | 220,552 | 7.6 min | 4 (4) | later |
| D133 | 26 | sdd-cartographer | CHG-007 evidence leftovers | claude-sonnet-5-5 | high | 16 | Read 20, Grep 12, Edit 5, Bash 4, SubagentHandback 1 | 32 | 82,872 | 0 | 13,227 | 3,127 | 96,131 | 1,032,603 | 21,193 | 82,874 | 2.4 min | 1 (1) | later |
| D134 | 27 | sdd-auditor | CHG-007 final trace and lint | claude-haiku-5-5 | low | 3 | Bash 3, SubagentHandback 1 | 6 | 15,181 | 0 | 1,574 | 541 | 16,761 | 26,314 | 11,315 | 15,183 | 47.2 s | 0 (0) | no written path |
| D135 | 28 | sdd-critic | CHG-007 second re-review | claude-opus-5-5 | xhigh | 20 | Read 45, Bash 29, Grep 25, Glob 2, Write 2, SubagentHandback 1 | 40 | 404,961 | 0 | 129,516 | 56,885 | 534,517 | 4,506,717 | 17,741 | 404,963 | 19.6 min | 1 (1) | later |
| D136 | 29 | sdd-spec-writer | CHG-007 fix CR-30 to CR-33 | claude-opus-5-5 | xhigh | 12 | Edit 35, Read 27, Grep 18, Bash 5, Glob 1, SubagentHandback 1 | 24 | 239,020 | 0 | 44,292 | 22,760 | 283,336 | 1,684,327 | 19,027 | 239,022 | 7.4 min | 9 (9) | later |
| D137 | 30 | sdd-test-designer | CHG-007 fix CR-30 to CR-33 tests | claude-opus-5-5 | high | 9 | Edit 21, Read 15, Grep 13, Bash 4, Glob 1, SubagentHandback 1 | 18 | 178,523 | 0 | 25,341 | 12,039 | 203,882 | 974,088 | 15,365 | 178,525 | 4.6 min | 3 (3) | later |
| D138 | 31 | sdd-architect | CHG-007 fix CR-30 to CR-33 views | claude-opus-5-5 | xhigh | 22 | Edit 38, Read 35, Grep 25, Bash 9, Glob 1, SubagentHandback 1 | 44 | 265,541 | 0 | 41,581 | 16,927 | 307,166 | 3,764,396 | 18,612 | 265,543 | 7.7 min | 4 (4) | later |
| D139 | 32 | sdd-auditor | CHG-007 closing trace and lint | claude-haiku-5-5 | low | 4 | Bash 3, SubagentHandback 1 | 10 | 16,159 | 0 | 2,398 | 586 | 18,567 | 41,570 | 11,300 | 16,163 | 57.4 s | 0 (0) | no written path |
| D140 | 33 | sdd-critic | CHG-007 closing re-review | claude-opus-5-5 | xhigh | 12 | Read 32, Grep 13, Bash 8, Glob 1, Write 1, SubagentHandback 1 | 24 | 307,370 | 0 | 82,890 | 41,636 | 390,284 | 1,930,357 | 17,802 | 307,372 | 12.2 min | 1 (1) | later |

### CHG-007 plan — 20 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D141 | 1 | sdd-architect | CHG-007 plan decisions | claude-opus-5-5 | xhigh | 18 | Read 98, Bash 42, Write 14, Edit 13, Glob 7, Grep 3, SubagentHandback 1 | 36 | 610,526 | 0 | 109,009 | 63,970 | 719,571 | 6,160,458 | 18,574 | 610,528 | 21.8 min | 14 (0) | first |
| D142 | 2 | sdd-cartographer | CHG-007 impact analysis | claude-sonnet-5-5 | high | 133 | Grep 151, Read 79, Bash 49, Edit 16, Glob 4, mcp__plugin_architect_serena__find_referencing_symbols 3, Write 3, ToolSearch 1, SubagentHandback 1 | 268 | 444,125 | 0 | 141,416 | 65,138 | 585,809 | 34,908,672 | 21,173 | 444,127 | 24.8 min | 4 (1) | mixed |
| D143 | 3 | sdd-planner | CHG-007 strategy and tasks | claude-opus-5-5 | high | 14 | Bash 50, Edit 47, Read 45, Write 22, Grep 12, Glob 1, SubagentHandback 1 | 28 | 690,938 | 0 | 83,563 | 24,140 | 774,529 | 2,711,093 | 16,425 | 381,180 | 19.8 min | 25 (0) | first |
| D144 | 4 | sdd-test-designer | CHG-007 test plan | claude-opus-5-5 | high | 17 | Bash 139, Read 53, Grep 25, Glob 9, Edit 4, Write 1, SubagentHandback 1 | 34 | 747,716 | 0 | 59,079 | 15,764 | 806,829 | 2,487,569 | 14,840 | 288,859 | 39.1 min | 1 (0) | first |
| D145 | 5 | sdd-planner | CHG-007 risks, rollout, hand-off | claude-opus-5-5 | high | 16 | Read 62, Bash 51, Edit 30, Grep 19, Glob 6, Write 4, SubagentHandback 1 | 32 | 659,761 | 0 | 53,404 | 15,283 | 713,197 | 3,361,726 | 15,560 | 357,782 | 19.5 min | 24 (20) | mixed |
| D146 | 6 | sdd-planner | CHG-007 plan corrections | claude-opus-5-5 | high | 9 | Read 35, Edit 32, Grep 10, Bash 4, Write 2, Glob 1, SubagentHandback 1 | 18 | 193,622 | 0 | 30,083 | 10,053 | 223,723 | 1,102,923 | 15,437 | 198,442 | 5.2 min | 13 (13) | later |
| D147 | 7 | sdd-architect | CHG-007 ADR corrections | claude-opus-5-5 | xhigh | 14 | Read 28, Grep 25, Edit 6, Bash 4, Glob 2, SubagentHandback 1 | 28 | 145,244 | 0 | 19,217 | 8,211 | 164,489 | 1,199,733 | 18,089 | 145,246 | 3.4 min | 4 (4) | later |
| D148 | 8 | sdd-test-designer | CHG-007 test plan alignment | claude-opus-5-5 | high | 9 | Read 18, Edit 10, Grep 8, Bash 4, Glob 1, SubagentHandback 1 | 18 | 103,571 | 0 | 12,932 | 4,824 | 116,521 | 591,599 | 14,631 | 109,298 | 2.8 min | 1 (1) | later |
| D149 | 9 | sdd-auditor | CHG-007 plan trace and lint | claude-haiku-5-5 | low | 4 | Bash 3, Read 2, SubagentHandback 1 | 8 | 16,398 | 0 | 2,619 | 1,021 | 19,025 | 42,042 | 10,891 | 16,400 | 55.8 s | 0 (0) | no written path |
| D150 | 10 | sdd-critic | CHG-007 plan critique | claude-opus-5-5 | xhigh | 36 | Read 114, Grep 67, Bash 17, Glob 9, Write 1, SubagentHandback 1 | 72 | 612,795 | 0 | 100,881 | 68,115 | 713,748 | 13,198,710 | 17,381 | 612,797 | 17.2 min | 1 (0) | first |
| D151 | 11 | sdd-planner | CHG-007 fix plan findings | claude-opus-5-5 | high | 20 | Edit 109, Read 58, Grep 24, Bash 10, Glob 3, Write 1, SubagentHandback 1 | 40 | 336,065 | 0 | 77,352 | 23,237 | 413,457 | 4,354,998 | 16,182 | 336,067 | 14.1 min | 20 (19) | mixed |
| D152 | 12 | sdd-architect | CHG-007 ADR updates from critique | claude-opus-5-5 | xhigh | 23 | Read 49, Grep 49, Edit 7, Glob 4, Bash 4, Write 2, SubagentHandback 1 | 46 | 236,595 | 0 | 56,604 | 31,908 | 293,245 | 3,636,880 | 18,282 | 236,597 | 9.6 min | 4 (4) | later |
| D153 | 13 | sdd-test-designer | CHG-007 test plan for findings | claude-opus-5-5 | high | 33 | Edit 60, Read 53, Grep 46, Bash 20, Glob 6, SubagentHandback 1 | 66 | 277,046 | 0 | 48,920 | 9,781 | 326,032 | 5,748,505 | 14,779 | 277,048 | 12.0 min | 1 (1) | later |
| D154 | 14 | sdd-auditor | CHG-007 plan repeat audit | claude-haiku-5-5 | low | 2 | Bash 3, SubagentHandback 1 | 4 | 15,461 | 0 | 2,257 | 951 | 17,722 | 10,901 | 10,903 | 15,463 | 50.4 s | 0 (0) | no written path |
| D155 | 15 | sdd-critic | CHG-007 plan re-review | claude-opus-5-5 | xhigh | 16 | Read 69, Grep 31, Bash 12, Glob 4, Write 1, SubagentHandback 1 | 32 | 386,298 | 0 | 79,762 | 50,510 | 466,092 | 3,366,397 | 17,464 | 386,300 | 12.5 min | 1 (1) | later |
| D156 | 16 | sdd-planner | CHG-007 plan wording fixes | claude-opus-5-5 | high | 6 | Read 15, Edit 10, Grep 8, Bash 2, Glob 1, SubagentHandback 1 | 12 | 102,270 | 0 | 8,721 | 1,931 | 111,003 | 334,999 | 15,081 | 102,272 | 1.7 min | 8 (8) | later |
| D157 | 17 | sdd-architect | CHG-007 ADR-006 wording | claude-opus-5-5 | xhigh | 9 | Read 15, Grep 13, Bash 3, Edit 3, Glob 1, SubagentHandback 1 | 18 | 94,917 | 0 | 15,254 | 9,006 | 110,189 | 521,773 | 17,939 | 94,919 | 2.6 min | 2 (2) | later |
| D158 | 18 | sdd-test-designer | CHG-007 test plan wording | claude-opus-5-5 | high | 5 | Read 4, Edit 3, Bash 2, Grep 1, Glob 1, SubagentHandback 1 | 10 | 50,789 | 0 | 2,751 | 501 | 53,550 | 146,939 | 14,479 | 50,791 | 40.3 s | 1 (1) | later |
| D159 | 19 | sdd-auditor | CHG-007 closing plan audit | claude-haiku-5-5 | low | 3 | Bash 3, SubagentHandback 1 | 6 | 15,060 | 0 | 1,531 | 427 | 16,597 | 25,682 | 10,894 | 15,062 | 48.7 s | 0 (0) | no written path |
| D160 | 20 | sdd-critic | CHG-007 closing plan re-review | claude-opus-5-5 | xhigh | 11 | Read 30, Grep 9, Bash 8, Write 2, Glob 1, SubagentHandback 1 | 24 | 207,188 | 0 | 51,768 | 12,397 | 258,980 | 1,451,726 | 17,184 | 212,561 | 7.6 min | 1 (1) | later |

### CHG-007 revision — 5 dispatches

| ID | Order | Agent type | Description | Model | Effort | Requests | Tool calls by tool | input | cache creation 5m | cache creation 1h | output | thinking | total | cache read | First context | Largest context | Duration | Files (seen) | Mark |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D161 | 1 | sdd-spec-writer | CHG-007 align NFR-101 | claude-opus-5-5 | xhigh | 9 | Grep 16, Read 14, Edit 6, Bash 5, Glob 1, SubagentHandback 1 | 18 | 103,344 | 0 | 22,043 | 13,143 | 125,405 | 561,583 | 18,464 | 103,346 | 4.1 min | 3 (3) | later |
| D162 | 2 | sdd-architect | CHG-007 align cap table | claude-opus-5-5 | xhigh | 7 | Grep 8, Bash 6, Read 4, Edit 2, SubagentHandback 1 | 14 | 65,071 | 0 | 5,113 | 1,272 | 70,198 | 309,026 | 18,099 | 65,073 | 1.4 min | 1 (1) | later |
| D163 | 3 | sdd-test-designer | CHG-007 align DoD-009 and acceptance | claude-opus-5-5 | high | 5 | Grep 10, Read 6, Edit 6, Bash 2, SubagentHandback 1 | 10 | 64,031 | 0 | 7,976 | 2,755 | 72,017 | 170,041 | 14,892 | 64,033 | 1.7 min | 2 (2) | later |
| D164 | 4 | sdd-critic | CHG-007 revision review | claude-opus-5-5 | xhigh | 10 | Read 20, Bash 19, Grep 16, Glob 1, Write 1, SubagentHandback 1 | 20 | 521,612 | 0 | 76,196 | 30,062 | 597,828 | 1,311,990 | 17,648 | 285,973 | 12.3 min | 1 (1) | later |
| D165 | 5 | sdd-auditor | CHG-007 revision audit | claude-haiku-5-5 | low | 3 | Bash 3, SubagentHandback 1 | 6 | 15,307 | 0 | 2,141 | 397 | 17,454 | 26,225 | 11,100 | 15,309 | 48.5 s | 0 (0) | no written path |

## Table 3 — What fills the contexts of subagents

Characters of tool results (calls), by tool:

| Window | Read | Grep | Bash | Glob | other | MCP | web | all |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| CHG-005 G1 | 290,311 (82) | 130,721 (79) | 12,808 (28) | 28,729 (18) | 5,391 (36) | 22,257 (11) | 29,102 (18) | 519,319 |
| CHG-005 G2 | 2,823,151 (367) | 410,922 (298) | 95,719 (219) | 22,638 (26) | 25,606 (200) | 5,029 (7) |  | 3,383,065 |
| CHG-005 G3 | 2,478,163 (260) | 355,613 (266) | 84,347 (181) | 9,947 (25) | 16,907 (131) | 31,615 (10) |  | 2,976,592 |
| CHG-005 later gates | 1,124,644 (123) | 212,740 (103) | 88,384 (74) | 468 (6) | 8,370 (69) |  |  | 1,434,606 |
| CHG-006 ideation | 338,069 (78) | 117,200 (81) | 20,903 (32) | 5,563 (9) | 5,945 (32) | 19,305 (6) |  | 506,985 |
| CHG-006 spec | 1,885,362 (237) | 285,992 (200) | 49,425 (86) | 7,033 (18) | 12,361 (93) | 1,661 (1) |  | 2,241,834 |
| CHG-006 plan | 1,515,942 (164) | 195,644 (156) | 36,601 (91) | 10,322 (19) | 12,831 (77) | 11,091 (4) |  | 1,782,431 |
| CHG-006 revision | 5,532,567 (427) | 822,668 (432) | 308,574 (238) | 33,359 (25) | 31,948 (233) | 17,125 (6) |  | 6,746,241 |
| CHG-007 ideation | 482,857 (91) | 132,622 (84) | 9,639 (27) | 30,466 (17) | 5,102 (30) | 13,709 (3) | 102,620 (51) | 777,015 |
| CHG-007 spec | 11,968,806 (1,203) | 1,841,676 (827) | 238,961 (279) | 133,942 (103) | 177,745 (885) | 26,573 (6) |  | 14,387,703 |
| CHG-007 plan | 6,769,728 (827) | 845,789 (501) | 360,220 (430) | 123,683 (61) | 81,428 (424) | 19,340 (3) |  | 8,200,188 |
| CHG-007 revision | 495,446 (44) | 171,659 (50) | 63,881 (35) | 2,799 (2) | 3,253 (20) |  |  | 737,038 |
| All | 35,705,046 (3,903) | 5,523,246 (3,077) | 1,369,462 (1,720) | 408,949 (329) | 386,887 (2,230) | 167,705 (57) | 131,722 (69) | 43,693,017 |
| Share | 81.7 % | 12.6 % | 3.1 % | 0.9 % | 0.9 % | 0.4 % | 0.3 % |  |

Read, characters (calls) by folder group:

| Window | own change 10-spec | own change 20-plan | src | own change 00-ideation | other changes and archive | tests | _living and _constitution | evals | other in the repository | plugins/architect | outside the repository | docs | own change, other files |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CHG-005 G1 |  |  | 12,534 (7) | 100,920 (11) | 3,884 (2) | 9,700 (6) | 75,227 (17) | 2,328 (3) | 37,893 (13) | 42,395 (20) | 2,967 (1) | 1,610 (1) | 853 (1) |
| CHG-005 G2 | 1,686,192 (132) | 2,051 (2) | 359,304 (107) | 312,148 (17) | 172,497 (24) | 20,725 (9) | 219,806 (39) |  | 4,261 (2) | 36,926 (24) | 2,967 (1) | 2,439 (1) | 3,835 (9) |
| CHG-005 G3 | 783,971 (50) | 1,054,552 (58) | 117,672 (38) | 53,354 (3) | 60,301 (9) | 73,018 (21) | 27,567 (9) | 107,593 (21) | 79,855 (12) | 70,240 (22) | 5,539 (4) | 41,455 (9) | 3,046 (4) |
| CHG-005 later gates | 542,526 (72) | 457,938 (34) | 22,574 (7) |  | 1,295 (1) | 2,717 (1) | 8,242 (2) |  |  | 820 (1) | 81,302 (2) |  | 7,230 (3) |
| CHG-006 ideation |  |  | 50,220 (19) | 133,573 (11) | 70,880 (15) | 39,383 (18) |  |  | 7,945 (4) | 9,324 (3) | 3,268 (2) | 20,827 (3) | 2,649 (3) |
| CHG-006 spec | 801,727 (70) |  | 230,721 (77) | 328,216 (16) | 343,954 (27) | 11,918 (9) | 151,293 (21) |  | 10,380 (6) | 3,437 (3) |  |  | 3,716 (8) |
| CHG-006 plan | 392,637 (23) | 605,626 (29) | 73,825 (31) | 55,036 (4) | 159,741 (5) | 156,690 (49) | 14,987 (3) |  | 49,351 (12) | 3,700 (3) |  |  | 4,349 (5) |
| CHG-006 revision | 2,133,818 (69) | 1,061,065 (52) | 753,231 (124) | 902,999 (41) | 124,084 (21) | 221,511 (51) | 59,905 (14) |  | 21,648 (4) | 36,299 (30) | 184,082 (6) | 4,136 (2) | 29,789 (13) |
| CHG-007 ideation |  |  | 36,088 (12) | 212,812 (28) | 133,073 (11) | 11,328 (5) | 11,026 (4) | 6,761 (5) | 13,190 (3) | 32,259 (14) | 19,645 (3) | 3,048 (1) | 3,627 (5) |
| CHG-007 spec | 8,177,063 (587) |  | 920,667 (181) | 666,261 (60) | 412,369 (42) | 309,890 (86) | 615,111 (38) | 490,624 (66) | 125,309 (33) | 231,849 (86) |  | 6,641 (3) | 13,022 (21) |
| CHG-007 plan | 1,985,017 (109) | 2,912,516 (382) | 261,311 (63) | 43,794 (6) | 355,919 (20) | 360,918 (86) | 28,491 (5) | 414,962 (57) | 305,923 (55) | 59,659 (27) | 406 (1) | 30,520 (5) | 10,292 (11) |
| CHG-007 revision | 316,756 (31) | 38,901 (3) | 2,039 (1) | 1,533 (1) | 28,352 (1) | 3,675 (1) |  | 26,133 (2) |  |  |  | 76,413 (3) | 1,644 (1) |
| All | 16,819,707 (1,143) | 6,132,649 (560) | 2,840,186 (667) | 2,810,646 (198) | 1,866,349 (178) | 1,221,473 (342) | 1,211,655 (152) | 1,048,401 (154) | 655,755 (144) | 526,908 (233) | 300,176 (20) | 187,089 (28) | 84,052 (84) |
| Share | 47.1 % | 17.2 % | 8.0 % | 7.9 % | 5.2 % | 3.4 % | 3.4 % | 2.9 % | 1.8 % | 1.5 % | 0.8 % | 0.5 % | 0.2 % |

Files read by three or more dispatches of one window:

| Window | Files | Times read | Characters | Share of the Read characters | All files read | By folder group (files, characters) |
|---|---:|---:|---:|---:|---:|---:|
| CHG-005 G1 | 3 | 11 | 88,667 | 30.5 % | 57 | _living and _constitution 1, 48,311; other in the repository 1, 21,366; own change 00-ideation 1, 18,990 |
| CHG-005 G2 | 28 | 256 | 2,413,131 | 85.5 % | 114 | own change 10-spec 6, 1,679,460; own change 00-ideation 3, 272,502; src 8, 239,901; _living and _constitution 6, 204,784; plugins/architect 3, 12,649; own change, other files 2, 3,835 |
| CHG-005 G3 | 16 | 130 | 1,833,450 | 74.0 % | 111 | own change 20-plan 7, 1,053,880; own change 10-spec 2, 657,426; other in the repository 1, 37,892; src 3, 35,698; docs 1, 21,947; _living and _constitution 1, 21,867; plugins/architect 1, 4,740 |
| CHG-005 later gates | 8 | 105 | 997,116 | 88.7 % | 23 | own change 10-spec 4, 531,948; own change 20-plan 3, 457,938; own change, other files 1, 7,230 |
| CHG-006 ideation | 3 | 9 | 35,293 | 10.4 % | 51 | docs 1, 20,827; own change 00-ideation 1, 11,817; own change, other files 1, 2,649 |
| CHG-006 spec | 24 | 182 | 1,688,207 | 89.5 % | 66 | own change 10-spec 6, 801,391; other changes and archive 1, 301,376; own change 00-ideation 2, 267,999; src 9, 183,409; _living and _constitution 3, 122,012; other in the repository 1, 8,304; own change, other files 2, 3,716 |
| CHG-006 plan | 19 | 90 | 1,096,482 | 72.3 % | 75 | own change 20-plan 4, 604,151; own change 10-spec 2, 353,699; tests 8, 93,990; _living and _constitution 1, 14,987; other in the repository 1, 14,657; src 2, 11,371; own change, other files 1, 3,627 |
| CHG-006 revision | 42 | 360 | 5,146,318 | 93.0 % | 90 | own change 10-spec 3, 2,106,075; own change 20-plan 4, 1,058,115; own change 00-ideation 4, 901,709; src 14, 696,171; tests 7, 203,664; other changes and archive 3, 113,695; own change, other files 1, 29,413; _living and _constitution 1, 20,430; plugins/architect 5, 17,046 |
| CHG-007 ideation | 2 | 9 | 35,731 | 7.4 % | 62 | own change 00-ideation 1, 32,199; own change, other files 1, 3,532 |
| CHG-007 spec | 94 | 1,020 | 10,941,640 | 91.4 % | 237 | own change 10-spec 27, 8,177,063; src 20, 824,785; own change 00-ideation 7, 516,225; _living and _constitution 4, 478,883; evals 8, 426,720; plugins/architect 9, 193,177; tests 11, 187,756; other in the repository 4, 70,732; other changes and archive 2, 53,277; own change, other files 2, 13,022 |
| CHG-007 plan | 101 | 645 | 5,767,523 | 85.2 % | 240 | own change 20-plan 43, 2,897,123; own change 10-spec 16, 1,826,309; evals 7, 249,149; other in the repository 6, 247,549; tests 8, 175,176; src 10, 157,094; other changes and archive 1, 102,913; plugins/architect 5, 38,308; docs 1, 30,520; _living and _constitution 1, 28,491; own change, other files 2, 10,292; own change 00-ideation 1, 4,599 |
| CHG-007 revision | 5 | 19 | 193,745 | 39.1 % | 23 | own change 10-spec 4, 117,332; docs 1, 76,413 |

## Table 4 — Main session

| Window | Requests | Context at start | Context at end | Largest | Requests in turns opened by a notification | by a hand-back | Total of both | Cache read of both | Notifications absorbed mid-turn | Requests right after them, outside those turns | Agent calls | Questions | Prompts of P-01 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CHG-005 G1 | 39 | 29,256 | 129,199 | 129,199 | 0 | 27 | 75,615 | 2,806,941 | 3 | 0 | 4 | 4 | 1 |
| CHG-005 G2 | 52 | 131,062 | 241,539 | 241,539 | 0 | 47 | 290,769 | 8,872,685 | 11 | 0 | 18 | 6 | 1 |
| CHG-005 G3 | 32 | 243,825 | 315,490 | 315,490 | 0 | 28 | 379,556 | 7,666,572 | 10 | 0 | 11 | 6 | 1 |
| CHG-005 later gates | 46 | 316,552 | 143,819 | 316,640 | 0 | 35 | 229,895 | 4,350,916 | 6 | 0 | 11 | 3 | 2 |
| CHG-006 ideation | 38 | 29,806 | 143,081 | 143,081 | 0 | 20 | 83,760 | 2,355,331 | 3 | 0 | 4 | 4 | 2 |
| CHG-006 spec | 47 | 52,966 | 148,949 | 148,949 | 0 | 40 | 252,121 | 4,442,820 | 11 | 0 | 19 | 2 | 1 |
| CHG-006 plan | 28 | 150,699 | 203,380 | 203,380 | 0 | 23 | 250,694 | 3,995,277 | 7 | 0 | 10 | 2 | 1 |
| CHG-006 revision | 79 | 30,362 | 413,131 | 413,131 | 0 | 64 | 544,441 | 18,087,921 | 19 | 0 | 24 | 5 | 3 |
| CHG-007 ideation | 37 | 144,937 | 216,552 | 216,552 | 0 | 24 | 259,247 | 4,437,009 | 7 | 0 | 6 | 6 | 3 |
| CHG-007 spec | 74 | 58,566 | 346,974 | 346,974 | 0 | 66 | 849,283 | 15,367,125 | 19 | 0 | 33 | 4 | 1 |
| CHG-007 plan | 45 | 349,796 | 485,399 | 485,399 | 0 | 41 | 148,287 | 17,534,927 | 11 | 0 | 20 | 3 | 1 |
| CHG-007 revision | 17 | 560,025 | 602,549 | 602,549 | 0 | 12 | 36,276 | 7,027,018 | 2 | 0 | 5 | 2 | 1 |

Compactions, and the first request after each:

| Window | Trigger | Tokens before | Tokens after (recorded) | Context of the next request | Cache creation of the next request |
|---|---:|---:|---:|---:|---:|
| CHG-005 later gates | auto | 317,337 | 28,281 | 60,097 | 60,095 |

Cache creation of requests that started after a gap (from the end of the request before):

| Window | Requests after > 5 min | Cache creation | Cache read | Requests after > 1 h | Cache creation | Cache read |
|---|---:|---:|---:|---:|---:|---:|
| CHG-005 G1 | 3 | 8,726 | 302,137 | 0 | 0 | 0 |
| CHG-005 G2 | 10 | 171,911 | 1,576,522 | 1 | 151,787 | 0 |
| CHG-005 G3 | 7 | 309,353 | 1,668,157 | 1 | 293,612 | 13,159 |
| CHG-005 later gates | 6 | 211,750 | 435,108 | 2 | 203,912 | 0 |
| CHG-006 ideation | 5 | 10,449 | 560,509 | 0 | 0 | 0 |
| CHG-006 spec | 7 | 211,673 | 502,219 | 2 | 201,911 | 0 |
| CHG-006 plan | 7 | 202,253 | 1,037,332 | 1 | 191,717 | 0 |
| CHG-006 revision | 18 | 524,873 | 4,433,239 | 2 | 500,648 | 0 |
| CHG-007 ideation | 6 | 191,744 | 946,341 | 1 | 174,957 | 0 |
| CHG-007 spec | 13 | 627,851 | 2,107,090 | 3 | 606,800 | 13,019 |
| CHG-007 plan | 9 | 18,363 | 3,675,030 | 0 | 0 | 0 |
| CHG-007 revision | 2 | 2,516 | 1,142,936 | 0 | 0 | 0 |

## Table 5 — Time

| Window | Elapsed | Main model working | Main session's own tools | Only subagents working | Waiting for P-01: question open | Waiting for P-01: prompt after a finished turn | Gap that a limit message explains | Unexplained | Question open while subagents worked (inside the column before) | Parallel groups (largest), sum of the longest agent of each |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CHG-005 G1 | 46.7 min | 6.3 min | 2.9 min | 22.3 min | 15.2 min | 0.0 s | 0.0 s | 0.4 s | 0.0 s | 2 (2), 23.4 min |
| CHG-005 G2 | 6.23 h | 9.0 min | 2.6 min | 2.18 h | 3.85 h | 0.0 s | 0.0 s | 1.9 s | 0.0 s | 11 (4), 2.21 h |
| CHG-005 G3 | 5.63 h | 6.5 min | 2.3 min | 1.76 h | 3.73 h | 0.0 s | 0.0 s | 1.9 s | 19.1 min | 9 (2), 2.11 h |
| CHG-005 later gates | 16.09 h | 6.3 min | 3.4 min | 1.07 h | 3.34 h | 11.51 h | 0.0 s | 1.6 s | 0.0 s | 6 (3), 1.09 h |
| CHG-006 ideation | 1.49 h | 5.5 min | 2.5 min | 30.3 min | 50.3 min | 1.0 min | 0.0 s | 1.0 s | 0.0 s | 3 (2), 30.5 min |
| CHG-006 spec | 3.67 h | 6.4 min | 1.4 min | 1.30 h | 2.24 h | 0.0 s | 0.0 s | 2.0 s | 0.0 s | 10 (3), 1.32 h |
| CHG-006 plan | 2.87 h | 4.0 min | 1.9 min | 1.16 h | 1.61 h | 0.0 s | 0.0 s | 1.1 s | 0.0 s | 7 (2), 1.18 h |
| CHG-006 revision | 13.78 h | 10.5 min | 8.9 min | 2.51 h | 8.82 h | 2.13 h | 0.0 s | 3.5 s | 0.0 s | 19 (2), 2.53 h |
| CHG-007 ideation | 2.26 h | 6.7 min | 2.2 min | 18.7 min | 1.75 h | 3.2 min | 0.0 s | 0.5 s | 5.5 min | 3 (3), 24.8 min |
| CHG-007 spec | 20.40 h | 11.8 min | 2.2 min | 3.05 h | 17.11 h | 0.0 s | 0.0 s | 1.9 s | 26.9 s | 14 (4), 3.11 h |
| CHG-007 plan | 2.59 h | 5.6 min | 1.3 min | 2.36 h | 6.6 min | 0.0 s | 0.0 s | 1.6 s | 0.0 s | 9 (3), 2.38 h |
| CHG-007 revision | 20.7 min | 2.2 min | 2.0 min | 16.2 min | 20.1 s | 0.0 s | 0.0 s | 0.2 s | 0.0 s | 2 (3), 16.4 min |
| All | 76.13 h | 1.35 h | 33.6 min | 16.85 h | 43.66 h | 13.71 h | 0.0 s | 17.8 s | 25.1 min |  |
| Share |  | 1.8 % | 0.7 % | 22.1 % | 57.4 % | 18.0 % | 0.0 % | 0.0 % |  |  |

## Table 6 — CLI and hooks

| Window | Part | Shell calls | Calls that name `sdd` | `sdd` named | Time of those calls |
|---|---:|---:|---:|---:|---:|
| CHG-005 G1 | main | 13 | 11 | 11 | 2.8 min |
| CHG-005 G1 | subagents | 28 | 14 | 14 | 2.7 min |
| CHG-005 G2 | main | 13 | 13 | 14 | 3.0 min |
| CHG-005 G2 | subagents | 219 | 206 | 206 | 41.2 min |
| CHG-005 G3 | main | 10 | 10 | 10 | 2.7 min |
| CHG-005 G3 | subagents | 181 | 149 | 149 | 31.2 min |
| CHG-005 later gates | main | 18 | 13 | 13 | 2.7 min |
| CHG-005 later gates | subagents | 74 | 35 | 35 | 10.0 min |
| CHG-006 ideation | main | 11 | 10 | 10 | 2.3 min |
| CHG-006 ideation | subagents | 32 | 20 | 20 | 3.5 min |
| CHG-006 spec | main | 7 | 7 | 7 | 1.5 min |
| CHG-006 spec | subagents | 86 | 76 | 76 | 14.1 min |
| CHG-006 plan | main | 10 | 10 | 10 | 2.1 min |
| CHG-006 plan | subagents | 91 | 71 | 71 | 13.3 min |
| CHG-006 revision | main | 45 | 35 | 37 | 8.9 min |
| CHG-006 revision | subagents | 238 | 126 | 126 | 26.3 min |
| CHG-007 ideation | main | 10 | 10 | 10 | 2.1 min |
| CHG-007 ideation | subagents | 27 | 13 | 13 | 2.6 min |
| CHG-007 spec | main | 9 | 6 | 6 | 1.4 min |
| CHG-007 spec | subagents | 279 | 208 | 208 | 47.0 min |
| CHG-007 plan | main | 6 | 4 | 4 | 57.2 s |
| CHG-007 plan | subagents | 430 | 321 | 321 | 1.31 h |
| CHG-007 revision | main | 9 | 7 | 7 | 1.7 min |
| CHG-007 revision | subagents | 35 | 19 | 19 | 4.7 min |

Hook runs of all windows, main sessions and subagents:

| Event | Runs | Time | Runs without a recorded time | Exit code other than 0 |
|---|---:|---:|---:|---:|
| PostToolUse | 229 | 43.2 s | 123 | 0 |
| SessionStart | 2 | 3.3 s | 0 | 0 |

## Table 7 — Thinking and output

| Agent type | Dispatches | Requests | Output | of it thinking | Thinking share | Output per request |
|---|---:|---:|---:|---:|---:|---:|
| sdd-critic | 30 | 838 | 2,535,528 | 1,467,832 | 57.9 % | 3,026 |
| sdd-spec-writer | 26 | 549 | 1,141,032 | 706,516 | 61.9 % | 2,078 |
| sdd-architect | 25 | 616 | 1,100,733 | 615,765 | 55.9 % | 1,787 |
| sdd-cartographer | 21 | 917 | 935,715 | 386,286 | 41.3 % | 1,020 |
| sdd-test-designer | 27 | 500 | 884,224 | 352,344 | 39.8 % | 1,768 |
| sdd-planner | 19 | 359 | 693,405 | 250,731 | 36.2 % | 1,931 |
| main session |  | 534 | 503,636 | 62,476 | 12.4 % | 943 |
| sdd-researcher | 2 | 38 | 42,858 | 6,268 | 14.6 % | 1,128 |
| sdd-options-analyst | 1 | 13 | 34,407 | 12,059 | 35.0 % | 2,647 |
| sdd-auditor | 14 | 52 | 31,896 | 7,577 | 23.8 % | 613 |

## Sessions

S1, S2, … by their first record. Recorded cost = `totalCostUSD` of the last `cost-state` record of a transcript, as the transcript gives it: it belongs to a run of the session and not to a window, and nothing here was computed from a price list.

| Session | Conductor | First record (UTC) | Last record (UTC) | Requests | Subagent transcripts | Agent calls | Compactions | Cost records | Last recorded cost (USD, notional) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| S1 | no | 2026-10-10T07:23 | 2026-10-10T12:27 | 112 | 0 | 0 | 0 | 4 | 25.89 |
| S2 | no | 2026-10-10T13:03 | 2026-11-22T10:50 | 6,927 | 299 | 299 | 23 | 12 | 3354.38 |
| S3 | yes | 2026-11-13T15:28 | 2026-11-13T16:58 | 6 | 0 | 0 | 0 | 2 | 0.52 |
| S4 | yes | 2026-11-13T16:59 | 2026-11-13T17:01 | 8 | 0 | 0 | 0 | 1 | 0.68 |
| S5 | no | 2026-11-16T22:55 | 2026-11-16T22:56 | 0 | 0 | 0 | 0 | 2 | 0.00 |
| S6 | yes | 2026-11-16T22:56 | 2026-11-22T07:36 | 175 | 44 | 44 | 1 | 4 | 26.44 |
| S7 | no | 2026-11-17T18:16 | 2026-11-17T20:28 | 21 | 0 | 0 | 0 | 1 | 0.00 |
| S8 | no | 2026-11-17T23:01 | 2026-11-17T23:25 | 13 | 0 | 0 | 0 | 0 |  |
| S9 | no | 2026-11-22T09:43 | 2026-11-22T09:43 | 0 | 0 | 0 | 0 | 2 | 0.00 |
| S10 | yes | 2026-11-22T11:38 | 2026-11-23T06:08 | 160 | 39 | 39 | 1 | 2 | 74.56 |
| S11 | no | 2026-11-23T06:08 | 2026-11-25T22:00 | 498 | 1 | 1 | 3 | 4 | 31.77 |
| S12 | yes | 2026-11-23T06:30 | 2026-11-25T21:55 | 249 | 84 | 84 | 1 | 2 | 238.63 |

## What was not readable, and every rule that needed a guess

- **Read:** 479 files, 252,132 lines; 0 lines not readable. Sessions that still ran at the time of the run (S11, S12) have more records later; their windows here were over.
- **Requests:** 31,401 message IDs, each in one file only. A message stands on several lines with growing usage; the line with the most output tokens counts (1 message whose last line had fewer). 14 records of the model `<synthetic>` (error messages, no usage) are no requests. 44 requests record no thinking tokens and count 0 there.
- **Tool calls:** 1,859 tool-use IDs and 1,859 results stand twice in a file and count once. Characters are those of the text of the result as the transcript holds it; 717 results with images count their text only, and 915 results carry the flag that some content was not in the model's context (guess: the text of the record is what counts). All sessions, not the windows only.
- **Model, effort:** as recorded in the messages. The meta file of a dispatch names the agent type and the description; mail addresses and absolute paths in a description would be replaced (none was needed unless `<mail>` or `<path>` stands in table 2).
- **Window starts (guess):** CHG-005: `/architect:ideate`, `/architect:specify` and `/architect:plan` 005; the latest session with that command before the gate counts. CHG-006 and CHG-007 ideation: the `/architect:new` before `/architect:ideate`, because it creates the change. Revision of CHG-006: the first of its three `/architect:revise` commands, so the window covers all three gates and the time between them, part of which the implementation session of CHG-006 used. CHG-007 revision: `/architect:revise` 007.
- **CHG-005 G2 and G3** end at the first approval (`b51cc34`, `2de6fef`); the later gates of CHG-005 are the extra window.
- **Assignment:** a main request belongs to the window in which it ended, a dispatch, with all its requests, to the window in which its first record falls, also when it ran on after the gate.
- **Implementation (guess):** CHG-005: the non-conductor session with the most requests between `2de6fef` and `3314d7e` (S2); other sessions in that time (S7 21 requests, S8 13 requests) are in no total. CHG-006: from `/sdd-implement` before the prompt with its hand-off to `7bae733`. CHG-007: from the prompt with its hand-off to `4f63642`; the measured session is the one that made this file.
- **First, later, mixed:** by the paths of Write and Edit only. A file written by a shell command is not seen; a critic or auditor that writes its own report is `later` from its second dispatch on. The description of a dispatch was not used for the mark.
- **Files read:** by the `file_path` of Read. Files read by a shell command, Grep or Glob have no folder group.
- **Requests caused by agents:** those of a turn whose opening user record has the origin task notification or peer hand-back. Notifications that arrive inside a turn are counted apart (absorbed mid-turn), with the next request only.
- **Compaction:** the request that writes the summary is not in the transcript as an assistant message, so its tokens are in no total.
- **Gaps and cache:** a gap is the time from the end of one main request to the trigger of the next. Whether a cache had expired is not recorded; the cache creation after the gap is.
- **Time:** each moment of a window goes to the first class that applies: main model, question open, own tools of the main session, only subagents, limit, prompt of P-01, unexplained. A main request starts at the record that triggered it, so the wait for the model service is part of it. The time of a permission prompt is part of the tool's time, because the records do not separate them. Subagents work between two records that are at most 15 minutes apart (guess); a longer silence is no work. A limit gap runs from a recorded `rate_limit` message of the main session to its next request.
- **CLI:** a shell call counts when its command names `sdd`, `sdd.mjs` or `sdd.cmd` as a word (guess); its time is the whole call, from call to result, also when it runs other commands; calls that were open at the same time in one transcript (batches of parallel calls run one after the other) are merged, so no time counts twice there. Hook runs are those that left a record with an event name (PreToolUse, PostToolUse and others); for stop hooks the transcript records no duration. In all transcripts together 15,800 of 16,192 such runs ended with an exit code other than 0; 0 of them lie in a window of table 1.

## Checks

Table 1 equals table 2 plus the main session in 12 of 12 windows (requests, every token type; the script stops otherwise).

The next three points were checked by hand after the run and are not written by the script.

- **CHG-007 plan, three dispatches counted again** by a separate Python script that shares no code with the measuring script: D143 (sdd-planner, 14 requests, total 774,529), D149 (sdd-auditor,
  4 requests, total 19,025; each request read one by one) and D150 (sdd-critic, 36 requests, total 713,748). Requests, every token type, thinking, total, first and largest context, tool calls and
  duration are equal in all three.
- **Compared with the conductor's notices** (`.sdd/004-cost-and-token-efficiency/00-ideation/evidence/conductor-dispatches-chg007.md`): the same number of dispatches (specification 33, plan 20, revision 5)
  and the same seconds per specialist, at most 10 seconds apart in sum (for example spec-writer 4,912 against 4,920, plan critic 2,241 against 2,241).
- **What `subagent_tokens` of the notices counts:** each of their 53 values for the specification and the plan lies within 3.8 thousand above the largest context of one request of a dispatch
  of that type (compared in order of size). They are the size of a dispatch's context at its end, not a sum over its requests: the sums of table 1 are 10,783,879 (specification) and 6,904,308 (plan) tokens, cache reads apart.
