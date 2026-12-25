import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { drawPanel } from './tiles';

const require = createRequire(import.meta.url);
const font = readFile(require.resolve('@fontsource/marcellus/files/marcellus-latin-400-normal.woff'));

/** The 1200 by 630 picture that shows when a page is shared. */
export async function shareImage(title: string, footer: string, pattern: number) {
  const words = await satori(
    {
      type: 'div',
      props: {
        style: { boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 720, height: 630, padding: 64, background: '#ffffff', color: '#0b1f5c' },
        children: [
          { type: 'div', props: { style: { fontSize: title.length > 40 ? 64 : 80, lineHeight: 1.1 }, children: title } },
          { type: 'div', props: { style: { fontSize: 32, color: '#17399c' }, children: footer } },
        ],
      },
    } as never,
    { width: 720, height: 630, fonts: [{ name: 'Marcellus', data: await font, weight: 400, style: 'normal' }] },
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${words}<svg x="720" width="480" height="630" viewBox="0 0 400 525" preserveAspectRatio="xMinYMin slice">${drawPanel(pattern, 4, 6)}</svg></svg>`;
  return sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
}
