// main.ts — "The Funniest Excuse an AI Ever Gave" (make.fun bounty entry).
// Writes one original one-line excuse to /output/entry.txt (1-240 chars gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed the deadline because I was busy writing the perfect excuse for missing the deadline.";

// Fail fast: the gate requires 1-240 UTF-8 characters, not only whitespace.
// Refuse to write an invalid entry instead of shipping one silently.
if (LINE.trim().length === 0 || [...LINE].length < 1 || [...LINE].length > 240) {
  throw new Error(`entry line fails the 1-240 character gate (${[...LINE].length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
