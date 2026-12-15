import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";

export const ARTICLE_OG_WIDTH = 1200;
export const ARTICLE_OG_HEIGHT = 630;

const ARTICLE_OG_ROUTE_SUFFIX = "dl07zm";

export function articleOpenGraphPath(slug: string, lang: Locale) {
  return localizePath(`/articulos/${slug}/opengraph-image-${ARTICLE_OG_ROUTE_SUFFIX}`, lang);
}
