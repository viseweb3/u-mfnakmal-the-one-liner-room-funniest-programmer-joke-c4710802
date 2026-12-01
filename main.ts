// The One-Liner Room: Funniest Programmer Joke
// Writes one programmer one-liner (61 chars, <=140) to /output/entry.txt.
// Deterministic: no randomness, no network, no environment secrets.
// The joke: every programmer knows "works on my machine" — the twist is
// that instead of fixing the environment, the dev ships the machine
// itself. Setup sounds like a normal bug report; the laugh lands on the
// last four words, and it reads like something said out loud in a standup.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY =
  "The bug only happened on my machine, so I shipped my machine.";

function main(): void {
  // Every output readable by every user (mode 0644), folders 0755.
  process.umask(0o022);
  mkdirSync("/output", { recursive: true, mode: 0o755 });
  writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
  chmodSync("/output/entry.txt", 0o644);
  console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
}

main();
