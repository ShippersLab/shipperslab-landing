"use client";

import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { TextureButton } from "@/components/ui/button/texture-button";
import { useI18n } from "@/i18n/provider";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type BlogCtaProps = {
  title: string;
  description: string;
  button: string;
  className?: string;
};

export function BlogCta({ title, description, button, className }: BlogCtaProps) {
  const { messages } = useI18n();
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.hero.whatsappMessage);

  return (
    <BlurReveal
      className={cn(
        "mt-16 flex w-full flex-col items-start gap-5 rounded-lg border border-border p-8 sm:mt-20 sm:p-10",
        className,
      )}
    >
      <h2 className="text-2xl text-ink">
        <DiaTextReveal text={title} colors={["var(--accent)"]} textColor="var(--ink)" delay={0} />
      </h2>
      <WordReveal text={description} className="max-w-2xl text-base text-muted" />
      <TextureButton asChild variant="primary" size="pill" className="w-full sm:w-auto">
        {whatsappUrl ? (
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {button}
            <span className="sr-only"> ({messages.common.opensNewTab})</span>
          </a>
        ) : (
          <a href={`mailto:${site.emails.contact}`}>{button}</a>
        )}
      </TextureButton>
    </BlurReveal>
  );
}
