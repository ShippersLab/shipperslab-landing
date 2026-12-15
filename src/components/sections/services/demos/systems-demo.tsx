"use client";

import { motion } from "motion/react";

import { CountUp } from "@/components/sections/services/demos/kit/count-up";
import {
  Card,
  DemoStage,
  Pop,
  type DemoProps,
} from "@/components/sections/services/demos/kit/stage";
import { useHeight } from "@/components/sections/services/demos/kit/use-height";
import { NoteStack } from "@/components/sections/services/demos/note-stack";
import { EASE_OUT, SPRING } from "@/components/sections/services/motion";
import { useDemoLoop } from "@/components/sections/services/use-demo-loop";
import { StockIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const DURATIONS = [350, 1300, 1200, 1300, 1300, 2500, 700] as const;
const BARS = [38, 52, 44, 66, 58, 74];
const LAST_BAR = { before: 30, after: 96 };
const CASH = { before: 184200, after: 190600 };
const GAP = 12;

export function SystemsDemo({ playing }: DemoProps) {
  const t = useI18n().messages.home.services.demos.systems;
  const { step, cycle, leaving, reduce } = useDemoLoop(DURATIONS, playing);
  const [stackRef, stackHeight] = useHeight();
  const [stockRef, stockHeight] = useHeight();
  const sold = step >= 3;
  const stocked = step >= 4;
  const offset =
    step < 2 ? (stockHeight - stackHeight) / 2 : step === 2 ? -(stackHeight + GAP) / 2 : 0;

  return (
    <DemoStage key={cycle} leaving={leaving}>
      <motion.div
        animate={{ y: offset }}
        transition={reduce ? { duration: 0 } : SPRING}
        className="flex flex-col gap-3"
      >
        <div ref={stackRef}>
          <NoteStack count={Math.min(Math.max(step - 2, 0), 3)} />
        </div>

        <Pop show={step >= 1} reduce={reduce} y={20}>
          <Card className="p-5">
            <p className="text-sm text-muted">{t.cash}</p>
            <CountUp
              from={CASH.before}
              to={CASH.after}
              prefix="$ "
              active={sold}
              reduce={reduce}
              className="mt-1 block text-4xl font-medium tracking-tight text-ink"
            />
            <div className="mt-5 flex h-20 items-end gap-2">
              {BARS.map((height, index) => (
                <motion.span
                  key={height}
                  initial={reduce ? false : { height: 0 }}
                  animate={{ height: step >= 1 ? `${height}%` : "0%" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1 + index * 0.05,
                    ease: EASE_OUT,
                  }}
                  className="flex-1 rounded-md bg-border"
                />
              ))}
              <motion.span
                initial={reduce ? false : { height: 0 }}
                animate={{
                  height: `${sold ? LAST_BAR.after : LAST_BAR.before}%`,
                }}
                transition={{ duration: 0.8, ease: EASE_OUT }}
                className="flex-1 rounded-md bg-accent"
              />
            </div>
          </Card>
        </Pop>

        <div ref={stockRef}>
          <Pop show={step >= 2} reduce={reduce} y={20}>
            <Card className="flex items-center gap-3 px-5 py-4">
              <StockIcon size={20} className="shrink-0 text-muted" />
              <div className="flex-1">
                <div className="flex justify-between text-sm">
                  <span className="text-ink">{t.stock}</span>
                  <CountUp
                    from={24}
                    to={22}
                    active={stocked}
                    reduce={reduce}
                    className="font-medium text-ink"
                  />
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                  <span
                    className={cn(
                      "block h-full rounded-full bg-ink transition-[width] duration-1000 ease-out",
                      stocked ? "w-7/12" : "w-9/12",
                    )}
                  />
                </div>
              </div>
            </Card>
          </Pop>
        </div>
      </motion.div>
    </DemoStage>
  );
}
