"use client";

import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { ArrowRightIcon } from "@/components/ui/icons";
import { LocalizedLink } from "@/i18n/link";

type RelatedLinksProps = {
  title: string;
  links: readonly { href: string; label: string }[];
};

export function RelatedLinks({ title, links }: RelatedLinksProps) {
  if (links.length === 0) return null;

  return (
    <BlurReveal className="mt-16 sm:mt-20">
      <aside>
        <h2 className="text-2xl text-ink">{title}</h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {links.map((link) => (
            <li key={link.href}>
              <LocalizedLink
                href={link.href}
                className="group flex items-center justify-between gap-6 py-4 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {link.label}
                <ArrowRightIcon
                  size={16}
                  className="shrink-0 text-muted transition-colors duration-200 ease-out group-hover:text-ink"
                />
              </LocalizedLink>
            </li>
          ))}
        </ul>
      </aside>
    </BlurReveal>
  );
}
