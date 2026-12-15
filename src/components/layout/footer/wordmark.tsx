"use client";

import { motion } from "motion/react";

import { REDUCED_MOTION_VISIBLE } from "@/lib/animation/motion";
import { cn } from "@/lib/utils";

export function Wordmark() {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 1000 100"
      preserveAspectRatio="xMidYMin meet"
      initial={{ opacity: 0, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "pointer-events-none mt-16 block h-auto w-full select-none overflow-hidden fill-ink/10 sm:mt-24",
        REDUCED_MOTION_VISIBLE,
      )}
    >
      <text
        x="0"
        y="152"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        className="font-display text-[200px] tracking-display"
      >
        ShippersLab
      </text>
    </motion.svg>
  );
}
