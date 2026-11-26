// One Star, Five Stars for the Food — entry program.
// Deterministic, no network, no randomness: writes one alien tourist's
// one-star review of Earth (that still compliments the food) to
// /output/entry.txt, exactly as the bounty requires.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const ENTRY =
  "One star: your species queues for hours to stare at glowing rectangles, your air tastes of burnt fuel, yet the noodles nearly made me forgive this damp, honking planet.";

// Sealed gate (RULES.txt, "The gate"): /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only white space. Fail loudly here
// rather than shipping an entry the gate would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 200) {
  throw new Error(`entry length ${length} is outside the sealed 1-200 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verify: the file on disk must be byte-identical to ENTRY.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
const sha256 = createHash("sha256").update(back, "utf8").digest("hex");
console.log(`entry (${length} chars): ${ENTRY}`);
console.log(`wrote /output/entry.txt sha256=${sha256}`);
