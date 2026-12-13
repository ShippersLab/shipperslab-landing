"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { EASE_OUT, SPRING } from "@/components/sections/services/demos/motion-presets";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const PHASES = [400, 350, 600, 350, 900, 350, 700, 350, 550, 500, 1400] as const;
const FILL = 10;
const TYPE_PHASE = 4;
const DAYS = ["12", "13", "14", "15", "16"] as const;
const CURSOR = [
  { x: 190, y: 200 },
  { x: 10, y: 10 },
  { x: 150, y: 66 },
  { x: 12, y: 80 },
  { x: 120, y: 86 },
  { x: 62, y: 116 },
  { x: 62, y: 116 },
  { x: 10, y: 148 },
  { x: 150, y: 178 },
  { x: 86, y: 124 },
  { x: 86, y: 124 },
] as const;
const LAYERS = [
  { key: "image", name: "Image", at: 3 },
  { key: "title", name: "Title", at: 5 },
  { key: "days", name: "Days", at: 7 },
  { key: "button", name: "Button", at: 9 },
] as const;

type LayerKey = (typeof LAYERS)[number]["key"];

function useSequence(durations: readonly number[]) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(reduce ? durations.length : 0);

  useEffect(() => {
    if (reduce || phase >= durations.length) return undefined;
    const timer = setTimeout(() => setPhase((value) => value + 1), durations[phase]);
    return () => clearTimeout(timer);
  }, [phase, reduce, durations]);

  return phase;
}

function useTyping(text: string, active: boolean, done: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const step = PHASES[TYPE_PHASE] / (text.length + 2);
    const timer = setInterval(() => setCount((value) => Math.min(text.length, value + 1)), step);
    return () => clearInterval(timer);
  }, [active, text]);

  return done ? text.length : count;
}

function selectedLayer(phase: number): LayerKey | null {
  if (phase === 2) return "image";
  if (phase === 3 || phase === 4) return "title";
  if (phase === 5 || phase === 6) return "days";
  if (phase >= 7 && phase < FILL) return "button";
  return null;
}

function activeTool(phase: number) {
  if ([1, 2, 7, 8].includes(phase)) return "rect";
  if (phase === 3 || phase === 4) return "text";
  return "move";
}

function ToolIcon({ tool, active }: { tool: "move" | "rect" | "text"; active: boolean }) {
  return (
    <span
      className={cn(
        "flex size-7 items-center justify-center rounded-sm transition-colors duration-200",
        active ? "bg-accent/15 text-ink" : "text-muted",
      )}
    >
      {tool === "move" ? (
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
          <path d="M1.5 1 10 5.4l-3.8 1L4.5 10z" className="fill-current" />
        </svg>
      ) : null}
      {tool === "rect" ? <span className="size-3 rounded-xs border-2 border-current" /> : null}
      {tool === "text" ? <span className="text-xs font-semibold">T</span> : null}
    </span>
  );
}

function Selection({ show, label }: { show: boolean; label?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute -inset-0.5 rounded-xs border border-accent transition-opacity duration-200",
        show ? "opacity-100" : "opacity-0",
      )}
    >
      {label ? (
        <span className="absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-xs bg-accent px-1 text-label whitespace-nowrap text-paper tabular-nums">
          {label}
        </span>
      ) : null}
    </span>
  );
}

function grow(visible: boolean) {
  return { scaleX: visible ? 1 : 0, scaleY: visible ? 1 : 0, opacity: visible ? 1 : 0 };
}

export function FigmaStage() {
  const { messages } = useI18n();
  const { designTitle, book } = messages.home.services.demo.products;
  const phase = useSequence(PHASES);
  const filled = phase >= FILL;
  const typed = useTyping(designTitle, phase >= TYPE_PHASE, phase > TYPE_PHASE);
  const cursor = CURSOR[Math.min(phase, CURSOR.length - 1)];
  const tool = activeTool(phase);
  const selected = selectedLayer(phase);

  return (
    <div className="flex h-full flex-col gap-2 rounded-md border border-border bg-ink/3 p-2">
      <div className="flex items-center gap-1 rounded-sm border border-border bg-paper p-0.5">
        <ToolIcon tool="move" active={tool === "move"} />
        <ToolIcon tool="rect" active={tool === "rect"} />
        <ToolIcon tool="text" active={tool === "text"} />
      </div>
      <div className="flex min-h-0 flex-1 gap-2">
        <ul className="flex w-20 flex-col gap-0.5 rounded-sm border border-border bg-paper p-1.5 text-label text-ink">
          <AnimatePresence initial={false}>
            {LAYERS.filter((layer) => phase >= layer.at).map((layer) => (
              <motion.li
                key={layer.key}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className={cn(
                  "rounded-xs px-1.5 py-1 transition-colors duration-200",
                  selected === layer.key ? "bg-accent/15" : "",
                )}
              >
                {layer.name}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="flex flex-1 items-center justify-center">
          <div className="relative h-48 w-40 rounded-xs border border-border bg-paper">
            <motion.div
              className="absolute top-2.5 left-2.5 h-14 w-35 origin-top-left overflow-hidden rounded-xs bg-accent/15"
              initial={false}
              animate={grow(phase >= 2)}
              transition={{ duration: PHASES[2] / 1000, ease: EASE_OUT }}
            >
              <span className="absolute top-2.5 right-4 size-4 rounded-full bg-accent/50" />
              <span className="absolute -bottom-8 -left-4 size-20 rounded-full bg-accent/30" />
              <span className="absolute -right-6 -bottom-10 size-24 rounded-full bg-accent/40" />
            </motion.div>
            <span className="absolute top-2.5 left-2.5 h-14 w-35">
              <Selection show={selected === "image"} label="140 × 56" />
            </span>
            <span className="absolute top-19 left-2.5 flex h-5 items-center text-sm font-semibold tracking-tight text-ink">
              {designTitle.slice(0, typed)}
              {phase === 3 || phase === TYPE_PHASE ? (
                <span className="ml-px inline-block h-3.5 w-px bg-accent" />
              ) : null}
              <Selection show={selected === "title" && typed > 0} />
            </span>
            <div className="absolute top-26 left-2.5 flex gap-1.5">
              {DAYS.map((day, index) => (
                <motion.span
                  key={day}
                  initial={false}
                  animate={{ opacity: phase >= 6 ? 1 : 0, scale: phase >= 6 ? 1 : 0.6 }}
                  transition={{ ...SPRING, delay: phase === 6 ? index * 0.08 : 0 }}
                  className={cn(
                    "flex h-6.5 w-5.5 items-center justify-center rounded-xs border tabular-nums",
                    index === 2
                      ? "border-accent bg-accent/15 text-ink"
                      : "border-border text-muted",
                  )}
                >
                  <span className="text-label">{day}</span>
                </motion.span>
              ))}
              <Selection show={selected === "days" && phase >= 6} />
            </div>
            <motion.div
              className={cn(
                "absolute top-37 left-2.5 flex h-7.5 w-35 origin-top-left items-center justify-center rounded-xs border transition-colors duration-500",
                filled ? "border-accent bg-accent" : "border-dashed border-accent/50 bg-accent/5",
              )}
              initial={false}
              animate={grow(phase >= 8)}
              transition={{ duration: PHASES[8] / 1000, ease: EASE_OUT }}
            >
              <span
                className={cn(
                  "text-xs font-medium text-paper transition-opacity duration-500",
                  filled ? "opacity-100" : "opacity-0",
                )}
              >
                {book}
              </span>
              <Selection show={selected === "button"} label="140 × 30" />
            </motion.div>
            <AnimatePresence>
              {phase === 9 ? (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="absolute top-27 left-16 z-10 flex gap-1.5 rounded-sm border border-border bg-paper p-1.5"
                >
                  <span className="size-4 rounded-full bg-accent ring-2 ring-accent/30" />
                  <span className="size-4 rounded-full bg-accent/40" />
                  <span className="size-4 rounded-full bg-border" />
                </motion.div>
              ) : null}
            </AnimatePresence>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-20 flex items-start"
              initial={false}
              animate={{ x: cursor.x, y: cursor.y }}
              transition={{
                duration: (PHASES[Math.min(phase, FILL)] ?? 400) / 1000,
                ease: EASE_OUT,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path
                  d="M2 1.5 13.5 7.4l-5 1.3-2.4 4.8z"
                  className="fill-accent stroke-paper"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="mt-3 -ml-1 rounded-sm bg-accent px-1.5 py-0.5 text-label font-medium text-paper">
                Franco
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
