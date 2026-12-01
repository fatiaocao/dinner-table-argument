// Entry for make.fun's "The Dinner Table Argument Line".
//
// The whole entry is one line, kept below as a constant: an
// unpopular food opinion -- pineapple on pizza -- defended by
// pointing out that the "authentic" lasagna Dad is defending has
// been reheated 4 times since Sunday and predates the mortgage.
// This program's only job is to write those exact
// bytes to /output/entry.txt, so every run -- the grader's
// included -- produces the identical file. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Yes, I put pineapple on the pizza — but before Dad lectures me on authenticity, the lasagna he's defending has been reheated 4 times since Sunday and predates my mortgage.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 180 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 180) {
  console.error(`entry line is ${LINE.length} characters, outside 1..180`);
}
