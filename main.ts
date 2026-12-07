// The 2027 Chaos Forecast Open, a make.fun bounty entry.
// Writes exactly one forecast (at most 140 characters) to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, a Cleveland clinic cancels 900 appointments, its insurer paying in IOUs, and the nurse says, bring cash or come back in September.";

// The 140-character cap is part of the bounty rules: fail loudly instead of
// shipping a line the sealed scorer would reject.
if (LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, over the 140-char cap`);
}

// The bounty wants one line: a stray newline would split the forecast and
// break the sealed scorer's single-text check.
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
