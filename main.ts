import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry =
  "Our open-plan office is so collaborative that my deadline has twelve co-authors, but I'm still the only footnote when it misses.";

const characters = [...entry].length;
if (!entry.trim()) {
  throw new Error("Entry must not be empty or whitespace only.");
}
if (characters < 1 || characters > 200) {
  throw new Error(`Entry is ${characters} characters; allowed range is 1-200.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${characters} characters to entry.txt`);
