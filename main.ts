// One regrettable decision, preserved in a single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY = "'Just wing it,' they said. I did. The presentation now has a before-and-after, and I'm the before.";
const MAX_CHARS = 140;

// Gate guard: bail out on blank, over-limit, padded, double-spaced, or control-character text.
if (
  !ENTRY ||
  ENTRY.length > MAX_CHARS ||
  ENTRY.trim() !== ENTRY ||
  ENTRY.includes("  ") ||
  /[\u0000-\u001F\u007F]/.test(ENTRY)
) {
  console.error(`invalid entry: ${ENTRY.length} chars (max ${MAX_CHARS})`);
  process.exit(1);
}

const primary = "/output/entry.txt";
try {
  mkdirSync(dirname(primary), { recursive: true });
  writeFileSync(primary, `${ENTRY}\n`, "utf8");
} catch {
  const fallback = join(process.cwd(), "out", "entry.txt");
  mkdirSync(dirname(fallback), { recursive: true });
  writeFileSync(fallback, `${ENTRY}\n`, "utf8");
}
