"use client";

import { Cta } from "@/components/sections/cta";
import { HeroEmployers } from "@/components/sections/hero/hero-employers";
import { MerchGallery } from "@/components/sections/nosotros/merch-gallery";
import { FounderCard } from "@/components/sections/nosotros/founder-card";
import { HighlightGrid } from "@/components/sections/nosotros/highlight-grid";
import { Principles } from "@/components/sections/nosotros/principles";
import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { SectionHeading } from "@/components/ui/section/section-heading";
import { useI18n } from "@/i18n/provider";
import { team } from "@/lib/site";

const WHO_DELAY = 0.8;
const SECTION = "mt-24 sm:mt-32";
const SECTION_TITLE = "text-[clamp(1.75rem,3.5vw,2.5rem)]";

export function Nosotros() {
  const { messages } = useI18n();
  const page = messages.nosotros;

  return (
    <>
      <div className="mx-auto w-full max-w-content px-4 pb-24 sm:px-6 sm:pb-32">
        <SectionHeading
          as="h1"
          title={page.title}
          description={page.description}
          className="pt-16 sm:pt-24"
        />

        <section className={SECTION}>
          <SectionHeading
            title={page.who.title}
            titleClassName={SECTION_TITLE}
            titleDelay={WHO_DELAY}
          />
          <div className="mt-6 flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-muted sm:text-lg">
            {page.who.paragraphs.map((paragraph, index) => (
              <WordReveal key={paragraph} text={paragraph} delay={WHO_DELAY + 0.2 + index * 0.2} />
            ))}
          </div>
        </section>

        <MerchGallery items={page.gallery.items} delay={WHO_DELAY + 0.6} />

        <section className={SECTION}>
          <SectionHeading
            title={page.vision.title}
            description={page.vision.description}
            titleClassName={SECTION_TITLE}
          />
          <HighlightGrid items={page.vision.items} />
        </section>

        <section className={SECTION}>
          <SectionHeading title={page.how.title} titleClassName={SECTION_TITLE} />
          <Principles items={page.how.items} />
        </section>

        <section className={SECTION}>
          <SectionHeading
            title={page.founders.title}
            description={page.founders.description}
            titleClassName={SECTION_TITLE}
          />
          <StaggerReveal as="ul" className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2">
            {team.map((member) => (
              <li key={member.id}>
                <FounderCard member={member} />
              </li>
            ))}
          </StaggerReveal>
          <BlurReveal className="mt-12 sm:mt-16">
            <HeroEmployers fullWidth />
          </BlurReveal>
        </section>
      </div>
      <Cta />
    </>
  );
}
