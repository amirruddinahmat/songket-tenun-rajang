import type { WeavePattern } from "@/data/products";

/**
 * Songket is a counted-thread cloth: every motif is a drawing on a grid of warp
 * and weft. These drawings work the same way. One unit = one thread, and each
 * run of filled cells becomes a single horizontal float of metallic weft.
 */
type Cell = (x: number, y: number) => boolean;
interface Draft {
  w: number;
  h: number;
  cell: Cell;
  /** Centre of the main motif, used to frame the macro view (default 0, 0) */
  focus?: [number, number];
  /** Rows of clear ground between the last motif's centre line and the border (default 0) */
  foot?: number;
}

/** Top-left quarter of the Bunga Tabur blossom; the last row and column are the axes. */
const BLOSSOM = [
  ".......#",
  "......##",
  "..##..##",
  "..###.##",
  "...###.#",
  "....##..",
  ".###..#.",
  "#####..#",
];

/** Signed distance on a repeating axis */
const wrap = (d: number, size: number) => ((((d + size / 2) % size) + size) % size) - size / 2;

const blossom = (dx: number, dy: number) => BLOSSOM[7 - Math.abs(dy)]?.[7 - Math.abs(dx)] === "#";

const diamond = (dx: number, dy: number, r: number) => Math.abs(dx) + Math.abs(dy) === r;

function hibiscus(dx: number, dy: number, radius: number) {
  const r = Math.hypot(dx, dy);
  if (r < 1.2) return true;
  const angle = Math.atan2(dx, -dy);
  const petal = Math.cos(2.5 * angle) ** 2;
  if (r > radius * (0.42 + 0.58 * Math.sqrt(petal))) return false;
  if (r < radius * 0.24) return false;
  // a vein left open down the middle of each petal
  return !(petal > 0.965 && r < radius * 0.72);
}

/** A bamboo shoot: y = 0 at the tip, widening downwards */
function shoot(dx: number, y: number, height: number, half: number) {
  if (y < 0 || y >= height) return false;
  const edge = Math.floor(((y + 1) / height) * half);
  const d = Math.abs(dx);
  if (d > edge) return false;
  return d >= edge - 1 || (d <= edge - 4 && (d + y) % 4 !== 0);
}

const DRAFTS: Record<WeavePattern, Draft> = {
  "bunga-tabur": {
    w: 40,
    h: 40,
    foot: 10,
    cell: (x, y) =>
      blossom(wrap(x, 40), wrap(y, 40)) ||
      blossom(wrap(x - 20, 40), wrap(y - 20, 40)) ||
      diamond(wrap(x - 20, 40), wrap(y, 40), 1) ||
      diamond(wrap(x, 40), wrap(y - 20, 40), 1),
  },
  "bunga-raya": {
    w: 48,
    h: 48,
    foot: 14,
    cell: (x, y) =>
      hibiscus(wrap(x, 48), wrap(y, 48), 13) ||
      hibiscus(wrap(x - 24, 48), wrap(y - 24, 48), 13) ||
      diamond(wrap(x - 24, 48), wrap(y, 48), 2) ||
      diamond(wrap(x, 48), wrap(y - 24, 48), 2),
  },
  "pucuk-rebung": {
    w: 20,
    h: 48,
    focus: [10, 16],
    cell: (x, y) =>
      shoot(wrap(x - 10, 20), y - 2, 24, 9) ||
      y === 27 ||
      y === 28 ||
      (y === 32 && x % 4 < 2) ||
      y === 36 ||
      (y === 40 && x % 4 >= 2) ||
      y === 44 ||
      y === 45,
  },
  "jong-sarat": {
    w: 28,
    h: 28,
    cell: (x, y) => {
      const a = [wrap(x, 28), wrap(y, 28)] as const;
      const b = [wrap(x - 14, 28), wrap(y - 14, 28)] as const;
      const ring = Math.abs(a[0]) + Math.abs(a[1]);
      return ring === 14 || ring === 12 || ring === 16 || blossom(...a) || blossom(...b);
    },
  },
  "tabur-penuh": {
    w: 24,
    h: 24,
    cell: (x, y) => {
      const a = [wrap(x, 24), wrap(y, 24)] as const;
      const b = [wrap(x - 12, 24), wrap(y - 12, 24)] as const;
      if (blossom(...a) || blossom(...b)) return true;
      const clear = Math.min(Math.hypot(...a), Math.hypot(...b)) > 7.6;
      return clear && (x + y) % 2 === 0;
    },
  },
  jalur: {
    w: 36,
    h: 12,
    cell: (x, y) =>
      x < 2 ||
      (x >= 4 && x < 5) ||
      (x >= 13 && x < 14) ||
      (x >= 16 && x < 18) ||
      Math.abs(x - 9) + Math.abs(wrap(y, 6)) === 2 ||
      (x === 27 && y % 6 < 3) ||
      diamond(x - 27, wrap(y - 7, 12), 3),
  },
};

export interface WeaveTile {
  w: number;
  h: number;
  focus: [number, number];
  foot: number;
  /** Alternate rows, drawn at slightly different strengths so the metal seems to catch light */
  odd: string;
  even: string;
}

function draw({ w, h, cell, focus = [0, 0], foot = 0 }: Draft): WeaveTile {
  const rows = ["", ""];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!cell(x, y)) continue;
      const start = x;
      while (x < w && cell(x, y)) x++;
      rows[y % 2] += `M${start} ${y}h${x - start}v.84h-${x - start}z`;
    }
  }
  return { w, h, focus, foot, even: rows[0], odd: rows[1] };
}

export const WEAVES = Object.fromEntries(
  Object.entries(DRAFTS).map(([key, draft]) => [key, draw(draft)]),
) as Record<WeavePattern, WeaveTile>;

/** The kaki kain: a row of bamboo shoots that closes the foot of the cloth */
export const BORDER: WeaveTile = draw({
  w: 20,
  h: 34,
  cell: (x, y) =>
    y === 1 ||
    y === 3 ||
    y === 4 ||
    shoot(wrap(x - 10, 20), y - 6, 20, 9) ||
    y === 27 ||
    y === 28 ||
    (y === 30 && x % 4 < 2) ||
    y === 32,
});
