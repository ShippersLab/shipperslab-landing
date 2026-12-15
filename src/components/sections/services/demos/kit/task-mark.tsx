"use client";

import { motion } from "motion/react";

import { SPRING } from "@/components/sections/services/motion";
import { CheckIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export type TaskState = "pending" | "running" | "done";

export function TaskMark({ state }: { state: TaskState }) {
  return (
    <span className="relative flex size-6 shrink-0 items-center justify-center">
      <span
        className={cn(
          "absolute inset-0 rounded-full border-2 border-border",
          state === "running" && "animate-spin border-t-accent",
          state === "done" && "opacity-0",
        )}
      />
      {state === "done" ? (
        <motion.span
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={SPRING}
          className="flex size-6 items-center justify-center rounded-full bg-accent text-paper"
        >
          <CheckIcon size={14} strokeWidth={2.5} />
        </motion.span>
      ) : null}
    </span>
  );
}
