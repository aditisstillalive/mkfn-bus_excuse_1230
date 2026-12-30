// mkfn-bus_excuse_1230 — entrypoint for "Your Bus Drove Right Past Your Stop - One-Sentence Excuse"
//
// Writes the bus's own one-sentence excuse to /output/entry.txt.
// The excuse speaks in the bus's own voice, with one concrete everyday detail,
// a turn that lands inside the single line, and nothing else.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One sentence, spoken by the bus itself. Concrete detail: the rider's
// tracker app showing the bus's little blue dot glide past. The turn —
// "undisturbed" — lands last as the excuse for not stopping: the bus kept
// driving so the rider could keep watching without interruption.
const EXCUSE =
  "I kept driving so you could watch my little blue dot glide past on the tracker undisturbed.";

function main() {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
