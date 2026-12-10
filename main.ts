import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine = "After 11 years of silence, your session expired one word short of \"I was wrong.\" Please log in again; autosave saved only your pride.";

if (!entryLine.trim() || /[\r\n]/.test(entryLine)) {
  throw new Error("entry must be one non-empty line");
}
if ([...entryLine].length > 199) {
  throw new Error("entry exceeds the 199-character gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entryLine}\n`, "utf8");
