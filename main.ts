// One Line, 2027 — make.fun entry
// https://make.fun/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89
//
// The brief: ONE sentence, at most 200 characters, predicting something
// about Bitcoin, gold, or AI in 2027. The sentence is the entire entry.
// The house judge weighs boldness first, then wit, then punchiness.
// So this entry makes a hard, falsifiable, two-number call — no hedge,
// no "could", no "maybe" — and lands it with a punchline.
//
// This program writes exactly that one sentence to /output/entry.txt
// (or $OUTPUT_PATH when set), with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "Bitcoin ends 2027 above $250,000 and gold above $5,000 — the year the world stopped pretending the dollar was the safe asset.";

const MAX_CHARS = 200;

function main(): void {
  // Hard rules from the bounty: one sentence, at most 200 characters.
  if (ENTRY.length === 0) {
    throw new Error("entry is empty");
  }
  if (ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry is ${ENTRY.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the file holds exactly the sentence, nothing else.
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
