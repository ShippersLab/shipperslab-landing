"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { EASE_OUT, SPRING } from "@/components/sections/services/motion";
import { cn } from "@/lib/utils";

export type DemoProps = {
  playing: boolean;
};

const PRESENT = { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" };
const GONE = { opacity: 0, y: -14, scale: 0.97, filter: "blur(8px)" };

export function DemoStage({
  leaving,
  children,
  className,
}: {
  leaving: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      animate={leaving ? GONE : PRESENT}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className={cn("flex w-full max-w-sm flex-col", className)}
    >
      {children}
    </motion.div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("w-full rounded-2xl bg-surface", className)}>{children}</div>;
}

export function Pop({
  show = true,
  reduce,
  delay = 0,
  y = 12,
  className,
  children,
}: {
  show?: boolean;
  reduce: boolean;
  delay?: number;
  y?: number;
  className?: string;
  children?: ReactNode;
}) {
  const hidden = { opacity: 0, y, scale: 0.95 };

  return (
    <motion.div
      initial={reduce ? false : hidden}
      animate={show ? { opacity: 1, y: 0, scale: 1 } : hidden}
      transition={reduce ? { duration: 0 } : { ...SPRING, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
