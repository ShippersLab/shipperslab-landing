"use client";

import { motion } from "motion/react";

import { Cursor } from "@/components/sections/services/demos/kit/cursor";
import { SmoothText } from "@/components/sections/services/demos/kit/smooth-text";
import { Card } from "@/components/sections/services/demos/kit/stage";
import { useTimeline } from "@/components/sections/services/demos/kit/use-timeline";
import {
  Layers,
  Selection,
  Toolbar,
  type Tool,
} from "@/components/sections/services/demos/products/figma-chrome";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const MARKS = [0.3, 0.75, 1.55, 2, 2.4, 3, 3.45, 4.05];

const STEPS: { tool: Tool; left: number; top: number; duration: number }[] = [
  { tool: "move", left: 96, top: 210, duration: 0 },
  { tool: "rect", left: 12, top: 12, duration: 0.4 },
  { tool: "rect", left: 132, top: 92, duration: 0.7 },
  { tool: "move", left: 70, top: 116, duration: 0.4 },
  { tool: "move", left: 70, top: 116, duration: 0.3 },
  { tool: "text", left: 16, top: 112, duration: 0.45 },
  { tool: "move", left: 92, top: 200, duration: 0.45 },
  { tool: "move", left: 72, top: 182, duration: 0.5 },
  { tool: "move", left: 100, top: 214, duration: 0.5 },
];

const EASE = [0.45, 0, 0.2, 1] as const;
const SWATCHES = ["bg-border", "bg-ink", "bg-accent"];

function selectedLayer(phase: number) {
  if (phase >= 6) return 2;
  return phase >= 5 ? 1 : 0;
}

export function DesignScene({ reduce }: { reduce: boolean }) {
  const t = useI18n().messages.home.services.demos.products;
  const phase = useTimeline(MARKS, reduce);
  const { tool, left, top, duration } = STEPS[phase];
  const move = { duration: reduce ? 0 : duration, ease: EASE };
  const drawn = phase >= 2;
  const filled = phase >= 4;
  const dragging = phase === 6;

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <Toolbar tool={tool} />
      <div className="flex min-h-0 flex-1">
        <Layers
          count={phase >= 6 ? 3 : phase >= 5 ? 2 : drawn ? 1 : 0}
          selected={selectedLayer(phase)}
        />
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-paper bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[14px_14px]">
          <div className="relative h-56 w-36 -translate-x-6 bg-surface ring-1 ring-border">
            <span className="absolute -top-5 left-0 text-xs text-muted">{t.frame}</span>

            <motion.div
              initial={false}
              animate={{ width: drawn ? 120 : 0, height: drawn ? 80 : 0, opacity: drawn ? 1 : 0 }}
              transition={move}
              className={cn(
                "absolute top-3 left-3 bg-linear-to-br transition-colors duration-300",
                filled ? "from-accent to-accent/30" : "from-border to-border",
              )}
            >
              {drawn && phase < 5 ? <Selection label={phase < 3 ? "120 × 80" : undefined} /> : null}
            </motion.div>

            {phase >= 5 ? (
              <div className="absolute top-26 left-3 w-30">
                <SmoothText
                  text={t.headline}
                  reduce={reduce}
                  speed={0.035}
                  className="block text-sm font-semibold text-ink"
                />
                <span className="mt-2 block h-1.5 w-full rounded-full bg-border" />
                <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-border" />
              </div>
            ) : null}

            {phase >= 7 ? (
              <motion.span
                initial={{ opacity: reduce ? 0 : 1 }}
                animate={{ opacity: phase >= 8 ? 0 : 1 }}
                className="absolute -top-3 -bottom-3 left-1/2 w-px bg-accent"
              />
            ) : null}

            {phase >= 6 ? (
              <motion.div
                initial={reduce ? false : { x: 20, y: 18, opacity: 0 }}
                animate={{ x: dragging ? 20 : 0, y: dragging ? 18 : 0, opacity: 1 }}
                transition={move}
                className="absolute top-42 left-3 w-30"
              >
                <span className="block rounded-full bg-ink py-1.5 text-center text-xs font-medium text-paper">
                  {t.button}
                </span>
                <Selection />
              </motion.div>
            ) : null}

            <motion.div
              initial={false}
              animate={{ opacity: phase === 3 || phase === 4 ? 1 : 0, y: phase >= 3 ? 0 : -6 }}
              className="absolute top-26 left-3 flex gap-1.5 rounded-lg border border-border bg-surface p-1.5"
            >
              {SWATCHES.map((swatch, index) => (
                <span
                  key={swatch}
                  className={cn(
                    "size-4 rounded-full",
                    swatch,
                    filled && index === 2 && "ring-2 ring-ink",
                  )}
                />
              ))}
            </motion.div>

            {reduce ? null : (
              <Cursor
                label={t.designer}
                initial={{ left: STEPS[0].left, top: STEPS[0].top }}
                animate={{ left, top, scale: phase === 4 || dragging ? 0.85 : 1 }}
                transition={move}
              />
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
