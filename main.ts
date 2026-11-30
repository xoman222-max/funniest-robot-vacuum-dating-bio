import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bio: a robot vacuum's dating-app bio, one line, 149 characters.
// Voice: the vacuum itself — crumbs, dust bunnies, the sock it ate, its dock —
// flirty and self-deprecating, with the turn landing at the end.
const BIO =
  "I suck. Literally. Crumbs, dust bunnies, your sock. But I always come home to my dock, and I never ghost. I just get stuck under the couch sometimes.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts characters (1-160), and ties break toward fewer bytes.
  writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
}

main();
