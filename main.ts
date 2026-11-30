import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse for skipping a meeting — one line, 134 characters.
const ENTRY =
  "Sorry, I have to skip — my neighbour's parrot learned to say 'let's circle back', and now I can't tell if I'm in a meeting or at home.";

mkdirSync("/output", { recursive: true });

// Bounty gate: the excuse must be a single line of 1–140 characters.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `ENTRY must be 1–140 characters, got ${ENTRY.length}`,
  );
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
