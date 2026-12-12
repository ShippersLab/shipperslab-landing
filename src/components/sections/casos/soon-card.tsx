"use client";

import { PlusIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { site } from "@/lib/site";

type SoonCardProps = {
  title: string;
  description: string;
  cta: string;
};

export function SoonCard({ title, description, cta }: SoonCardProps) {
  const { messages } = useI18n();
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.hero.whatsappMessage);
  const external = whatsappUrl ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a
      href={whatsappUrl ?? `mailto:${site.emails.contact}`}
      {...external}
      className="group flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-dashed border-border transition-colors duration-200 ease-out group-hover:border-muted">
        <PlusIcon className="size-8 text-muted" />
      </div>
      <p className="mt-5 text-sm text-muted">{cta}</p>
      <h2 className="mt-1 font-sans text-lg font-medium text-ink">{title}</h2>
      <p className="mt-2 line-clamp-2 text-base text-muted">{description}</p>
      {whatsappUrl ? <span className="sr-only">({messages.common.opensNewTab})</span> : null}
    </a>
  );
}
