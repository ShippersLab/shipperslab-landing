"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { LiveDot } from "@/components/sections/services/demos/demo-header";
import {
  EASE_OUT,
  RISE,
  STAGGER_IN,
  type DemoProps,
} from "@/components/sections/services/demos/motion-presets";
import { CodeStage } from "@/components/sections/services/demos/product-stages";
import { MeetStage } from "@/components/sections/services/demos/meet-stage";
import { FigmaStage } from "@/components/sections/services/demos/figma-stage";
import { useDemoLoop } from "@/components/sections/services/use-demo-loop";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const STAGE_DURATIONS = [4400, 7000, 3400, 4600] as const;
const VISITS = 12480;
const CHART_LINE =
  "M0 92 C 24 90, 36 84, 60 86 S 96 72, 120 74 S 156 58, 180 60 S 216 40, 240 38 S 276 14, 300 8";
const CHART_AREA = `${CHART_LINE} L 300 100 L 0 100 Z`;

function LaunchStage() {
  const { messages, locale } = useI18n();
  const { url, live, visits, range } = messages.home.services.demo.products;
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? VISITS : 0);

  useEffect(() => {
    if (reduce) return undefined;
    const controls = animate(0, VISITS, {
      duration: 2,
      ease: EASE_OUT,
      delay: 0.3,
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [reduce]);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-md border border-border">
      <div className="flex items-center gap-2 border-b border-border bg-ink/3 px-3.5 py-2.5">
        <span className="text-xs text-muted">{url}</span>
        <span className="ml-auto flex items-center gap-2 text-xs font-medium text-ink">
          <LiveDot />
          {live}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-end justify-between">
          <span className="flex flex-col gap-0.5">
            <span className="text-xs text-muted">{visits}</span>
            <span className="text-2xl font-semibold tracking-tight text-ink tabular-nums">
              {value.toLocaleString(locale === "es" ? "es-AR" : "en-US")}
            </span>
          </span>
          <span className="text-xs text-muted">{range}</span>
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 300 100"
          preserveAspectRatio="none"
          className="w-full flex-1 overflow-visible"
        >
          {[25, 50, 75].map((y) => (
            <line
              key={y}
              x1="0"
              x2="300"
              y1={y}
              y2={y}
              className="stroke-border"
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <motion.path
            d={CHART_AREA}
            className="fill-accent/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 1.2 }}
          />
          <motion.path
            d={CHART_LINE}
            fill="none"
            className="stroke-accent"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: EASE_OUT, delay: 0.3 }}
          />
        </svg>
      </div>
    </div>
  );
}

const STAGES = [MeetStage, FigmaStage, CodeStage, LaunchStage] as const;

export function ProductsDemo({ playing }: DemoProps) {
  const { messages } = useI18n();
  const { steps } = messages.home.services.demo.products;
  const { step, setStep, reduce } = useDemoLoop(STAGE_DURATIONS, playing);
  const Stage = STAGES[step];

  return (
    <div className="flex flex-col gap-5">
      <motion.div
        variants={STAGGER_IN}
        initial="hidden"
        animate="shown"
        custom={0}
        className="grid grid-cols-4 gap-2"
      >
        {steps.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={step === index}
            onClick={() => setStep(index)}
            className="flex flex-col gap-2.5 py-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span className="h-0.5 overflow-hidden rounded-full bg-ink/10">
              {index < step ? <span className="block h-full w-full bg-ink" /> : null}
              {index === step ? (
                <motion.span
                  key={`${step}-${playing}`}
                  className="block h-full bg-ink"
                  initial={{ width: reduce || !playing ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: STAGE_DURATIONS[index] / 1000,
                    ease: "linear",
                  }}
                />
              ) : null}
            </span>
            <span
              className={cn(
                "text-sm transition-colors duration-300",
                index <= step ? "text-ink" : "text-muted",
              )}
            >
              {label}
            </span>
          </button>
        ))}
      </motion.div>
      <motion.div
        variants={STAGGER_IN}
        initial="hidden"
        animate="shown"
        custom={1}
        className="h-64"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            {...RISE}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="h-full"
          >
            <Stage />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
