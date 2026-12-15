"use client";

import Image from "next/image";

import { LinkedInIcon, XIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import type { TeamMember } from "@/lib/site";

const LINK_CLASS =
  "inline-flex size-10 pointer-coarse:size-11 items-center justify-center rounded-full border border-border text-muted transition-colors duration-500 ease-out hover:border-muted/35 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const NETWORK_ICONS = { LinkedIn: LinkedInIcon, X: XIcon };

export function FounderCard({ member }: { member: TeamMember }) {
  const { messages } = useI18n();
  const page = messages.nosotros.founders;
  const copy = page.members[member.id];
  const links = member.links.flatMap((link) =>
    link.network === "Portfolio" ? [] : [{ ...link, Icon: NETWORK_ICONS[link.network] }],
  );

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-paper">
      <div className="relative aspect-3/1 bg-border">
        <Image
          src={member.cover}
          alt={page.coverAlt.replace("{name}", member.name)}
          fill
          sizes="(min-width: 1200px) 570px, (min-width: 640px) calc((100vw - 72px) / 2), calc(100vw - 32px)"
          quality={100}
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 sm:px-8 sm:pb-8">
        <div className="relative -mt-12 size-24 overflow-hidden rounded-full border-4 border-paper bg-border sm:-mt-14 sm:size-28">
          {member.avatar ? (
            <Image
              src={member.avatar}
              alt={member.name}
              fill
              sizes="112px"
              quality={100}
              className="object-cover"
            />
          ) : (
            <span
              role="img"
              aria-label={member.name}
              className="flex size-full items-center justify-center font-display text-3xl text-ink"
            >
              {member.initials}
            </span>
          )}
        </div>

        <h3 className="mt-4 font-display text-2xl leading-tight tracking-display text-ink">
          {member.name}
        </h3>
        <p className="mt-2 text-sm text-muted">{copy.role}</p>
        <p className="mt-4 text-base text-muted">{copy.bio}</p>

        <ul className="mt-auto flex flex-wrap gap-3 pt-6">
          {links.map((link) => (
            <li key={link.network}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${page.linkLabel
                  .replace("{network}", link.network)
                  .replace("{name}", member.name)} (${messages.common.opensNewTab})`}
                className={LINK_CLASS}
              >
                <link.Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
