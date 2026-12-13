"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

import { EASE_OUT } from "@/components/sections/services/demos/motion-presets";

type DemoHeaderProps = {
  icon: ReactNode;
  title: string;
  status: string;
  avatar?: "round" | "square";
  live?: boolean;
};

export function LiveDot() {
  return (
    <span className="relative flex size-1.5">
      <motion.span
        className="absolute inset-0 rounded-full bg-accent"
        animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
      />
      <span className="relative size-1.5 rounded-full bg-accent" />
    </span>
  );
}

export function DemoHeader({
  icon,
  title,
  status,
  avatar = "square",
  live = true,
}: DemoHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={
          avatar === "round"
            ? "flex size-10 items-center justify-center rounded-full bg-ink text-paper"
            : "flex size-10 items-center justify-center rounded-md bg-ink text-paper"
        }
      >
        {icon}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-ink">{title}</span>
        <span className="flex items-center gap-2 text-xs text-muted">
          {live ? <LiveDot /> : null}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              {status}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </div>
  );
}
