"use client";

import Image from "next/image";

import { CaseCta } from "@/components/sections/casos/case-cta";
import { CaseHeader } from "@/components/sections/casos/case-header";
import { CASE_MEDIA_SIZES, CaseImage } from "@/components/sections/casos/case-image";
import { CaseSections } from "@/components/sections/casos/case-sections";
import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";
import { Container } from "@/components/ui/section/container";
import { useI18n } from "@/i18n/provider";
import { estacionarImages } from "@/lib/projects/estacionar";

export function BrandingDetail() {
  const { messages } = useI18n();
  const page = messages.casos.estacionar;
  const [cover, ...details] = page.images;

  return (
    <article>
      <Container className="pt-12 sm:pt-20">
        <CaseHeader backLabel={page.backLabel} title={page.title} lead={page.lead} />

        <CaseImage className="mt-12 sm:mt-16">
          <Image
            src={estacionarImages.cover}
            alt={cover.alt}
            fill
            preload
            fetchPriority="high"
            quality={100}
            placeholder="blur"
            sizes={CASE_MEDIA_SIZES}
            className="object-cover"
          />
        </CaseImage>

        <CaseSections sections={page.sections} />

        <StaggerReveal className="mt-24 grid gap-4 sm:mt-32 sm:grid-cols-2 sm:gap-6">
          {details.map((item, index) => (
            <div
              key={item.alt}
              className="relative aspect-video overflow-hidden rounded-lg border border-border"
            >
              <Image
                src={estacionarImages.details[index]}
                alt={item.alt}
                fill
                loading="lazy"
                quality={100}
                placeholder="blur"
                sizes="(min-width: 1200px) 564px, (min-width: 640px) calc(50vw - 36px), calc(100vw - 32px)"
                className="object-cover"
              />
            </div>
          ))}
        </StaggerReveal>
      </Container>

      <CaseCta />
    </article>
  );
}
