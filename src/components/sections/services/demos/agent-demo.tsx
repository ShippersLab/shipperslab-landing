"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { DemoHeader } from "@/components/sections/services/demos/demo-header";
import {
  EASE_OUT,
  STAGGER_IN,
  type DemoProps,
} from "@/components/sections/services/demos/motion-presets";
import { Segmented } from "@/components/sections/services/demos/segmented";
import { CheckIcon, MailIcon, RobotIcon, StockIcon, WhatsAppIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const SOURCE_ICONS = [WhatsAppIcon, MailIcon, StockIcon] as const;
const TRIGGER_MS = 1400;
const STEP_MS = 1100;
const RESULT_MS = 3000;

type StepState = "idle" | "active" | "done";

function StepMarker({ state }: { state: StepState }) {
  return (
    <span className="relative flex size-5 shrink-0 items-center justify-center">
      <span
        className={cn(
          "absolute inset-0 rounded-full border border-border transition-opacity duration-300",
          state === "idle" ? "opacity-100" : "opacity-0",
        )}
      />
      <motion.span
        className={cn(
          "absolute inset-0.5 rounded-full border-2 border-ink/10 border-t-ink transition-opacity duration-300",
          state === "active" ? "opacity-100" : "opacity-0",
        )}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
      />
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center rounded-full bg-ink text-paper transition-all duration-300 ease-out",
          state === "done" ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      >
        <CheckIcon size={11} />
      </span>
    </span>
  );
}

export function AgentDemo({ playing }: DemoProps) {
  const { messages } = useI18n();
  const demo = messages.home.services.demo.bots;
  const reduce = useReducedMotion();
  const [scenario, setScenario] = useState(0);
  const [phase, setPhase] = useState(0);
  const current = demo.scenarios[scenario];
  const total = current.steps.length;
  const shownPhase = reduce ? total + 1 : phase;
  const finished = shownPhase > total;
  const SourceIcon = SOURCE_ICONS[scenario];

  useEffect(() => {
    if (!playing || reduce) return undefined;
    const duration = phase === 0 ? TRIGGER_MS : phase > total ? RESULT_MS : STEP_MS;
    const timer = setTimeout(() => {
      if (phase <= total) {
        setPhase(phase + 1);
        return;
      }
      setScenario((value) => (value + 1) % demo.scenarios.length);
      setPhase(0);
    }, duration);
    return () => clearTimeout(timer);
  }, [playing, reduce, phase, total, demo.scenarios.length]);

  const select = (index: number) => {
    setScenario(index);
    setPhase(0);
  };

  return (
    <div className="flex flex-col gap-5">
      <motion.div variants={STAGGER_IN} initial="hidden" animate="shown" custom={0}>
        <DemoHeader
          avatar="round"
          icon={<RobotIcon size={20} />}
          title={demo.name}
          status={finished ? demo.done : `${demo.working}…`}
        />
      </motion.div>
      <motion.div variants={STAGGER_IN} initial="hidden" animate="shown" custom={1}>
        <Segmented
          id="agent"
          active={scenario}
          onSelect={select}
          options={demo.scenarios.map((item) => ({
            key: item.source,
            label: item.source,
          }))}
        />
      </motion.div>
      <motion.div
        variants={STAGGER_IN}
        initial="hidden"
        animate="shown"
        custom={2}
        className="h-60"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={scenario}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="flex h-full flex-col"
          >
            <div className="flex items-center gap-3 rounded-md border border-border px-3 py-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-ink/5 text-ink">
                <SourceIcon size={16} />
              </span>
              <span className="text-sm leading-snug text-ink">{current.trigger}</span>
            </div>
            <ul className="mt-4 flex flex-col gap-3 px-1">
              {current.steps.map((step, index) => {
                const state: StepState =
                  shownPhase > index + 1 ? "done" : shownPhase === index + 1 ? "active" : "idle";
                return (
                  <li key={step} className="flex items-center gap-3 text-sm">
                    <StepMarker state={state} />
                    <span
                      className={cn(
                        "transition-colors duration-300",
                        state === "idle" ? "text-muted/60" : "text-ink",
                      )}
                    >
                      {step}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div
              className={cn(
                "mt-auto flex items-center gap-2 rounded-md bg-accent/10 px-3.5 py-3 text-sm font-medium text-ink transition-all duration-500 ease-out",
                finished ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              <CheckIcon size={16} className="text-accent" />
              {current.result}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
