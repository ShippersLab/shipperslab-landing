"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { SPRING } from "@/components/sections/services/demos/motion-presets";
import { CheckIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const CODE_LINES = [
  [
    ["text-accent", "export async function "],
    ["text-ink", "book"],
    ["text-muted", "(slot) {"],
  ],
  [
    ["text-muted", "  const "],
    ["text-ink", "booking"],
    ["text-muted", " = await db.create(slot)"],
  ],
  [
    ["text-muted", "  await "],
    ["text-ink", "payments"],
    ["text-muted", ".charge(booking)"],
  ],
  [
    ["text-muted", "  return "],
    ["text-ink", "notify"],
    ["text-muted", "(booking.user)"],
  ],
  [["text-muted", "}"]],
] as const;

function useCounter(limit: number, interval: number, startDelay = 0) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? limit : 0);

  useEffect(() => {
    if (reduce) return undefined;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        setCount((value) => Math.min(limit, value + 1));
      }, interval);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [reduce, limit, interval, startDelay]);

  return count;
}

export function CodeStage() {
  const { messages } = useI18n();
  const lines = useCounter(CODE_LINES.length + 1, 320, 200);

  return (
    <div className="flex h-full flex-col justify-between rounded-md border border-border bg-ink/3 p-4">
      <div className="flex flex-col gap-1.5 text-xs leading-relaxed">
        {CODE_LINES.map((line, index) => (
          <div
            key={index}
            className={cn(
              "flex gap-3 whitespace-pre transition-all duration-300 ease-out",
              index < lines ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0",
            )}
          >
            <span className="w-3 text-right text-muted/60 tabular-nums">{index + 1}</span>
            <span>
              {line.map(([color, text]) => (
                <span key={text} className={color}>
                  {text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
      <div
        className={cn(
          "flex items-center gap-2 border-t border-border pt-3 text-sm text-ink transition-all duration-500 ease-out",
          lines > CODE_LINES.length ? "opacity-100" : "opacity-0",
        )}
      >
        <motion.span
          initial={false}
          animate={{ scale: lines > CODE_LINES.length ? 1 : 0.5 }}
          transition={SPRING}
          className="flex size-5 items-center justify-center rounded-full bg-ink text-paper"
        >
          <CheckIcon size={11} />
        </motion.span>
        {messages.home.services.demo.products.build}
      </div>
    </div>
  );
}
