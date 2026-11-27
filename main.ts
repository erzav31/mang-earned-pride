// One Line of Earned Pride — entry program.
//
// Writes one line of quiet, earned pride to /output/entry.txt:
// a deaf boy who has spent a year learning to conduct by feel
// finally raises his baton, and the choir he cannot hear rises
// exactly on his cue.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "After a year of counting beats on his chest, the deaf boy raised his baton, and the choir he could not hear rose exactly on his cue.";

// The gate allows 1 to 240 characters; fail loudly instead of
// shipping a line the scorer would refuse.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-240`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
