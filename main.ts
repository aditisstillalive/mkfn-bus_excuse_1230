// mkfn-bus_excuse_1230 — entrypoint for "Your Bus Drove Right Past Your Stop - One-Sentence Excuse"
//
// Writes the bus's own one-sentence excuse to /output/entry.txt.
// The excuse speaks in the bus's own voice, with one concrete everyday detail,
// a turn that lands inside the single line, and nothing else.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One sentence, spoken by the bus itself. Concrete detail: Gary pulled the
// cord at stop seven. The turn ("so I never pulled over") lands inside the
// single line, before it ends.
const EXCUSE =
  "Gary pulled the cord at stop seven and I believed him, so I never pulled over.";

function main() {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
