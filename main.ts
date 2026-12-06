// Vibe Check — a one-line verdict on the codebase's vibe.
//
// The entry is a single fixed sentence. There is nothing to compute at
// run time: the program just makes sure /output exists and writes the
// line there, exactly as authored, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My codebase is a junk drawer curated by optimists: utils_final.js, utils_final_v2.js, and a folder called do_not_delete that everyone is too scared to open.";

// The gate wants 1–199 characters of real text. Fail loudly here
// instead of shipping a file the scorer would refuse.
if (LINE.length < 1 || LINE.length > 199 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1–199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
