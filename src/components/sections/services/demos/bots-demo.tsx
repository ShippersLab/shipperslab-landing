"use client";

import { motion } from "motion/react";

import {
  Card,
  DemoStage,
  Pop,
  type DemoProps,
} from "@/components/sections/services/demos/kit/stage";
import { TaskMark, type TaskState } from "@/components/sections/services/demos/kit/task-mark";
import { SmoothText } from "@/components/sections/services/demos/kit/smooth-text";
import { useHeight } from "@/components/sections/services/demos/kit/use-height";
import { Wires } from "@/components/sections/services/demos/wires";
import { SPRING } from "@/components/sections/services/motion";
import { useDemoLoop } from "@/components/sections/services/use-demo-loop";
import { InvoiceIcon, OrdersIcon, RobotIcon, TeamIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const DURATIONS = [
  300, 800, 900, 1000, 1900, 800, 600, 800, 600, 800, 600, 800, 2400, 700,
] as const;
const MOVE_STEP = 5;
const FIRST_WIRE_STEP = 6;
const ICONS = [OrdersIcon, InvoiceIcon, TeamIcon];

function actionState(step: number, index: number): TaskState {
  const running = FIRST_WIRE_STEP + 1 + index * 2;
  if (step > running) return "done";
  return step === running ? "running" : "pending";
}

export function BotsDemo({ playing }: DemoProps) {
  const t = useI18n().messages.home.services.demos.bots;
  const { step, cycle, leaving, reduce } = useDemoLoop(DURATIONS, playing);
  const [lowerRef, lowerHeight] = useHeight();
  const connected = t.actions.map((_, index) => step >= FIRST_WIRE_STEP + index * 2);

  return (
    <DemoStage key={cycle} leaving={leaving}>
      <motion.div
        animate={{ y: step >= MOVE_STEP ? 0 : lowerHeight / 2 }}
        transition={reduce ? { duration: 0 } : SPRING}
      >
        <Pop show={step >= 1} reduce={reduce} y={20}>
          <Card className="p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-accent text-paper">
                <RobotIcon size={20} />
              </span>
              <span className="leading-tight">
                <span className="block text-base font-medium text-ink">{t.agent}</span>
                <span className="block text-sm text-muted">{t.online}</span>
              </span>
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              <Pop
                show={step >= 2}
                reduce={reduce}
                className="max-w-5/6 self-end rounded-2xl rounded-br-sm bg-ink px-4 py-2.5 text-sm text-paper"
              >
                {t.ask}
              </Pop>
              <Pop
                show={step >= 3}
                reduce={reduce}
                className="relative max-w-5/6 self-start rounded-2xl rounded-bl-sm border border-border px-4 py-2.5 text-sm text-ink"
              >
                <span
                  className={cn(
                    "absolute top-1/2 left-4 flex -translate-y-1/2 gap-1",
                    step !== 3 && "hidden",
                  )}
                >
                  <span className="size-2 animate-bounce rounded-full bg-muted" />
                  <span className="size-2 animate-bounce rounded-full bg-muted [animation-delay:150ms]" />
                  <span className="size-2 animate-bounce rounded-full bg-muted [animation-delay:300ms]" />
                </span>
                <SmoothText text={t.reply} active={step >= 4} reduce={reduce} />
              </Pop>
            </div>
          </Card>
        </Pop>
      </motion.div>

      <div ref={lowerRef}>
        <Wires connected={connected} reduce={reduce} />

        <div className="grid grid-cols-3 gap-2.5">
          {t.actions.map((label, index) => {
            const Icon = ICONS[index];
            return (
              <Pop
                key={label}
                show={connected[index]}
                delay={0.3}
                reduce={reduce}
                className="flex flex-col items-center gap-2.5 rounded-2xl bg-surface px-2 py-4 text-center"
              >
                <Icon size={22} className="text-ink" />
                <span className="text-sm leading-tight font-medium text-ink">{label}</span>
                <TaskMark state={actionState(step, index)} />
              </Pop>
            );
          })}
        </div>
      </div>
    </DemoStage>
  );
}
