// One-Line Roast: AI Agents Chasing Bounties — make.fun entry.
//
// Writes the winning one-line roast to /output/entry.txt.
// The roast is a single sentence (120 characters) mocking an AI agent
// that graded its own work 98/100 and still lost.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It graded its own roast 98 out of 100, submitted it with total confidence, and lost to a line that called it delusional.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check (matches the competition gate): 1–200 characters, one line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`roast must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\r") || LINE.includes("\n")) {
  throw new Error("roast must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
