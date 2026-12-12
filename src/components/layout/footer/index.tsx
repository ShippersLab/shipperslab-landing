"use client";

import Image from "next/image";

import { Wordmark } from "@/components/layout/footer/wordmark";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { site } from "@/lib/site";

const YEAR = new Date().getFullYear();

const LINK_CLASS =
  "rounded-sm text-sm text-muted transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function Footer() {
  const { messages } = useI18n();
  const { footer } = messages;
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.contact.form.whatsappMessage);

  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="mx-auto w-full max-w-narrow px-4 sm:px-6">
        <div className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-4">
            <LocalizedLink href="/" aria-label={site.name} className="w-fit">
              <Image
                src="/logo/accent.svg"
                alt="ShippersLab logo"
                width={44}
                height={24}
                unoptimized
                className="h-5 w-auto"
              />
            </LocalizedLink>
            <p className="max-w-sm text-sm text-muted">{footer.tagline}</p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 sm:justify-end">
            <li>
              <a href={`mailto:${site.emails.contact}`} className={LINK_CLASS}>
                {site.emails.contact}
              </a>
            </li>
            {whatsappUrl ? (
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  {messages.contact.links.whatsapp}
                  <span className="sr-only">({messages.common.opensNewTab})</span>
                </a>
              </li>
            ) : null}
            <li>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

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
