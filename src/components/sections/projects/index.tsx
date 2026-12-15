"use client";

import { CaseCard } from "@/components/sections/casos/case-card";
import { TextureButton } from "@/components/ui/button/texture-button";
import { SectionHeading } from "@/components/ui/section/section-heading";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import { caseMedia, type CaseId } from "@/lib/projects/cases";

export function Projects() {
  const { messages } = useI18n();
  const copy = messages.home.projects;

  return (
    <section id="proyectos" className="mx-auto w-full max-w-content px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading
        title={copy.title}
        description={copy.description}
        action={
          <TextureButton asChild variant="secondary" size="round">
            <LocalizedLink href="/casos">{copy.allCta}</LocalizedLink>
          </TextureButton>
        }
      />
      <ul className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 sm:mt-20 md:grid-cols-2 lg:grid-cols-3">
        {copy.items.map((item, index) => (
          <CaseCard
            key={item.id}
            index={index}
            href={`/casos/${item.id}`}
            title={item.title}
            description={item.description}
            media={caseMedia[item.id as CaseId]}
            alt={messages.casos[item.id as CaseId].heroAlt}
            sizes="(min-width: 1200px) 368px, (min-width: 1024px) calc((100vw - 96px) / 3), (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 32px)"
          />
        ))}
      </ul>
    </section>
  );
}
