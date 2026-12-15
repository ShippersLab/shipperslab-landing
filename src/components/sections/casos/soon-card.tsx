"use client";

import { motion } from "motion/react";

import { PlusIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { REDUCED_MOTION_VISIBLE } from "@/lib/animation/motion";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { site } from "@/lib/site";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type SoonCardProps = {
  index: number;
  title: string;
  description: string;
  cta: string;
};

export function SoonCard({ index, title, description, cta }: SoonCardProps) {
  const { messages } = useI18n();
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.hero.whatsappMessage);
  const external = whatsappUrl ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <motion.li
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: index * 0.1 }}
      className={REDUCED_MOTION_VISIBLE}
    >
      <a
        href={whatsappUrl ?? `mailto:${site.emails.contact}`}
        {...external}
        className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <div className="flex aspect-4/3 flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border transition-colors duration-500 ease-out group-hover:border-muted group-hover:bg-surface">
          <PlusIcon className="size-8 text-muted transition-colors duration-500 ease-out group-hover:text-ink" />
          <span className="text-base text-ink sm:text-lg">{cta}</span>
        </div>
        <h2 className="mt-6 font-display text-2xl leading-tight tracking-display text-ink">
          {title}
        </h2>
        <p className="mt-2 text-base text-muted">{description}</p>
        {whatsappUrl ? <span className="sr-only">({messages.common.opensNewTab})</span> : null}
      </a>
    </motion.li>
  );
}
