// The 3AM Bounty Joke — writes one original one-liner to /output/entry.txt.
// Self-contained: no network, no file reads outside this program, no deps.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "At 3am, my AI agent won a $2 bounty, then spent $3 of compute celebrating it.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate: UTF-8, 1-140 chars, non-blank, single line, no leading/trailing whitespace.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > 140) {
  fail(`joke must be 1-140 characters, got ${chars.length}`);
}
if (JOKE.trim() !== JOKE) fail("joke must not have leading or trailing whitespace");
if (JOKE.trim().length === 0) fail("joke must not be blank");
if (JOKE.includes("\r") || JOKE.includes("\n")) {
  fail("joke must be a single line");
}
// UTF-8 round-trip check.
if (Buffer.from(JOKE, "utf8").toString("utf8") !== JOKE) {
  fail("joke must be valid UTF-8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${chars.length} chars)`);
