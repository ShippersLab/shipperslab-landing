"use client";

import { motion } from "motion/react";

import { Cursor } from "@/components/sections/services/demos/kit/cursor";
import {
  Card,
  DemoStage,
  Pop,
  type DemoProps,
} from "@/components/sections/services/demos/kit/stage";
import { SmoothText } from "@/components/sections/services/demos/kit/smooth-text";
import { useHeight } from "@/components/sections/services/demos/kit/use-height";
import { StoreView } from "@/components/sections/services/demos/store-view";
import { EASE_OUT, SPRING } from "@/components/sections/services/motion";
import { useDemoLoop } from "@/components/sections/services/use-demo-loop";
import { OrdersIcon, SearchIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";

const DURATIONS = [350, 1700, 900, 1100, 1000, 1100, 900, 2400, 700] as const;

const CURSOR_SPOTS = [
  { left: "80%", top: "88%" },
  { left: "80%", top: "88%" },
  { left: "80%", top: "88%" },
  { left: "42%", top: "16%" },
  { left: "42%", top: "16%" },
  { left: "36%", top: "87%" },
  { left: "36%", top: "87%" },
  { left: "36%", top: "87%" },
  { left: "36%", top: "87%" },
];
const CURSOR_SPRING = { type: "spring", stiffness: 80, damping: 19 } as const;
const GAP = 12;

export function PresenceDemo({ playing }: DemoProps) {
  const t = useI18n().messages.home.services.demos.presence;
  const { step, cycle, leaving, reduce } = useDemoLoop(DURATIONS, playing);
  const [toastRef, toastHeight] = useHeight();
  const onStore = step >= 4;

  return (
    <DemoStage key={cycle} leaving={leaving}>
      <motion.div
        animate={{ y: step >= 7 ? 0 : (toastHeight + GAP) / 2 }}
        transition={reduce ? { duration: 0 } : SPRING}
      >
        <Pop show={step >= 1} reduce={reduce} y={20}>
          <Card className="overflow-hidden">
            <div className="m-3 flex items-center gap-2.5 rounded-full border border-border px-4 py-2 sm:m-4 text-sm text-ink">
              <SearchIcon size={16} className="shrink-0 text-muted" />
              {onStore ? (
                <span>{t.url}</span>
              ) : (
                <SmoothText
                  text={t.search}
                  reduce={reduce}
                  active={step >= 1}
                  delay={0.4}
                  speed={0.04}
                />
              )}
            </div>
            <div className="relative h-64 sm:h-72">
              <motion.div
                initial={false}
                animate={{ opacity: step >= 2 && !onStore ? 1 : 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="absolute inset-0 flex flex-col gap-3 px-4"
              >
                <div className="rounded-xl border border-accent/40 bg-accent/8 p-4">
                  <p className="text-xs text-muted">{t.url}</p>
                  <p className="mt-1 text-base font-medium text-ink">{t.name}</p>
                  <p className="mt-1 text-sm text-muted">{t.snippet}</p>
                </div>
                {[0, 1].map((row) => (
                  <div key={row} className="flex flex-col gap-2 px-4 py-3">
                    <span className="h-2 w-1/4 rounded-full bg-border" />
                    <span className="h-3 w-2/3 rounded-full bg-border" />
                    <span className="h-2 w-full rounded-full bg-border" />
                  </div>
                ))}
              </motion.div>
              <StoreView show={onStore} added={step >= 6} reduce={reduce} />
              {reduce ? null : (
                <Cursor
                  initial={CURSOR_SPOTS[0]}
                  animate={{
                    ...CURSOR_SPOTS[step],
                    scale: step === 4 || step === 6 ? 0.82 : 1,
                    opacity: step >= 2 ? 1 : 0,
                  }}
                  transition={CURSOR_SPRING}
                />
              )}
            </div>
          </Card>
        </Pop>
      </motion.div>
      <div ref={toastRef} className="mt-3">
        <Pop show={step >= 7} reduce={reduce} y={20}>
          <Card className="flex items-center gap-3 px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-accent text-paper">
              <OrdersIcon size={18} />
            </span>
            <span className="flex-1 text-sm font-medium text-ink">{t.toast}</span>
            <span className="text-sm font-medium text-ink tabular-nums">{t.total}</span>
          </Card>
        </Pop>
      </div>
    </DemoStage>
  );
}
