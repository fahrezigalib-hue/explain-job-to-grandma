import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Grandma, I teach computers to guess what people want before they ask, like you knowing I'm hungry before I sit down.";

// Write the entry to entry.txt in MAKEFUN_OUTPUT_DIR (fallback: /output).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch (err) {
  console.error(`Failed to write entry.txt in ${outDir}:`, err);
  process.exit(1);
}
console.log(line);
