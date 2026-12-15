"use client";

import { motion, type TargetAndTransition, type Transition } from "motion/react";

import { CursorIcon } from "@/components/ui/icons";

export function Cursor({
  initial,
  animate,
  transition,
  label,
}: {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  transition: Transition;
  label?: string;
}) {
  return (
    <motion.span
      initial={initial}
      animate={animate}
      transition={transition}
      className="pointer-events-none absolute z-10 flex items-start"
    >
      <CursorIcon size={24} strokeWidth={2} className="fill-ink text-paper" />
      {label ? (
        <span className="mt-4 rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-paper">
          {label}
        </span>
      ) : null}
    </motion.span>
  );
}
