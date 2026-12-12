"use client";

import { animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { CartBadge, LandingMock } from "@/components/sections/services/demos/landing-mock";
import { EASE_OUT, type DemoProps } from "@/components/sections/services/demos/motion-presets";
import { useDemoLoop } from "@/components/sections/services/use-demo-loop";
import { useI18n } from "@/i18n/provider";

const STEP_DURATIONS = [1800, 1300, 900, 1500, 1900, 1700] as const;
const STEP_TARGETS = ["hero", "products", "products", "products", "visit", "footer"] as const;
const AUTO_ADDS = [
  { step: 2, product: 0 },
  { step: 3, product: 2 },
] as const;

export function BrowserDemo({ playing }: DemoProps) {
  const { messages } = useI18n();
  const page = messages.home.services.demo.presence;
  const [hovered, setHovered] = useState(false);
  const [manual, setManual] = useState<ReadonlySet<number>>(new Set());
  const { step, reduce } = useDemoLoop(STEP_DURATIONS, playing && !hovered);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<Record<string, HTMLElement | null>>({});
  const autoplay = !reduce;

  const added = new Set(manual);
  if (autoplay) {
    AUTO_ADDS.forEach(({ step: threshold, product }) => {
      if (step >= threshold) added.add(product);
    });
  }

  useEffect(() => {
    if (step === 0) setManual(new Set());
  }, [step]);

  useEffect(() => {
    const container = scrollRef.current;
    const target = sectionsRef.current[STEP_TARGETS[step]];
    if (!autoplay || hovered || !container || !target) return undefined;
    const max = container.scrollHeight - container.clientHeight;
    const controls = animate(container.scrollTop, Math.min(target.offsetTop, max), {
      duration: 1.2,
      ease: EASE_OUT,
      onUpdate: (value) => {
        container.scrollTop = value;
      },
    });
    return () => controls.stop();
  }, [step, autoplay, hovered]);

  const sectionRef = (key: string) => (element: HTMLElement | null) => {
    sectionsRef.current[key] = element;
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-border bg-ink/3 px-4 py-3">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-ink/12" />
          ))}
        </span>
        <span className="mx-auto rounded-sm border border-border bg-paper px-3 py-1 text-xs text-muted">
          {page.url}
        </span>
        <span className="w-8" />
      </div>
      <div className="flex items-center gap-3 border-b border-border px-5 py-3">
        <span className="size-5 rounded-sm bg-accent" />
        <span className="text-base font-semibold tracking-tight text-ink">{page.brand}</span>
        <span className="ml-auto flex items-center gap-3 text-xs text-muted">
          {page.nav.map((link) => (
            <span key={link} className="hidden sm:inline">
              {link}
            </span>
          ))}
          <CartBadge count={added.size} />
        </span>
      </div>
      <div
        ref={scrollRef}
        data-lenis-prevent
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none]"
      >
        <LandingMock
          added={added}
          onAdd={(index) => setManual((current) => new Set(current).add(index))}
          sectionRef={sectionRef}
        />
      </div>
    </div>
  );
}
