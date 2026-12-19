// The umbrella explains, in first person, why it vanished in the rain — one line, at most 280 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I didn't vanish in the rain; I retired mid-shift after you held me upside-down, called it 'drying', and expected me to forget.";

if (entry.length > 280) throw new Error(`entry too long: ${entry.length} > 280 characters`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry + "\n");

const written = readFileSync(dest, "utf8").trim();
if (written !== entry) throw new Error("written entry.txt differs from entry");
console.log(entry);
console.log(`${entry.length} characters`);
