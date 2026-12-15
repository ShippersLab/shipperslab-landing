"use client";

import { HeroBackground } from "@/components/sections/hero/hero-background";
import { HeroEmployers } from "@/components/sections/hero/hero-employers";
import { useI18n } from "@/i18n/provider";

export function Hero() {
  const { messages } = useI18n();
  const copy = messages.home.hero;

  return (
    <section
      id="top"
      className="relative -mx-4 -mt-4 flex min-h-dvh flex-col overflow-hidden bg-surface text-ink"
    >
      <HeroBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-paper from-5% via-paper/70 via-25% to-transparent to-45%"
      />

      <div className="relative px-6 pb-8 sm:px-10 sm:pb-12 lg:px-14 lg:pb-14">
        <HeroEmployers />
        <h1 className="mt-10 max-w-[35em] font-display text-[28px] leading-[1.14] tracking-display text-pretty lg:text-[clamp(28px,2.3vw,36px)]">
          <span className="animate-hero-title [animation-delay:350ms] [animation-duration:800ms]">
            {copy.lead}
          </span>{" "}
          <span className="animate-hero-title [--sweep-color:var(--muted)] [animation-delay:550ms] [animation-duration:900ms]">
            {copy.description}
          </span>
        </h1>
      </div>
    </section>
  );
}
