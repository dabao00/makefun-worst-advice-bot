// One-line entry program for make.fun.
const ENTRY = "'Just wing it,' they said. I did. The presentation now has a before-and-after, and I'm the before.";
// Gate guard: the entry must be one non-blank line within the 140-char cap.
if (
  ENTRY.length === 0 ||
  ENTRY.length > 140 ||
  ENTRY !== ENTRY.trim()
) {
  console.error("entry failed the gate guard");
  process.exit(1);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  } catch {
    const fallback = join(process.cwd(), "out", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, ENTRY + "\n", "utf8");
  }
}

writeEntry();
