// Entry for make.fun's "The Dinner Table Argument Line".
//
// The whole entry is one line, kept below as a constant: an
// unpopular food opinion -- pineapple belongs on pizza -- defended
// by pointing out that the "authentic" lasagna on the table is on
// its third reheat. This program's only job is to write those exact
// bytes to /output/entry.txt, so every run -- the grader's
// included -- produces the identical file. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Pineapple belongs on pizza — and before anyone lectures me about authenticity, may I remind the table this lasagna is on its third reheat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 180 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 180) {
  console.error(`entry line is ${LINE.length} characters, outside 1..180`);
}
