/**
 * The tile patterns. Each motif is one quarter of a flower, drawn on a 100 by 100
 * square with the flower's centre at the top left. Four turned copies make a whole.
 */
type Motif = { ground: string; layers: [path: string, colour: string][] };

const blue = '#17399c', navy = '#0b1f5c', sky = '#8fb0f2', yellow = '#f2b400', white = '#ffffff';

export const motifs: Motif[] = [
  { ground: blue, layers: [
    ['M0 0C52 4 82 30 88 88C30 82 4 52 0 0Z', white],
    ['M100 0A46 46 0 0 1 54 0ZM100 0V46A46 46 0 0 1 54 0ZM0 100V54A46 46 0 0 1 46 100Z', sky],
    ['M0 0H26A26 26 0 0 1 0 26ZM100 100H80A20 20 0 0 1 100 80Z', yellow] ] },
  { ground: yellow, layers: [
    ['M0 0L92 26L46 46L26 92Z', blue],
    ['M100 100H56A44 44 0 0 1 100 56Z', white],
    ['M100 100H78A22 22 0 0 1 100 78ZM0 0H20A20 20 0 0 1 0 20Z', navy] ] },
  { ground: sky, layers: [
    ['M0 0H50V25H25V50H0ZM75 0H100V50H75ZM0 75H50V100H0ZM50 50H75V75H50Z', navy],
    ['M75 75H100V100H75Z', white],
    ['M0 0H16V16H0Z', yellow] ] },
  { ground: navy, layers: [
    ['M20 100V60A40 40 0 0 1 60 20H100V100Z', sky],
    ['M44 100V72A28 28 0 0 1 72 44H100V100Z', white],
    ['M100 100H76A24 24 0 0 1 100 76Z', yellow] ] },
  { ground: white, layers: [
    ['M0 62A62 62 0 0 0 62 0H84A84 84 0 0 1 0 84Z', blue],
    ['M0 0H44A44 44 0 0 1 0 44Z', sky],
    ['M100 100H72A28 28 0 0 1 100 72ZM0 0H18A18 18 0 0 1 0 18Z', yellow] ] },
  { ground: sky, layers: [
    ['M0 0L100 50V100L50 100Z', blue],
    ['M0 0L62 40L40 62Z', white],
    ['M100 0V24L76 0ZM0 100V76L24 100Z', navy] ] },
];

/** Colours of the wall on the homepage: a blossom and a ring, turn and turn about. */
export const wallMotifs: Motif[] = [
  { ground: white, layers: [
    ['M0 0C52 4 82 30 88 88C30 82 4 52 0 0Z', '#1f4bc4'],
    ['M100 0V46A46 46 0 0 1 54 0ZM0 100V54A46 46 0 0 1 46 100Z', sky],
    ['M0 0H24A24 24 0 0 1 0 24Z', yellow],
    ['M100 0V22A22 22 0 0 1 78 0ZM0 100V78A22 22 0 0 1 22 100ZM100 100H84A16 16 0 0 1 100 84Z', '#122f86'] ] },
  { ground: white, layers: [
    ['M0 62A62 62 0 0 0 62 0H84A84 84 0 0 1 0 84Z', '#1f4bc4'],
    ['M0 0H44A44 44 0 0 1 0 44Z', sky],
    ['M100 100H72A28 28 0 0 1 100 72Z', yellow],
    ['M0 0C24 4 34 14 38 38C14 34 4 24 0 0Z', '#122f86'] ] },
];

/** The same file name always gives the same pattern. */
export function patternFor(id: string, chosen?: number) {
  if (chosen !== undefined) return chosen % motifs.length;
  let hash = 7;
  for (const letter of id) hash = (hash * 31 + letter.charCodeAt(0)) >>> 0;
  return hash % motifs.length;
}

/** How far each tile in a grid turns so that four neighbours form a flower. */
export const turnAt = (col: number, row: number) => [[180, 270], [90, 0]][row % 2][col % 2];

export const drawMotif = ({ ground, layers }: Motif) =>
  `<path d="M0 0H100V100H0Z" fill="${ground}"/>` + layers.map(([d, fill]) => `<path d="${d}" fill="${fill}"/>`).join('');

/** A finished panel as SVG text, for the share images and the icon. */
export function drawPanel(pattern: number, cols: number, rows: number) {
  let out = '';
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < cols; col++)
      out += `<g transform="translate(${col * 100} ${row * 100}) rotate(${turnAt(col, row)} 50 50)">${drawMotif(motifs[pattern])}</g>`;
  return out;
}
