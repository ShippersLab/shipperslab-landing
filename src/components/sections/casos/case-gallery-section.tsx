"use client";

import type { StaticImageData } from "next/image";

import { GalleryMarquee } from "@/components/sections/casos/gallery-marquee";
import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { Container } from "@/components/ui/section/container";
import { SectionHeading } from "@/components/ui/section/section-heading";

type CaseGallerySectionProps = {
  title: string;
  images: readonly StaticImageData[];
  alts: readonly string[];
};

export function CaseGallerySection({ title, images, alts }: CaseGallerySectionProps) {
  return (
    <section className="mt-24 sm:mt-32">
      <Container>
        <SectionHeading title={title} />
      </Container>
      <BlurReveal delay={0.1} className="mt-10 sm:mt-12">
        <GalleryMarquee images={images} alts={alts} />
      </BlurReveal>
    </section>
  );
}
