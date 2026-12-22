"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
};

// Seasonal snowfall overlay, shown only in December. Draws on a single fixed canvas that ignores
// pointer events, pauses while the tab is hidden and stays off for visitors
// who prefer reduced motion.
export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // December only, by the visitor's local date (getMonth is 0-based).
    if (new Date().getMonth() !== 11) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const makeFlake = (startAtTop: boolean): Flake => {
      const r = 1 + Math.random() * 2.5;
      return {
        x: Math.random() * width,
        y: startAtTop ? -r * 2 : Math.random() * height,
        r,
        speed: 20 + r * 18 + Math.random() * 15,
        drift: 10 + Math.random() * 20,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.5 + Math.random() * 0.5,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Density scales with screen area, capped for small and large screens.
      const count = Math.round(Math.min(160, Math.max(40, (width * height) / 12000)));
      flakes = Array.from({ length: count }, () => makeFlake(false));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.phase += dt;
        f.y += f.speed * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;
        if (f.y - f.r > height) Object.assign(f, makeFlake(true));
        if (f.x > width + f.r) f.x = -f.r;
        else if (f.x < -f.r) f.x = width + f.r;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();
        // Faint edge so flakes stay visible over white sections.
        ctx.strokeStyle = `rgba(120, 150, 190, ${f.opacity * 0.35})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}
