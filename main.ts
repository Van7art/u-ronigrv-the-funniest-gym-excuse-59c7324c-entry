// The Funniest Gym Excuse — make.fun entry (program/v1).
//
// Writes the picked one-line gym excuse to /output/entry.txt, exactly as
// the competition requires. No network, no randomness, no input files: the
// line is a fixed string, so every run produces byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Picked line (121 characters, inside the 1-140 gate). The joke is a
// quiet conspiracy: the gym and the member both pretend, and neither ever
// mentions it — the kicker lands on the last words.
const EXCUSE =
  "My gym and I have an understanding: I pay every month, it pretends I'm coming, and neither of us ever brings it up again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Read-back validation: confirm what was written is exactly the entry
// we intended — byte-identical, a single line, and inside the 1-140
// character gate. Fail loudly rather than leaving a bad output behind.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== EXCUSE) {
  throw new Error(
    "entry.txt does not match EXCUSE byte-for-byte after write",
  );
}
if (written.split("\n").length !== 1) {
  throw new Error("entry.txt must be exactly one line");
}
if ([...written].length < 1 || [...written].length > 140) {
  throw new Error("entry.txt must be 1-140 characters");
}
console.log(EXCUSE);
