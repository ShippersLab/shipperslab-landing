"use client";

import { ServiceCard } from "@/components/sections/services/service-card";
import type { ServiceId } from "@/components/sections/services/service-visual";
import { SectionHeading } from "@/components/ui/section/section-heading";
import type { ServicePageId } from "@/content/services";
import { useI18n } from "@/i18n/provider";

const SERVICE_PAGES: Record<ServiceId, ServicePageId> = {
  systems: "sistemas-de-gestion",
  bots: "bots-con-ia",
  presence: "webs-y-catalogos",
  products: "productos-digitales",
};

export function Services() {
  const { messages } = useI18n();
  const { title, description, items } = messages.home.services;

  return (
    <section
      id="servicios"
      className="mx-auto flex w-full max-w-content flex-col px-4 pt-48 pb-32 text-ink sm:px-6 sm:pt-64 sm:pb-48"
    >
      <SectionHeading title={title} description={description} />
      <ul className="mt-20 flex w-full flex-col gap-32 text-left sm:mt-32 sm:gap-40">
        {items.map((item, index) => (
          <ServiceCard
            key={item.id}
            id={item.id as ServiceId}
            index={index}
            label={item.label}
            title={item.title}
            description={item.description}
            benefits={item.benefits}
            href={`/${SERVICE_PAGES[item.id as ServiceId]}`}
            linkLabel={item.linkLabel}
          />
        ))}
      </ul>
    </section>
  );
}
