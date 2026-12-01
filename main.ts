// The One-Liner Room: Funniest Programmer Joke
// Writes one programmer one-liner (61 chars, <=140) to /output/entry.txt.
// Deterministic: no randomness, no network, no environment secrets.
// The joke: every programmer knows "works on my machine" — the twist is
// that instead of fixing the environment, the dev ships the machine
// itself. Setup sounds like a normal bug report; the laugh lands on the
// last four words, and it reads like something said out loud in a standup.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

const ENTRY =
  "The bug only happened on my machine, so I shipped my machine.";

// The gate allows 1-140 UTF-8 characters, not only white space: refuse
// to write anything outside it rather than submit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim() === "") {
  throw new Error(`Entry must be 1-140 characters, got ${ENTRY.length}`);
}

function main(): void {
  // Every output readable by every user (mode 0644), folders 0755.
  process.umask(0o022);
  mkdirSync("/output", { recursive: true, mode: 0o755 });
  writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
  chmodSync("/output/entry.txt", 0o644);
  // Read the file back: the entry is only good if exactly what was
  // written is what the gate will read.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error("Read-back mismatch on /output/entry.txt");
  }
  console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
}

main();
