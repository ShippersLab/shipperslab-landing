"use client";

import { motion } from "motion/react";

import { Card, Pop } from "@/components/sections/services/demos/kit/stage";
import { SmoothText } from "@/components/sections/services/demos/kit/smooth-text";
import { EASE_OUT } from "@/components/sections/services/motion";
import { BellIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";

const RINGS = [0.35, 0.85, 1.6];

export function IdeaScene({ reduce }: { reduce: boolean }) {
  const t = useI18n().messages.home.services.demos.products;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <Pop reduce={reduce} delay={0.1} className="relative">
        {reduce
          ? null
          : RINGS.map((delay) => (
              <motion.span
                key={delay}
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: [1, 1.9], opacity: [0.7, 0] }}
                transition={{ duration: 1.5, delay, ease: EASE_OUT }}
                className="absolute inset-0 rounded-full border-2 border-paper"
              />
            ))}
        <span className="relative flex size-20 items-center justify-center rounded-full bg-surface text-ink">
          <BellIcon size={34} />
        </span>
        <Pop
          reduce={reduce}
          delay={0.45}
          y={0}
          className="absolute top-0 right-0 size-5 rounded-full border-4 border-surface bg-accent"
        />
      </Pop>
      <Pop reduce={reduce} delay={0.4} className="w-full">
        <Card className="p-5">
          <p className="text-sm text-muted">{t.ideaTitle}</p>
          <SmoothText
            text={t.idea}
            reduce={reduce}
            delay={0.75}
            speed={0.026}
            className="mt-2 block text-lg leading-snug font-medium text-ink"
          />
        </Card>
      </Pop>
    </div>
  );
}
