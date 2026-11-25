// Fix Human Sleep: Funniest Patch Note — make.fun entry
// One line of patch notes announcing that human sleep is fixed:
// the bug was the brain replaying one embarrassing memory on loop
// at bedtime, so the fix ships falling asleep in 8 minutes instead.
// The joke trusts the reader: no explanation, just the changelog
// voice stating the impossible as if it were a routine bug fix.
// Writes that one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fixed: humans now fall asleep in 8 minutes instead of replaying that one embarrassing thing from 2014.";

// The gate: entry.txt must be UTF-8 text of 1 to 160 characters,
// and the brief caps the line at under 160 characters.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`patch note is ${LINE.length} characters, must be 1-159`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
