"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import { MobileMenu } from "@/components/layout/navbar/mobile-menu";
import { NAV_LINKS } from "@/components/layout/navbar/nav-links";
import { useNavbarMorph } from "@/components/layout/navbar/use-navbar-morph";
import { LocalizedLink } from "@/i18n/link";
import { localizePath, stripLocale } from "@/i18n/paths";
import { useI18n } from "@/i18n/provider";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const LINK_CLASS = cn(
  "rounded-sm py-2 pointer-coarse:py-3 text-sm text-ink/70 transition-colors duration-500 ease-out hover:text-ink",
  FOCUS,
);

export function Navbar() {
  const { locale, messages } = useI18n();
  const path = stripLocale(usePathname());
  const isHome = path === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const headerRef = useRef<HTMLElement>(null);
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.hero.whatsappMessage);
  useNavbarMorph(headerRef);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 animate-navbar-in px-6 pt-8 sm:px-10 lg:px-14"
      >
        <div data-nav-bar className="relative mx-auto w-full">
          <div
            aria-hidden
            data-nav-glass
            className="pointer-events-none absolute inset-0 border border-border bg-paper/75 opacity-0 backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-paper [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"
          />
          <div data-nav-row className="relative flex h-14 items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              <LocalizedLink
                href="/"
                aria-label={site.name}
                className={cn(
                  "-m-2 flex items-center gap-2 rounded-md p-2 pointer-coarse:-m-3 pointer-coarse:p-3",
                  FOCUS,
                )}
              >
                <Image
                  src="/logo/accent.svg"
                  alt=""
                  width={44}
                  height={24}
                  unoptimized
                  loading="eager"
                  className="h-5 w-auto"
                />
              </LocalizedLink>

              <nav aria-label={messages.nav.main} className="hidden items-center gap-5 md:flex">
                {NAV_LINKS.map((link) =>
                  link.kind === "anchor" ? (
                    <a key={link.key} href={localizePath(link.href, locale)} className={LINK_CLASS}>
                      {messages.nav[link.key]}
                    </a>
                  ) : (
                    <LocalizedLink
                      key={link.key}
                      href={link.href}
                      aria-current={path === link.href ? "page" : undefined}
                      className={LINK_CLASS}
                    >
                      {messages.nav[link.key]}
                    </LocalizedLink>
                  ),
                )}
              </nav>
            </div>

            <div className="flex items-center">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(LINK_CLASS, "hidden px-4 lg:block")}
                >
                  {messages.nav.contact}
                  <span className="sr-only">({messages.common.opensNewTab})</span>
                </a>
              ) : (
                <a
                  href={`mailto:${site.emails.contact}`}
                  className={cn(LINK_CLASS, "hidden px-4 lg:block")}
                >
                  {messages.nav.contact}
                </a>
              )}

              <a
                data-nav-cta
                href={site.calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "hidden h-11 items-center rounded-md bg-accent px-6 text-sm font-medium whitespace-nowrap text-white transition-colors duration-200 ease-out hover:bg-accent/90 md:flex",
                  FOCUS,
                )}
              >
                {messages.nav.call}
                <span className="sr-only">({messages.common.opensNewTab})</span>
              </a>

              <MobileMenu
                isOpen={menuOpen}
                onToggle={() => setMenuOpen((value) => !value)}
                onClose={closeMenu}
                whatsappUrl={whatsappUrl}
              />
            </div>
          </div>
        </div>
      </header>
      {isHome ? null : (
        <div aria-hidden className="h-18 shrink-0 group-has-data-fullbleed/shell:hidden" />
      )}
    </>
  );
}
