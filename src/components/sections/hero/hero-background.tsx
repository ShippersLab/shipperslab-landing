"use client";

import Image from "next/image";

import { useI18n } from "@/i18n/provider";
import { HERO_BLUR_DATA_URL } from "@/lib/images/blur-data";

export function HeroBackground() {
  const { messages } = useI18n();

  return (
    <div className="relative mx-6 mt-24 min-h-44 flex-1 sm:mx-10 lg:mx-24">
      <div className="absolute inset-0 flex flex-col">
        <div aria-hidden className="h-24 shrink sm:hidden" />
        <div className="relative h-64 min-h-44 shrink animate-hero-image mask-x-from-85% mask-b-from-70% [animation-delay:100ms] [animation-duration:700ms] sm:aspect-[2.6/1] sm:h-auto sm:min-h-0">
          <Image
            src="/images/hero/manos.webp"
            alt={messages.home.hero.imageAlt}
            fill
            preload
            fetchPriority="high"
            quality={100}
            placeholder="blur"
            blurDataURL={HERO_BLUR_DATA_URL}
            sizes="(min-width: 1024px) calc(100vw - 192px), (min-width: 640px) calc(100vw - 80px), 666px"
            className="object-cover object-center select-none"
          />
        </div>
      </div>
    </div>
  );
}
