// mkfn-bus_excuse_1230 — entrypoint for "Your Bus Drove Right Past Your Stop - One-Sentence Excuse"
//
// Writes the bus's own one-sentence excuse to /output/entry.txt.
// The excuse speaks in the bus's own voice, with one concrete everyday detail,
// a turn that lands inside the single line, and nothing else.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One sentence, spoken by the bus itself. Concrete detail: seat seventeen,
// stop nine, an empty curb. The turn ("a hello, not a request to stop")
// lands inside the single line, before it ends.
const EXCUSE =
  "Seat seventeen stayed empty and my mirror showed an empty curb at stop nine, so I read your wave as a hello, not a request to stop.";

function main() {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
