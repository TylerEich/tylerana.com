// Generates web-ready gallery images from originals.
//
//   images/gallery/originals/  (your photographer's files, not committed)
//     → images/gallery/thumbs/ (800px wide, for the grid)
//     → images/gallery/full/   (1800px long edge, for the lightbox)
//
// Usage: npm run photos
// Prints a ready-to-paste <button> block for each photo.

import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join(import.meta.dirname, "..", "images", "gallery");
const ORIGINALS = path.join(ROOT, "originals");
const THUMBS = path.join(ROOT, "thumbs");
const FULL = path.join(ROOT, "full");

const THUMB_WIDTH = 800;
const FULL_LONG_EDGE = 1800;

let files;
try {
  files = (await readdir(ORIGINALS)).filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f)).sort();
} catch {
  console.error(`No ${ORIGINALS} folder found. Create it and drop your photos in.`);
  process.exit(1);
}

if (files.length === 0) {
  console.error(`No photos found in ${ORIGINALS}.`);
  process.exit(1);
}

await mkdir(THUMBS, { recursive: true });
await mkdir(FULL, { recursive: true });

const snippets = [];
for (const file of files) {
  const name = path.parse(file).name + ".jpg";
  const src = sharp(path.join(ORIGINALS, file)).rotate(); // respect EXIF orientation

  const meta = await src.metadata();
  const landscape = meta.width >= meta.height;

  const thumb = await src
    .clone()
    .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(THUMBS, name));

  await src
    .clone()
    .resize(
      landscape
        ? { width: FULL_LONG_EDGE, withoutEnlargement: true }
        : { height: FULL_LONG_EDGE, withoutEnlargement: true }
    )
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(FULL, name));

  console.log(`${file} → thumbs/${name} (${thumb.width}×${thumb.height}), full/${name}`);
  snippets.push(
    `                <button
                  type="button"
                  class="gallery-item"
                >
                  <img
                    src="images/gallery/thumbs/${name}"
                    data-full="images/gallery/full/${name}"
                    alt=""
                    width="${thumb.width}"
                    height="${thumb.height}"
                    loading="lazy"
                    decoding="async"
                    class="block h-auto w-full"
                  />
                </button>`
  );
}

console.log("\nPaste-ready gallery entries (fill in alt text; add class");
console.log('"gallery-feature" to a favorite to make it full-width):\n');
console.log(snippets.join("\n\n"));
