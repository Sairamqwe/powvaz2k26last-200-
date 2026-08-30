import { useEffect, useRef } from "react";

/**
 * GPU-friendly storm layer. The renderer caps its backing canvas and frame
 * rate, so rain and progressive bolts stay smooth when a strike lands.
 */

type Point = { x: number; y: number };

type Channel = {
  points: Point[];
  start: number;
  end: number;
  width: number;
  alpha: number;
};

type Bolt = {
  channels: Channel[];
  born: number;
  reveal: number;
  fade: number;
  ground: Point;
  hit: boolean;
};

type Drop = {
  x: number;
  y: number;
  length: number;
  speed: number;
  front: boolean;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

/** Create a jagged polyline with lightweight midpoint displacement. */
function fractalLine(start: Point, end: Point, levels: number, displacement: number): Point[] {
  let points = [start, end];
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const size = Math.hypot(dx, dy) || 1;
  const normalX = -dy / size;
  const normalY = dx / size;

  for (let level = 0; level < levels; level += 1) {
    const next: Point[] = [points[0]];
    const amount = displacement * Math.pow(0.52, level);
    for (let i = 0; i < points.length - 1; i += 1) {
      const a = points[i];
      const b = points[i + 1];
      const offset = rand(-amount, amount);
      next.push(
        { x: (a.x + b.x) / 2 + normalX * offset, y: (a.y + b.y) / 2 + normalY * offset },
        b
      );
    }
    points = next;
  }
  return points;
}

function makeBolt(width: number, height: number, born: number): Bolt {
  const ground = { x: width * rand(0.13, 0.87), y: height * rand(0.9, 1.01) };
  const start = { x: ground.x + width * rand(-0.11, 0.11), y: -18 };
  const main = fractalLine(start, ground, 4, width * rand(0.045, 0.075));
  const channels: Channel[] = [{ points: main, start: 0, end: 1, width: rand(2.3, 3.3), alpha: 1 }];

  // The requested 4-7 branches are generated once per strike, never per frame.
  const branchCount = Math.floor(rand(4, 8));
  for (let branch = 0; branch < branchCount; branch += 1) {
    const anchor = rand(0.18, 0.86);
    const origin = main[Math.min(main.length - 1, Math.floor(anchor * (main.length - 1)))];
    const span = (ground.y - origin.y) * rand(0.24, 0.74) + 30;
    const direction = Math.random() > 0.5 ? 1 : -1;
    const tip = {
      x: origin.x + direction * span * rand(0.35, 0.95),
      y: Math.min(height + 20, origin.y + span),
    };
    channels.push({
      points: fractalLine(origin, tip, 3, span * 0.19),
      start: anchor,
      end: Math.min(1, anchor + (1 - anchor) * rand(0.44, 0.72)),
      width: rand(0.8, 1.35),
      alpha: rand(0.46, 0.76),
    });
  }

  return { channels, born, reveal: rand(250, 380), fade: rand(280, 440), ground, hit: false };
}

/** Deterministic flash envelope: impact, dip, re-flicker, then fade. */
function flashStrength(age: number): number {
  if (age < 0 || age > 720) return 0;
  if (age < 58) return 1;
  if (age < 114) return 0.24;
  if (age < 160) return 0.78;
  if (age < 208) return 0.34;
  if (age < 245) return 0.56;
  return 0.42 * Math.exp(-(age - 245) / 175);
}

function drawChannel(ctx: CanvasRenderingContext2D, channel: Channel, progress: number, color: string, lineWidth: number) {
  const visible = clamp((progress - channel.start) / Math.max(0.0001, channel.end - channel.start));
  if (visible <= 0) return;
  const count = Math.max(2, Math.ceil(visible * channel.points.length));
  ctx.beginPath();
  ctx.moveTo(channel.points[0].x, channel.points[0].y);
  for (let i = 1; i < count; i += 1) ctx.lineTo(channel.points[i].x, channel.points[i].y);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

export default function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const flashEl = flashRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frameStep = reduceMotion ? 1000 / 24 : 1000 / 45;
    const dropCount = reduceMotion ? 72 : 160;
    const drops: Drop[] = [];
    let width = 0;
    let height = 0;
    let bolts: Bolt[] = [];
    let lastHitAt = -Infinity;
    let latestGround: Point | null = null;
    let nextStrikeAt = 0;
    let previous = performance.now();
    let lastDraw = previous - frameStep;
    let frame = 0;
    let flashAnimation: Animation | null = null;

    const seedRain = () => {
      drops.length = 0;
      for (let i = 0; i < dropCount; i += 1) {
        const front = Math.random() > 0.62;
        drops.push({
          x: rand(-60, width + 60),
          y: rand(-height, height),
          length: front ? rand(18, 31) : rand(8, 17),
          speed: front ? rand(580, 850) : rand(250, 510),
          front,
        });
      }
    };

    const resize = () => {
      // Avoid a huge 4K/retina backing buffer, which was the source of the stalls.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      seedRain();
    };

    const triggerFlash = () => {
      if (!flashEl) return;
      flashAnimation?.cancel();
      // One compositor animation per strike, instead of updating an overlay each frame.
      flashAnimation = flashEl.animate(
        [
          { opacity: 0, offset: 0 },
          { opacity: 0.82, offset: 0.045 },
          { opacity: 0.18, offset: 0.14 },
          { opacity: 0.62, offset: 0.24 },
          { opacity: 0.22, offset: 0.32 },
          { opacity: 0.42, offset: 0.39 },
          { opacity: 0, offset: 1 },
        ],
        { duration: 720, easing: "linear", fill: "none" }
      );
    };

    const drawRain = (delta: number, flash: number, wind: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = flash > 0.1 ? `rgba(215, 251, 255, ${0.42 + flash * 0.5})` : "rgba(105, 205, 255, 0.28)";
      ctx.beginPath();
      for (const drop of drops) {
        drop.y += drop.speed * delta;
        drop.x += drop.speed * wind * 0.25 * delta;
        if (drop.y > height + 40 || drop.x > width + 80) {
          drop.y = rand(-160, -16);
          drop.x = rand(-80, width + 35);
        }
        if (!drop.front) continue;
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - wind * drop.length * 1.8, drop.y - drop.length);
      }
      ctx.stroke();

      ctx.lineWidth = 0.55;
      ctx.strokeStyle = flash > 0.1 ? `rgba(200, 247, 255, ${0.25 + flash * 0.52})` : "rgba(93, 193, 248, 0.18)";
      ctx.beginPath();
      for (const drop of drops) {
        if (drop.front) continue;
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - wind * drop.length * 1.8, drop.y - drop.length);
      }
      ctx.stroke();
    };

    const render = (now: number) => {
      frame = requestAnimationFrame(render);
      if (now - lastDraw < frameStep) return;

      const delta = Math.min(0.045, (now - previous) / 1000);
      previous = now;
      lastDraw = now;

      if (now >= nextStrikeAt) {
        bolts.push(makeBolt(width, height, now));
        nextStrikeAt = now + rand(reduceMotion ? 5000 : 3000, 8000);
      }

      for (const bolt of bolts) {
        if (!bolt.hit && now - bolt.born >= bolt.reveal) {
          bolt.hit = true;
          lastHitAt = now;
          latestGround = bolt.ground;
          triggerFlash();
        }
      }
      bolts = bolts.filter((bolt) => now - bolt.born < bolt.reveal + bolt.fade + 60);

      const flash = flashStrength(now - lastHitAt);
      const wind = 0.16 + Math.sin(now / 5200) * 0.08;
      ctx.clearRect(0, 0, width, height);
      drawRain(delta, flash, wind);

      ctx.globalCompositeOperation = "lighter";
      if (flash > 0.08 && latestGround) {
        const pool = ctx.createRadialGradient(latestGround.x, latestGround.y, 0, latestGround.x, latestGround.y, width * 0.38);
        pool.addColorStop(0, `rgba(190, 242, 255, ${flash * 0.28})`);
        pool.addColorStop(1, "rgba(0, 179, 255, 0)");
        ctx.fillStyle = pool;
        ctx.fillRect(0, 0, width, height);
      }

      for (const bolt of bolts) {
        const age = now - bolt.born;
        const progress = clamp(age / bolt.reveal);
        const fade = bolt.hit ? clamp(1 - (age - bolt.reveal) / bolt.fade) : 1;
        if (fade <= 0) continue;
        const shimmer = bolt.hit ? 0.64 + 0.26 * Math.sin(age * 0.09) : 0.92;
        const strength = fade * shimmer;

        for (let i = 0; i < bolt.channels.length; i += 1) {
          const channel = bolt.channels[i];
          const isMain = i === 0;
          drawChannel(
            ctx,
            channel,
            progress,
            isMain ? `rgba(0, 179, 255, ${0.25 * strength})` : `rgba(0, 160, 255, ${0.15 * strength * channel.alpha})`,
            channel.width * (isMain ? 5.4 : 3.6)
          );
          drawChannel(
            ctx,
            channel,
            progress,
            isMain ? `rgba(255, 255, 255, ${0.96 * strength})` : `rgba(205, 246, 255, ${0.78 * strength * channel.alpha})`,
            channel.width * (isMain ? 1 : 0.75)
          );
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    resize();
    nextStrikeAt = performance.now() + rand(1000, 8000);
    window.addEventListener("resize", resize, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      flashAnimation?.cancel();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
      <div
        ref={flashRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 22%, rgba(255,255,255,0.88) 0%, rgba(190,240,255,0.58) 35%, rgba(80,185,255,0.2) 65%, transparent 100%)",
          willChange: "opacity",
        }}
      />
    </>
  );
}