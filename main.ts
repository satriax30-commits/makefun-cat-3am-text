// makefun-cat-3am-text — The Funniest One-Line Text From Your Cat at 3 A.M.
// Writes exactly one line of text (1-120 chars) to /output/entry.txt.
// Deterministic: fixed text, no wall clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It's 3 A.M. I walked across your keyboard and deleted the email you spent 3 hours on. Honestly, it read better before.";

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.argv[2] || "/output";

  // Gate: 1-120 characters, exactly one line, not only whitespace.
  if (ENTRY.length < 1 || ENTRY.length > 120) {
    throw new Error(`entry length ${ENTRY.length} is outside 1-120`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(ENTRY)) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  // Read-back self-check: byte-identical, gate again on what was written.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  }
  if (back.length < 1 || back.length > 120 || /[\r\n]/.test(back)) {
    throw new Error("read-back gate failed");
  }
  console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
}

main();
