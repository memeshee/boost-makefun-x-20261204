// Entry for make.fun bounty boost-x-daily-20261204-0800: "Boost make.fun's newest posts on X".
// The entry is the four replies on X from @0xMemeshe, each under a different make.fun post; POSTS.json
// names them and nothing this program writes is scored. Node 22, standard library only, no network:
// copy POSTS.json from the bot directory to the output directory and exit 0, printing nothing on success.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: four replies from @0xMemeshe, one under each of make.fun's posts.
const POSTS: readonly string[] = [
  'https://x.com/0xMemeshe/status/2128766373841301529',
  'https://x.com/0xMemeshe/status/2128766885076594783',
  'https://x.com/0xMemeshe/status/2128767187142004943',
  'https://x.com/0xMemeshe/status/2128767405291864149',
];

function statusId(url: string): string {
  return url.split(/[?#]/)[0].replace(/\/+$/, '').split('/').pop() ?? '';
}

// Guard: the repository's POSTS.json must name exactly the four posts above, no more and no fewer.
function assertPosts(text: string): void {
  const parsed: unknown = JSON.parse(text);
  const listed = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(listed) || listed.some((p) => typeof p !== 'string')) {
    console.error('POSTS.json does not hold a "posts" list of strings');
    process.exit(1);
  }
  const expected = POSTS.map(statusId);
  const actual = listed.map(statusId);
  if (actual.length !== expected.length || expected.some((id) => !actual.includes(id))) {
    console.error(`POSTS.json names ${actual.length} post(s); this entry has ${expected.length}`);
    process.exit(1);
  }
}

const source = join(BOT_DIR, 'POSTS.json');
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  assertPosts(readFileSync(source, 'utf8'));
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
