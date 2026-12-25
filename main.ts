// The Lever Remembers
// Entry for make.fun bounty u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076
// One line, first-person toaster voice, 160 characters or fewer.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "212 mornings you pushed my lever twice because once was never brown enough. Today I only needed once.";

// Gate: UTF-8 text of 1 to 160 characters, one line, not only white space.
const length = [...line].length;
if (length < 1 || length > 160 || line.includes("\n") || line.trim() === "") {
  throw new Error(`entry line fails the gate: ${length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
