// Generates public/og.png, the 1200x630 social preview used by og:image.
// Reuses the PWA icon as the mark; text renders with the system sans font.
//   bun add -d sharp --no-save && bun scripts/generate-og-image.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BLUE = '#2563eb';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${BLUE}"/>
  <g font-family="Helvetica, Arial, sans-serif" fill="#fff">
    <text x="100" y="330" font-size="96" font-weight="700">localdobe</text>
    <text x="100" y="410" font-size="40" opacity="0.92">Free PDF tools that never upload your files</text>
    <text x="100" y="530" font-size="30" opacity="0.75">No watermarks · No uploads · No signup</text>
  </g>
</svg>`;

const mark = await sharp(path.join(root, 'public/icons/icon-512.png')).resize(160, 160).png().toBuffer();

await sharp(Buffer.from(svg))
  .composite([{ input: mark, left: 100, top: 90 }])
  .png()
  .toFile(path.join(root, 'public/og.png'));
