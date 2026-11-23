// Backgrounds for the /workshops, /try and /research link-preview cards (OG-2, 20 Nov 2026):
// the page's own images in a strip under a dark title band (--bg dark). The text is drawn on
// top at build time by src/pages/og/[...route].ts. Run: node scripts/gen-og-page-bgs.mjs
import sharp from 'sharp';
import fs from 'node:fs';

const W = 1200, H = 630, TOP = 300, GAP = 4;
const BAND = { r: 18, g: 18, b: 20 }; // --bg (dark)
const P = 'public/workshops';
const pages = {
  workshops: [1, 2, 3, 4, 5, 6].map((i) => `${P}/series/one-photo/w${i}.webp`),
  try: [`${P}/series/sample/dom-before.webp`, `${P}/series/sample/dom-poster.webp`],
  research: ['p111', 'p122', 'p1231', 'p341', 'p411', 'p911'].map((n) => `${P}/pilot/one-photo/${n}.webp`),
};

fs.mkdirSync('src/assets/og', { recursive: true });
for (const [name, files] of Object.entries(pages)) {
  const n = files.length;
  const w = Math.floor(W / n);
  const layers = [];
  for (let i = 0; i < n; i++) {
    const width = i < n - 1 ? w : W - w * (n - 1);
    const left = i * w;
    // Thin band-coloured gap between panels (same look as the approved card).
    const input = await sharp(files[i])
      .resize(i === 0 ? width : width - GAP, H - TOP, { fit: 'cover', position: 'centre' })
      .toBuffer();
    layers.push({ input, left: i === 0 ? left : left + GAP, top: TOP });
  }
  await sharp({ create: { width: W, height: H, channels: 3, background: BAND } })
    .composite(layers)
    .jpeg({ quality: 92 })
    .toFile(`src/assets/og/${name}.jpg`);
  console.log('wrote src/assets/og/' + name + '.jpg');
}
