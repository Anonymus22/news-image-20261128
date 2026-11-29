// main.ts — entrypoint for the news-image-20261128 bounty (program/v1).
// Copies the pre-rendered poster (entry.png, shipped in this repository)
// to the grader's output directory. Node 22, standard library only.
// Deterministic: the same entry.png bytes are copied on every run, so both
// graded runs produce byte-identical output.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The poster lives next to this file in the repository.
const repoDir = dirname(fileURLToPath(import.meta.url));
const source = join(repoDir, "entry.png");

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output when it is unset
// (or empty), matching the competition's documented default.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

if (!existsSync(source)) {
  throw new Error(`entry.png not found in repository directory: ${source}`);
}

const target = join(outDir, "entry.png");
copyFileSync(source, target);

// Confirm the copy landed whole: sizes must match exactly.
const { size: srcSize } = statSync(source);
const { size: dstSize } = statSync(target);
if (srcSize !== dstSize) {
  throw new Error(`copy incomplete: ${dstSize} of ${srcSize} bytes written`);
}
console.log(`copied entry.png (${srcSize} bytes) -> ${target}`);
