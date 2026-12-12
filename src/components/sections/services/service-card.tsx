"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { ServiceMock } from "@/components/sections/services/service-mock";
import { SERVICE_IMAGES, type Locale } from "@/components/sections/services/mocks";

type ServiceCardProps = {
  id: string;
  index: number;
  title: string;
  description: string;
  locale: Locale;
};

const WIDE_IDS = ["systems", "integrations"];

export function ServiceCard({ id, index, title, description, locale }: ServiceCardProps) {
  const wide = WIDE_IDS.includes(id);

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: (index % 2) * 0.08 }}
      className={`group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <div className="relative h-64 w-full overflow-hidden lg:h-72">
        <Image
          src={SERVICE_IMAGES[id]}
          alt=""
          fill
          sizes={wide ? "(min-width: 1024px) 704px, 100vw" : "(min-width: 1024px) 344px, 100vw"}
          className="object-cover transition-transform duration-500 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
          <ServiceMock id={id} locale={locale} />
        </div>
      </div>
      <div className="p-6 sm:p-8">
        <h3 className="text-balance font-display text-2xl leading-[1.15] tracking-display">
          {title}
        </h3>
        <p className="mt-3 max-w-md text-base text-muted">{description}</p>
      </div>
    </motion.li>
  );
}
