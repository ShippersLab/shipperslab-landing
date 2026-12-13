"use client";

import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { ArticleSummary } from "@/content/articles/types";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import type { ArticleSlug } from "@/lib/articles";

type MoreArticlesProps = {
  articles: readonly (ArticleSummary & { slug: ArticleSlug })[];
};

export function MoreArticles({ articles }: MoreArticlesProps) {
  const { messages } = useI18n();

  if (articles.length === 0) return null;

  return (
    <BlurReveal className="mt-16 sm:mt-20">
      <aside>
        <h2 className="text-2xl text-ink">{messages.articles.moreTitle}</h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {articles.map((article) => (
            <li key={article.slug}>
              <LocalizedLink
                href={`/articulos/${article.slug}`}
                className="group flex items-center justify-between gap-6 py-4 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {article.title}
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
