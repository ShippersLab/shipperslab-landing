"use client";

import { DraftBadge } from "@/components/sections/articles/draft-badge";
import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { SkeletonImage } from "@/components/ui/skeleton/skeleton-image";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import { type ArticleMeta, formatArticleDate, getArticleAuthor } from "@/lib/articles";

const LINK_CLASS =
  "rounded-sm pointer-coarse:-my-3 pointer-coarse:py-3 transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

type ArticleHeaderProps = {
  meta: ArticleMeta;
  title: string;
  coverAlt: string;
};

export function ArticleHeader({ meta, title, coverAlt }: ArticleHeaderProps) {
  const { locale, messages } = useI18n();
  const page = messages.articles;
  const author = getArticleAuthor(meta.slug);

  return (
    <header>
      <BlurReveal>
        <nav aria-label={page.breadcrumbLabel} className="flex gap-2 text-sm text-muted">
          <LocalizedLink href="/articulos" className={`${LINK_CLASS} text-ink`}>
            {page.navLabel}
          </LocalizedLink>
          <span aria-hidden>·</span>
          <span>{page.categories[meta.category]}</span>
        </nav>
      </BlurReveal>

      {meta.published ? null : <DraftBadge label={page.draft} className="mt-6" />}

      <h1 className="mt-6 font-display text-4xl leading-[1.12] tracking-display text-balance text-ink">
        <DiaTextReveal
          text={title}
          colors={["var(--accent)"]}
          textColor="var(--ink)"
          delay={0}
          className="pb-[0.08em]"
        />
      </h1>

      <BlurReveal delay={0.25}>
        <p className="mt-4 flex flex-wrap gap-x-2 text-sm text-muted">
          {author ? (
            <>
              <a
                href={author.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                {author.name}
                <span className="sr-only"> ({messages.common.opensNewTab})</span>
              </a>
              <span aria-hidden>·</span>
            </>
          ) : null}
          <time dateTime={meta.datePublished}>{formatArticleDate(meta.datePublished, locale)}</time>
        </p>
      </BlurReveal>

      <BlurReveal delay={0.35}>
        <div className="relative mt-10 aspect-16/10 overflow-hidden rounded-lg border border-border">
          <SkeletonImage
            src={meta.cover}
            alt={coverAlt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 736px) 688px, calc(100vw - 32px)"
            className="object-cover"
          />
        </div>
      </BlurReveal>
    </header>
  );
}
