// The Worst Excuse for Replying "k" to a Three-Paragraph Message — make.fun entry.
// Writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I read all three paragraphs twice, composed a reply worthy of a Nobel, then my thumb — drunk on autocomplete — hit 'k' and submitted my resignation from this conversation.";

// Gate guard: the competition requires /output/entry.txt to hold 1–280
// characters of UTF-8 text on exactly one line, not only whitespace.
// Refuse to write an invalid entry instead of submitting a broken one.
if (
  excuse.length < 1 ||
  excuse.length > 280 ||
  excuse.trim().length === 0 ||
  excuse.includes("\n")
) {
  console.error(
    `invalid excuse: ${excuse.length} chars, must be 1-280 chars on one line`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
