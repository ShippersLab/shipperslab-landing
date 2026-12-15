"use client";

import { AnimatePresence, motion } from "motion/react";

import { DemoStage, Pop, type DemoProps } from "@/components/sections/services/demos/kit/stage";
import { CodeScene } from "@/components/sections/services/demos/products/code-scene";
import { DesignScene } from "@/components/sections/services/demos/products/design-scene";
import { GrowthScene } from "@/components/sections/services/demos/products/growth-scene";
import { IdeaScene } from "@/components/sections/services/demos/products/idea-scene";
import { EASE_OUT } from "@/components/sections/services/motion";
import { useDemoLoop } from "@/components/sections/services/use-demo-loop";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const DURATIONS = [350, 3400, 4700, 4200, 4600, 700] as const;
const SCENES = [IdeaScene, DesignScene, CodeScene, GrowthScene];

export function ProductsDemo({ playing }: DemoProps) {
  const t = useI18n().messages.home.services.demos.products;
  const { step, cycle, leaving, reduce } = useDemoLoop(DURATIONS, playing);
  const scene = Math.min(Math.max(step - 1, 0), SCENES.length - 1);
  const Scene = SCENES[scene];

  return (
    <DemoStage key={cycle} leaving={leaving} className="gap-4">
      <Pop show={step >= 1} reduce={reduce} y={-16}>
        <ol className="grid grid-cols-4 gap-2 rounded-2xl bg-surface px-4 py-3">
          {t.stages.map((stage, index) => (
            <motion.li
              key={stage}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={step >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ delay: reduce ? 0 : 0.12 + index * 0.09, duration: 0.4 }}
            >
              <span className="block h-1 overflow-hidden rounded-full bg-border">
                <motion.span
                  initial={false}
                  animate={{ scaleX: step > 0 && index <= scene ? 1 : 0 }}
                  transition={{
                    duration: reduce || index !== scene ? 0.4 : DURATIONS[scene + 1] / 1000,
                    ease: "linear",
                  }}
                  className="block h-full origin-left bg-accent"
                />
              </span>
              <span
                className={cn(
                  "mt-2 block text-sm font-medium transition-colors duration-500",
                  index === scene ? "text-ink" : "text-muted",
                )}
              >
                {stage}
              </span>
            </motion.li>
          ))}
        </ol>
      </Pop>
      <div className="h-80">
        <AnimatePresence mode="wait">
          <motion.div
            key={step > 0 ? scene : "waiting"}
            initial={reduce ? false : { opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="h-full"
          >
            {step > 0 ? <Scene reduce={reduce} /> : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </DemoStage>
  );
}
