"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * SolarSystem
 * Canvas animation of a living sun — granulation, rotating rays, solar flares
 * (prominence loops that sometimes eject particle bursts) — with planets on tilted
 * orbits, stars (dark) or drifting dust (light), and the occasional comet.
 *
 * - "hero": full composition for the landing page
 * - "ambient": the sun peeking in from the top-right corner, for inner pages
 *
 * Follows the OS colour scheme live, runs at the same speed on any refresh rate,
 * pauses when off-screen or in a hidden tab, and draws a single still frame
 * for users who prefer reduced motion.
 */

type Variant = "hero" | "ambient";

interface Planet {
  orbit: number; // fraction of max orbit
  angle: number;
  speed: number;
  size: number;
  color: string;
  ring?: boolean;
  moon?: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  depth: number;
}

interface Flare {
  theta: number;
  spread: number;
  height: number;
  age: number;
  life: number;
  big: boolean;
  ejected: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
}

const PLANETS: Omit<Planet, "angle">[] = [
  { orbit: 0.2, speed: 1, size: 0.35, color: "#b8aca0" },
  { orbit: 0.32, speed: 1, size: 0.55, color: "#f2c98a" },
  { orbit: 0.46, speed: 1, size: 0.6, color: "#4f8fe8", moon: true },
  { orbit: 0.6, speed: 1, size: 0.45, color: "#e0644b" },
  { orbit: 0.8, speed: 1, size: 1.25, color: "#d9a679" },
  { orbit: 1, speed: 1, size: 1, color: "#e8cf8a", ring: true },
];

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function SolarSystem({
  variant = "hero",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dark = darkQuery.matches;
    const reduced = motionQuery.matches;

    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let R = 40; // sun radius
    let maxOrbit = 400;
    let tilt = 0.36;
    let unit = 1; // planet size unit

    let stars: Star[] = [];
    const planets: Planet[] = PLANETS.map((p) => ({
      ...p,
      angle: rand(0, Math.PI * 2),
      // Kepler-ish: outer planets move slower
      speed: 0.006 * Math.pow(p.orbit, -1.5) * 0.35,
    }));
    const flares: Flare[] = [];
    const particles: Particle[] = [];
    let comet: Comet | null = null;
    let nextFlare = 30;
    let nextComet = rand(240, 600);
    let flash = 0;
    let time = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const portrait = h > w;
      const minDim = Math.min(w, h);
      if (variant === "ambient") {
        cx = w * (portrait ? 0.88 : 0.9);
        cy = portrait ? h * 0.04 : h * 0.06;
        R = Math.max(34, Math.min(minDim * 0.09, 90));
        maxOrbit = Math.max(w, h) * 0.75;
        tilt = 0.42;
      } else if (portrait) {
        cx = w * 0.78;
        cy = Math.min(h * 0.1, 110);
        R = Math.max(24, Math.min(w * 0.08, 44));
        maxOrbit = h * 0.55;
        tilt = 0.5;
      } else {
        cx = w * 0.5;
        cy = h * 0.5;
        R = Math.max(30, Math.min(minDim * 0.065, 64));
        maxOrbit = Math.max(w * 0.5, h * 0.6);
        tilt = 0.34;
      }
      unit = Math.max(3, Math.min(minDim / 110, 8));

      const count = Math.round((w * h) / (dark ? 5200 : 11000));
      stars = Array.from({ length: Math.min(count, 420) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.08 ? rand(1.1, 1.8) : rand(0.3, 1),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.01, 0.04),
        depth: rand(0.2, 1),
      }));
    };

    const spawnFlare = (big = Math.random() < 0.3) => {
      flares.push({
        theta: rand(0, Math.PI * 2),
        spread: rand(0.22, 0.5),
        height: R * (big ? rand(0.7, 1.1) : rand(0.3, 0.6)),
        age: 0,
        life: big ? rand(200, 260) : rand(140, 220),
        big,
        ejected: false,
      });
    };

    // ---------- drawing ----------

    const drawBackdrop = () => {
      for (const s of stars) {
        const px = s.x + mouse.x * 14 * s.depth;
        const py = s.y + mouse.y * 14 * s.depth;
        if (dark) {
          const tw = 0.55 + 0.45 * Math.sin(s.phase + time * s.speed);
          ctx.globalAlpha = tw * (0.35 + s.depth * 0.6);
          ctx.fillStyle = s.r > 1.1 ? "#ffe9c7" : "#e9e3ff";
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // warm dust drifting upward, like motes in morning light
          s.y -= 0.06 * s.depth;
          if (s.y < -4) s.y = h + 4;
          ctx.globalAlpha = 0.18 + 0.22 * s.depth;
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath();
          ctx.arc(px, py, s.r * 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const sunCenter = () => ({
      x: cx + mouse.x * 18,
      y: cy + mouse.y * 12,
    });

    const drawOrbits = (sx: number, sy: number) => {
      ctx.lineWidth = 1;
      for (const p of planets) {
        const rx = R + p.orbit * (maxOrbit - R);
        ctx.strokeStyle = dark ? "rgba(255,190,130,0.09)" : "rgba(194,100,30,0.13)";
        ctx.setLineDash(p.orbit === 1 ? [3, 6] : []);
        ctx.beginPath();
        ctx.ellipse(sx, sy, rx, rx * tilt, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    };

    const planetPos = (p: Planet, sx: number, sy: number) => {
      const rx = R + p.orbit * (maxOrbit - R);
      return {
        x: sx + Math.cos(p.angle) * rx,
        y: sy + Math.sin(p.angle) * rx * tilt,
        front: Math.sin(p.angle) > 0,
      };
    };

    const drawPlanet = (p: Planet, sx: number, sy: number) => {
      const { x, y, front } = planetPos(p, sx, sy);
      // nearer planets look slightly larger
      const r = unit * p.size * (front ? 1.08 : 0.9);

      // short trail behind the planet
      const rx = R + p.orbit * (maxOrbit - R);
      ctx.strokeStyle = dark ? "rgba(255,200,150,0.16)" : "rgba(194,100,30,0.16)";
      ctx.lineWidth = Math.max(1, r * 0.5);
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, rx * tilt, 0, p.angle - 0.35, p.angle);
      ctx.stroke();

      // lit from the sun
      const dx = sx - x;
      const dy = sy - y;
      const d = Math.hypot(dx, dy) || 1;
      const g = ctx.createRadialGradient(
        x + (dx / d) * r * 0.5,
        y + (dy / d) * r * 0.5,
        r * 0.1,
        x,
        y,
        r
      );
      g.addColorStop(0, "#fff6e0");
      g.addColorStop(0.35, p.color);
      g.addColorStop(1, dark ? "#0b0816" : "#5a3a28");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      if (p.ring) {
        ctx.strokeStyle = dark ? "rgba(240,215,150,0.55)" : "rgba(170,120,50,0.55)";
        ctx.lineWidth = Math.max(1, r * 0.22);
        ctx.beginPath();
        ctx.ellipse(x, y, r * 2, r * 0.6, -0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (p.moon) {
        const ma = time * 0.05;
        ctx.fillStyle = dark ? "#d9d4e8" : "#8a7f73";
        ctx.beginPath();
        ctx.arc(x + Math.cos(ma) * r * 2.4, y + Math.sin(ma) * r * 1.1, Math.max(1, r * 0.3), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawSun = (sx: number, sy: number) => {
      const pulse = 1 + 0.04 * Math.sin(time * 0.03) + flash * 0.25;
      ctx.globalCompositeOperation = dark ? "lighter" : "source-over";

      // outer corona
      const corona = ctx.createRadialGradient(sx, sy, R * 0.6, sx, sy, R * 4.2 * pulse);
      corona.addColorStop(0, dark ? "rgba(255,170,80,0.55)" : "rgba(255,160,60,0.45)");
      corona.addColorStop(0.35, dark ? "rgba(255,110,50,0.16)" : "rgba(255,140,60,0.14)");
      corona.addColorStop(1, "rgba(255,90,40,0)");
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(sx, sy, R * 4.2 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // slowly rotating rays
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(time * 0.0015);
      const rays = 14;
      for (let i = 0; i < rays; i++) {
        const len = R * (2.1 + 0.5 * Math.sin(time * 0.02 + i * 1.7));
        const a = (i / rays) * Math.PI * 2;
        const grad = ctx.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
        grad.addColorStop(0, dark ? "rgba(255,200,120,0.22)" : "rgba(255,170,70,0.2)");
        grad.addColorStop(1, "rgba(255,150,60,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a - 0.06) * R, Math.sin(a - 0.06) * R);
        ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
        ctx.lineTo(Math.cos(a + 0.06) * R, Math.sin(a + 0.06) * R);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      ctx.globalCompositeOperation = "source-over";

      // photosphere
      const core = ctx.createRadialGradient(sx - R * 0.25, sy - R * 0.25, R * 0.1, sx, sy, R);
      core.addColorStop(0, "#fffbe8");
      core.addColorStop(0.35, "#ffd76a");
      core.addColorStop(0.75, "#ff9a2e");
      core.addColorStop(1, "#f0561c");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(sx, sy, R, 0, Math.PI * 2);
      ctx.fill();

      // granulation: soft cells drifting over the surface
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, R, 0, Math.PI * 2);
      ctx.clip();
      for (let i = 0; i < 7; i++) {
        const a = time * 0.004 * (i % 2 ? 1 : -1) + i * 0.9;
        const rr = R * (0.25 + 0.55 * ((i * 37) % 10) / 10);
        const gx = sx + Math.cos(a) * rr;
        const gy = sy + Math.sin(a * 1.3) * rr;
        const cell = ctx.createRadialGradient(gx, gy, 0, gx, gy, R * 0.45);
        cell.addColorStop(0, i % 2 ? "rgba(255,240,180,0.35)" : "rgba(220,70,20,0.22)");
        cell.addColorStop(1, "rgba(255,200,120,0)");
        ctx.fillStyle = cell;
        ctx.fillRect(sx - R, sy - R, R * 2, R * 2);
      }
      ctx.restore();

      // flare flash
      if (flash > 0) {
        ctx.fillStyle = `rgba(255,245,210,${flash * 0.5})`;
        ctx.beginPath();
        ctx.arc(sx, sy, R, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawFlares = (sx: number, sy: number, dt: number) => {
      ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
      for (let i = flares.length - 1; i >= 0; i--) {
        const f = flares[i];
        f.age += dt;
        const t = f.age / f.life;
        if (t >= 1) {
          flares.splice(i, 1);
          continue;
        }
        const grow = 1 - Math.pow(1 - Math.min(1, t * 2.2), 3);
        const fade = t < 0.65 ? 1 : 1 - (t - 0.65) / 0.35;
        const a0 = f.theta - f.spread / 2;
        const a1 = f.theta + f.spread / 2;
        const x0 = sx + Math.cos(a0) * R * 0.96;
        const y0 = sy + Math.sin(a0) * R * 0.96;
        const x1 = sx + Math.cos(a1) * R * 0.96;
        const y1 = sy + Math.sin(a1) * R * 0.96;
        // prominence loop: a rounded arch anchored at two footpoints
        const apexR = R + f.height * grow * 1.6;
        const c0x = sx + Math.cos(f.theta - f.spread * 0.75) * apexR;
        const c0y = sy + Math.sin(f.theta - f.spread * 0.75) * apexR;
        const c1x = sx + Math.cos(f.theta + f.spread * 0.75) * apexR;
        const c1y = sy + Math.sin(f.theta + f.spread * 0.75) * apexR;
        const qx = sx + Math.cos(f.theta) * apexR;
        const qy = sy + Math.sin(f.theta) * apexR;

        const grad = ctx.createLinearGradient(x0, y0, qx, qy);
        grad.addColorStop(0, `rgba(255,230,140,${0.9 * fade})`);
        grad.addColorStop(0.6, `rgba(255,110,50,${0.75 * fade})`);
        grad.addColorStop(1, `rgba(240,40,80,${0.6 * fade})`);
        ctx.lineCap = "round";
        // glow pass, then bright core
        for (const [lw, alpha] of [
          [R * 0.22, 0.18],
          [R * 0.09, 0.45],
          [Math.max(1.2, R * 0.035), 1],
        ] as const) {
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = grad;
          ctx.lineWidth = lw;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.bezierCurveTo(c0x, c0y, c1x, c1y, x1, y1);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // big flares eject a burst of plasma at their peak
        if (f.big && !f.ejected && t > 0.42) {
          f.ejected = true;
          flash = 1;
          const n = 26 + Math.floor(Math.random() * 18);
          const ex = sx + Math.cos(f.theta) * (R + f.height * 1.2);
          const ey = sy + Math.sin(f.theta) * (R + f.height * 1.2);
          for (let k = 0; k < n; k++) {
            const dir = f.theta + rand(-0.45, 0.45);
            const sp = rand(0.6, 2.4) * (R / 45);
            particles.push({
              x: ex,
              y: ey,
              vx: Math.cos(dir) * sp,
              vy: Math.sin(dir) * sp,
              age: 0,
              life: rand(90, 200),
              size: rand(0.8, 2.4),
            });
          }
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.992, dt);
        p.vy *= Math.pow(0.992, dt);
        const k = 1 - p.age / p.life;
        ctx.fillStyle = k > 0.5 ? `rgba(255,200,110,${k})` : `rgba(245,80,90,${k})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.6 + k * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const drawComet = (dt: number) => {
      if (!comet) {
        nextComet -= dt;
        if (nextComet <= 0) {
          const fromLeft = Math.random() < 0.5;
          comet = {
            x: fromLeft ? -40 : w + 40,
            y: rand(h * 0.05, h * 0.45),
            vx: (fromLeft ? 1 : -1) * rand(4, 6.5),
            vy: rand(1, 2.2),
            age: 0,
            life: 260,
          };
          nextComet = rand(500, 900);
        }
        return;
      }
      const c = comet;
      c.age += dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      if (c.age > c.life || c.x < -80 || c.x > w + 80 || c.y > h + 80) {
        comet = null;
        return;
      }
      const tail = 18;
      const tx = c.x - c.vx * tail;
      const ty = c.y - c.vy * tail;
      const g = ctx.createLinearGradient(c.x, c.y, tx, ty);
      g.addColorStop(0, dark ? "rgba(255,245,225,0.9)" : "rgba(234,88,12,0.7)");
      g.addColorStop(1, "rgba(255,180,120,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.fillStyle = dark ? "#fff8e6" : "#ea580c";
      ctx.beginPath();
      ctx.arc(c.x, c.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    };

    const frame = (dt: number) => {
      time += dt;
      mouse.x += (mouse.tx - mouse.x) * Math.min(1, 0.05 * dt);
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, 0.05 * dt);
      flash = Math.max(0, flash - 0.03 * dt);

      nextFlare -= dt;
      if (nextFlare <= 0) {
        spawnFlare();
        nextFlare = rand(50, 140);
      }
      for (const p of planets) p.angle += p.speed * dt;

      ctx.clearRect(0, 0, w, h);
      drawBackdrop();
      drawComet(dt);
      const { x: sx, y: sy } = sunCenter();
      drawOrbits(sx, sy);
      for (const p of planets) if (!planetPos(p, sx, sy).front) drawPlanet(p, sx, sy);
      drawSun(sx, sy);
      drawFlares(sx, sy, dt);
      for (const p of planets) if (planetPos(p, sx, sy).front) drawPlanet(p, sx, sy);
    };

    // ---------- loop & lifecycle ----------

    let raf: number | null = null;
    let last: number | null = null;
    let visible = true;

    const loop = (ts: number) => {
      const dt = last === null ? 1 : Math.min((ts - last) / (1000 / 60), 3);
      last = ts;
      frame(dt);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf === null && visible && !reduced) {
        last = null;
        raf = requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    };

    layout();
    // a few flares already in progress so the first frame looks alive
    for (let i = 0; i < 3; i++) {
      spawnFlare(i === 0);
      flares[flares.length - 1].age = rand(20, 120);
    }
    frame(0);
    start();

    const onResize = () => {
      layout();
      if (reduced) frame(0);
    };
    const onMouse = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScheme = (e: MediaQueryListEvent) => {
      dark = e.matches;
      layout();
      frame(0);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMouse, { passive: true });
    darkQuery.addEventListener("change", onScheme);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMouse);
      darkQuery.removeEventListener("change", onScheme);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none h-full w-full", className)}
    />
  );
}
