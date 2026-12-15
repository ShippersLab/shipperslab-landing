"use client";

import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { TextureButton } from "@/components/ui/button/texture-button";
import { Container } from "@/components/ui/section/container";
import { useI18n } from "@/i18n/provider";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { site } from "@/lib/site";

export function CaseCta() {
  const { messages } = useI18n();
  const page = messages.casos;
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.hero.whatsappMessage);

  return (
    <section className="pt-32 pb-24 sm:pt-44 sm:pb-36">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 className="pb-[0.08em] font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] tracking-display text-balance text-ink">
            <DiaTextReveal text={page.ctaTitle} colors={["var(--accent)"]} textColor="var(--ink)" />
          </h2>
          <WordReveal
            text={page.ctaDescription}
            delay={0.1}
            className="mt-6 max-w-xl text-base text-muted sm:text-lg"
          />
          <BlurReveal delay={0.2} className="mt-10 w-full sm:w-auto">
            <TextureButton asChild variant="primary" size="round" className="w-full sm:w-auto">
              {whatsappUrl ? (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {page.ctaButton}
                  <span className="sr-only"> ({messages.common.opensNewTab})</span>
                </a>
              ) : (
                <a href={`mailto:${site.emails.contact}`}>{page.ctaButton}</a>
              )}
            </TextureButton>
          </BlurReveal>
        </div>
      </Container>
    </section>
  );
}
