"use client";

import type { Locale } from "@/components/sections/services/mocks";
import { ServiceCard } from "@/components/sections/services/service-card";
import { TitleReveal } from "@/components/sections/services/title-reveal";
import { useI18n } from "@/i18n/provider";

export function Services() {
  const { messages, locale } = useI18n();
  const { title, description, items } = messages.home.services;
  const mockLocale: Locale = locale === "en" ? "en" : "es";

  return (
    <section id="servicios" className="relative bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto w-full max-w-narrow px-4 sm:px-6">
        <TitleReveal text={title} />
        <p className="mx-auto mt-6 max-w-xl text-balance text-center text-lg text-muted">
          {description}
        </p>
        <ul className="mt-16 grid grid-cols-1 gap-4 sm:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <ServiceCard
              key={item.id}
              id={item.id}
              index={index}
              title={item.title}
              description={item.description}
              locale={mockLocale}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
