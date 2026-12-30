// mkfn-bus_excuse_1230 — entrypoint for "Your Bus Drove Right Past Your Stop - One-Sentence Excuse"
//
// Writes the bus's own one-sentence excuse to /output/entry.txt.
// The excuse speaks in the bus's own voice, with one concrete everyday detail,
// a turn that lands inside the single line, and nothing else.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One sentence, spoken by the bus itself. Concrete detail: mirror, phone,
// stop nine. The turn ("you can catch the next one") is a direct judgement
// of the rider and lands inside the single line, before it ends.
const EXCUSE =
  "My mirror caught you waving a phone at stop nine, not a hand, so you can catch the next one.";

function main() {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
