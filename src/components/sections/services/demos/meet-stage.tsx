"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

import { LiveDot } from "@/components/sections/services/demos/demo-header";
import { EASE_OUT } from "@/components/sections/services/demos/motion-presets";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const TYPE_START_MS = 600;
const TYPE_MS = 34;
const BAR_HEIGHTS = [
  [0.35, 1, 0.5],
  [0.8, 0.4, 1],
  [0.5, 0.9, 0.3],
] as const;

function useTyped(length: number) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? length : 0);

  useEffect(() => {
    if (reduce) return undefined;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      timer = setInterval(() => setCount((value) => Math.min(length, value + 1)), TYPE_MS);
    }, TYPE_START_MS);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [reduce, length]);

  return count;
}

function AudioBars({ active }: { active: boolean }) {
  return (
    <span className="flex h-3 items-end gap-0.5">
      {BAR_HEIGHTS.map((heights, index) => (
        <motion.span
          key={index}
          className="h-3 w-0.5 origin-bottom rounded-full bg-accent"
          animate={{ scaleY: active ? [...heights, heights[0]] : 0.25 }}
          transition={
            active ? { duration: 0.7, repeat: Infinity, delay: index * 0.1 } : { duration: 0.3 }
          }
        />
      ))}
    </span>
  );
}

function Tile({
  name,
  speaking,
  delay,
  children,
}: {
  name: string;
  speaking?: boolean;
  delay: number;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay }}
      className="flex flex-col gap-2"
    >
      <div
        className={cn(
          "flex h-28 items-center justify-center rounded-md border bg-ink/3 transition-colors duration-300",
          speaking ? "border-accent/60" : "border-border",
        )}
      >
        {children}
      </div>
      <span className="flex items-center gap-1.5 text-xs text-muted">
        {speaking !== undefined ? <AudioBars active={speaking} /> : null}
        {name}
      </span>
    </motion.div>
  );
}

export function MeetStage() {
  const { messages } = useI18n();
  const { idea, callTitle, client } = messages.home.services.demo.products;
  const typed = useTyped(idea.length);
  const speaking = typed > 0 && typed < idea.length;
  const seconds = 12 + Math.floor(typed / 12);

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between text-xs text-muted">
        <span className="flex items-center gap-2">
          <LiveDot />
          {callTitle}
        </span>
        <span className="tabular-nums">00:{String(seconds).padStart(2, "0")}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Tile name={client} speaking={speaking} delay={0}>
          <span className="relative flex size-12 items-center justify-center rounded-full bg-accent/15 text-base font-medium text-ink">
            <motion.span
              className="absolute inset-0 rounded-full border border-accent"
              animate={speaking ? { scale: [1, 1.25], opacity: [0.5, 0] } : { opacity: 0 }}
              transition={speaking ? { duration: 1.2, repeat: Infinity } : { duration: 0.3 }}
            />
            {client.charAt(0)}
          </span>
        </Tile>
        <Tile name="ShippersLab" delay={0.1}>
          <Image
            src="/logo/accent.svg"
            alt=""
            width={48}
            height={26}
            unoptimized
            className="h-6 w-auto"
          />
        </Tile>
      </div>
      <p className="text-sm leading-relaxed text-muted">
        <span className="text-ink">{idea.slice(0, typed)}</span>
        <motion.span
          className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-ink"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
      </p>
    </div>
  );
}
