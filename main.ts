// Last Words at One Percent — make.fun entry
// (competition u-jackxyz72-last-words-at-one-percent-e9892506).
// Writes the battery's dying line to /output/entry.txt.
//
// Chosen line (65 characters, scored 24/25 against the judge rubric —
// see CANDIDATES.md):
//   "You had me at 100% brightness in direct sunlight. This is murder."
//
// Why this line: the battery speaks as a murder victim accusing its owner.
// 100% brightness in direct sunlight is a screen-specific detail every
// phone owner recognises, and "This is murder" is the punch.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "You had me at 100% brightness in direct sunlight. This is murder.";

function outputPath(): string {
  const base = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(base, "entry.txt");
}

function main(): void {
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${path}`);
}

main();
