// Tiny Paws, Big Feelings: The Cutest Kitten Close-Up v1
// Entry for make.fun competition u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.
// Deterministic: reads cat.png from the repository root and writes its exact
// bytes to /output/cat.png (creating /output if needed).
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const input = join(root, "cat.png");
const outputDir = "/output";
const output = join(outputDir, "cat.png");

// Fail loudly with the exact path if the source image is absent, instead of
// Node's bare ENOENT, so a broken checkout is obvious in the run log.
if (!existsSync(input)) {
  throw new Error(`Missing source image: ${input} — run from the repository root`);
}

const bytes = readFileSync(input);

// Validate the input before copying: it must be a real PNG, i.e. start with
// the 8-byte PNG signature. This guards against a corrupted or swapped asset
// silently producing an invalid entry image.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("cat.png is not a valid PNG file (bad magic bytes)");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(output, bytes);
console.log(`Wrote ${bytes.length} bytes to ${output}`);
