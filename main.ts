// Funniest Error Message for Real Life Wins — make.fun bounty entry.
// Writes one single-sentence error message for an everyday human problem
// to /output/entry.txt (the file the judge reads).
import { mkdirSync, writeFileSync } from "node:fs";

// Draft 1: the everyday problem is real (we all do this), the code is a
// real HTTP status, and the punchline lands on the last words.
//
// Revision (after running draft 1): three fixes, all aimed at the brief.
//   1. "forgot" -> "deleted": the verb now mirrors the 507 storage code,
//      so the code feeds the joke instead of sitting beside it (criterion 3).
//   2. "the song lyrics" -> "the lyrics": one word cut, tighter (criterion 4).
//   3. "storage. Your brain" -> "storage — your brain": the period made
//      the entry two sentences; the em dash keeps the code attached as a
//      title while the whole entry stays one single sentence (criterion 4).
const ENTRY =
  "Error 507: Insufficient storage — your brain kept the lyrics but deleted where you parked.";

function validate(line: string): void {
  const chars = [...line].length;
  const words = line.trim().split(/\s+/).length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
  if (!/^[\x20-\x7E\u2014\u2019]+$/.test(line)) {
    throw new Error("entry contains an unexpected character");
  }
  if (/\s{2,}/.test(line) || line.trim() !== line) {
    throw new Error("entry has stray whitespace");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
console.log(
  `(${[...ENTRY].length} chars, ${ENTRY.trim().split(/\s+/).length} words)`,
);
