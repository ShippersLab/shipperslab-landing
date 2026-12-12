"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { SPRING } from "@/components/sections/services/demos/motion-presets";
import { cn } from "@/lib/utils";

type SegmentedProps = {
  id: string;
  options: readonly { key: string; label: ReactNode }[];
  active: number;
  onSelect: (index: number) => void;
};

export function Segmented({ id, options, active, onSelect }: SegmentedProps) {
  return (
    <div role="tablist" className="flex gap-1 rounded-md bg-ink/4 p-1">
      {options.map((option, index) => (
        <button
          key={option.key}
          type="button"
          role="tab"
          aria-selected={active === index}
          onClick={() => onSelect(index)}
          className={cn(
            "relative flex h-9 flex-1 items-center justify-center gap-1.5 rounded-sm px-3 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            active === index ? "text-ink" : "text-muted hover:text-ink",
          )}
        >
          {active === index ? (
            <motion.span
              layoutId={`${id}-segment`}
              transition={SPRING}
              className="absolute inset-0 rounded-sm border border-border bg-paper"
            />
          ) : null}
          <span className="relative flex items-center gap-1.5">{option.label}</span>
        </button>
      ))}
    </div>
  );
}
