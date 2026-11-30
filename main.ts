// The Funniest Gym Excuse — make.fun entry (program/v1).
//
// Writes the picked one-line gym excuse to /output/entry.txt, exactly as
// the competition requires. No network, no randomness, no input files: the
// line is a fixed string, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

// Picked line (121 characters, inside the 1-140 gate). The joke is a
// quiet conspiracy: the gym and the member both pretend, and neither ever
// mentions it — the kicker lands on the last words.
const EXCUSE =
  "My gym and I have an understanding: I pay every month, it pretends I'm coming, and neither of us ever brings it up again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(EXCUSE);
