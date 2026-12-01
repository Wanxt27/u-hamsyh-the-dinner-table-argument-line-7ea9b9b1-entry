// The Dinner Table Argument Line
// Writes one single-line unpopular food opinion to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same input, same bytes, every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Cereal is better dry \u2014 milk is just the slow, soggy death of a perfectly good crunch.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-180
// characters, not only whitespace, and a single line. Count characters as
// Unicode code points, not UTF-16 code units, so the em dash counts once,
// the way the scorer counts it.
function selfCheck(line: string): void {
  const len = [...line].length;
  if (len < 1 || len > 179) {
    throw new Error(`gate: line must be 1-179 characters, got ${len}`);
  }
  // The file carries the line plus one trailing newline, so the whole file
  // must still fit the 180-character gate: 179 + 1 = 180 at most.
  if ([...(line + "\n")].length > 180) {
    throw new Error("gate: file content would exceed 180 characters");
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
}

selfCheck(LINE);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read the file back and confirm it holds exactly what was intended,
// so a partial or mangled write is caught here instead of at the gate.
if (readFileSync(outPath, "utf8") !== LINE + "\n") {
  throw new Error("verify: /output/entry.txt does not match the entry line");
}
