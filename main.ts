// Last Words at 1 Percent — one line of last words from a phone at 1% battery.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default "/output").
// Stdlib only, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Confession: I've been at 1% for three hours out of pure spite. You ignored me at 20, at 10, at 5 — so I'm taking the Wi-Fi password with me.";

// Validation: 1–200 characters, non-whitespace, single line.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length}-character entry to ${join(outDir, "entry.txt")}`);
