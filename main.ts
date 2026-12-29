// Boost X entry for the 28 December 2026 edition on make.fun.
//
// The whole job of this program is deliberately small: take the
// POSTS.json sitting next to it, sanity-check its shape, and hand an
// untouched copy to the output directory the runner points us at.
// Nothing here talks to the network, and nothing rewrites the data —
// the bytes that go in are the bytes that come out, so the four quote
// links recorded for this edition survive exactly as written.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");

function fail(reason) {
  process.stderr.write(`boost-x-dec28: ${reason}\n`);
  process.exit(1);
}

let raw;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`cannot read POSTS.json beside main.ts (${err.code ?? err.message})`);
}

let parsed;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object at the top level");
}
if (!Array.isArray(parsed.posts)) {
  fail('POSTS.json must carry a "posts" array');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(here, "out");

const destPath = join(outDir, "POSTS.json");
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(destPath, raw);
} catch (err) {
  fail(`cannot write POSTS.json into ${outDir} (${err.code ?? err.message})`);
}

// Read the copy back and compare it against the source. A short or
// corrupted write would otherwise look like success while quietly
// losing quote links, so treat any mismatch as a hard failure.
let written;
try {
  written = readFileSync(destPath);
} catch (err) {
  fail(`cannot read back ${destPath} (${err.code ?? err.message})`);
}
if (!written.equals(raw)) {
  fail(`copied POSTS.json in ${outDir} does not match the source bytes`);
}
