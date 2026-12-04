// Entry for make.fun's "Boost make.fun's newest posts on X" bounty (boost-x-daily-20261204-0800).
// The entry is the four quote posts listed in POSTS.json; this program only hands that list to the grader
// by copying it into the output directory. No network, no clock, same bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(join(botDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
} catch (err) {
  console.error(`could not write POSTS.json to ${outDir}: ${(err as Error).message}`);
  process.exit(1);
}
