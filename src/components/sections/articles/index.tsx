"use client";

import { ArticleCard } from "@/components/sections/articles/article-card";
import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";
import { SectionHeading } from "@/components/ui/section/section-heading";
import type { ArticleSummary } from "@/content/articles/types";
import { useI18n } from "@/i18n/provider";
import type { ArticleMeta } from "@/lib/articles";

type ArticlesIndexProps = {
  articles: readonly (ArticleSummary & { meta: ArticleMeta })[];
};

export function ArticlesIndex({ articles }: ArticlesIndexProps) {
  const { messages } = useI18n();
  const page = messages.articles;

  return (
    <div className="mx-auto w-full max-w-content px-4 sm:px-6">
      <SectionHeading
        as="h1"
        title={page.title}
        description={page.description}
        className="py-16 sm:py-24"
      />
      <div className="pb-24 sm:pb-32">
        {articles.length === 0 ? (
          <p className="text-base text-muted">{page.empty}</p>
        ) : (
          <StaggerReveal as="ul" className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {articles.map((article, index) => (
              <ArticleCard key={article.meta.slug} preload={index === 0} {...article} />
            ))}
          </StaggerReveal>
        )}
      </div>
    </div>
  );
}
