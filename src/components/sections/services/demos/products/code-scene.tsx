"use client";

import { motion } from "motion/react";

import { SmoothText } from "@/components/sections/services/demos/kit/smooth-text";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const TIMING = [0.3, 0.9, 1.35, 1.9, 2.6];

export function CodeScene({ reduce }: { reduce: boolean }) {
  const t = useI18n().messages.home.services.demos.products;

  return (
    <div className="flex h-full flex-col rounded-2xl bg-ink p-5 font-mono text-sm text-paper">
      <div className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-accent" />
        <span className="size-2.5 rounded-full bg-paper/30" />
        <span className="size-2.5 rounded-full bg-paper/30" />
      </div>
      <div className="mt-5 flex flex-col gap-3.5">
        {t.terminal.map((line, index) => {
          const command = line.startsWith("$");
          return command ? (
            <SmoothText
              key={line}
              text={line}
              reduce={reduce}
              delay={TIMING[index]}
              speed={0.022}
              className="block"
            />
          ) : (
            <motion.p
              key={line}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : TIMING[index], duration: 0.35 }}
              className={cn(
                "flex gap-2",
                index === t.terminal.length - 1 ? "text-paper" : "text-paper/65",
              )}
            >
              <span className="text-accent">✓</span>
              {line}
            </motion.p>
          );
        })}
        <span className="h-4 w-2 animate-pulse bg-paper" />
      </div>
    </div>
  );
}
