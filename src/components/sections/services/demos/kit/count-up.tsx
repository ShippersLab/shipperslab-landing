"use client";

import { animate } from "motion/react";
import { useEffect, useRef } from "react";

import { EASE_OUT } from "@/components/sections/services/motion";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function CountUp({
  from,
  to,
  reduce,
  active = true,
  delay = 0,
  prefix = "",
  className,
}: {
  from: number;
  to: number;
  reduce: boolean;
  active?: boolean;
  delay?: number;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { locale } = useI18n();

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const write = (value: number) => {
      node.textContent = `${prefix}${Math.round(value).toLocaleString(
        locale === "es" ? "es-AR" : "en-US",
      )}`;
    };
    if (reduce || !active) {
      write(reduce ? to : from);
      return undefined;
    }
    write(from);
    const controls = animate(from, to, {
      duration: 1,
      delay,
      ease: EASE_OUT,
      onUpdate: write,
    });
    return () => controls.stop();
  }, [from, to, reduce, active, delay, prefix, locale]);

  return <span ref={ref} className={cn("tabular-nums", className)} />;
}
