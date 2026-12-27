/**
 * A square-cornered trace that wanders a cell grid, drawn as an SVG path.
 * Behind the hero it runs on the graph paper; inside a key it runs round the
 * glyph. Decorative: draws one still frame under reduced motion.
 */
type Cell = readonly [number, number];

export interface TraceOptions {
  /** Cell size in the path's own units. */
  cell: number;
  /** Trace length, in cells. */
  length: number;
  /** Cells per second. */
  speed: number;
  /** Straight run it starts on. Needs at least `length + 2` cells. */
  start: Cell[];
  /** Chance of carrying straight on at each cell. */
  straight: number;
  bounds: () => Cell;
  blocked?: (x: number, y: number) => boolean;
}

const DIRECTIONS: Cell[] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Start a trace on `path`. Returns a function that stops and clears it. */
export const startTrace = (
  path: SVGPathElement,
  options: TraceOptions,
): (() => void) => {
  const { cell, length, speed, straight, bounds, blocked } = options;
  let cells = [...options.start];
  let head = length + 0.5;
  let frame = 0;
  let last = 0;

  const cellAt = (index: number): Cell =>
    cells[Math.max(0, Math.min(index, cells.length - 1))] ?? [0, 0];

  const step = () => {
    const [x, y] = cellAt(cells.length - 1);
    const [px, py] = cellAt(cells.length - 2);
    const [dx, dy] = [x - px, y - py];
    const [columns, rows] = bounds();
    const body = cells.slice(Math.max(0, Math.floor(head - length)));
    const inside = ([a, b]: Cell) =>
      x + a >= 0 &&
      y + b >= 0 &&
      x + a < columns &&
      y + b < rows &&
      !blocked?.(x + a, y + b);
    const free = (d: Cell) =>
      inside(d) && !body.some(([a, b]) => a === x + d[0] && b === y + d[1]);
    // Never reverse; prefer a free cell, then any cell inside, then anything.
    const forward = DIRECTIONS.filter(([a, b]) => a !== -dx || b !== -dy);
    const choices =
      [forward.filter(free), forward.filter(inside), forward].find(
        (list) => list.length > 0,
      ) ?? forward;
    const ahead = choices.find(([a, b]) => a === dx && b === dy);
    const turns = choices.filter((d) => d !== ahead);
    const next =
      ahead && (turns.length === 0 || Math.random() < straight)
        ? ahead
        : (turns[Math.floor(Math.random() * turns.length)] ?? [1, 0]);
    cells.push([x + next[0], y + next[1]]);
  };

  const point = (at: number): string => {
    const index = Math.floor(at);
    const [ax, ay] = cellAt(index);
    const [bx, by] = cellAt(index + 1);
    const t = at - index;
    const x = (ax + (bx - ax) * t + 0.5) * cell;
    const y = (ay + (by - ay) * t + 0.5) * cell;
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  };

  const draw = () => {
    const tail = head - length;
    const points = [point(tail)];
    for (let i = Math.floor(tail) + 1; i <= Math.floor(head); i += 1) {
      points.push(point(i));
    }
    points.push(point(head));
    path.setAttribute("d", `M${points.join("L")}`);
  };

  const tick = (now: number) => {
    head += speed * Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    while (cells.length < Math.floor(head) + 2) {
      step();
    }
    const spent = Math.floor(head - length) - 1;
    if (spent > 0) {
      cells = cells.slice(spent);
      head -= spent;
    }
    draw();
    frame = requestAnimationFrame(tick);
  };

  draw();
  if (!reducedMotion()) {
    frame = requestAnimationFrame(tick);
  }
  return () => {
    cancelAnimationFrame(frame);
    path.removeAttribute("d");
  };
};
