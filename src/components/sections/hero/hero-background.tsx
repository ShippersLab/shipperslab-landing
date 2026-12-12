"use client";

import Image from "next/image";

import { useI18n } from "@/i18n/provider";

export function HeroBackground() {
  const { messages } = useI18n();

  return (
    <div className="absolute inset-x-6 top-48 h-64 animate-hero-image mask-x-from-85% mask-b-from-70% sm:inset-x-10 sm:top-24 sm:aspect-[2.6/1] sm:h-auto lg:inset-x-24">
      <Image
        src="/images/hero/manos.webp"
        alt={messages.home.hero.imageAlt}
        fill
        preload
        fetchPriority="high"
        quality={80}
        sizes="100vw"
        className="object-cover object-center select-none"
      />
    </div>
  );
}
