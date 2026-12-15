"use client";

import Image from "next/image";

import hero from "@/assets/images/hero/manos.webp";
import { useI18n } from "@/i18n/provider";

export function HeroBackground() {
  const { messages } = useI18n();

  return (
    <div className="relative mx-6 mt-24 min-h-44 flex-1 sm:mx-10 lg:mx-24">
      <div className="absolute inset-0 flex flex-col">
        <div aria-hidden className="h-24 shrink sm:hidden" />
        <div className="relative h-64 min-h-44 shrink animate-hero-image mask-x-from-85% mask-b-from-70% [animation-delay:100ms] [animation-duration:700ms] sm:aspect-[2.6/1] sm:h-auto sm:min-h-0">
          <Image
            src={hero}
            alt={messages.home.hero.imageAlt}
            fill
            preload
            fetchPriority="high"
            quality={100}
            unoptimized
            className="object-cover object-center select-none"
          />
        </div>
      </div>
    </div>
  );
}
