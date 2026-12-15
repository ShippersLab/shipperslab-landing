"use client";

import Image from "next/image";

import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { Reveal } from "@/components/ui/animation/reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { TextureButton } from "@/components/ui/button/texture-button";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import { NOT_FOUND_BLUR_DATA_URL } from "@/lib/images/blur-data";

const TITLE_DELAY = 0;
const DESCRIPTION_DELAY = 0.3;
const CTA_DELAY = 0.55;

export function NotFoundContent() {
  const { messages } = useI18n();

  return (
    <div
      data-fullbleed
      className="-mx-4 -mt-4 flex min-h-svh flex-col px-6 pt-30 pb-9.5 sm:px-10 lg:px-14"
    >
      <section className="relative flex grow flex-col items-center justify-center overflow-hidden rounded-lg bg-paper text-center">
        <Image
          src="/images/not-found-bridge.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          quality={100}
          placeholder="blur"
          blurDataURL={NOT_FOUND_BLUR_DATA_URL}
          sizes="100vw"
          className="animate-hero-image object-cover object-center select-none"
        />
        <div className="relative flex flex-col items-center px-6 pt-8 pb-[12svh]">
          <h1 className="font-heading text-8xl tracking-heading text-ink sm:text-9xl">
            <DiaTextReveal
              text={messages.notFound.title}
              colors={["var(--accent)"]}
              textColor="var(--ink)"
              delay={TITLE_DELAY}
            />
          </h1>
          <WordReveal
            text={messages.notFound.description}
            delay={DESCRIPTION_DELAY}
            className="mt-5 max-w-md text-balance text-base text-muted sm:text-lg"
          />
          <Reveal delay={CTA_DELAY * 1000} className="mt-10">
            <TextureButton asChild variant="primary" size="round" className="w-fit">
              <LocalizedLink href="/">{messages.notFound.cta}</LocalizedLink>
            </TextureButton>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
