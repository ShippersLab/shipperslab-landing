import "server-only";

import botDeVentasParaWhatsappEn from "@/content/articles/bot-de-ventas-para-whatsapp/en.json";
import botDeVentasParaWhatsappEs from "@/content/articles/bot-de-ventas-para-whatsapp/es.json";
import comoSaberSiTuNegocioNecesitaPaginaWebEn from "@/content/articles/como-saber-si-tu-negocio-necesita-pagina-web/en.json";
import comoSaberSiTuNegocioNecesitaPaginaWebEs from "@/content/articles/como-saber-si-tu-negocio-necesita-pagina-web/es.json";
import cuantoCuestaUnSistemaDeGestionAMedidaEn from "@/content/articles/cuanto-cuesta-un-sistema-de-gestion-a-medida/en.json";
import cuantoCuestaUnSistemaDeGestionAMedidaEs from "@/content/articles/cuanto-cuesta-un-sistema-de-gestion-a-medida/es.json";
import excelOSistemaDeGestionEn from "@/content/articles/excel-o-sistema-de-gestion/en.json";
import excelOSistemaDeGestionEs from "@/content/articles/excel-o-sistema-de-gestion/es.json";
import comoMigrarDeWoocommerceATiendanubeEn from "@/content/articles/como-migrar-de-woocommerce-a-tiendanube/en.json";
import comoMigrarDeWoocommerceATiendanubeEs from "@/content/articles/como-migrar-de-woocommerce-a-tiendanube/es.json";
import comoPasarDeExcelAUnSistemaEn from "@/content/articles/como-pasar-de-excel-a-un-sistema/en.json";
import comoPasarDeExcelAUnSistemaEs from "@/content/articles/como-pasar-de-excel-a-un-sistema/es.json";
import gestorDePedidosIndustrialesEn from "@/content/articles/gestor-de-pedidos-industriales/en.json";
import gestorDePedidosIndustrialesEs from "@/content/articles/gestor-de-pedidos-industriales/es.json";
import pedidosPorWhatsappParaDistribuidorasEn from "@/content/articles/pedidos-por-whatsapp-para-distribuidoras/en.json";
import pedidosPorWhatsappParaDistribuidorasEs from "@/content/articles/pedidos-por-whatsapp-para-distribuidoras/es.json";
import sistemaDeGestionDePedidosEn from "@/content/articles/sistema-de-gestion-de-pedidos/en.json";
import sistemaDeGestionDePedidosEs from "@/content/articles/sistema-de-gestion-de-pedidos/es.json";

import type { ArticleSlug } from "@/content/articles";
import type { ArticleContent, ArticleSummary } from "@/content/articles/types";
import type { Locale } from "@/i18n/config";

const articleContent = {
  "gestor-de-pedidos-industriales": {
    es: gestorDePedidosIndustrialesEs,
    en: gestorDePedidosIndustrialesEn,
  },
  "pedidos-por-whatsapp-para-distribuidoras": {
    es: pedidosPorWhatsappParaDistribuidorasEs,
    en: pedidosPorWhatsappParaDistribuidorasEn,
  },
  "como-pasar-de-excel-a-un-sistema": {
    es: comoPasarDeExcelAUnSistemaEs,
    en: comoPasarDeExcelAUnSistemaEn,
  },
  "como-migrar-de-woocommerce-a-tiendanube": {
    es: comoMigrarDeWoocommerceATiendanubeEs,
    en: comoMigrarDeWoocommerceATiendanubeEn,
  },
  "sistema-de-gestion-de-pedidos": {
    es: sistemaDeGestionDePedidosEs,
    en: sistemaDeGestionDePedidosEn,
  },
  "bot-de-ventas-para-whatsapp": {
    es: botDeVentasParaWhatsappEs,
    en: botDeVentasParaWhatsappEn,
  },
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
