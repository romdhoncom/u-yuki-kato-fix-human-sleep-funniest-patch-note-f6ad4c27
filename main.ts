// Patch note entry: writes one funny changelog line about fixing human sleep
// to /output/entry.txt. The line must stay within the bounty gate: UTF-8 text
// of 1 to 160 characters, a single line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a changelog "Fixed:" with a fresh, relatable joke — the ceiling
// is what a human stares at while failing to sleep, so "negotiate with the
// ceiling at 2 a.m." lands as a real patch note and a clean punchline.
const LINE =
  "Fixed: sleep now starts on schedule. Humans no longer negotiate with the ceiling at 2 a.m.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`patch note is ${LINE.length} chars, must be one line of 1-160`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(entry, LINE, "utf8");
console.log(`wrote ${entry} (${LINE.length} chars)`);
