import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse for skipping a meeting — one line, 134 characters.
const ENTRY =
  "Sorry, I have to skip — my neighbour's parrot learned to say 'let's circle back', and now I can't tell if I'm in a meeting or at home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
