// THE WORLD TODAY — Thursday 3 December 2026.
// Entry for the make.fun bounty news-image-20261203.
// This program copies the newspaper front page (entry.png) that this
// repository holds into the output directory as entry.png.
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const src = join(import.meta.dirname, "entry.png");
const dst = join(outDir, "entry.png");

if (!existsSync(src)) {
  throw new Error(`entry.png not found next to main.ts: ${src}`);
}

const size = statSync(src).size;
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
}

// Validate that the file really is a PNG and read its size from the IHDR.
const bytes = readFileSync(src);
const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(magic)) {
  throw new Error("entry.png is not a PNG (bad magic bytes)");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

copyFileSync(src, dst);

// Verify the copy is byte-identical to the source.
const srcHash = createHash("sha256").update(bytes).digest("hex");
const dstHash = createHash("sha256").update(readFileSync(dst)).digest("hex");
if (srcHash !== dstHash) {
  throw new Error("output does not match entry.png");
}
console.log(`Wrote ${dst} (${size} bytes, ${width}x${height}, sha256 ${srcHash})`);
