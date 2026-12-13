import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Article } from "@/components/sections/articles/article";
import { JsonLd } from "@/components/seo/json-ld";
import { getArticleContent, getArticleSummary } from "@/content/articles/content";
import { locales } from "@/i18n/config";
import { resolveLocale } from "@/i18n/params";
import { getArticle, getVisibleArticles, isArticleSlug, isArticleVisible } from "@/lib/articles";
import {
  ARTICLE_OG_HEIGHT,
  ARTICLE_OG_WIDTH,
  articleOpenGraphPath,
} from "@/lib/seo/articles/og-path";
import { buildPageMetadata } from "@/lib/seo/metadata/page";
import { buildArticleStructuredData } from "@/lib/seo/structured-data";
import { site } from "@/lib/site";

type ArticlePageProps = {
  params: Promise<{ lang: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getVisibleArticles().map((post) => ({ lang, slug: post.slug })));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const lang = await resolveLocale(params);
  const meta = isArticleSlug(slug) ? getArticle(slug) : undefined;
  if (!isArticleSlug(slug) || !meta || !isArticleVisible(meta)) {
    return {};
  }
  const post = getArticleContent(slug, lang);
  const base = buildPageMetadata({
    title: post.title,
    description: post.metaDescription,
    path: `/articulos/${slug}`,
    lang,
  });
  const images = meta.published
    ? [
        {
          url: `${site.url}${articleOpenGraphPath(slug, lang)}`,
          width: ARTICLE_OG_WIDTH,
          height: ARTICLE_OG_HEIGHT,
          alt: post.title,
          type: "image/png",
        },
      ]
    : undefined;

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      ...(images ? { images } : {}),
    },
    twitter: {
      ...base.twitter,
      ...(images ? { images } : {}),
    },
    ...(meta.published ? {} : { robots: { index: false, follow: false } }),
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const lang = await resolveLocale(params);
  const meta = isArticleSlug(slug) ? getArticle(slug) : undefined;
  if (!isArticleSlug(slug) || !meta || !isArticleVisible(meta)) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildArticleStructuredData(slug, lang)} />
      <Article
        slug={slug}
        article={getArticleContent(slug, lang)}
        related={getVisibleArticles()
          .filter((other) => other.slug !== slug)
          .map((other) => ({ slug: other.slug, ...getArticleSummary(other.slug, lang) }))}
      />
    </>
  );
}
