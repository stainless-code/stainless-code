/**
 * Rain on a steel plate. Drops fall through depth; the ones level with the
 * plate hit its top edge or its face, bead, run down and drip into the sea.
 */
import { createSea } from "./sea.ts";

const HORIZON = 0.6;
const PLATE_DEPTH = 0.55;
const PLATE_BAND = 0.07;
const WIND = 0.13;
const GRAVITY = 1500;
const DENSITY = 0.4;
/** Sea resolution relative to CSS pixels, and the fallback for slow GPUs. */
const SEA_SCALE = 0.55;
const SEA_SCALE_SLOW = 0.3;

interface Drop {
  x: number;
  y: number;
  z: number;
  speed: number;
  length: number;
  width: number;
  alpha: number;
  /** Fraction down the plate this drop lands at, or null to hit the top edge. */
  face: number | null;
  level: boolean;
}
interface Spray {
  x: number;
  y: number;
  floor: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  front: boolean;
  alpha: number;
  size: number;
}
interface Ripple {
  x: number;
  y: number;
  near: number;
  age: number;
  span: number;
  max: number;
}
interface Bead {
  x: number;
  y: number;
  r: number;
}
interface Rivulet {
  x: number;
  y: number;
  v: number;
  max: number;
  phase: number;
  width: number;
  trail: [number, number][];
}
interface Streak {
  trail: [number, number][];
  width: number;
  life: number;
}

const random = (min: number, max: number) => min + Math.random() * (max - min);

/** Is a point (0–1 across the plate) inside a cut-out, give or take `margin`? */
const inCutout = (x: number, y: number, margin: number): boolean => {
  const screw = [0.175, 0.825].some((sx) =>
    [0.175, 0.825].some((sy) => Math.hypot(x - sx, y - sy) < margin),
  );
  const radius = Math.hypot(x - 0.5, y - 0.5);
  const slack = margin * 0.4;
  const ring = radius > 0.181 - slack && radius < 0.244 + slack;
  const needle =
    Math.abs(x - 0.5) < 0.031 + slack && y > 0.3 - slack && y < 0.53 + slack;
  return screw || ring || needle;
};

const context = (root: HTMLElement, name: string) => {
  const canvas = root.querySelector<HTMLCanvasElement>(`[data-rain="${name}"]`);
  const ctx = canvas?.getContext("2d");
  return canvas && ctx ? { canvas, ctx } : null;
};

/** Start the scene inside `root`. Returns a function that stops it. */
export const startRain = (root: HTMLElement): (() => void) => {
  const seaCanvas = root.querySelector<HTMLCanvasElement>("[data-sea]");
  const face = root.querySelector<HTMLElement>("[data-plate]");
  const behind = context(root, "behind");
  const front = context(root, "front");
  const water = context(root, "water");
  if (!seaCanvas || !face || !behind || !front || !water) {
    return () => {};
  }
  const sea = createSea(seaCanvas);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 1;
  let height = 1;
  let seaScale = SEA_SCALE;
  const plate = { x: 0, y: 0, size: 0, radius: 0 };
  let drops: Drop[] = [];
  let spray: Spray[] = [];
  let ripples: Ripple[] = [];
  let beads: Bead[] = [];
  let rivulets: Rivulet[] = [];
  let streaks: Streak[] = [];
  let falls: { x: number; y: number; v: number }[] = [];

  const measure = () => {
    const outer = root.getBoundingClientRect();
    const inner = face.getBoundingClientRect();
    plate.x = inner.left - outer.left;
    plate.y = inner.top - outer.top;
    plate.size = inner.width;
    plate.radius = inner.width * 0.25;
  };

  /** How far the rounded corner pulls the edge in at `x`. */
  const cornerInset = (x: number): number => {
    const { radius: r } = plate;
    const dx = Math.max(plate.x + r - x, x - (plate.x + plate.size - r), 0);
    return r - Math.sqrt(Math.max(0, r * r - dx * dx));
  };
  const seaLevel = (z: number) =>
    height * (HORIZON + (1.04 - HORIZON) * (1 - z) ** 1.7);

  const makeDrop = (anywhere: boolean): Drop => {
    const z = Math.random();
    const near = 1 - z;
    const length = 10 + 38 * near ** 2;
    const level = Math.abs(z - PLATE_DEPTH) < PLATE_BAND;
    return {
      x: random(-300, width + 100),
      y: anywhere ? Math.random() * height : -length - Math.random() * 200,
      z,
      speed: 950 + 1250 * near,
      length,
      width: 0.5 + 1.4 * near ** 2,
      alpha: 0.35 * (0.03 + 0.17 * near ** 1.5),
      level,
      face: level && Math.random() < 0.35 ? random(0.12, 0.92) : null,
    };
  };

  const splash = (
    x: number,
    y: number,
    count: number,
    spread: number,
    lift: number,
    inFront: boolean,
    alpha: number,
  ) => {
    for (let i = 0; i < count; i += 1) {
      const life = random(0.25, 0.55);
      spray.push({
        x,
        y,
        floor: y + 4,
        vx: random(-spread / 2, spread / 2),
        vy: -lift * random(0.4, 1.2),
        life,
        max: life,
        front: inFront,
        alpha,
        size: random(0.6, 1.5),
      });
    }
  };

  const ripple = (x: number, y: number, z: number) => {
    const near = 1 - z;
    ripples.push({
      x,
      y,
      near,
      age: 0,
      span: 0.45 + 0.8 * near,
      max: 3 + 24 * near ** 2 + Math.random() * 6 * near,
    });
  };

  const addBead = (x: number, y: number) => {
    if (!inCutout(x, y, 0.07)) {
      beads.push({ x, y, r: random(0.6, 2) });
      beads = beads.slice(-170);
    }
  };

  const addRivulet = (x: number, y: number, size: number) => {
    if (rivulets.length < 14 && x > 0.06 && x < 0.94) {
      rivulets.push({
        x,
        y,
        v: 0,
        max: random(30, 75),
        phase: Math.random() * 6,
        width: size,
        trail: [],
      });
    }
  };

  const resize = () => {
    const box = root.getBoundingClientRect();
    width = Math.max(1, box.width);
    height = Math.max(1, box.height);
    const dpr = Math.min(devicePixelRatio || 1, 2);
    for (const { canvas, ctx } of [behind, front, water]) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    sea?.resize(width, height, seaScale * Math.min(dpr, 1.5));
    measure();
    const count = Math.round(Math.min(1600, (width * height) / 1000) * DENSITY);
    drops = Array.from({ length: count }, () => makeDrop(true));
    if (beads.length === 0) {
      for (let i = 0; i < 80; i += 1) {
        addBead(random(0.04, 0.96), random(0.04, 0.96));
      }
    }
  };

  /** Advance one drop. False once it has landed. */
  const fall = (drop: Drop, dt: number): boolean => {
    const from = drop.y;
    drop.y += drop.speed * dt;
    drop.x += drop.speed * WIND * dt;
    const across = (drop.x - plate.x) / plate.size;
    if (drop.level && across > 0.01 && across < 0.99) {
      const y =
        drop.face === null
          ? plate.y + cornerInset(drop.x)
          : plate.y + drop.face * plate.size;
      if (from < y && drop.y >= y) {
        if (drop.face === null) {
          splash(drop.x, y, 2 + Math.floor(random(0, 4)), 260, 240, true, 0.55);
          if (Math.random() < 0.025) {
            addRivulet(across, (y - plate.y) / plate.size + 0.015, 1.4);
          }
        } else {
          addBead(across, drop.face);
          splash(drop.x, y, 1 + Math.floor(random(0, 2)), 120, 90, true, 0.35);
        }
        return false;
      }
    }
    const surface = seaLevel(drop.z);
    if (drop.y < surface) {
      return true;
    }
    const near = 1 - drop.z;
    ripple(drop.x, surface, drop.z);
    if (drop.z < 0.7 && Math.random() < 0.6) {
      splash(
        drop.x,
        surface,
        1 + Math.floor(random(0, 3)),
        90 * near + 20,
        160 * near + 30,
        drop.z < PLATE_DEPTH,
        0.16,
      );
    }
    return false;
  };

  /** Advance one rivulet. False once it leaves the plate or meets a cut-out. */
  const run = (rivulet: Rivulet, dt: number, time: number): boolean => {
    rivulet.v = Math.min(rivulet.max, rivulet.v + 40 * dt);
    rivulet.y += (rivulet.v * dt) / plate.size;
    rivulet.x += Math.sin(time * 2.3 + rivulet.phase + rivulet.y * 9) * 0.0009;
    rivulet.trail.push([rivulet.x, rivulet.y]);
    if (rivulet.trail.length > 160) {
      rivulet.trail.shift();
    }
    beads = beads.filter((bead) => {
      const swallowed =
        Math.hypot(bead.x - rivulet.x, bead.y - rivulet.y) * plate.size < 3;
      if (swallowed) {
        rivulet.width = Math.min(2.4, rivulet.width + 0.08);
        rivulet.max += 4;
      }
      return !swallowed;
    });
    const x = plate.x + rivulet.x * plate.size;
    const y = plate.y + rivulet.y * plate.size;
    const bottom = plate.y + plate.size - cornerInset(x);
    if (y < bottom - 1 && !inCutout(rivulet.x, rivulet.y, 0.05)) {
      return true;
    }
    streaks.push({ trail: rivulet.trail, width: rivulet.width, life: 1 });
    falls.push({ x, y, v: rivulet.v });
    return false;
  };

  const update = (dt: number, time: number) => {
    measure();
    drops = drops.map((drop) => (fall(drop, dt) ? drop : makeDrop(false)));
    if (Math.random() < dt * 0.9) {
      const index = beads.findIndex((bead) => bead.r > 1.6);
      const [bead] = index < 0 ? [] : beads.splice(index, 1);
      if (bead) {
        addRivulet(bead.x, bead.y, 1 + bead.r * 0.3);
      }
    }
    rivulets = rivulets.filter((rivulet) => run(rivulet, dt, time));
    streaks = streaks.filter((streak) => (streak.life -= dt / 3) > 0);
    falls = falls.filter((drip) => {
      drip.v += GRAVITY * dt;
      drip.y += drip.v * dt;
      const surface = seaLevel(PLATE_DEPTH);
      if (drip.y < surface) {
        return true;
      }
      ripple(drip.x, surface, PLATE_DEPTH);
      splash(drip.x, surface, 2, 60, 90, false, 0.4);
      return false;
    });
    spray = spray.slice(-900).filter((bit) => {
      bit.vy += GRAVITY * dt;
      bit.x += bit.vx * dt;
      bit.y += bit.vy * dt;
      bit.life -= dt;
      return bit.life > 0 && bit.y < bit.floor;
    });
    ripples = ripples
      .slice(-700)
      .filter((ring) => (ring.age += dt) < ring.span);
  };

  const line = (
    ctx: CanvasRenderingContext2D,
    points: [number, number][],
    color: string,
    size: number,
  ) => {
    ctx.beginPath();
    for (const [x, y] of points) {
      ctx.lineTo(plate.x + x * plate.size, plate.y + y * plate.size);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.stroke();
  };

  const dot = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    color: string,
  ) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };

  const draw = () => {
    for (const { ctx } of [behind, front, water]) {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
    for (const ring of ripples) {
      const t = ring.age / ring.span;
      const rx = ring.max * (1 - (1 - t) ** 2.2) * 0.8 + 0.5;
      const alpha = 1.5 * (1 - t) ** 1.6 * (0.025 + 0.09 * ring.near);
      water.ctx.strokeStyle = `rgb(150 168 182 / ${alpha})`;
      water.ctx.lineWidth = 0.8 + ring.near;
      water.ctx.beginPath();
      water.ctx.ellipse(
        ring.x,
        ring.y,
        rx,
        rx * (0.1 + 0.12 * ring.near),
        0,
        0,
        Math.PI * 2,
      );
      water.ctx.stroke();
    }
    for (const drop of drops) {
      const { ctx } = drop.z >= PLATE_DEPTH ? behind : front;
      ctx.strokeStyle = `rgb(175 192 208 / ${drop.alpha})`;
      ctx.lineWidth = drop.width;
      ctx.beginPath();
      ctx.moveTo(drop.x - drop.length * WIND, drop.y - drop.length);
      ctx.lineTo(drop.x, drop.y);
      ctx.stroke();
    }

    // Everything wet stays on the metal: rivulets stop at cut-outs in `run`.
    const { ctx } = front;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(plate.x, plate.y, plate.size, plate.size, plate.radius);
    ctx.clip();
    for (const streak of streaks) {
      const { life, trail } = streak;
      line(ctx, trail, `rgb(8 10 12 / ${0.28 * life})`, streak.width + 0.6);
      line(ctx, trail, `rgb(200 215 228 / ${0.1 * life})`, 0.6);
    }
    for (const { trail, width: size, x, y } of rivulets) {
      line(ctx, trail, "rgb(8 10 12 / 0.3)", size + 0.6);
      line(ctx, trail, "rgb(200 215 228 / 0.14)", 0.6);
      const px = plate.x + x * plate.size;
      const py = plate.y + y * plate.size;
      dot(ctx, px, py, size * 1.2, "rgb(6 8 10 / 0.4)");
      const shine = size * 0.4;
      dot(ctx, px - shine, py - shine, size * 0.45, "rgb(225 235 245 / 0.7)");
    }
    for (const { x, y, r } of beads) {
      const px = plate.x + x * plate.size;
      const py = plate.y + y * plate.size;
      dot(ctx, px, py, r, "rgb(6 8 10 / 0.32)");
      const shine = r * 0.35;
      dot(ctx, px - shine, py - shine, r * 0.38, "rgb(225 235 245 / 0.6)");
    }
    ctx.restore();

    ctx.strokeStyle = "rgb(180 195 210 / 0.5)";
    ctx.lineWidth = 1.2;
    for (const drip of falls) {
      ctx.beginPath();
      ctx.moveTo(drip.x, drip.y - 7);
      ctx.lineTo(drip.x, drip.y);
      ctx.stroke();
    }
    for (const bit of spray) {
      const layer = bit.front ? front.ctx : behind.ctx;
      layer.fillStyle = `rgb(185 200 215 / ${(bit.alpha * bit.life) / bit.max})`;
      layer.fillRect(bit.x, bit.y, bit.size, bit.size);
    }
  };

  resize();
  addEventListener("resize", resize);

  let frame = 0;
  if (still) {
    sea?.draw(20);
    draw();
  } else {
    let last = 0;
    let time = 0;
    let frames = 0;
    const tick = (now: number) => {
      const elapsed = last ? (now - last) / 1000 : 0;
      const dt = Math.min(0.05, elapsed);
      last = now;
      time += dt;
      frames += 1;
      // Forty frames in and averaging under 30fps: draw the sea smaller.
      if (frames === 40 && time > 40 / 30 && seaScale === SEA_SCALE) {
        seaScale = SEA_SCALE_SLOW;
        resize();
      }
      update(dt, time);
      sea?.draw(time);
      draw();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("resize", resize);
    sea?.dispose();
  };
};
