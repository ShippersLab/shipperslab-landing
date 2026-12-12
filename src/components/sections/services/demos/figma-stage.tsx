"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { EASE_OUT } from "@/components/sections/services/demos/motion-presets";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const PHASES = [500, 350, 550, 350, 550, 350, 550, 350, 550, 1200] as const;
const FILL_PHASE = PHASES.length - 1;
const LAYERS = [
  { name: "Header", x: 10, y: 10, w: 140, h: 30, final: "border-ink bg-ink text-paper" },
  { name: "Card", x: 10, y: 50, w: 140, h: 40, final: "border-border bg-paper text-ink" },
  { name: "Card", x: 10, y: 98, w: 140, h: 40, final: "border-border bg-paper text-ink" },
  { name: "Button", x: 10, y: 150, w: 140, h: 30, final: "border-accent bg-accent text-paper" },
] as const;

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

function cursorTarget(phase: number) {
  if (phase === 0) return { x: 190, y: 196 };
  if (phase >= FILL_PHASE) return { x: 178, y: 120 };
  const layer = LAYERS[Math.floor((phase - 1) / 2)];
  return phase % 2 === 1
    ? { x: layer.x, y: layer.y }
    : { x: layer.x + layer.w, y: layer.y + layer.h };
}

function ToolIcon({ tool, active }: { tool: "move" | "rect" | "text"; active: boolean }) {
  return (
    <span
      className={cn(
        "flex size-7 items-center justify-center rounded-sm transition-colors duration-200",
        active ? "bg-ink text-paper" : "text-muted",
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

export function FigmaStage() {
  const { messages } = useI18n();
  const { appName, items, book } = messages.home.services.demo.products;
  const phase = useSequence(PHASES);
  const filled = phase >= FILL_PHASE;
  const drawn = LAYERS.filter((_, index) => phase >= index * 2 + 2).length;
  const selected = filled ? -1 : drawn - 1;
  const labels = [appName, items[0], items[1], book];
  const cursor = cursorTarget(Math.min(phase, FILL_PHASE));
  const tool = filled ? "text" : phase > 0 ? "rect" : "move";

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
            {LAYERS.slice(0, drawn).map((layer, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className={cn(
                  "rounded-xs px-1.5 py-1 transition-colors duration-200",
                  selected === index ? "bg-accent/15" : "",
                )}
              >
                {layer.name}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="flex flex-1 items-center justify-center">
          <div className="relative h-48 w-40 rounded-xs border border-border bg-paper">
            {LAYERS.map((layer, index) => {
              const isDrawn = index < drawn;
              return (
                <motion.div
                  key={index}
                  className={cn(
                    "absolute flex origin-top-left items-center justify-between rounded-xs border px-2 transition-colors duration-500",
                    filled ? layer.final : "border-ink/15 bg-ink/5",
                    selected === index && "outline-1 outline-accent",
                  )}
                  initial={false}
                  animate={{
                    left: layer.x,
                    top: layer.y,
                    width: layer.w,
                    height: layer.h,
                    scaleX: isDrawn ? 1 : 0,
                    scaleY: isDrawn ? 1 : 0,
                    opacity: isDrawn ? 1 : 0,
                  }}
                  transition={{ duration: PHASES[index * 2 + 2] / 1000, ease: EASE_OUT }}
                >
                  <span
                    className={cn(
                      "truncate text-label font-medium transition-opacity duration-500",
                      filled ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {labels[index]}
                  </span>
                </motion.div>
              );
            })}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-10 flex items-start"
              initial={false}
              animate={{ x: cursor.x, y: cursor.y }}
              transition={{
                duration: (PHASES[Math.min(phase, FILL_PHASE)] ?? 400) / 1000,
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
