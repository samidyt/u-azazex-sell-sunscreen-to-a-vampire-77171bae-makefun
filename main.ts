// Sell Sunscreen to a Vampire — make.fun bounty
// u-azazex-sell-sunscreen-to-a-vampire-77171bae
//
// The task: write the one line that gets a vampire to buy sunscreen —
// at most 199 characters, a single line. This program writes exactly
// one line to /output/entry.txt — no title, no explanation, no trailing
// newline — and self-checks the sealed gate (UTF-8 text, 1–199
// characters, not only whitespace, a single line) before it exits.
//
// Chosen line (183 characters, one line):
//   "Vampire, you've dodged sunrise for 300 years — one bottle of
//    sunscreen and you're at brunch in daylight, ordering sunny-side
//    up instead of bursting into flames before the eggs arrive."
//
// Why this line: it sells, first — it opens on the vampire by name,
// names the product as the fix for his oldest problem (sunrise), and
// the payoff is a daylight life he can picture: brunch, sunny-side-up
// eggs, and the punchline that without the bottle he bursts into
// flames before the eggs even arrive. No coffin, no mirror, no
// garlic — the fresh angle is the vampire finally getting to do
// brunch like everyone else. Revised from the first draft ("Three
// hundred years of dodging sunrise ends with one bottle...") to a
// tighter direct address: "Vampire, you've dodged sunrise for 300
// years" says the same in fewer words and reads like a pitch, not a
// narration.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Vampire, you've dodged sunrise for 300 years — one bottle of sunscreen and you're at brunch in daylight, ordering sunny-side up instead of bursting into flames before the eggs arrive.";

// The grader hands the program /output as its output directory; fall back to
// a local ./output when run by hand so the same code verifies identically.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function main(): void {
  // Gate check, same shape as the sealed scorer: 1–199 characters, not only
  // whitespace, a single line, valid UTF-8 text.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`line is ${LINE.length} characters, must be 1–199`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Determinism guard: the entry is a fixed string, so every run must
  // produce byte-identical output.
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, LINE, "utf8");
  // Round-trip check: what landed on disk must be exactly the reviewed line.
  const written = readFileSync(outFile, "utf8");
  if (written !== LINE) {
    throw new Error("round-trip mismatch: entry.txt does not equal the line");
  }
  console.log(`wrote ${outFile} (${LINE.length} chars)`);
  console.log(LINE);
}

main();
