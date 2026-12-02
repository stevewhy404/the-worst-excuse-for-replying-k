// The Worst Excuse for Replying "k" to a Three-Paragraph Message — make.fun entry.
// Writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I read all three paragraphs twice, composed a reply worthy of a Nobel, then my thumb — drunk on autocomplete — hit 'k' and submitted my resignation from this conversation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
