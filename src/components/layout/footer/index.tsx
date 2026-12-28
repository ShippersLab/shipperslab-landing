"use client";

import Image from "next/image";

import { Wordmark } from "@/components/layout/footer/wordmark";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";
import { TextureButton } from "@/components/ui/button/texture-button";
import { services } from "@/content/services";
import { LocalizedLink } from "@/i18n/link";
import { localizePath } from "@/i18n/paths";
import { useI18n } from "@/i18n/provider";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { site } from "@/lib/site";

const YEAR = new Date().getFullYear();

const LINK_CLASS =
  "rounded-sm text-sm text-muted pointer-coarse:py-3 transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const TITLE_CLASS = "text-sm font-medium text-ink";

export function Footer() {
  const { locale, messages } = useI18n();
  const { footer } = messages;
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.contact.form.whatsappMessage);
  const socials = [
    { label: "Instagram", href: site.social.instagram },
    { label: "X", href: site.social.x },
    { label: "LinkedIn", href: site.social.linkedin },
  ];

  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="mx-auto w-full max-w-content px-4 sm:px-6">
        <StaggerReveal className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-x-20">
          <div className="flex flex-col gap-4">
            <LocalizedLink
              href="/"
              aria-label={site.name}
              className="w-fit pointer-coarse:-m-3 pointer-coarse:p-3"
            >
              <Image
                src="/logo/accent.svg"
                alt=""
                width={44}
                height={24}
                unoptimized
                className="h-5 w-auto"
              />
            </LocalizedLink>
            <p className="max-w-xs text-sm text-muted">{footer.tagline}</p>
            <TextureButton asChild variant="secondary" size="round" className="mt-2 h-auto w-fit">
              <a href={site.calUrl} target="_blank" rel="noopener noreferrer">
                {footer.call}
                <span className="sr-only">({messages.common.opensNewTab})</span>
              </a>
            </TextureButton>
          </div>

          <nav
            aria-label={footer.servicesTitle}
            className="flex flex-col gap-3 pointer-coarse:gap-0"
          >
            <p className={TITLE_CLASS}>{footer.servicesTitle}</p>
            {services.map((service) => (
              <LocalizedLink key={service.id} href={service.path} className={LINK_CLASS}>
                {footer.services[service.id]}
              </LocalizedLink>
            ))}
          </nav>

          <nav
            aria-label={footer.exploreTitle}
            className="flex flex-col gap-3 pointer-coarse:gap-0"
          >
            <p className={TITLE_CLASS}>{footer.exploreTitle}</p>
            <a href={localizePath("/#servicios", locale)} className={LINK_CLASS}>
              {messages.nav.services}
            </a>
            <LocalizedLink href="/casos" className={LINK_CLASS}>
              {messages.nav.casos}
            </LocalizedLink>
            <LocalizedLink href="/nosotros" className={LINK_CLASS}>
              {messages.nav.nosotros}
            </LocalizedLink>
            <LocalizedLink href="/articulos" className={LINK_CLASS}>
              {messages.articles.navLabel}
            </LocalizedLink>
          </nav>

          <div className="flex flex-col gap-3 pointer-coarse:gap-0">
            <p className={TITLE_CLASS}>{footer.contactTitle}</p>
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                {footer.message}
                <span className="sr-only">({messages.common.opensNewTab})</span>
              </a>
            ) : null}
            <a href={`mailto:${site.emails.contact}`} className={LINK_CLASS}>
              {site.emails.contact}
            </a>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                {social.label}
                <span className="sr-only">({messages.common.opensNewTab})</span>
              </a>
            ))}
          </div>
        </StaggerReveal>

        <div className="flex flex-col gap-4 border-t border-border py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {YEAR} {site.name}. {footer.legal}
          </span>
          <LanguageToggle />
        </div>

        <Wordmark />
      </div>
    </footer>
  );
}
