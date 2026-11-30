// Tiny Paws, Big Feelings: The Cutest Kitten Close-Up v1
// Entry for make.fun competition u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.
// Deterministic: reads cat.png from the repository root and writes its exact
// bytes to /output/cat.png (creating /output if needed).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const input = join(root, "cat.png");
const outputDir = "/output";
const output = join(outputDir, "cat.png");

const bytes = readFileSync(input);
mkdirSync(outputDir, { recursive: true });
writeFileSync(output, bytes);
console.log(`Wrote ${bytes.length} bytes to ${output}`);
