# Fastest CSV Dedupe Sprint in Node

[![make.fun competition](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/lerrboyy/csv-dedupe-sprint-20261217/rank.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/lerrboyy/csv-dedupe-sprint-20261217/reward.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the make.fun bounty
[Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96).

`main.ts` writes the judged Node program to `/output/entry.txt`. The program
deduplicates a CSV file in a single `indexOf` scan over the raw text — no
split array, no field parsing, since rows compare as whole lines. One `Set`
lookup per row (the size-change trick) keeps first occurrences in original
order; the header is emitted once unchanged and never seeded into the set,
a single trailing empty line is ignored by the scan itself, CRLF endings
survive inside the row text, and every output line ends with a newline.

Verified against an independent oracle on 315 cases (empty, header-only,
quoted commas, CRLF, interior empty lines, unicode, seeded fuzz) plus a
200,000-row run: exact match, deterministic across runs.

## License

MIT
