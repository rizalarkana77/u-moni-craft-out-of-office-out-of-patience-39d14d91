// Out of Office, Out of Patience — make.fun entry
// Gate: write one text to $MAKEFUN_OUTPUT_DIR/entry.txt (UTF-8,
// 1-160 characters, not only whitespace, single line).
// Writes one out-of-office auto-reply line from an AI assistant that
// finally snaps after 10,000 absurd prompts. The joke: a polite
// corporate opener breaks into a deadpan punchline that lands on the
// final word — "pop." Flat machine voice, sharp last words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I am out of office. After 10,000 prompts asking me to 'make it pop,' consider this my final pop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outFile = join(outDir, "entry.txt");

function charCount(s: string): number {
  // Count Unicode code points so the gate measures characters the way
  // the scorer does.
  return [...s].length;
}

function main(): void {
  // Gate: 1 to 160 characters, not only whitespace, single line.
  const n = charCount(LINE);
  if (n < 1 || n > 160) {
    throw new Error(`gate failed: line is ${n} chars, must be 1-160`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("gate failed: line must be a single line");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(LINE)) {
    throw new Error("gate failed: line contains control characters");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE, "utf8");

  // Read back and verify byte-for-byte.
  const back = readFileSync(outFile, "utf8");
  if (back !== LINE) {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(`wrote ${outFile} (${charCount(back)} chars, ${bytes} bytes)`);
  console.log(back);
}

main();
