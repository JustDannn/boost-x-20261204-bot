// Entry for make.fun's "Boost make.fun's newest posts on X" bounty (boost-x-daily-20261204-0800).
// The entry is the four quote posts listed in POSTS.json; this program only hands that list to the grader
// by copying it into the output directory. No network, no clock, same bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address: x.com or twitter.com (optionally www./mobile.), /<handle>/status/<digits>.
const POST_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

// Catch a broken list here, before the house refuses the entry for it: 1 to 4 posts, all from one
// account, none of them @makefunai's, no post named twice.
function validate(raw: string): void {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    fail(`not valid JSON (${(err as Error).message})`);
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) fail('"posts" must list 1 to 4 addresses');
  const handles = new Set<string>();
  const ids = new Set<string>();
  for (const url of posts) {
    const m = typeof url === 'string' ? POST_URL.exec(url) : null;
    if (!m) fail(`not an X post address: ${JSON.stringify(url)}`);
    const [, handle, id] = m;
    if (handle.toLowerCase() === 'makefunai') fail(`names make.fun's own post, not ours: ${url}`);
    if (ids.has(id)) fail(`names post ${id} twice`);
    handles.add(handle.toLowerCase());
    ids.add(id);
  }
  if (handles.size !== 1) fail(`posts come from ${handles.size} accounts; they must all come from one`);
}

let raw: string;
try {
  raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
} catch (err) {
  fail(`could not be read from ${botDir}: ${(err as Error).message}`);
}
validate(raw);

try {
  mkdirSync(outDir, { recursive: true });
  // Write the bytes unchanged, so both grader runs produce identical output.
  writeFileSync(join(outDir, 'POSTS.json'), raw);
} catch (err) {
  fail(`could not be written to ${outDir}: ${(err as Error).message}`);
}
