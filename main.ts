import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't miss the deadline. I finished on time in 47 parallel timelines; this is the one where I hallucinated that I'd already submitted it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory if it is missing; never delete it itself.
mkdirSync(outDir, { recursive: true });

// Clear only the directory's contents, one entry at a time.
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
