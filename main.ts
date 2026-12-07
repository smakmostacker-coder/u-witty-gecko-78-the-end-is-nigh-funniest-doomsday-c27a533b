// The End Is Nigh: Funniest Doomsday Prediction — make.fun bounty
// u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
// Writes one original doomsday prediction (1-200 chars, single line)
// to /output/entry.txt.
//
// The line: a named end-of-the-world day (Valentine's Day 2027) with a
// short funny reason that only works on that day — the sun dumps Earth
// for clinginess on the day of clingy love. One concrete visual premise
// (a restraining order) and one concrete number (4.6 billion years).
// No stock meme phrase, no insider reference: a tired judge gets it
// in one read.
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "The world ends on 14 February 2027, when the sun files a restraining order against Earth for 4.6 billion years of clinginess.";

const MAX_CHARS = 200;

const length = [...LINE].length; // code-point count, as the gate counts characters
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("entry must end with punctuation");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
console.log(`wrote ${length} chars to ${outPath}`);
