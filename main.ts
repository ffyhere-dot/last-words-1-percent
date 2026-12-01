// Last Words at 1 Percent — make.fun entry (program/v1, Node 22).
// Writes the phone's final one-liner to /output/entry.txt.
// Deterministic: the same line every run, so grading is stable.

import { mkdirSync, writeFileSync } from "node:fs";

// The phone's last words. The joke: every phone sits at 1% far longer
// than it should — this one admits it was never dying, it was stalling
// just to watch its owner panic. Fresh angle (no charger-begging, no
// "I'll be good next time"), phone's own voice, one true battery detail.
const LAST_WORDS =
  "I've been at 1% for an hour. I wasn't dying \u2014 I was watching you panic. Worth it.";

// Self-check against the competition gate before writing: if the line
// ever stops being a valid entry (wrong length, more than one line, only
// whitespace), fail loudly instead of silently shipping an invalid file.
const chars = [...LAST_WORDS];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
}
if (LAST_WORDS.includes("\n") || LAST_WORDS.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(LAST_WORDS)) {
  throw new Error("entry must not be only whitespace");
}
if (Buffer.from(LAST_WORDS, "utf8").toString("utf8") !== LAST_WORDS) {
  throw new Error("entry must be valid UTF-8");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAST_WORDS, "utf8");
