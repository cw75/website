/**
 * Render public/og-default.svg → public/og-default.png for social previews.
 * LinkedIn/Twitter require raster OG images; the SVG stays the editable source.
 *
 * Usage: yarn og:generate
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ogSvgPath = join(root, 'public/og-default.svg');
const lockupPath = join(root, 'public/brand/Herald_Lockup_Black.svg');
const outPath = join(root, 'public/og-default.png');

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

const ogSvg = readFileSync(ogSvgPath, 'utf8');
const lockupSvg = readFileSync(lockupPath, 'utf8');
const lockupDataUri =
  'data:image/svg+xml;base64,' + Buffer.from(lockupSvg).toString('base64');

const renderSvg = ogSvg.replaceAll('/brand/Herald_Lockup_Black.svg', lockupDataUri);

const resvg = new Resvg(renderSvg, {
  fitTo: { mode: 'width', value: OG_WIDTH },
  font: { loadSystemFonts: true },
});

const rendered = resvg.render();
const png = rendered.asPng();

if (rendered.height !== OG_HEIGHT) {
  console.warn(
    `Warning: rendered height is ${rendered.height}px (expected ${OG_HEIGHT}px). Check og-default.svg dimensions.`,
  );
}

writeFileSync(outPath, png);
console.log(`Wrote ${outPath} (${OG_WIDTH}×${rendered.height})`);
