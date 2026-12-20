// The Funniest One-Line Excuse for Forgetting a Birthday
// Writes exactly one line (max 200 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I remembered at 3 a.m., panicked, ordered a cake, and woke up to a photo of a stranger named Dave eating your name in blue icing — so technically, someone celebrated.";

// Gate guard: the sealed scorer accepts 1–200 characters, one line only.
if (excuse.length < 1 || excuse.length > 200 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-200 characters, got ${excuse.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
