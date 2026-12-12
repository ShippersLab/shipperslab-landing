"use client";

import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import { eventopsImages } from "@/lib/projects/eventops";
import { estacionarImages } from "@/lib/projects/estacionar";
import { tuturneroImages } from "@/lib/projects/tuturnero";
import { ProjectCard } from "@/components/sections/projects/project-card";

const images = {
  eventops: eventopsImages.hero,
  tuturnero: tuturneroImages.hero,
  estacionar: estacionarImages.cover,
} as const;

type ProjectId = keyof typeof images;

export function Projects() {
  const { messages } = useI18n();
  const copy = messages.home.projects;

  return (
    <section id="proyectos" className="mx-auto w-full max-w-narrow px-4 py-24 sm:px-6 sm:py-32">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] tracking-display text-balance">
            <DiaTextReveal
              as="span"
              text={copy.title}
              colors={["var(--accent)"]}
              textColor="var(--ink)"
              duration={0.9}
              inViewMargin="0px 0px -10% 0px"
              className="inline"
            />
          </h2>
          <WordReveal text={copy.description} className="mt-4 text-base text-muted" />
        </div>
        <LocalizedLink
          href="/casos"
          className="group inline-flex shrink-0 items-center gap-1.5 text-base text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {copy.allCta}
          <ArrowUpRightIcon size={16} />
        </LocalizedLink>
      </div>
      <ul className="mt-16 grid grid-cols-1 gap-x-5 gap-y-16 sm:mt-20 lg:grid-cols-3">
        {copy.items.map((item, index) => (
          <ProjectCard
            key={item.id}
            index={index}
            id={item.id}
            title={item.title}
            headline={item.headline}
            description={item.description}
            image={images[item.id as ProjectId]}
            alt={messages.casos[item.id as ProjectId].heroAlt}
          />
        ))}
      </ul>
    </section>
  );
}
