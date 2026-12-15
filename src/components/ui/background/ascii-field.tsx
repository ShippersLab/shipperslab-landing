"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

const CHARS = " .:-=+*#%@";
const CELL = 11;
const FPS = 12;
const DPR_CAP = 2;
const THRESHOLD = 0.32;

type AsciiFieldProps = {
  className?: string;
  seed?: number;
};

function field(x: number, y: number, t: number, seed: number) {
  const a = Math.sin(x * 0.19 + t * 0.9 + seed);
  const b = Math.sin(y * 0.23 - t * 0.7 + seed * 1.7);
  const c = Math.sin((x + y) * 0.09 + t * 0.5);
  const d = Math.sin(Math.hypot(x - 20, y - 12) * 0.16 - t * 1.1);
  return (a + b + c + d + 4) / 8;
}

export function AsciiField({ className, seed = 0 }: AsciiFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;
    let visible = false;

    const draw = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      context.font = `500 ${CELL}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      context.textBaseline = "top";
      const t = now / 1000;
      const columns = Math.ceil(width / (CELL * 0.62));
      const rows = Math.ceil(height / CELL);
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const value = field(column, row, t, seed);
          if (value < THRESHOLD) continue;
          const level = (value - THRESHOLD) / (1 - THRESHOLD);
          const char = CHARS[Math.min(CHARS.length - 1, Math.floor(level * CHARS.length))];
          context.fillStyle = `rgba(254, 254, 254, ${(0.12 + level * 0.5).toFixed(3)})`;
          context.fillText(char, column * CELL * 0.62, row * CELL);
        }
      }
    };

    const loop = (now: number) => {
      if (now - last >= 1000 / FPS) {
        last = now;
        draw(now);
      }
      if (visible) frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !reduce;
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        if (reduce) draw(0);
        else frame = requestAnimationFrame(loop);
      }
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [seed]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("block size-full", className)} />;
}
