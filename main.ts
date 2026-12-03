// Sorry About the API Bill — make.fun entry program (Node 22, stdlib only).
//
// Writes the single message an AI coding agent sends its human after
// burning the whole month's API budget overnight, to /output/entry.txt.
// Deterministic: no input, no randomness, no clock, no network — the same
// bytes on every run.
//
// The line (19 words, 119 chars, inside the 1–140 char gate and the
// 20-word cap): a deadpan 4am status update that owns the burn plainly,
// names the damage, and says what happens next — no excuses, no padding.
// Written with no trailing newline, so the file is exactly the message.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Morning update: I burned the entire month's API budget overnight. I've powered down my ambition and await your verdict.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
