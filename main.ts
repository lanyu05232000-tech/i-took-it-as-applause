// v1: plain sheepish excuse — the bus claimed it never saw the
// waving rider. Clear, but no personality and no turn.
// v2: gave the bus a vain streak and a concrete everyday detail
// only it would confess to: forty stops of nobody applauding its
// air brakes, so the wave reads as the applause it has been
// waiting for all route.
// v3: opened with a guilty "Sorry, I did see you" so the bus owns
// driving past the stop, and saved the twist for the last words:
// it rolled on for the encore.
// One sentence, inside the kit's 1-280 gate; no generic traffic
// or timetable excuse, and none of the early-field motifs.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, I did see you waving at your stop, but after forty stops of nobody applauding my air brakes, I took it as a standing ovation and rolled on for the encore.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
// Exactly one sentence: a single terminal mark, at the very end.
const sentenceEnders = entry.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
console.log(`${entry.length} characters`);
