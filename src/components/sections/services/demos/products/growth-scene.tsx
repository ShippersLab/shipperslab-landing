"use client";

import { motion } from "motion/react";

import { CountUp } from "@/components/sections/services/demos/kit/count-up";
import { Card, Pop } from "@/components/sections/services/demos/kit/stage";
import { EASE_OUT } from "@/components/sections/services/motion";
import { useI18n } from "@/i18n/provider";

const LINE = "M0 92 C30 88 48 74 78 76 S130 56 164 60 S222 34 250 36 S286 14 300 8";

export function GrowthScene({ reduce }: { reduce: boolean }) {
  const t = useI18n().messages.home.services.demos.products;
  const stats = [
    { label: t.bookings, value: 96 },
    { label: t.customers, value: 41 },
  ];

  return (
    <div className="flex h-full flex-col gap-3">
      <Pop reduce={reduce} y={24} className="flex min-h-0 flex-1">
        <Card className="flex flex-col p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted">{t.visits}</p>
              <CountUp
                from={120}
                to={2480}
                delay={0.2}
                reduce={reduce}
                className="mt-1 block text-4xl font-medium tracking-tight text-ink"
              />
            </div>
            <Pop
              reduce={reduce}
              delay={0.9}
              className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-paper"
            >
              {t.growth}
            </Pop>
          </div>
          <motion.svg
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
            fill="none"
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE_OUT }}
            className="mt-4 min-h-0 w-full flex-1 text-accent"
          >
            <path d={`${LINE} L300 100 L0 100 Z`} className="fill-accent/12" />
            <path
              d={LINE}
              stroke="currentColor"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </motion.svg>
        </Card>
      </Pop>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, index) => (
          <Pop key={stat.label} reduce={reduce} delay={0.4 + index * 0.15}>
            <Card className="px-4 py-4 whitespace-nowrap">
              <p className="text-sm text-muted">{stat.label}</p>
              <CountUp
                from={0}
                to={stat.value}
                delay={0.5 + index * 0.15}
                reduce={reduce}
                className="mt-1 block text-2xl font-medium text-ink"
              />
            </Card>
          </Pop>
        ))}
      </div>
    </div>
  );
}
