// This script is the entrypoint for the 3 December 2026 news image.
// It takes the finished front page, entry.png, and places a copy in the
// output folder the grader points at, creating that folder first when
// it is missing. Nothing here is generated or fetched at run time: the
// image is a fixed file shipped with the entry, so every run yields the
// same bytes.
// THE WORLD TODAY — Thursday 3 December 2026.
// A news-image entry (Node 22, standard library only): the image is the
// entry.png beside this file, and this program copies it to the output
// directory. It takes no input, uses no network, and writes the same bytes
// on every run. The front page is re-rendered deterministically from the
// scratch render.py, so a fresh copy of entry.png always hashes the same.
//
// Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// The gate's limits for this competition: a whole PNG or JPEG, at most
// 1 MiB and 1024 by 1024 pixels. The check below reads only the file's first
// 24 bytes (the PNG signature and IHDR) and reports on stderr when the
// picture is past a limit, so a local run shows it before submission; the
// copy above happens either way, and the gate itself checks the whole file.
const bytes = statSync(source).size;
const head = readFileSync(source).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47 &&
  head[4] === 0x0d && head[5] === 0x0a && head[6] === 0x1a && head[7] === 0x0a &&
  String.fromCharCode(...head.subarray(12, 16)) === 'IHDR';
const width = isPng ? head.readUInt32BE(16) : -1;
const height = isPng ? head.readUInt32BE(20) : -1;
const problems: string[] = [];
if (!isPng) problems.push('entry.png is not a PNG');
if (bytes > 1048576) problems.push(`entry.png is ${bytes} bytes (max 1048576)`);
if (width > 1024 || height > 1024) problems.push(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
if (problems.length > 0) {
  console.error(`main.ts: copied entry.png (${bytes} bytes, ${width}x${height}), but the gate refuses it:`);
  for (const p of problems) console.error(`  ${p}`);
}
