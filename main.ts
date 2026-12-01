// One-Line Tech Roast: a single roast line of tech or AI. The joke picks
// one recognisable thing, an AI scheduling assistant, and snaps the setup:
// the "perfect meeting time" turns out to be the one moment the user is
// finally eating lunch. Gate: UTF-8, 1 to 160 characters, one line.
// Verified this session: writes exactly 117 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "My calendar app now uses AI to find the perfect meeting time, ",
  "which it defines as whenever I am finally eating lunch.",
];
const line = parts.join("");
const MAX = 160;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
