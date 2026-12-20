// Sick-day excuse entry, revised after a first local check.
// The joke treats the body like software that pushed a silent overnight
// update: the new terms simply drop "going to work" as a supported feature.
// Output is fixed text, so every run produces byte-identical entry.txt.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LIMIT = 160;

const excuse =
  "Sorry, I can't come in today — my body updated its terms and conditions overnight, and going to work is no longer supported.";

function pickOutputDir(): string {
  const env = process.env;
  return env.OUTPUT_DIR || env.MAKEFUN_OUTPUT_DIR || "/output";
}

async function writeEntry(): Promise<void> {
  if (excuse.length > LIMIT) {
    throw new Error(`excuse is ${excuse.length} chars, over the ${LIMIT} limit`);
  }
  const dir = pickOutputDir();
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "entry.txt"), excuse + "\n", "utf8");
  console.log(`wrote ${excuse.length}-character excuse to ${join(dir, "entry.txt")}`);
}

await writeEntry();
