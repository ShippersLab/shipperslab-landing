"use client";

import { RelatedLinks } from "@/components/ui/related-links";
import type { ArticleSummary } from "@/content/articles/types";
import { useI18n } from "@/i18n/provider";
import type { ArticleSlug } from "@/lib/articles";

type MoreArticlesProps = {
  articles: readonly (ArticleSummary & { slug: ArticleSlug })[];
};

export function MoreArticles({ articles }: MoreArticlesProps) {
  const { messages } = useI18n();

  return (
    <RelatedLinks
      title={messages.articles.moreTitle}
      links={articles.map((article) => ({
        href: `/articulos/${article.slug}`,
        label: article.title,
      }))}
    />
  );
}
