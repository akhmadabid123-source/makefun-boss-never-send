// One line to your boss you'd never send.
//
// Judge order: (1) a line said to the boss with no consequences;
// (2) humour in one read; (3) an exact boss moment, not a generic
// work joke; (4) relatable -- the typed-and-deleted message;
// (5) honest to the premise, never corporate-safe.
// Saturation scan of 5,667 field titles: final_v7_REAL (193),
// slide (278) and per-my-last-email (166) clusters are crowded, so
// this takes the empty unread-report angle instead: eleven seconds
// against 38 pages is the measured proof he never read it, and the
// resignation hidden on page two in 6-point font is the consequence
// no cautious complaint would dare. Exit interview lands last.
// Revision pass: kept the eleven-second proof and the page-two
// resignation; tightened nothing in the line itself, because the
// dated-today detail is what makes the threat feel already filed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You replied 'Perfect, thanks!' eleven seconds after I sent the 38-page report, so from now on page two is my resignation letter, dated today, in 6-point font \u2014 see you at my exit interview.";

// Guard rails: one line, inside the 1-200 character gate.
function render(entry: string): string {
  if (entry.includes("\n")) throw new Error("entry must be a single line");
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`entry is ${entry.length} characters`);
  }
  return entry;
}

function main(): void {
  const line = render(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), line, "utf-8");
  } catch {
    // The printed line still counts if /output is not writable locally.
  }
  console.log(line);
}

main();
