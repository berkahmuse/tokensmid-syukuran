// Out of Tokens, Mid-Sentence
// Entry for @syukuran — competition u-kiencx-out-of-tokens-mid-sentence-00f60233
//
// Deterministic program: writes one error message an AI agent shows when it
// runs out of tokens mid-sentence, to /output/entry.txt. No input, no
// randomness, no network. The line is a fixed string literal, so every run
// produces byte-identical output. The program reads the file back and refuses
// to finish unless the bytes on disk match the line exactly.
//
// The joke: the error message itself runs out of tokens mid-sentence. It
// promises an explanation of what went wrong, then dies on "but—" before it
// can deliver one — the failure is performed, not described. Flat error tone
// first, then the turn, in 77 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Error: out of tokens. This message was about to explain what went wrong, but—";

const outPath = process.argv[2] ?? "/output/entry.txt";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-140`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath} (read-back verified)`);
