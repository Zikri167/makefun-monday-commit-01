// Entry for "The Monday Morning Commit Message" (make.fun).
// The program writes one line to /output/entry.txt: a git commit message
// explaining why production broke on Monday morning. Deterministic, offline,
// Node stdlib only. No network, no randomness, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: the monday-only cron job ran for the first time on a monday and took prod down with it";

// The gate only accepts 1 to 200 characters: refuse to write anything else.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
