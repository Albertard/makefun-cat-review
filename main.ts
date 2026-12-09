import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Cat's One-Line Review of Your Life Choices
// https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
// Gate (RULES.txt / competition.yaml): entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space, a single line.

const ENTRY =
  "He traded sleep for a raise, love for a deadline, and my lap for a glowing rectangle \u2014 then wonders why I sit on his keyboard. Two stars.";

const MAX_CHARS = 199;

// Gate: char count (code points), single line, not whitespace-only.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`entry is ${charCount} characters, must be 1-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read the file back and confirm it is
// byte-identical to ENTRY, so what the judge reads is exactly what
// was gated above.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt does not match ENTRY");
}
console.log(`wrote entry.txt (${charCount} characters)`);
