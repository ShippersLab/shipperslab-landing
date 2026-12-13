import type { Metadata } from "next";

import { ArticlesIndex } from "@/components/sections/articles";
import { JsonLd } from "@/components/seo/json-ld";
import { getArticleSummary } from "@/content/articles/content";
import { getMessages } from "@/i18n/get-messages";
import { resolveLocale } from "@/i18n/params";
import { getVisibleArticles } from "@/lib/articles";
import { buildPageMetadata } from "@/lib/seo/metadata/page";
import { buildArticlesIndexStructuredData } from "@/lib/seo/structured-data";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/articulos">): Promise<Metadata> {
  const lang = await resolveLocale(params);
  const messages = getMessages(lang).articles;

  return buildPageMetadata({
    title: messages.metaTitle,
    description: messages.metaDescription,
    path: "/articulos",
    lang,
  });
}

export default async function ArticlesPage({ params }: PageProps<"/[lang]/articulos">) {
  const lang = await resolveLocale(params);

  return (
    <>
      <JsonLd data={buildArticlesIndexStructuredData(lang)} />
      <ArticlesIndex
        articles={getVisibleArticles().map((meta) => ({
          meta,
          ...getArticleSummary(meta.slug, lang),
        }))}
      />
    </>
  );
}
