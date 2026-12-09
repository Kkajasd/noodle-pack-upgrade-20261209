// One Instant Noodle Pack, One Genius Upgrade — make.fun bounty entry.
// Writes one vivid sentence (<=180 chars) naming the single best
// real-world upgrade for a packet of instant noodles to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Crack a soft-boiled egg with a jammy golden yolk into the steaming broth, where it melts into silk and turns a cheap packet into a ramen-shop bowl worth slurping dry.";

// Gate self-check: the scorer requires UTF-8 text of 1-180 chars, one line,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 180 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
