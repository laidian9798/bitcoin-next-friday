// Bitcoin Next Friday: One Number, One Reason
//
// Pricing logic:
//   The call is $43,200 for next Friday's Bitcoin close. About $463M of
//   long positions were liquidated this morning, which flushed crowded
//   leverage out of the market. A leverage flush alone can mark a bottom,
//   but price also broke below support, so stop-loss orders sitting under
//   that broken level keep triggering in sequence. With bids thin below,
//   each wave of forced selling meets little spot demand to absorb it,
//   so the path of least resistance into next Friday is a further slide
//   to $43,200 rather than a V-shaped reclaim of support.
//
// The program is deterministic: one fixed sentence, no network, no
// randomness, and no clock. It validates the sentence, writes it as
// UTF-8 to /output/entry.txt, then reads the file back and compares it
// byte for byte with what was meant to be written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Bitcoin closes next Friday at $43,200: $463M in long liquidations flushed leverage, but stops below broken support keep firing into thin bids.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

function validate(sentence: string): void {
  const length = [...sentence].length;
  if (length < 1 || length > 160) {
    throw new Error(`sentence must be 1-160 characters, got ${length}`);
  }
  // UTF-8 byte length must stay within the same budget, so multibyte
  // characters cannot sneak a longer entry past the character check.
  const byteLength = Buffer.byteLength(sentence, "utf8");
  if (byteLength < 1 || byteLength > 160) {
    throw new Error(`sentence must be 1-160 UTF-8 bytes, got ${byteLength}`);
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("sentence must be a single line");
  }
  if (sentence !== sentence.trim()) {
    throw new Error("sentence must not have leading or trailing whitespace");
  }
  if (!sentence.endsWith(".")) {
    throw new Error("sentence must end with a period");
  }
  // Exactly one exact price: a dollar amount with a thousands separator
  // (e.g. $43,200). Compact magnitudes like $463M are context, not a
  // second price call, so they must not match this pattern.
  const exactPrices = sentence.match(/\$\d{1,3}(?:,\d{3})+(?![\d,])/g) ?? [];
  if (exactPrices.length !== 1) {
    throw new Error(
      `sentence must contain exactly one exact price, got ${exactPrices.length}`,
    );
  }
  // No range hedges: reject "$x-$y" / "$x - $y" style price ranges so
  // the call stays a single, falsifiable number.
  if (/\$[\d,]+(?:\.\d+)?\s*[-–—]\s*\$?[\d,]+/.test(sentence)) {
    throw new Error("sentence must not contain a price range");
  }
}

function main(): void {
  validate(SENTENCE);

  const expected = Buffer.from(SENTENCE, "utf8");

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, expected);

  const actual = readFileSync(OUTPUT_PATH);
  if (!actual.equals(expected)) {
    throw new Error(
      `read-back mismatch: wrote ${expected.length} bytes, read ${actual.length} bytes`,
    );
  }

  console.log(SENTENCE);
  console.log(`wrote ${OUTPUT_PATH} (${[...SENTENCE].length} characters, ${expected.length} bytes)`);
}

main();
