"use client";

import { ServiceCard } from "@/components/sections/services/service-card";
import type { ServiceId } from "@/components/sections/services/service-visual";
import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { useI18n } from "@/i18n/provider";

export function Services() {
  const { messages } = useI18n();
  const { title, description, items } = messages.home.services;

  return (
    <section
      id="servicios"
      className="mx-auto flex w-full max-w-content flex-col items-center px-4 pt-48 pb-32 text-center text-ink sm:px-6 sm:pt-64 sm:pb-48"
    >
      <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] tracking-display text-balance">
        <DiaTextReveal
          as="span"
          text={title}
          colors={["var(--accent)"]}
          textColor="var(--ink)"
          duration={0.9}
          inViewMargin="0px 0px -10% 0px"
          className="inline"
        />
      </h2>
      <WordReveal text={description} className="mt-6 max-w-xl text-base text-muted sm:text-lg" />
      <ul className="mt-24 flex w-full flex-col gap-32 text-left sm:mt-32 sm:gap-40">
        {items.map((item, index) => (
          <ServiceCard
            key={item.id}
            id={item.id as ServiceId}
            index={index}
            label={item.label}
            title={item.title}
            description={item.description}
            benefits={item.benefits}
          />
        ))}
      </ul>
    </section>
  );
}
