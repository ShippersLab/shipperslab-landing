import { meta as comoSaberSiTuNegocioNecesitaPaginaWeb } from "@/content/articles/como-saber-si-tu-negocio-necesita-pagina-web/meta";
import { meta as cuantoCuestaUnSistemaDeGestionAMedida } from "@/content/articles/cuanto-cuesta-un-sistema-de-gestion-a-medida/meta";
import { meta as excelOSistemaDeGestion } from "@/content/articles/excel-o-sistema-de-gestion/meta";
import type { ArticleEntry } from "@/content/articles/types";

export const articles = [
  excelOSistemaDeGestion,
  cuantoCuestaUnSistemaDeGestionAMedida,
  comoSaberSiTuNegocioNecesitaPaginaWeb,
] as const satisfies readonly ArticleEntry[];

export type ArticleMeta = (typeof articles)[number];

export type ArticleSlug = ArticleMeta["slug"];
