import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single roast line of tech or AI, 1 to 160 characters, no newline. The roast targets a specific, recognisable piece of tech (an AI scheduling assistant) and snaps the expectation: "perfect meeting time" turns out to mean the one moment the user is finally eating.
const line = "My calendar app now uses AI to find the perfect meeting time, which it defines as whenever I am finally eating lunch.";

// Gate self-check: only UTF-8 text of 1 to 160 characters on one line,
// never blank, is judged. Fail loudly here rather than ship a line the
// gate would refuse.
if (line.length < 1 || line.length > 160 || line.includes("\n") || !line.trim()) {
  throw new Error(`line out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
