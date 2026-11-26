// One Star, Five Stars for the Food — entry program.
// Deterministic, no network, no randomness: writes one alien tourist's
// one-star review of Earth (that still compliments the food) to
// /output/entry.txt, exactly as the bounty requires.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const ENTRY =
  "One star: the locals queue for hours to worship glowing rectangles, the air tastes of burnt fuel, yet the noodles nearly made me forgive this damp, honking little planet.";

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
// One sentence: exactly one terminal full stop, at the very end, and no
// line breaks — the judge compares one sentence, so guard the shape here.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must not contain line breaks");
}
const sentenceEnders = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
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
