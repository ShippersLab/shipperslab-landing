"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { Container } from "@/components/ui/section/container";
import { cn } from "@/lib/utils";

const LEAD_DELAY = 0.25;

const ArticleHeroDither = dynamic(
  () =>
    import("@/components/sections/blog/article-hero-dither").then(
      (module) => module.ArticleHeroDither,
    ),
  { ssr: false },
);

type ArticleHeroProps = {
  eyebrowSlot?: ReactNode;
  title: string;
  lead: string;
  children?: ReactNode;
};

export function ArticleHero({ eyebrowSlot, title, lead, children }: ArticleHeroProps) {
  return (
    <header className="relative isolate overflow-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 mask-b-from-60% mask-b-to-100%"
      >
        <ArticleHeroDither />
      </div>

      <Container className="w-full py-20 sm:py-28">
        <div className="max-w-3xl">
          {eyebrowSlot}
          <h1
            className={cn(
              eyebrowSlot && "mt-6",
              "font-heading text-4xl leading-[1.12] text-balance tracking-heading text-ink sm:text-5xl",
            )}
          >
            <DiaTextReveal
              text={title}
              colors={["var(--accent)"]}
              textColor="var(--ink)"
              delay={0}
              className="pb-[0.08em]"
            />
          </h1>
          <WordReveal
            text={lead}
            delay={LEAD_DELAY}
            className="mt-6 max-w-2xl text-base text-muted sm:text-lg"
          />
          {children}
        </div>
      </Container>
    </header>
  );
}
