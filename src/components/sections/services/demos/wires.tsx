"use client";

import { motion } from "motion/react";

import { EASE_OUT } from "@/components/sections/services/motion";

const PATHS = ["M180 0 C180 30 56 18 56 48", "M180 0 L180 48", "M180 0 C180 30 304 18 304 48"];

const HIDDEN = "inset(0% 0% 100% 0%)";
const SHOWN = "inset(0% 0% 0% 0%)";

export function Wires({ connected, reduce }: { connected: readonly boolean[]; reduce: boolean }) {
  return (
    <div className="relative h-12 w-full">
      {PATHS.map((path, index) => (
        <motion.svg
          key={path}
          viewBox="0 0 360 48"
          preserveAspectRatio="none"
          fill="none"
          initial={reduce ? false : { clipPath: HIDDEN, opacity: 0 }}
          animate={
            connected[index] ? { clipPath: SHOWN, opacity: 1 } : { clipPath: HIDDEN, opacity: 0 }
          }
          transition={{ duration: reduce ? 0 : 0.6, ease: EASE_OUT }}
          className="absolute inset-0 size-full text-paper"
        >
          <path d={path} stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </motion.svg>
      ))}
    </div>
  );
}
