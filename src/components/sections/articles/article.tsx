"use client";

import { ArticleBody } from "@/components/sections/articles/article-body";
import { ArticleHeader } from "@/components/sections/articles/article-header";
import { MoreArticles } from "@/components/sections/articles/more-articles";
import type { ArticleContent, ArticleSummary } from "@/content/articles/types";
import { type ArticleSlug, getArticle } from "@/lib/articles";

type ArticleProps = {
  slug: ArticleSlug;
  article: ArticleContent;
  related: readonly (ArticleSummary & { slug: ArticleSlug })[];
};

export function Article({ slug, article, related }: ArticleProps) {
  const meta = getArticle(slug);
  if (!meta) return null;

  return (
    <div className="mx-auto w-full max-w-article px-4 py-12 sm:px-6 sm:py-20">
      <article>
        <ArticleHeader meta={meta} title={article.title} coverAlt={article.coverAlt} />
        <ArticleBody article={article} />
      </article>
      <MoreArticles articles={related} />
    </div>
  );
}
