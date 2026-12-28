"use client";

import { ServiceBody } from "@/components/sections/service-page/service-body";
import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { TextureButton } from "@/components/ui/button/texture-button";
import { RelatedLinks } from "@/components/ui/related-links";
import type { ServiceContent } from "@/content/services/types";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { site } from "@/lib/site";

const CRUMB_CLASS =
  "rounded-sm pointer-coarse:-my-3 pointer-coarse:py-3 transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

type ServicePageProps = {
  content: ServiceContent;
  homeLabel: string;
  related: readonly { href: string; label: string }[];
  relatedTitle: string;
};

export function ServicePage({ content, homeLabel, related, relatedTitle }: ServicePageProps) {
  const { messages } = useI18n();
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.hero.whatsappMessage);

  return (
    <div className="mx-auto w-full max-w-article px-4 py-12 sm:px-6 sm:py-20">
      <article>
        <header>
          <BlurReveal>
            <nav
              aria-label={messages.articles.breadcrumbLabel}
              className="flex flex-wrap gap-2 text-sm text-muted"
            >
              <LocalizedLink href="/" className={CRUMB_CLASS}>
                {homeLabel}
              </LocalizedLink>
              <span aria-hidden>·</span>
              <span className="text-ink">{content.navLabel}</span>
            </nav>
          </BlurReveal>
          <h1 className="mt-6 font-display text-4xl leading-[1.12] tracking-display text-balance text-ink">
            <DiaTextReveal
              text={content.title}
              colors={["var(--accent)"]}
              textColor="var(--ink)"
              delay={0}
              className="pb-[0.08em]"
            />
          </h1>
          <WordReveal
            text={content.lead}
            delay={0.2}
            className="mt-5 text-base text-muted sm:text-lg"
          />
        </header>
        <ServiceBody content={content} />
      </article>

      <BlurReveal className="mt-16 sm:mt-20">
        <h2 className="text-2xl text-balance text-ink">{content.cta.title}</h2>
        <p className="mt-3 text-base text-muted">{content.cta.body}</p>
        <TextureButton asChild variant="primary" size="round" className="mt-6 w-fit">
          {whatsappUrl ? (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              {content.cta.label}
              <span className="sr-only">({messages.common.opensNewTab})</span>
            </a>
          ) : (
            <a href={`mailto:${site.emails.contact}`}>{content.cta.label}</a>
          )}
        </TextureButton>
      </BlurReveal>

      <RelatedLinks title={relatedTitle} links={related} />
    </div>
  );
}
