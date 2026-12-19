// Umbrella's own excuse for vanishing, capped at 280 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const umbrellaLine =
  "I didn't vanish in the rain; I retired mid-shift after you held me upside-down, called it 'drying', and expected me to forget.";

if (umbrellaLine.length > 280) throw new Error(`umbrella line is ${umbrellaLine.length} characters, over 280`);
if (umbrellaLine.includes("\n")) throw new Error("umbrella line must be a single line");

const saveDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(saveDir, { recursive: true });
const saveFile = join(saveDir, "entry.txt");
writeFileSync(saveFile, umbrellaLine + "\n", "utf8");
const umbrellaBack = readFileSync(saveFile, "utf8").trim();
if (umbrellaBack !== umbrellaLine) throw new Error("umbrella read-back mismatch");
console.log(umbrellaLine);
console.log(`characters: ${umbrellaLine.length}`);
