"use client";

import { CaseCard } from "@/components/sections/casos/case-card";
import { SoonCard } from "@/components/sections/casos/soon-card";
import { SectionHeading } from "@/components/ui/section/section-heading";
import { useI18n } from "@/i18n/provider";
import { caseMedia, type CaseId } from "@/lib/projects/cases";

export function Casos() {
  const { messages } = useI18n();
  const page = messages.casos;
  const items = messages.home.projects.items;

  return (
    <div className="mx-auto w-full max-w-content px-4 sm:px-6">
      <SectionHeading
        as="h1"
        title={page.title}
        description={page.description}
        className="py-16 sm:py-24"
      />
      <ul className="grid grid-cols-1 gap-x-6 gap-y-16 pb-32 md:grid-cols-2 sm:pb-48">
        {items.map((item, index) => (
          <CaseCard
            key={item.id}
            index={index}
            headingAs="h2"
            eager={index < 2}
            href={`/casos/${item.id}`}
            title={item.title}
            description={item.description}
            media={caseMedia[item.id as CaseId]}
            alt={page[item.id as CaseId].heroAlt}
            sizes="(min-width: 1200px) 540px, (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 32px)"
          />
        ))}
        <SoonCard
          index={items.length}
          title={page.soon.title}
          description={page.soon.description}
          cta={page.ctaButton}
        />
      </ul>
    </div>
  );
}
