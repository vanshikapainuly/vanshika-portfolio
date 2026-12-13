/**
 * make-og-image.mjs: converts scripts/og-image.svg into public/og-image.png.
 *
 * Run it with:  npm run og-image
 * (only needed after you edit og-image.svg; the PNG is committed to git)
 *
 * Uses `sharp`, an image library that is already installed with Astro.
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

// fileURLToPath turns this file's location into a normal path (safe with spaces).
const input = fileURLToPath(new URL('./og-image.svg', import.meta.url));
const output = fileURLToPath(new URL('../public/og-image.png', import.meta.url));

await sharp(input)
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log('Wrote public/og-image.png');
