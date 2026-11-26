// The Printer Apology — entry program.
// Writes the chosen one-line apology from the office printer to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I jammed. You fed me a staple for lunch, then swore at me for choking on your cooking.";

// The gate counts characters (code points), not bytes, and the entry must be
// exactly one line of 1 to 120 characters, not only white space.
const length = Array.from(ENTRY).length;
if (length < 1 || length > 120) {
  throw new Error(`entry is ${length} characters, must be 1-120`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
