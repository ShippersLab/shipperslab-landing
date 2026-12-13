"use client";

import { DraftBadge } from "@/components/sections/articles/draft-badge";
import { SkeletonImage } from "@/components/ui/skeleton/skeleton-image";
import type { ArticleSummary } from "@/content/articles/types";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import type { ArticleMeta } from "@/lib/articles";

type ArticleCardProps = ArticleSummary & {
  meta: ArticleMeta;
  preload: boolean;
};

export function ArticleCard({ meta, title, excerpt, coverAlt, preload }: ArticleCardProps) {
  const { messages } = useI18n();

  return (
    <li>
      <LocalizedLink
        href={`/articulos/${meta.slug}`}
        className="group flex h-full flex-col rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <div className="relative aspect-16/10 overflow-hidden rounded-lg border border-border">
          <SkeletonImage
            src={meta.cover}
            alt={coverAlt}
            fill
            preload={preload}
            sizes="(min-width: 1200px) 564px, (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 32px)"
            className="object-cover"
          />
        </div>
        {meta.published ? null : (
          <DraftBadge label={messages.articles.draft} className="mt-4 w-fit" />
        )}
        <h2 className="mt-5 font-display text-2xl leading-tight tracking-display text-ink transition-colors duration-200 ease-out group-hover:text-muted">
          {title}
        </h2>
        <p className="mt-2 line-clamp-2 text-base text-muted">{excerpt}</p>
      </LocalizedLink>
    </li>
  );
}
