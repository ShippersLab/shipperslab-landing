import "server-only";

import comoSaberSiTuNegocioNecesitaPaginaWebEn from "@/content/articles/como-saber-si-tu-negocio-necesita-pagina-web/en.json";
import comoSaberSiTuNegocioNecesitaPaginaWebEs from "@/content/articles/como-saber-si-tu-negocio-necesita-pagina-web/es.json";
import cuantoCuestaUnSistemaDeGestionAMedidaEn from "@/content/articles/cuanto-cuesta-un-sistema-de-gestion-a-medida/en.json";
import cuantoCuestaUnSistemaDeGestionAMedidaEs from "@/content/articles/cuanto-cuesta-un-sistema-de-gestion-a-medida/es.json";
import excelOSistemaDeGestionEn from "@/content/articles/excel-o-sistema-de-gestion/en.json";
import excelOSistemaDeGestionEs from "@/content/articles/excel-o-sistema-de-gestion/es.json";

import type { ArticleSlug } from "@/content/articles";
import type { ArticleContent, ArticleSummary } from "@/content/articles/types";
import type { Locale } from "@/i18n/config";

const articleContent = {
  "excel-o-sistema-de-gestion": {
    es: excelOSistemaDeGestionEs,
    en: excelOSistemaDeGestionEn,
  },
  "cuanto-cuesta-un-sistema-de-gestion-a-medida": {
    es: cuantoCuestaUnSistemaDeGestionAMedidaEs,
    en: cuantoCuestaUnSistemaDeGestionAMedidaEn,
  },
  "como-saber-si-tu-negocio-necesita-pagina-web": {
    es: comoSaberSiTuNegocioNecesitaPaginaWebEs,
    en: comoSaberSiTuNegocioNecesitaPaginaWebEn,
  },
} satisfies Record<ArticleSlug, Record<Locale, ArticleContent>>;

export function getArticleContent(slug: ArticleSlug, locale: Locale): ArticleContent {
  return articleContent[slug][locale];
}

export function getArticleSummary(slug: ArticleSlug, locale: Locale): ArticleSummary {
  const { title, excerpt, coverAlt } = getArticleContent(slug, locale);
  return { title, excerpt, coverAlt };
}
