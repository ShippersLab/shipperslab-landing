import type { Blog, BlogPosting, Graph } from "schema-dts";

import { getArticleContent } from "@/content/articles/content";
import { languageTags, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";
import { localizedUrl } from "@/i18n/paths";
import {
  type ArticleSlug,
  getArticleAuthor,
  getArticle,
  getPublishedArticles,
  getWordCount,
} from "@/lib/articles";
import { articleOpenGraphPath } from "@/lib/seo/articles/og-path";
import { buildFaqPage, buildPageBreadcrumbStructuredData } from "@/lib/seo/structured-data/pages";
import { ORGANIZATION_ID, websiteId } from "@/lib/seo/structured-data/shared";
import { site } from "@/lib/site";

const ARTICLES_PATH = "/articulos";

function articlesId(lang: Locale) {
  return `${localizedUrl(ARTICLES_PATH, lang)}#articles`;
}

export function buildArticlesIndexStructuredData(lang: Locale): Graph {
  const page = getMessages(lang).articles;
  const articlesUrl = localizedUrl(ARTICLES_PATH, lang);

  const blog: Blog = {
    "@type": "Blog",
    "@id": articlesId(lang),
    url: articlesUrl,
    name: page.metaTitle,
    description: page.metaDescription,
    inLanguage: languageTags[lang],
    isPartOf: { "@id": websiteId(lang) },
    publisher: { "@id": ORGANIZATION_ID },
    blogPost: getPublishedArticles().map((post) => ({
      "@type": "BlogPosting",
      "@id": `${articlesUrl}/${post.slug}#article`,
      headline: getArticleContent(post.slug, lang).title,
      url: `${articlesUrl}/${post.slug}`,
      image: `${site.url}${articleOpenGraphPath(post.slug, lang)}`,
      datePublished: post.datePublished,
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      blog,
      ...buildPageBreadcrumbStructuredData(ARTICLES_PATH, page.navLabel, lang)["@graph"],
    ],
  };
}

export function buildArticleStructuredData(slug: ArticleSlug, lang: Locale): Graph {
  const messages = getMessages(lang);
  const post = getArticleContent(slug, lang);
  const meta = getArticle(slug);
  const path = `${ARTICLES_PATH}/${slug}`;
  const url = localizedUrl(path, lang);
  const publisher = {
    "@type": "Organization" as const,
    "@id": ORGANIZATION_ID,
    name: site.name,
    url: site.url,
  };
  const member = getArticleAuthor(slug);
  const author = member
    ? {
        "@type": "Person" as const,
        "@id": `${site.url}/#${member.id}`,
        name: member.name,
        url: member.profileUrl,
      }
    : publisher;

  const ogImage =
    meta?.published === true
      ? `${site.url}${articleOpenGraphPath(slug, lang)}`
      : `${site.url}/opengraph-image.jpg`;

  const article: BlogPosting = {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.metaDescription,
    wordCount: getWordCount(post),
    url,
    mainEntityOfPage: url,
    inLanguage: languageTags[lang],
    image: meta ? [ogImage, `${site.url}${meta.cover}`] : ogImage,
    datePublished: meta?.datePublished,
    dateModified: meta?.datePublished,
    author,
    publisher,
    isPartOf: { "@id": articlesId(lang) },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      article,
      ...buildPageBreadcrumbStructuredData(path, post.title, lang, [
        { name: messages.articles.navLabel, path: ARTICLES_PATH },
      ])["@graph"],
      buildFaqPage(url, post.faq.items, lang),
    ],
  };
}
