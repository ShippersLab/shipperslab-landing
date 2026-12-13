import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";

import { getArticleContent } from "@/content/articles/content";
import { resolveLocale } from "@/i18n/params";
import { getArticle, isArticleSlug } from "@/lib/articles";
import { getMessages } from "@/i18n/get-messages";
import { ArticleOgCard, articleOgSize, loadArticleOgAssets } from "@/lib/seo/articles/og";

export const alt = "ShippersLab";
export const size = articleOgSize;
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function ArticleOpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { slug } = await params;
  const lang = await resolveLocale(params);

  if (!isArticleSlug(slug)) {
    notFound();
  }

  const post = getArticle(slug);

  if (!post?.published) {
    notFound();
  }

  const title = getArticleContent(slug, lang).title;

  const { fonts, logoSrc, backgroundSrc } = await loadArticleOgAssets();

  return new ImageResponse(
    <ArticleOgCard
      title={title}
      label={getMessages(lang).articles.navLabel}
      logoSrc={logoSrc}
      backgroundSrc={backgroundSrc}
    />,
    { ...size, fonts },
  );
}
