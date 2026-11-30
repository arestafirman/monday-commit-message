// The Monday Morning Commit Message — u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
// A tiny Node program: writes the entry (a 122-character commit message) to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt for local tests), with no
// trailing newline, after validating the competition's 1–200 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: I followed the Monday runbook to the letter — step 4 deletes the database, and step 4 was written for the 2019 outage";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Gate: entry must be UTF-8, 1–200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1–200 character gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

console.log(`wrote ${outputPath} (${ENTRY.length} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
