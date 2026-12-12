"use client";

import { HeroBackground } from "@/components/sections/hero/hero-background";
import { HeroEmployers } from "@/components/sections/hero/hero-employers";
import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { useI18n } from "@/i18n/provider";

export function Hero() {
  const { messages } = useI18n();
  const copy = messages.home.hero;

  return (
    <section
      id="top"
      className="relative -mx-4 -mt-4 h-dvh min-h-160 overflow-hidden bg-surface text-ink"
    >
      <HeroBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-paper from-5% via-paper/70 via-25% to-transparent to-45%"
      />

      <div className="absolute inset-x-6 bottom-8 sm:inset-x-10 sm:bottom-12 lg:inset-x-14 lg:bottom-14">
        <HeroEmployers />
        <h1 className="mt-10 max-w-[35em] font-display text-[28px] leading-[1.14] tracking-display text-pretty lg:text-[clamp(28px,2.3vw,36px)]">
          <DiaTextReveal
            as="span"
            text={copy.lead}
            colors={["var(--accent)"]}
            textColor="var(--ink)"
            duration={0.85}
            delay={0.9}
            inViewMargin="0px"
            className="inline"
          />{" "}
          <DiaTextReveal
            as="span"
            text={copy.description}
            colors={["var(--accent)"]}
            textColor="var(--muted)"
            duration={0.9}
            delay={1.05}
            inViewMargin="0px"
            className="inline"
          />
        </h1>
      </div>
    </section>
  );
}
