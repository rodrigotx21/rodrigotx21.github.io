/** The hill the career tram climbs. Every shape follows the number of stops, so adding one makes the hill longer. */
export const HEIGHT = 560;
const EDGE = 120, GAP = 208, HILL = 1280;

export const widthFor = (stops: number) => Math.max(HILL, EDGE * 2 + GAP * (stops - 1));

export const stopX = (i: number, stops: number) =>
  EDGE + (i * (widthFor(stops) - EDGE * 2)) / Math.max(1, stops - 1);

/** Height of the track at a point along the hill. */
export const trackY = (x: number, width: number) => 400 - (x * 154) / width + 26 * Math.sin(x / 105);

/** Where the tram sits, tilted to match the track. */
export function tramAt(x: number, width: number) {
  const rise = trackY(x + 40, width) - trackY(x - 40, width);
  const tilt = (Math.atan(rise / 80) * 180) / Math.PI;
  return `translate(${x.toFixed(1)} ${(trackY(x, width) - 2).toFixed(1)}) rotate(${tilt.toFixed(2)})`;
}

export function trackPath(width: number) {
  const points = Array.from({ length: Math.ceil(width / 20) + 1 }, (_, i) => i * 20);
  return 'M' + points.map((x) => `${x} ${trackY(x, width).toFixed(1)}`).join('L');
}

/** Left edge, width and height of each house. The street repeats on longer hills. */
const street = [
  [30, 62, 70], [96, 74, 112], [174, 56, 84], [236, 80, 130], [410, 70, 96], [484, 60, 134], [548, 84, 88],
  [636, 58, 118], [838, 76, 104], [918, 58, 78], [1050, 70, 122], [1124, 62, 88], [1190, 78, 112],
];

export function houses(width: number) {
  let walls = '', roofs = '', windows = '';
  for (let start = 0; start < width; start += HILL) {
    street.forEach(([offset, w, h], i) => {
      const x = start + offset;
      if (x + w > width) return;
      const base = trackY(x + w / 2, width) + 40;
      const top = base - h - 40;
      walls += `M${x} ${base.toFixed(1)}V${top.toFixed(1)}h${w}V${base.toFixed(1)}Z`;
      roofs += i % 3
        ? `M${x - 5} ${top.toFixed(1)}l${w / 2 + 5} -24l${w / 2 + 5} 24Z`
        : `M${x - 4} ${top.toFixed(1)}v-9h${w + 8}v9Z`;
      const pane = (w * 0.2).toFixed(1);
      for (let row = 0; row * 30 < h - 34; row++) {
        for (const side of [0.2, 0.58]) {
          windows += `M${(x + w * side).toFixed(1)} ${(top + 14 + row * 30).toFixed(1)}h${pane}v17h-${pane}Z`;
        }
      }
    });
  }
  return { walls, roofs, windows };
}
