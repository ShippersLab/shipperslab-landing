"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { DemoHeader } from "@/components/sections/services/demos/demo-header";
import {
  EASE_OUT,
  RISE,
  SPRING,
  STAGGER_IN,
  type DemoProps,
} from "@/components/sections/services/demos/motion-presets";
import { Segmented } from "@/components/sections/services/demos/segmented";
import { useDemoLoop } from "@/components/sections/services/use-demo-loop";
import { DashboardIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const TAB_DURATIONS = [4200, 3600, 3600] as const;
const STOCK_LEVELS = [78, 56, 14] as const;
const SALES_TOTAL = 184500;
const SALES_BARS = [38, 52, 44, 66, 58, 80, 92] as const;

function StatusPill({ delay, pending, done }: { delay: number; pending: string; done: string }) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(Boolean(reduce));

  useEffect(() => {
    if (reduce) return undefined;
    const timer = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(timer);
  }, [delay, reduce]);

  return (
    <motion.span
      layout
      transition={SPRING}
      className={cn(
        "rounded-sm border px-2 py-0.5 text-xs tabular-nums transition-colors duration-300",
        ready ? "border-ink bg-ink text-paper" : "border-border text-muted",
      )}
    >
      {ready ? done : pending}
    </motion.span>
  );
}

function OrdersView() {
  const { messages } = useI18n();
  const { orders, pending, done } = messages.home.services.demo.systems;

  return (
    <ul className="flex flex-col divide-y divide-border">
      {orders.map((order, index) => (
        <motion.li
          key={order}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: index * 0.12 }}
          className="flex items-center justify-between gap-3 py-3 text-sm text-ink"
        >
          <span className="flex items-center gap-2.5">
            <span className="text-xs tabular-nums text-muted">#{1042 + index}</span>
            {order}
          </span>
          <StatusPill delay={900 + index * 700} pending={pending} done={done} />
        </motion.li>
      ))}
    </ul>
  );
}

function StockView() {
  const { messages } = useI18n();
  const { stock, restock } = messages.home.services.demo.systems;

  return (
    <ul className="flex flex-col gap-4 pt-1">
      {stock.map((item, index) => {
        const level = STOCK_LEVELS[index];
        const low = level < 20;
        return (
          <li key={item} className="flex flex-col gap-2 text-sm text-ink">
            <span className="flex items-center justify-between">
              {item}
              {low ? (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...SPRING, delay: 1 }}
                  className="rounded-sm bg-accent/10 px-2 py-0.5 text-xs tabular-nums text-ink"
                >
                  {restock}
                </motion.span>
              ) : (
                <span className="text-xs tabular-nums text-muted">{level}%</span>
              )}
            </span>
            <span className="h-1.5 overflow-hidden rounded-full bg-ink/8">
              <motion.span
                className={cn("block h-full rounded-full", low ? "bg-accent" : "bg-ink")}
                initial={{ width: 0 }}
                animate={{ width: `${level}%` }}
                transition={{
                  duration: 0.9,
                  ease: EASE_OUT,
                  delay: index * 0.12,
                }}
              />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function CashView() {
  const { messages, locale } = useI18n();
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? SALES_TOTAL : 0);

  useEffect(() => {
    if (reduce) return undefined;
    const controls = animate(0, SALES_TOTAL, {
      duration: 1.4,
      ease: EASE_OUT,
      onUpdate: (latest) => setValue(Math.round(latest / 100) * 100),
    });
    return () => controls.stop();
  }, [reduce]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-sm text-muted">{messages.home.services.demo.systems.cash}</span>
        <span className="text-3xl font-semibold tracking-tight text-ink tabular-nums">
          ${value.toLocaleString(locale === "es" ? "es-AR" : "en-US")}
        </span>
      </div>
      <div className="flex h-20 items-end gap-1.5">
        {SALES_BARS.map((height, index) => (
          <motion.span
            key={index}
            className={cn(
              "flex-1 rounded-t-sm",
              index === SALES_BARS.length - 1 ? "bg-accent" : "bg-ink/12",
            )}
            initial={{ height: "0%" }}
            animate={{ height: `${height}%` }}
            transition={{ ...SPRING, delay: 0.2 + index * 0.05 }}
          />
        ))}
      </div>
    </div>
  );
}

const VIEWS = [OrdersView, StockView, CashView] as const;

export function SystemsDemo({ playing }: DemoProps) {
  const { messages } = useI18n();
  const { tabs, title, subtitle } = messages.home.services.demo.systems;
  const [pinned, setPinned] = useState<number | null>(null);
  const { step } = useDemoLoop(TAB_DURATIONS, playing && pinned === null);
  const active = pinned ?? step;
  const View = VIEWS[active];

  return (
    <div className="flex flex-col gap-5">
      <motion.div variants={STAGGER_IN} initial="hidden" animate="shown" custom={0}>
        <DemoHeader
          icon={<DashboardIcon size={18} />}
          title={title}
          status={subtitle}
          live={false}
        />
      </motion.div>
      <motion.div variants={STAGGER_IN} initial="hidden" animate="shown" custom={1}>
        <Segmented
          id="systems"
          active={active}
          onSelect={setPinned}
          options={tabs.map((tab) => ({ key: tab, label: tab }))}
        />
      </motion.div>
      <motion.div
        variants={STAGGER_IN}
        initial="hidden"
        animate="shown"
        custom={2}
        className="h-44"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} {...RISE} transition={{ duration: 0.35, ease: EASE_OUT }}>
            <View />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
