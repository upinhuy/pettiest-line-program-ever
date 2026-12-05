// The Pettiest Line a Program Ever Delivered
// make.fun bounty u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
//
// The entry is one line, at most 140 characters, naming the pettiest thing
// a piece of software has ever done to a person. This program writes that
// line to /output/entry.txt, exactly as the judge will read it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The printer jammed on page 1 of 1, then printed a flawless test page just to prove it could.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Refuse to write anything that would fail it.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
