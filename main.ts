// Boost-X entry for boost-x-daily-20261207-2000 (Node 22, standard library only).
// The entry itself is the four X posts listed in POSTS.json: each one quotes or
// replies to a different @makefunai post, from @nhutcuong100. This program only
// copies POSTS.json from the repository root to the output directory and exits 0.
// Nothing it writes is scored; the house reads POSTS.json from the repository.
//
// Local run (mirrors the grader's /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// The copy is byte-for-byte, so two runs produce identical output.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
