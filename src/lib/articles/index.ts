import { type ArticleMeta, type ArticleSlug, articles } from "@/content/articles";
import { team } from "@/lib/site";

export type { ArticleMeta, ArticleSlug };

function isPreviewEnvironment() {
  return process.env.VERCEL_ENV !== "production";
}

export function isArticleVisible(post: ArticleMeta) {
  return post.published || isPreviewEnvironment();
}

export function getVisibleArticles() {
  return articles.filter(isArticleVisible);
}

export function getPublishedArticles() {
  return articles.filter((post) => post.published);
}

export function isArticleSlug(value: string): value is ArticleSlug {
  return articles.some((post) => post.slug === value);
}

export function getArticle(slug: ArticleSlug) {
  return articles.find((post) => post.slug === slug);
}

export function formatArticleDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function getArticleAuthor(slug: ArticleSlug) {
  const post = getArticle(slug);
  return team.find((member) => member.id === post?.authorId);
}

const NON_READING_KEYS = new Set(["metaDescription", "excerpt", "href", "coverAlt"]);

function collectText(value: unknown, key?: string): string[] {
  if (key && NON_READING_KEYS.has(key)) {
    return [];
  }
  if (typeof value === "string") {
    return [value.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => collectText(item));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([childKey, child]) => collectText(child, childKey));
  }
  return [];
}

export function getWordCount(content: unknown) {
  return collectText(content).join(" ").split(/\s+/).filter(Boolean).length;
}

export function slugifyHeading(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const ARTICLE_HREF = /^\/articulos\/([^/]+)$/;

export function isPublishedArticleHref(href: string) {
  const slug = ARTICLE_HREF.exec(href)?.[1];
  if (!slug || !isArticleSlug(slug)) return true;
  return getArticle(slug)?.published === true;
}

export function omitUnpublishedArticleLinks(text: string) {
  if (!text.includes("](/articulos/")) return text;

  const sentences = text.split(/(?<=[.!?])\s+/);
  let changed = false;
  const kept = sentences.filter((sentence) => {
    const hrefs = [...sentence.matchAll(/\((\/articulos\/[^)\s]+)\)/g)].map((match) => match[1]);
    const drop = hrefs.some((href) => !isPublishedArticleHref(href));
    if (drop) changed = true;
    return !drop;
  });

  if (!changed) return text;
  return kept
    .join(" ")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}
