"use client";

import { LanguageToggle } from "@/components/layout/language-toggle";
import type { NavLink } from "@/components/layout/navbar/nav-links";
import { LocalizedLink } from "@/i18n/link";
import { localizePath } from "@/i18n/paths";
import { useI18n } from "@/i18n/provider";
import { site } from "@/lib/site";

const linkClassName =
  "block rounded-md py-2 font-display text-5xl tracking-display text-ink transition-colors duration-200 ease-out hover:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const ctaClassName =
  "flex items-center justify-center rounded-full bg-accent px-6 py-3 text-base font-medium text-paper transition-colors duration-200 ease-out hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

type MobileMenuPanelProps = {
  links: readonly NavLink[];
  onNavigate: () => void;
  whatsappUrl: string | null;
};

export function MobileMenuPanel({ links, onNavigate, whatsappUrl }: MobileMenuPanelProps) {
  const { locale, messages } = useI18n();

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col justify-between gap-8 overflow-y-auto overscroll-contain px-4 pt-4 pb-8 sm:px-6">
      <nav aria-label={messages.nav.main} className="flex flex-col gap-2">
        {links.map((link) =>
          link.kind === "anchor" ? (
            <a
              key={link.key}
              href={localizePath(link.href, locale)}
              onClick={onNavigate}
              className={linkClassName}
            >
              {messages.nav[link.key]}
            </a>
          ) : (
            <LocalizedLink
              key={link.key}
              href={link.href}
              onClick={onNavigate}
              className={linkClassName}
            >
              {messages.nav[link.key]}
            </LocalizedLink>
          ),
        )}
      </nav>

      <div className="flex flex-col gap-4">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className={ctaClassName}
          >
            {messages.nav.contact}
            <span className="sr-only">({messages.common.opensNewTab})</span>
          </a>
        ) : (
          <a href={`mailto:${site.emails.contact}`} onClick={onNavigate} className={ctaClassName}>
            {messages.nav.contact}
          </a>
        )}
        <a
          href={site.calUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="flex items-center justify-center rounded-full border border-border px-6 py-3 text-base font-medium text-ink transition-colors duration-200 ease-out hover:bg-border/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {messages.nav.call}
          <span className="sr-only">({messages.common.opensNewTab})</span>
        </a>
        <div>
          <LanguageToggle />
        </div>
      </div>
    </div>
  );
}
