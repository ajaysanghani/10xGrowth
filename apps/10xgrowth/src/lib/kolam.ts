/**
 * Kolam drawing engine.
 *
 * A pulli kolam starts with dots; lines then loop around every dot, and each
 * line closes on itself. On this site the dots stand for what a client already
 * has, and the lines for what 10xGrowth adds.
 *
 * Between two neighbouring dots the lines either cross ("open") or turn back
 * ("closed"). Choosing which sides are closed gives a different kolam, so every
 * page can have its own pattern drawn by the same rules.
 */

export type Dot = readonly [x: number, y: number];

export interface KolamShape {
  /** SVG path data, one per closed line. */
  lines: string[];
  /** Dot centres, in the same units as the lines. */
  dots: Dot[];
  /** Width and height of the drawing. */
  size: number;
}

type Point = readonly [number, number];
type Segment = { type: "L"; to: Point } | { type: "C"; c1: Point; c2: Point; to: Point };

interface Arc {
  x: number;
  y: number;
  /** Side the arc starts from and the side it reaches, going clockwise. */
  from: number;
  to: number;
  /** Quarter turns between the two sides, 1 to 4. */
  span: number;
}

// North, east, south, west: clockwise on screen.
const SIDES: readonly Point[] = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

const CELL = 50; // half the distance between two dots
const MARGIN = 6;
const SWING = 0.8; // how far a line swings out around an edge dot
const CORNER = 0.6;

const cellKey = (x: number, y: number) => `${x},${y}`;
const sideKey = (x: number, y: number, side: number) => `${x},${y},${side}`;
const at = (angle: number, radius: number): Point => [Math.cos(angle) * radius, Math.sin(angle) * radius];
const move = (p: Point, d: Point, by: number): Point => [p[0] + d[0] * by, p[1] + d[1] * by];
/** Direction of travel at `angle` on a clockwise turn around the dot. */
const heading = (angle: number): Point => [-Math.sin(angle), Math.cos(angle)];

/** One arc around a dot, clockwise, with the dot at 0,0 and neighbours 2 units away. */
function arcSegments({ from, to, span }: Arc): { start: Point; segments: Segment[] } {
  const start = SIDES[from];
  const end = SIDES[to];
  const leave: Point = [-start[0] - start[1], -start[1] + start[0]];
  const arrive: Point = [end[0] - end[1], end[1] + end[0]];
  const angle = Math.atan2(start[1], start[0]);

  if (span === 1) return { start, segments: [{ type: "L", to: end }] };

  // Points the line passes through on its way round, and how hard it pulls there.
  const via =
    span === 3
      ? [{ a: angle + (3 * Math.PI) / 4, r: CORNER * Math.SQRT2, pull: 0.62 }]
      : Array.from({ length: span - 1 }, (_, i) => ({ a: angle + ((i + 1) * Math.PI) / 2, r: SWING, pull: 0.46 }));
  const endPull = span === 3 ? 0.8 : 0.42;

  const segments: Segment[] = [];
  let point = start;
  let direction = leave;
  let pull = endPull;
  for (const v of via) {
    const to_ = at(v.a, v.r);
    const h = heading(v.a);
    segments.push({ type: "C", c1: move(point, direction, pull), c2: move(to_, h, -v.pull), to: to_ });
    point = to_;
    direction = h;
    pull = v.pull;
  }
  segments.push({ type: "C", c1: move(point, direction, pull), c2: move(end, arrive, -endPull), to: end });
  return { start, segments };
}

function reversed({ start, segments }: { start: Point; segments: Segment[] }) {
  let previous = start;
  const flipped = segments.map((s) => {
    const back: Segment =
      s.type === "L" ? { type: "L", to: previous } : { type: "C", c1: s.c2, c2: s.c1, to: previous };
    previous = s.to;
    return back;
  });
  return { start: previous, segments: flipped.reverse() };
}

/** Draws the lines around `cells`, with no crossing on the sides listed in `closed`. */
export function drawKolam(cells: readonly Dot[], gridSize: number, closed: ReadonlySet<string> = new Set()): KolamShape {
  const present = new Set(cells.map(([x, y]) => cellKey(x, y)));
  const isOpen = (x: number, y: number, side: number) =>
    present.has(cellKey(x + SIDES[side][0], y + SIDES[side][1])) && !closed.has(sideKey(x, y, side));

  const byStart = new Map<string, Arc>();
  const byEnd = new Map<string, Arc>();
  const alone: Dot[] = [];
  for (const [x, y] of cells) {
    const open = [0, 1, 2, 3].filter((side) => isOpen(x, y, side));
    if (open.length === 0) alone.push([x, y]);
    for (const from of open) {
      let to = from;
      let span = 0;
      do {
        to = (to + 1) % 4;
        span += 1;
      } while (!isOpen(x, y, to));
      const arc = { x, y, from, to, span };
      byStart.set(sideKey(x, y, from), arc);
      byEnd.set(sideKey(x, y, to), arc);
    }
  }

  const place = (x: number, y: number, p: Point) =>
    `${+(MARGIN + (x * 2 + 1 + p[0]) * CELL).toFixed(1)} ${+(MARGIN + (y * 2 + 1 + p[1]) * CELL).toFixed(1)}`;

  const lines: string[] = [];
  const seen = new Set<Arc>();
  for (const first of byStart.values()) {
    if (seen.has(first)) continue;
    let d = "";
    let arc = first;
    let clockwise = true;
    do {
      seen.add(arc);
      const { x, y } = arc;
      const { start, segments } = clockwise ? arcSegments(arc) : reversed(arcSegments(arc));
      if (!d) d = `M${place(x, y, start)}`;
      for (const s of segments) {
        d += s.type === "L" ? `L${place(x, y, s.to)}` : `C${place(x, y, s.c1)} ${place(x, y, s.c2)} ${place(x, y, s.to)}`;
      }
      // Crossing into the next dot's space, the line turns the other way.
      const exit = clockwise ? arc.to : arc.from;
      const next = sideKey(x + SIDES[exit][0], y + SIDES[exit][1], (exit + 2) % 4);
      arc = (clockwise ? byEnd : byStart).get(next)!;
      clockwise = !clockwise;
    } while (arc !== first || !clockwise);
    lines.push(`${d}Z`);
  }

  // A dot with no open side gets a ring of its own.
  const k = SWING * 0.5523;
  for (const [x, y] of alone) {
    const p = (a: number, b: number) => place(x, y, [a, b]);
    const s = SWING;
    lines.push(
      `M${p(0, -s)}C${p(k, -s)} ${p(s, -k)} ${p(s, 0)}C${p(s, k)} ${p(k, s)} ${p(0, s)}C${p(-k, s)} ${p(-s, k)} ${p(-s, 0)}C${p(-s, -k)} ${p(-k, -s)} ${p(0, -s)}Z`,
    );
  }

  return {
    lines,
    dots: cells.map(([x, y]) => [MARGIN + (x * 2 + 1) * CELL, MARGIN + (y * 2 + 1) * CELL] as const),
    size: MARGIN * 2 + gridSize * 2 * CELL,
  };
}

/**
 * Patterns with four lines that are the same shape turned by a quarter each
 * time. `code` says which sides are closed: each bit stands for one side and its
 * three rotated copies.
 */
const PATTERNS = {
  weave: { grid: 4, code: 16 },
  pinwheel: { grid: 4, code: 8 },
  braid: { grid: 4, code: 1 },
  ribbon: { grid: 4, code: 2 },
  petals: { grid: 4, code: 38 },
  hooks: { grid: 4, code: 41 },
  courtyard: { grid: 6, code: 72 },
  crown: { grid: 6, code: 24 },
  lattice: { grid: 6, code: 640 },
  windmill: { grid: 6, code: 544 },
  festival: { grid: 6, code: 33 },
} as const;

export type PatternName = keyof typeof PATTERNS;

const cache = new Map<PatternName, KolamShape>();

export function kolamPattern(name: PatternName): KolamShape {
  const cached = cache.get(name);
  if (cached) return cached;

  const { grid, code } = PATTERNS[name];
  const last = grid - 1;
  // The larger patterns leave out the four corner dots.
  const isCorner = (x: number, y: number) => grid > 4 && (x === 0 || x === last) && (y === 0 || y === last);
  const cells: Dot[] = [];
  for (let y = 0; y < grid; y++) for (let x = 0; x < grid; x++) if (!isCorner(x, y)) cells.push([x, y]);
  const present = new Set(cells.map(([x, y]) => cellKey(x, y)));

  const closed = new Set<string>();
  const grouped = new Set<string>();
  let bit = 0;
  for (const [x, y] of cells) {
    for (const side of [1, 2]) {
      if (!present.has(cellKey(x + SIDES[side][0], y + SIDES[side][1]))) continue;
      if (grouped.has(sideKey(x, y, side))) continue;
      const group: string[] = [];
      let [cx, cy, cs] = [x, y, side];
      for (let turn = 0; turn < 4; turn++) {
        group.push(sideKey(cx, cy, cs), sideKey(cx + SIDES[cs][0], cy + SIDES[cs][1], (cs + 2) % 4));
        [cx, cy, cs] = [last - cy, cx, (cs + 1) % 4];
      }
      group.forEach((g) => grouped.add(g));
      if ((code >> bit) & 1) group.forEach((g) => closed.add(g));
      bit += 1;
    }
  }

  const shape = drawKolam(cells, grid, closed);
  cache.set(name, shape);
  return shape;
}
