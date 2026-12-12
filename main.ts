import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidateLines = [
  "Session expired—please log in again. Autosave watched you write 2,847 careful words and was too polite to interrupt.",
  "Session expired—please log in again. You copied your 847-word apology just in case; the clipboard now remembers only Error 419.",
  "Session expired—please log in again. Recovery found one version of your 2,847-word draft: “Document created.”",
  "Session expired—please log in again. Your unsaved asterisk has been promoted to headstone.",
  "Session expired—please log in again. The version of you that finally found the words is no longer authenticated.",
  "Session expired—please log in again. Security beat autosave by 0.4 seconds and called it protection.",
  "Session expired—please log in again. Your 2,847-word draft has reverted to its birth name: Untitled.",
  "Session expired—please log in again. One Ctrl+C backed up 2,847 words; the next backed up Error 419.",
] as const;

const selectedCandidate = 1;

function selectCandidate(index: number): string {
  if (!Number.isInteger(index) || index < 0 || index >= candidateLines.length) {
    throw new Error(`candidate ${index} does not exist`);
  }
  return candidateLines[index];
}

function validateEntry(line: string): void {
  if (!line.trim() || /[\r\n]/.test(line)) {
    throw new Error("entry must be one non-empty line");
  }
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  if ([...line].length > 199) {
    throw new Error("entry exceeds the 199-character gate");
  }
}

const entryLine = selectCandidate(selectedCandidate);

function writeEntry(line: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
}

validateEntry(entryLine);
writeEntry(entryLine);
