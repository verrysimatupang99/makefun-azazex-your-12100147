import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates = [
  "Session expired—please log in again. You copied all 900 words to be safe; the clipboard now remembers only the three-digit error code.",
  "Session expired—please log in again. You wrote support a 900-word complaint about the 900 words you lost; that session expired too.",
  "Session expired. Please log in again. You press Back—for one lying second, your 43 answers are there. The page reloads blank.",
  "Session expired—please log in again. You spent four minutes finding the reference number; “Remember me” forgot you in three.",
  "Session expired—please log in again. After 11 years of silence, the apology you finally wrote is gone; autosave heroically saved “Dear.”",
  "Session expired—please log in again. You were one checkbox from done; the form thoughtfully returned you to checkbox one.",
  "Your session expired. Please log in again; for your protection, your 1,846-word draft is now safe from everyone, including its author.",
  "Your session expired. Please log in again; our logs show 2,847 keystrokes, one almost-finished form, and no survivors.",
] as const;

const selectedCandidate = 2;
const entryLine = candidates[selectedCandidate];

function artifactFor(line: string): string {
  return `${line}\n`;
}

function validateEntry(line: string): void {
  if (!line.trim() || /[\r\n]/.test(line)) {
    throw new Error("entry must be one non-empty line");
  }
  if ([...artifactFor(line)].length > 199) {
    throw new Error("entry exceeds the 199-character gate");
  }
}

function writeEntry(line: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), artifactFor(line), "utf8");
}

validateEntry(entryLine);
writeEntry(entryLine);
