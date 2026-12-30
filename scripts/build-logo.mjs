// Renders the header logo from its SVGs into PNGs, one per screen density.
// Browsers that draw SVGs on the GPU can use very coarse edge smoothing, which made
// the logo look jagged at header size. Run after changing a logo SVG:
//   npm run logo
import { mkdir, readFile } from 'node:fs/promises';
import sharp from 'sharp';

const SRC = 'public/Branding';
const OUT = 'public/Branding/header';
const DENSITIES = [1, 1.25, 1.5, 2, 3];
const SUPERSAMPLE = 8;

// Thin strokes are drawn slightly heavier here than in the brand files so they hold
// up at this size. The source SVGs are not modified.
const heavierText = (svg) => svg.replace('stroke-width:0.5"', 'stroke-width:0.8"');
const heavierIcon = (svg) =>
  svg
    .replace(/<path\b[^>]*>/g, (path) =>
      path.replace(/stroke-width:0\.9\d+/, `stroke-width:${path.includes('id="path1"') ? 1.5 : 3}`)
    )
    // Room for the heavier ring, which otherwise touches the edge.
    .replace(/viewBox="[^"]*"/, 'viewBox="-2 -2 203.3 201.2"');

const LOGOS = [
  { name: 'icon', file: 'Terra_Round Logo Only.svg', width: 40, height: 40, adjust: heavierIcon },
  { name: 'text', file: 'Terra_Text Only.svg', width: 360, height: 16, adjust: heavierText },
  { name: 'stacked', file: 'Terra_Stacked Text Only.svg', width: 120, height: 24, adjust: heavierText },
];

await mkdir(OUT, { recursive: true });
for (const { name, file, width, height, adjust } of LOGOS) {
  const source = await readFile(`${SRC}/${file}`, 'utf8');
  const adjusted = adjust(source);
  if (adjusted === source) throw new Error(`${file}: stroke widths not found, nothing adjusted`);
  for (const density of DENSITIES) {
    const w = width * density;
    const h = height * density;
    const svg = adjusted
      .replace(/(<svg\s[^>]*?\s)width="[^"]*"/, `$1width="${w * SUPERSAMPLE}"`)
      .replace(/(<svg\s[^>]*?\s)height="[^"]*"/, `$1height="${h * SUPERSAMPLE}"`);
    const large = await sharp(Buffer.from(svg)).png().toBuffer();
    await sharp(large)
      .resize(w, h, { kernel: 'lanczos3' })
      .png({ compressionLevel: 9 })
      .toFile(`${OUT}/${name}@${density}x.png`);
  }
}
