"use client";

import Image from "next/image";

import { CaseCta } from "@/components/sections/casos/case-cta";
import { CaseGallerySection } from "@/components/sections/casos/case-gallery-section";
import { CaseHeader } from "@/components/sections/casos/case-header";
import { CASE_MEDIA_SIZES, CaseImage } from "@/components/sections/casos/case-image";
import { CaseProduct } from "@/components/sections/casos/case-product";
import { CaseSections } from "@/components/sections/casos/case-sections";
import { CaseVisit } from "@/components/sections/casos/case-visit";
import { Container } from "@/components/ui/section/container";
import { useI18n } from "@/i18n/provider";
import { tuturneroImages } from "@/lib/projects/tuturnero";
import { site } from "@/lib/site";

export function TuturneroDetail() {
  const { messages } = useI18n();
  const page = messages.casos.tuturnero;

  return (
    <article>
      <Container className="pt-12 sm:pt-20">
        <CaseHeader backLabel={page.backLabel} title={page.title} lead={page.lead}>
          <CaseVisit href={site.tuturneroUrl} label={page.visitLabel} />
        </CaseHeader>

        <CaseImage className="mt-12 sm:mt-16">
          <Image
            src={tuturneroImages.hero}
            alt={page.heroAlt}
            fill
            preload
            fetchPriority="high"
            quality={100}
            placeholder="blur"
            sizes={CASE_MEDIA_SIZES}
            className="object-cover object-top"
          />
        </CaseImage>

        <CaseSections sections={page.sections} />
      </Container>

      <CaseGallerySection
        title={page.galleryTitle}
        images={tuturneroImages.gallery}
        alts={page.galleryAlts}
      />

      <CaseProduct
        title={page.productTitle}
        description={page.productDescription}
        label={page.productCta}
        href={site.tuturneroUrl}
      />

      <CaseCta />
    </article>
  );
}
