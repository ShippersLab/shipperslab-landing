import { meta as botDeVentasParaWhatsapp } from "@/content/articles/bot-de-ventas-para-whatsapp/meta";
import { meta as comoSaberSiTuNegocioNecesitaPaginaWeb } from "@/content/articles/como-saber-si-tu-negocio-necesita-pagina-web/meta";
import { meta as cuantoCuestaUnSistemaDeGestionAMedida } from "@/content/articles/cuanto-cuesta-un-sistema-de-gestion-a-medida/meta";
import { meta as excelOSistemaDeGestion } from "@/content/articles/excel-o-sistema-de-gestion/meta";
import { meta as sistemaDeGestionDePedidos } from "@/content/articles/sistema-de-gestion-de-pedidos/meta";
import type { ArticleEntry } from "@/content/articles/types";

export const articles = [
  sistemaDeGestionDePedidos,
  botDeVentasParaWhatsapp,
  excelOSistemaDeGestion,
  cuantoCuestaUnSistemaDeGestionAMedida,
  comoSaberSiTuNegocioNecesitaPaginaWeb,
] as const satisfies readonly ArticleEntry[];

export type ArticleMeta = (typeof articles)[number];

export type ArticleSlug = ArticleMeta["slug"];
