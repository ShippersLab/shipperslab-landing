"use client";

import { CaseCta } from "@/components/sections/casos/case-cta";
import { CaseGallerySection } from "@/components/sections/casos/case-gallery-section";
import { CaseHeader } from "@/components/sections/casos/case-header";
import { CaseImage } from "@/components/sections/casos/case-image";
import { CaseProduct } from "@/components/sections/casos/case-product";
import { CaseSections } from "@/components/sections/casos/case-sections";
import { CaseVisit } from "@/components/sections/casos/case-visit";
import { Container } from "@/components/ui/section/container";
import { AutoplayVideo } from "@/components/ui/video/autoplay-video";
import { useI18n } from "@/i18n/provider";
import { eventopsImages } from "@/lib/projects/eventops";
import { site } from "@/lib/site";

const LOOP_SOURCES = [
  { src: "/videos/eventops/loop.webm", type: "video/webm" },
  { src: "/videos/eventops/loop.mp4", type: "video/mp4" },
];

export function ProjectDetail() {
  const { messages } = useI18n();
  const page = messages.casos.eventops;

  return (
    <article>
      <Container className="pt-12 sm:pt-20">
        <CaseHeader backLabel={page.backLabel} title={page.title} lead={page.lead}>
          <CaseVisit href={site.eventopsUrl} label={page.visitLabel} />
        </CaseHeader>

        <CaseImage className="mt-12 sm:mt-16">
          <AutoplayVideo
            sources={LOOP_SOURCES}
            poster="/videos/eventops/loop-poster.webp"
            label={page.videoLabel}
            className="absolute inset-0 size-full object-cover"
          />
        </CaseImage>

        <CaseSections sections={page.sections} />
      </Container>

      <CaseGallerySection
        title={page.galleryTitle}
        images={eventopsImages.gallery}
        alts={page.galleryAlts}
      />

      <CaseProduct
        title={page.productTitle}
        description={page.productDescription}
        label={page.productCta}
        href={site.eventopsUrl}
      />

      <CaseCta />
    </article>
  );
}
